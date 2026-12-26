"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { todayISO } from "@/lib/dates";
import { createClient } from "@/lib/supabase/server";
import { booksRepository } from "./repository";
import {
  catalogBookSchema,
  manualBookSchema,
  statusSchema,
  uuidSchema,
  type BookFormState,
} from "./schema";

function text(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

/** Agrega a la biblioteca un libro encontrado en el catálogo. */
export async function addCatalogBook(formData: FormData) {
  await requireUser();
  const parsed = catalogBookSchema.safeParse({
    sourceId: text(formData, "sourceId"),
    title: text(formData, "title"),
    authors: formData.getAll("authors").map(String),
    subjects: formData.getAll("subjects").map(String),
    coverUrl: text(formData, "coverUrl") || null,
  });
  if (!parsed.success) redirect("/biblioteca?error=libro");

  const repo = booksRepository(await createClient());
  const result = await repo.insert({
    source: "gutenberg",
    sourceId: parsed.data.sourceId,
    title: parsed.data.title,
    authors: parsed.data.authors,
    subjects: parsed.data.subjects,
    coverUrl: parsed.data.coverUrl,
    language: null,
    status: "leyendo",
  });

  revalidatePath("/biblioteca");
  if ("duplicate" in result) {
    const existing = (await repo.gutenbergIds()).get(parsed.data.sourceId);
    redirect(existing ? `/libro/${existing}` : "/biblioteca");
  }
  redirect(`/libro/${result.id}`);
}

export async function addManualBook(_prev: BookFormState, formData: FormData): Promise<BookFormState> {
  await requireUser();
  const parsed = manualBookSchema.safeParse({
    title: text(formData, "title"),
    authors: text(formData, "authors"),
    totalPages: text(formData, "totalPages"),
    status: text(formData, "status") || "leyendo",
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const repo = booksRepository(await createClient());
  const result = await repo.insert({
    source: "manual",
    sourceId: null,
    title: parsed.data.title,
    authors: parsed.data.authors,
    subjects: [],
    coverUrl: null,
    language: null,
    status: parsed.data.status,
    totalPages: parsed.data.totalPages,
  });
  if ("duplicate" in result) return { error: "Ese libro ya está en tu biblioteca." };

  revalidatePath("/biblioteca");
  redirect(`/libro/${result.id}`);
}

export async function changeBookStatus(bookId: string, formData: FormData) {
  await requireUser();
  const id = uuidSchema.safeParse(bookId);
  const status = statusSchema.safeParse(text(formData, "status"));
  if (!id.success || !status.success) return;

  await booksRepository(await createClient()).setStatus(id.data, status.data, todayISO());
  revalidatePath("/", "layout");
}

export async function deleteBook(bookId: string) {
  await requireUser();
  const id = uuidSchema.safeParse(bookId);
  if (!id.success) return;

  await booksRepository(await createClient()).remove(id.data);
  revalidatePath("/", "layout");
  redirect("/biblioteca");
}
