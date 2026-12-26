import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { addDays, shortDate, todayISO } from "@/lib/dates";
import { entriesRepository } from "@/features/entries/repository";
import type { Entry } from "@/features/entries/types";
import { Stamp } from "@/components/stamp";
import { EmptyState, LinkButton, PageHeader, TagChip, buttonClass } from "@/components/ui";

export const metadata: Metadata = { title: "Repaso" };

const RANGES = {
  semana: { days: 7, label: "Últimos 7 días", empty: "esta semana" },
  mes: { days: 30, label: "Últimos 30 días", empty: "este mes" },
} as const;

export default async function ReviewPage({ searchParams }: PageProps<"/repaso">) {
  const { rango } = await searchParams;
  const key = rango === "mes" ? "mes" : "semana";
  const range = RANGES[key];
  const today = todayISO();
  const from = addDays(today, -(range.days - 1));

  const entries = await entriesRepository(await createClient()).list({ from, to: today, limit: 500 });
  // Para repasar se lee en el orden en que ocurrió: de la más vieja a la más nueva.
  const chronological = [...entries].reverse();

  const byBook = new Map<string, { title: string; items: Entry[] }>();
  for (const entry of chronological) {
    const group = byBook.get(entry.bookId) ?? { title: entry.bookTitle, items: [] };
    group.items.push(entry);
    byBook.set(entry.bookId, group);
  }

  const days = new Set(entries.map((e) => e.entryDate)).size;
  const pages = entries.reduce((sum, e) => sum + (e.pagesRead ?? 0), 0);
  const tagCount = new Map<string, number>();
  for (const e of entries) for (const t of e.tags) tagCount.set(t, (tagCount.get(t) ?? 0) + 1);
  const topTags = [...tagCount.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8);

  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Repaso">
        Releé lo que te quedó, libro por libro. {shortDate(from)} al {shortDate(today)}.
      </PageHeader>

      <nav aria-label="Período" className="flex gap-2">
        {(Object.keys(RANGES) as (keyof typeof RANGES)[]).map((k) => (
          <Link
            key={k}
            href={`/repaso?rango=${k}`}
            aria-current={k === key ? "page" : undefined}
            className={buttonClass(k === key ? "primary" : "secondary")}
          >
            {RANGES[k].label}
          </Link>
        ))}
      </nav>

      {entries.length === 0 ? (
        <EmptyState
          title={`No anotaste nada ${range.empty}`}
          action={<LinkButton href="/">Escribir una entrada</LinkButton>}
        >
          Cuando tengas entradas en este período, las vas a ver acá agrupadas por libro.
        </EmptyState>
      ) : (
        <>
          <p className="tabular max-w-[60ch] text-lg">
            Escribiste <strong>{entries.length}</strong> {entries.length === 1 ? "entrada" : "entradas"} en{" "}
            <strong>{days}</strong> {days === 1 ? "día" : "días"}, de <strong>{byBook.size}</strong>{" "}
            {byBook.size === 1 ? "libro" : "libros"}
            {pages ? (
              <>
                {" "}
                y leíste <strong>{pages}</strong> páginas
              </>
            ) : null}
            .
          </p>

          {topTags.length ? (
            <ul className="flex flex-wrap gap-1.5" aria-label="Etiquetas más usadas">
              {topTags.map(([tag, n]) => (
                <li key={tag}>
                  <TagChip tag={`${tag} · ${n}`} href={`/diario?etiqueta=${encodeURIComponent(tag)}`} />
                </li>
              ))}
            </ul>
          ) : null}

          {[...byBook.entries()].map(([bookId, group]) => (
            <section key={bookId} aria-labelledby={`b-${bookId}`} className="flex flex-col gap-3">
              <h2 id={`b-${bookId}`} className="text-lg font-bold">
                <Link href={`/libro/${bookId}`} className="hover:text-action hover:underline underline-offset-4">
                  {group.title}
                </Link>
              </h2>
              <ol className="divide-y divide-rule rounded-[6px] border border-rule bg-surface px-5 shadow-slip">
                {group.items.map((entry) => (
                  <li key={entry.id} className="flex gap-4 py-4">
                    <Stamp date={entry.entryDate} size={0.6} compact className="mt-1 self-start" />
                    <div className="min-w-0 flex-1">
                      <p className="prose-entry text-[1.0625rem] leading-relaxed">{entry.content}</p>
                      {entry.tags.length ? (
                        <p className="pt-2 text-sm text-ink-soft">{entry.tags.map((t) => `#${t}`).join("  ")}</p>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </>
      )}
    </div>
  );
}
