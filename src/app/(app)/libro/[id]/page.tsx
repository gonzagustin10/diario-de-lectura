import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { shortDate, todayISO } from "@/lib/dates";
import { booksRepository } from "@/features/books/repository";
import { BookCover } from "@/features/books/book-cover";
import { changeBookStatus, deleteBook } from "@/features/books/actions";
import { uuidSchema } from "@/features/books/schema";
import { BOOK_STATUSES, STATUS_LABEL } from "@/features/books/types";
import { entriesRepository } from "@/features/entries/repository";
import { EntryForm } from "@/features/entries/entry-form";
import { EntryItem } from "@/features/entries/entry-item";
import { EmptyState, Slip, StatusChip } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";

export async function generateMetadata({ params }: PageProps<"/libro/[id]">): Promise<Metadata> {
  const { id } = await params;
  const parsed = uuidSchema.safeParse(id);
  if (!parsed.success) return { title: "Libro" };
  const book = await booksRepository(await createClient()).get(parsed.data);
  return { title: book?.title ?? "Libro" };
}

export default async function BookPage({ params }: PageProps<"/libro/[id]">) {
  const { id } = await params;
  const parsed = uuidSchema.safeParse(id);
  if (!parsed.success) notFound();

  const supabase = await createClient();
  const book = await booksRepository(supabase).get(parsed.data);
  if (!book) notFound();

  const entries = await entriesRepository(supabase).list({ bookId: book.id, limit: 200 });
  const today = todayISO();
  const pagesTotal = entries.reduce((sum, e) => sum + (e.pagesRead ?? 0), 0);
  const days = new Set(entries.map((e) => e.entryDate)).size;

  return (
    <div className="flex flex-col gap-8">
      <header className="flex gap-5">
        <BookCover title={book.title} coverUrl={book.coverUrl} width={96} priority />
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <h1 className="text-balance text-[1.75rem] font-bold leading-tight tracking-tight sm:text-3xl">
            {book.title}
          </h1>
          <p className="text-ink-soft">{book.authors.join(", ") || "Autor sin cargar"}</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-soft">
            <StatusChip status={book.status} />
            {book.startedOn ? <span>Empezado el {shortDate(book.startedOn)}</span> : null}
            {book.finishedOn ? <span>Terminado el {shortDate(book.finishedOn)}</span> : null}
          </div>
          <p className="tabular text-sm text-ink-soft">
            {entries.length === 0
              ? "Sin entradas todavía"
              : `${entries.length} ${entries.length === 1 ? "entrada" : "entradas"} en ${days} ${days === 1 ? "día" : "días"}${
                  pagesTotal ? ` · ${pagesTotal} págs.${book.totalPages ? ` de ${book.totalPages}` : ""}` : ""
                }`}
          </p>
        </div>
      </header>

      <section aria-labelledby="estado" className="flex flex-col gap-2">
        <h2 id="estado" className="text-lg font-bold">
          Estado del libro
        </h2>
        <form action={changeBookStatus.bind(null, book.id)} className="flex flex-wrap gap-2">
          {BOOK_STATUSES.map((status) => (
            <SubmitButton
              key={status}
              name="status"
              value={status}
              aria-pressed={book.status === status}
              disabled={book.status === status}
              variant={book.status === status ? "primary" : "secondary"}
              className="disabled:opacity-100"
            >
              {STATUS_LABEL[status]}
            </SubmitButton>
          ))}
        </form>
      </section>

      <Slip className="p-5 sm:p-6">
        <h2 className="pb-4 text-lg font-bold">Anotar sobre este libro</h2>
        <EntryForm
          books={[{ id: book.id, title: book.title, authors: book.authors, status: book.status }]}
          defaultBookId={book.id}
          today={today}
          fixedBook
        />
      </Slip>

      <section aria-labelledby="historial">
        <h2 id="historial" className="pb-1 text-lg font-bold">
          Lo que anotaste
        </h2>
        {entries.length === 0 ? (
          <EmptyState title="Todavía no anotaste nada de este libro">
            Cuando guardes la primera entrada va a aparecer acá, con su fecha.
          </EmptyState>
        ) : (
          <div className="divide-y divide-rule">
            {entries.map((entry) => (
              <div key={entry.id}>
                <p className="tabular pt-4 text-sm font-semibold text-stamp">{shortDate(entry.entryDate)}</p>
                <EntryItem entry={entry} showBook={false} />
              </div>
            ))}
          </div>
        )}
      </section>

      <details className="rounded-[6px] border border-rule bg-surface">
        <summary className="flex min-h-11 cursor-pointer items-center px-4 text-sm font-semibold text-ink-soft hover:text-ink">
          Más opciones
        </summary>
        <div className="flex flex-col gap-3 border-t border-rule p-4">
          <p className="max-w-[60ch] text-sm text-ink-soft">
            Si eliminás el libro también se borran todas sus entradas del diario. No se puede deshacer.
          </p>
          <form action={deleteBook.bind(null, book.id)}>
            <SubmitButton variant="danger" pendingLabel="Eliminando libro…">
              Eliminar libro y sus entradas
            </SubmitButton>
          </form>
        </div>
      </details>
    </div>
  );
}
