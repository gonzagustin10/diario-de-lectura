import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { booksRepository } from "@/features/books/repository";
import { BookCover } from "@/features/books/book-cover";
import { BOOK_STATUSES, STATUS_LABEL, type Book } from "@/features/books/types";
import { EmptyState, LinkButton, Notice, PageHeader, StatusChip } from "@/components/ui";
import { PlusIcon, SearchIcon } from "@/components/icons";

export const metadata: Metadata = { title: "Biblioteca" };

function BookRow({ book }: { book: Book }) {
  return (
    <li>
      <Link
        href={`/libro/${book.id}`}
        className="flex items-center gap-4 rounded-[6px] border border-rule bg-surface p-3 shadow-slip transition-colors duration-150 hover:border-action"
      >
        <BookCover title={book.title} coverUrl={book.coverUrl} width={48} />
        <div className="min-w-0 flex-1">
          <p className="truncate font-bold">{book.title}</p>
          <p className="truncate text-sm text-ink-soft">{book.authors.join(", ") || "Autor sin cargar"}</p>
        </div>
        <StatusChip status={book.status} />
      </Link>
    </li>
  );
}

export default async function LibraryPage({ searchParams }: PageProps<"/biblioteca">) {
  const { error } = await searchParams;
  const books = await booksRepository(await createClient()).list();

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Biblioteca"
        aside={
          <div className="flex flex-wrap gap-2">
            <LinkButton href="/biblioteca/buscar">
              <SearchIcon width={18} height={18} />
              Buscar libro
            </LinkButton>
            <LinkButton href="/biblioteca/nuevo" variant="secondary">
              <PlusIcon width={18} height={18} />
              Agregar a mano
            </LinkButton>
          </div>
        }
      >
        Los libros que estás leyendo, los que querés leer y los que ya terminaste.
      </PageHeader>

      {error === "libro" ? <Notice>No pudimos agregar ese libro. Probá de nuevo.</Notice> : null}

      {books.length === 0 ? (
        <EmptyState title="Todavía no agregaste libros">
          Buscá uno en el catálogo de Project Gutenberg (libros de dominio público) o cargalo a mano si lo tenés
          en papel.
        </EmptyState>
      ) : (
        BOOK_STATUSES.map((status) => {
          const items = books.filter((b) => b.status === status);
          if (items.length === 0) return null;
          return (
            <section key={status} aria-labelledby={`s-${status}`} className="flex flex-col gap-3">
              <h2 id={`s-${status}`} className="text-lg font-bold">
                {STATUS_LABEL[status]} <span className="tabular font-medium text-ink-soft">({items.length})</span>
              </h2>
              <ul className="grid gap-3">
                {items.map((book) => (
                  <BookRow key={book.id} book={book} />
                ))}
              </ul>
            </section>
          );
        })
      )}
    </div>
  );
}
