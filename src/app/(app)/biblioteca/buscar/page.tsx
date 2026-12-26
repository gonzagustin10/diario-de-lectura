import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { booksRepository } from "@/features/books/repository";
import { BookCover } from "@/features/books/book-cover";
import { addCatalogBook } from "@/features/books/actions";
import { catalog } from "@/features/catalog/gutenberg";
import { CatalogError, type CatalogPage } from "@/features/catalog/provider";
import { Button, EmptyState, LinkButton, Notice, PageHeader, buttonClass, inputClass } from "@/components/ui";
import { SearchIcon } from "@/components/icons";

export const metadata: Metadata = { title: "Buscar libros" };

function one(value: string | string[] | undefined) {
  return (Array.isArray(value) ? value[0] : value)?.trim() || undefined;
}

export default async function SearchBooksPage({ searchParams }: PageProps<"/biblioteca/buscar">) {
  const params = await searchParams;
  const q = one(params.q);
  const pagina = Math.max(1, Number(one(params.pagina)) || 1);

  let result: CatalogPage | null = null;
  let failure: string | null = null;
  if (q && q.length >= 2) {
    try {
      result = await catalog.search(q.slice(0, 120), { page: pagina });
    } catch (error) {
      failure =
        error instanceof CatalogError ? error.message : "No pudimos buscar en el catálogo. Probá de nuevo.";
    }
  }

  const owned = result ? await booksRepository(await createClient()).gutenbergIds() : new Map<string, string>();

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Buscar libros">
        Catálogo de Project Gutenberg: libros de dominio público, en su mayoría en inglés. Para libros en
        español buscá por título o autor, por ejemplo “Cervantes”.
      </PageHeader>

      <form method="get" action="/biblioteca/buscar" role="search" className="flex flex-col gap-2 sm:flex-row">
        <div className="flex-1">
          <label htmlFor="q" className="sr-only">
            Título o autor
          </label>
          <input
            id="q"
            name="q"
            type="search"
            defaultValue={q}
            placeholder="Título o autor"
            autoComplete="off"
            className={inputClass}
          />
        </div>
        <Button type="submit">
          <SearchIcon width={18} height={18} />
          Buscar
        </Button>
      </form>

      {failure ? <Notice>{failure}</Notice> : null}

      {q && q.length < 2 ? <Notice tone="info">Escribí al menos 2 letras para buscar.</Notice> : null}

      {result && result.results.length === 0 ? (
        <EmptyState
          title="No encontramos libros con esa búsqueda"
          action={
            <LinkButton href="/biblioteca/nuevo" variant="secondary">
              Agregarlo a mano
            </LinkButton>
          }
        >
          Probá con otro título o con el apellido del autor. Si es un libro que no es de dominio público, podés
          cargarlo a mano.
        </EmptyState>
      ) : null}

      {result && result.results.length > 0 ? (
        <>
          <ul className="grid gap-3">
            {result.results.map((book) => {
              const existing = owned.get(book.sourceId);
              return (
                <li
                  key={book.sourceId}
                  className="flex gap-4 rounded-[6px] border border-rule bg-surface p-4 shadow-slip"
                >
                  <BookCover title={book.title} coverUrl={book.coverUrl} width={64} />
                  <div className="flex min-w-0 flex-1 flex-col gap-3">
                    <div className="min-w-0">
                      <h2 className="text-base font-bold leading-snug">{book.title}</h2>
                      <p className="text-sm text-ink-soft">{book.authors.join(", ") || "Autor sin datos"}</p>
                      {book.subjects.length ? (
                        <p className="mt-1 line-clamp-2 text-sm text-ink-soft">{book.subjects.join(" · ")}</p>
                      ) : null}
                    </div>
                    {existing ? (
                      <Link href={`/libro/${existing}`} className={`${buttonClass("secondary")} w-fit`}>
                        Ya está en tu biblioteca
                      </Link>
                    ) : (
                      <form action={addCatalogBook} className="w-fit">
                        <input type="hidden" name="sourceId" value={book.sourceId} />
                        <input type="hidden" name="title" value={book.title} />
                        {book.authors.map((a) => (
                          <input key={a} type="hidden" name="authors" value={a} />
                        ))}
                        {book.subjects.map((s) => (
                          <input key={s} type="hidden" name="subjects" value={s} />
                        ))}
                        <input type="hidden" name="coverUrl" value={book.coverUrl ?? ""} />
                        <Button type="submit">Agregar a mi biblioteca</Button>
                      </form>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
          <nav aria-label="Páginas de resultados" className="flex gap-2">
            {pagina > 1 ? (
              <Link
                href={`/biblioteca/buscar?q=${encodeURIComponent(q!)}&pagina=${pagina - 1}`}
                className={buttonClass("secondary")}
              >
                Anteriores
              </Link>
            ) : null}
            {result.hasNext ? (
              <Link
                href={`/biblioteca/buscar?q=${encodeURIComponent(q!)}&pagina=${pagina + 1}`}
                className={buttonClass("secondary")}
              >
                Más resultados
              </Link>
            ) : null}
          </nav>
        </>
      ) : null}

      <p className="text-sm text-ink-soft">
        ¿No está? <Link href="/biblioteca/nuevo" className="font-semibold text-action underline underline-offset-4">Agregalo a mano</Link>.
      </p>
    </div>
  );
}
