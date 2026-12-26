"use client";

import { useActionState, useState } from "react";
import { Button, Field, Notice, inputClass } from "@/components/ui";
import { WordStamp } from "@/components/stamp";
import { shortDate } from "@/lib/dates";
import { STATUS_LABEL, type BookStatus } from "@/features/books/types";
import { createEntry } from "./actions";
import type { EntryFormState } from "./schema";

export type BookOption = { id: string; title: string; authors: string[]; status: BookStatus };

const initial: EntryFormState = {};

function bookLabel(b: BookOption) {
  return b.authors.length ? `${b.title} — ${b.authors[0]}` : b.title;
}

export function EntryForm({
  books,
  defaultBookId,
  today,
  fixedBook = false,
}: {
  books: BookOption[];
  defaultBookId?: string;
  today: string;
  /** En la página de un libro no se elige libro. */
  fixedBook?: boolean;
}) {
  const [state, action, pending] = useActionState(createEntry, initial);
  const [dismissed, setDismissed] = useState<number | null>(null);
  const [date, setDate] = useState(today);
  const justSaved = state.savedAt !== undefined && dismissed !== state.savedAt;

  const grouped = (["leyendo", "por_leer", "terminado"] as const)
    .map((status) => ({ status, items: books.filter((b) => b.status === status) }))
    .filter((g) => g.items.length > 0);

  return (
    <form
      key={state.savedAt ?? "nuevo"}
      action={action}
      onChange={() => state.savedAt !== undefined && setDismissed(state.savedAt)}
      className="flex flex-col gap-4"
    >
      {fixedBook ? (
        <input type="hidden" name="bookId" value={defaultBookId} />
      ) : (
        <Field label="Libro" htmlFor="entry-book">
          <select
            id="entry-book"
            name="bookId"
            required
            defaultValue={defaultBookId}
            className={inputClass}
          >
            {grouped.map((g) => (
              <optgroup key={g.status} label={STATUS_LABEL[g.status]}>
                {g.items.map((b) => (
                  <option key={b.id} value={b.id}>
                    {bookLabel(b)}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </Field>
      )}

      <Field label="¿Qué leíste y qué te quedó?" htmlFor="entry-content">
        <textarea
          id="entry-content"
          name="content"
          required
          rows={6}
          maxLength={20000}
          placeholder="Ideas, frases, preguntas, lo que quieras recordar de hoy."
          className={`${inputClass} resize-y leading-relaxed`}
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-[8rem_1fr]">
        <Field label="Páginas leídas" htmlFor="entry-pages">
          <input
            id="entry-pages"
            name="pagesRead"
            type="number"
            inputMode="numeric"
            min={0}
            max={5000}
            placeholder="Opcional"
            className={inputClass}
          />
        </Field>
        <Field label="Etiquetas" htmlFor="entry-tags" hint="Separadas por comas: hábitos, memoria">
          <input id="entry-tags" name="tags" type="text" autoComplete="off" className={inputClass} />
        </Field>
      </div>

      <details className="text-sm">
        <summary className="flex min-h-11 w-fit cursor-pointer items-center font-semibold text-action hover:text-action-hover">
          {date === today ? "Fecha: hoy · cambiar" : `Fecha: ${shortDate(date)} · cambiar`}
        </summary>
        <div className="max-w-56 pt-1">
          <Field label="Fecha de la lectura" htmlFor="entry-date">
            <input
              id="entry-date"
              name="entryDate"
              type="date"
              max={today}
              value={date}
              onChange={(e) => setDate(e.target.value || today)}
              className={inputClass}
            />
          </Field>
        </div>
      </details>

      {state.error ? <Notice>{state.error}</Notice> : null}

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={pending} className="min-w-44">
          {pending ? "Guardando…" : "Guardar entrada"}
        </Button>
        {justSaved && !pending ? <WordStamp>Guardado</WordStamp> : null}
      </div>
    </form>
  );
}
