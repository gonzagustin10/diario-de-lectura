"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth";
import { addDays, todayISO } from "@/lib/dates";
import { createClient } from "@/lib/supabase/server";
import { booksRepository } from "@/features/books/repository";
import { uuidSchema } from "@/features/books/schema";
import { entriesRepository } from "./repository";
import { createEntrySchema, entryFieldsSchema, type EntryFormState } from "./schema";

function text(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

function dateError(entryDate: string) {
  // Se permite un día de margen por diferencias de zona horaria.
  return entryDate > addDays(todayISO(), 1) ? "La fecha no puede ser futura." : null;
}

export async function createEntry(_prev: EntryFormState, formData: FormData): Promise<EntryFormState> {
  await requireUser();
  const parsed = createEntrySchema.safeParse({
    bookId: text(formData, "bookId"),
    entryDate: text(formData, "entryDate") || todayISO(),
    content: text(formData, "content"),
    pagesRead: text(formData, "pagesRead"),
    tags: text(formData, "tags"),
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const futureError = dateError(parsed.data.entryDate);
  if (futureError) return { error: futureError };

  const supabase = await createClient();
  const books = booksRepository(supabase);
  const book = await books.get(parsed.data.bookId);
  if (!book) return { error: "No encontramos ese libro." };

  try {
    await entriesRepository(supabase).insert(parsed.data);
  } catch {
    return { error: "No pudimos guardar la entrada. Probá de nuevo." };
  }
  if (book.status === "por_leer") await books.setStatus(book.id, "leyendo", todayISO());

  revalidatePath("/", "layout");
  return { savedAt: Date.now() };
}

export async function updateEntry(
  entryId: string,
  _prev: EntryFormState,
  formData: FormData,
): Promise<EntryFormState> {
  await requireUser();
  const id = uuidSchema.safeParse(entryId);
  if (!id.success) return { error: "Entrada inválida." };

  const parsed = entryFieldsSchema.safeParse({
    entryDate: text(formData, "entryDate"),
    content: text(formData, "content"),
    pagesRead: text(formData, "pagesRead"),
    tags: text(formData, "tags"),
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const futureError = dateError(parsed.data.entryDate);
  if (futureError) return { error: futureError };

  try {
    await entriesRepository(await createClient()).update(id.data, parsed.data);
  } catch {
    return { error: "No pudimos guardar los cambios. Probá de nuevo." };
  }

  revalidatePath("/", "layout");
  return { savedAt: Date.now() };
}

export async function deleteEntry(entryId: string) {
  await requireUser();
  const id = uuidSchema.safeParse(entryId);
  if (!id.success) return;
  await entriesRepository(await createClient()).remove(id.data);
  revalidatePath("/", "layout");
}
