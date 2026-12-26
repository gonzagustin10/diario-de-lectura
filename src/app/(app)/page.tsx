import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { capitalizeFirst, longDate, todayISO } from "@/lib/dates";
import { booksRepository } from "@/features/books/repository";
import { entriesRepository } from "@/features/entries/repository";
import { computeStreak } from "@/features/entries/stats";
import { EntryForm } from "@/features/entries/entry-form";
import { EntryItem } from "@/features/entries/entry-item";
import { Stamp } from "@/components/stamp";
import { WeekStrip } from "@/components/week-strip";
import { EmptyState, LinkButton, Slip } from "@/components/ui";

export const metadata: Metadata = { title: "Hoy" };

export default async function TodayPage() {
  const supabase = await createClient();
  const today = todayISO();
  const [books, todays, dates] = await Promise.all([
    booksRepository(supabase).list(),
    entriesRepository(supabase).list({ from: today, to: today, limit: 50 }),
    entriesRepository(supabase).recentDates(),
  ]);

  const streak = computeStreak(dates, today);
  const reading = books.find((b) => b.status === "leyendo") ?? books.find((b) => b.status === "por_leer") ?? books[0];

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <Stamp date={today} tone="red" size={1.15} thump />
        <div className="min-w-0 flex-1">
          <h1 className="text-[1.75rem] font-bold leading-tight tracking-tight sm:text-3xl">
            {capitalizeFirst(longDate(today))}
          </h1>
          <p className="mt-1 text-ink-soft">
            {streak === 0
              ? "Todavía no empezaste una racha. Hoy es un buen día."
              : streak === 1
                ? "Llevás 1 día seguido anotando."
                : `Llevás ${streak} días seguidos anotando.`}
          </p>
        </div>
        <WeekStrip today={today} writtenDates={dates} />
      </header>

      {books.length === 0 ? (
        <EmptyState
          title="Primero, elegí un libro"
          action={
            <div className="flex flex-wrap gap-3">
              <LinkButton href="/biblioteca/buscar">Buscar en el catálogo</LinkButton>
              <LinkButton href="/biblioteca/nuevo" variant="secondary">
                Agregar a mano
              </LinkButton>
            </div>
          }
        >
          Para anotar lo que leíste necesitás tener al menos un libro en tu biblioteca. Podés buscarlo en el
          catálogo de Project Gutenberg o cargarlo vos.
        </EmptyState>
      ) : (
        <Slip className="p-5 sm:p-6">
          <h2 className="pb-4 text-lg font-bold">Entrada de hoy</h2>
          <EntryForm
            books={books.map((b) => ({ id: b.id, title: b.title, authors: b.authors, status: b.status }))}
            defaultBookId={reading?.id}
            today={today}
          />
        </Slip>
      )}

      {todays.length > 0 ? (
        <section aria-labelledby="hoy-escrito">
          <h2 id="hoy-escrito" className="pb-1 text-lg font-bold">
            Lo que anotaste hoy
          </h2>
          <div className="divide-y divide-rule">
            {todays.map((entry) => (
              <EntryItem key={entry.id} entry={entry} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
