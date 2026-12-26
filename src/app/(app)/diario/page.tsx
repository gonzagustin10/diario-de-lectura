import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { capitalizeFirst, relativeDay, todayISO } from "@/lib/dates";
import { booksRepository } from "@/features/books/repository";
import { entriesRepository } from "@/features/entries/repository";
import { EntryItem } from "@/features/entries/entry-item";
import type { Entry } from "@/features/entries/types";
import { Stamp } from "@/components/stamp";
import { Button, EmptyState, LinkButton, PageHeader, buttonClass, inputClass } from "@/components/ui";

export const metadata: Metadata = { title: "Diario" };

const PAGE = 30;

function one(value: string | string[] | undefined) {
  return (Array.isArray(value) ? value[0] : value)?.trim() || undefined;
}

export default async function DiaryPage({ searchParams }: PageProps<"/diario">) {
  const params = await searchParams;
  const q = one(params.q);
  const libro = one(params.libro);
  const etiqueta = one(params.etiqueta);
  const pagina = Math.max(1, Number(one(params.pagina)) || 1);

  const supabase = await createClient();
  const entries = entriesRepository(supabase);
  const bookIdOk = libro && /^[0-9a-f-]{36}$/i.test(libro) ? libro : undefined;

  const [books, tags, found] = await Promise.all([
    booksRepository(supabase).list(),
    entries.tagCounts(),
    entries.list({ q, bookId: bookIdOk, tag: etiqueta, limit: pagina * PAGE + 1 }).catch(() => null),
  ]);

  const hasMore = (found?.length ?? 0) > pagina * PAGE;
  const visible = (found ?? []).slice(0, pagina * PAGE);
  const filtering = Boolean(q || bookIdOk || etiqueta);

  const groups: { date: string; items: Entry[] }[] = [];
  for (const entry of visible) {
    const last = groups[groups.length - 1];
    if (last && last.date === entry.entryDate) last.items.push(entry);
    else groups.push({ date: entry.entryDate, items: [entry] });
  }

  const today = todayISO();
  const moreParams = new URLSearchParams();
  if (q) moreParams.set("q", q);
  if (bookIdOk) moreParams.set("libro", bookIdOk);
  if (etiqueta) moreParams.set("etiqueta", etiqueta);
  moreParams.set("pagina", String(pagina + 1));

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Diario">Todo lo que fuiste anotando, día por día.</PageHeader>

      <form method="get" action="/diario" className="grid gap-3 sm:grid-cols-2" role="search">
        <div className="sm:col-span-2">
          <label htmlFor="f-q" className="sr-only">
            Buscar en tus notas
          </label>
          <input
            id="f-q"
            name="q"
            type="search"
            defaultValue={q}
            placeholder="Buscar una idea o palabra en tus notas"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="f-libro" className="sr-only">
            Libro
          </label>
          <select id="f-libro" name="libro" defaultValue={bookIdOk ?? ""} className={inputClass}>
            <option value="">Todos los libros</option>
            {books.map((b) => (
              <option key={b.id} value={b.id}>
                {b.title}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="f-etiqueta" className="sr-only">
            Etiqueta
          </label>
          <select id="f-etiqueta" name="etiqueta" defaultValue={etiqueta ?? ""} className={inputClass}>
            <option value="">Todas las etiquetas</option>
            {tags.map((t) => (
              <option key={t.tag} value={t.tag}>
                #{t.tag} ({t.count})
              </option>
            ))}
          </select>
        </div>
        <div className="flex gap-2 sm:col-span-2">
          <Button type="submit">Buscar</Button>
          {filtering ? (
            <Link href="/diario" className={buttonClass("quiet")}>
              Limpiar filtros
            </Link>
          ) : null}
        </div>
      </form>

      {found === null ? (
        <EmptyState title="No pudimos buscar">Probá con otras palabras o recargá la página.</EmptyState>
      ) : groups.length === 0 ? (
        filtering ? (
          <EmptyState
            title="No encontramos nada con esos filtros"
            action={
              <LinkButton href="/diario" variant="secondary">
                Ver todo el diario
              </LinkButton>
            }
          >
            Probá con menos palabras o sacá algún filtro.
          </EmptyState>
        ) : (
          <EmptyState
            title="Tu diario está vacío"
            action={<LinkButton href="/">Escribir la primera entrada</LinkButton>}
          >
            Cada entrada que guardes aparece acá, ordenada por día.
          </EmptyState>
        )
      ) : (
        <div className="flex flex-col gap-2">
          {groups.map((group) => (
            <section key={group.date} aria-label={relativeDay(group.date, today)}>
              <div className="sticky top-0 z-10 flex items-center gap-3 bg-ground py-2">
                <Stamp date={group.date} size={0.6} compact tone={group.date === today ? "red" : "ink"} />
                <h2 className="text-base font-bold">{capitalizeFirst(relativeDay(group.date, today))}</h2>
              </div>
              <div className="divide-y divide-rule rounded-[6px] border border-rule bg-surface px-5 shadow-slip">
                {group.items.map((entry) => (
                  <EntryItem key={entry.id} entry={entry} />
                ))}
              </div>
            </section>
          ))}
          {hasMore ? (
            <div className="pt-4">
              <Link href={`/diario?${moreParams}`} className={buttonClass("secondary")}>
                Ver entradas anteriores
              </Link>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
