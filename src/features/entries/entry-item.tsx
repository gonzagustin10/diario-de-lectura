"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { Button, Field, Notice, TagChip, inputClass } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";
import { deleteEntry, updateEntry } from "./actions";
import type { EntryFormState } from "./schema";
import type { Entry } from "./types";

const initial: EntryFormState = {};

export function EntryItem({ entry, showBook = true }: { entry: Entry; showBook?: boolean }) {
  const [state, action, pending] = useActionState(updateEntry.bind(null, entry.id), initial);
  const [editFrom, setEditFrom] = useState<number | null | undefined>(undefined);
  const [confirming, setConfirming] = useState(false);
  const editing = editFrom !== undefined && (state.savedAt ?? null) === editFrom;

  if (editing) {
    return (
      <form action={action} className="flex flex-col gap-4 py-5">
        <Field label="Qué te quedó" htmlFor={`content-${entry.id}`}>
          <textarea
            id={`content-${entry.id}`}
            name="content"
            required
            rows={6}
            maxLength={20000}
            defaultValue={entry.content}
            className={`${inputClass} resize-y leading-relaxed`}
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Fecha" htmlFor={`date-${entry.id}`}>
            <input
              id={`date-${entry.id}`}
              name="entryDate"
              type="date"
              required
              defaultValue={entry.entryDate}
              className={inputClass}
            />
          </Field>
          <Field label="Páginas leídas" htmlFor={`pages-${entry.id}`}>
            <input
              id={`pages-${entry.id}`}
              name="pagesRead"
              type="number"
              inputMode="numeric"
              min={0}
              defaultValue={entry.pagesRead ?? ""}
              className={inputClass}
            />
          </Field>
          <Field label="Etiquetas" htmlFor={`tags-${entry.id}`}>
            <input
              id={`tags-${entry.id}`}
              name="tags"
              type="text"
              defaultValue={entry.tags.join(", ")}
              className={inputClass}
            />
          </Field>
        </div>
        {state.error ? <Notice>{state.error}</Notice> : null}
        <div className="flex gap-2">
          <Button type="submit" disabled={pending}>
            {pending ? "Guardando…" : "Guardar cambios"}
          </Button>
          <Button type="button" variant="quiet" onClick={() => setEditFrom(undefined)}>
            Cancelar
          </Button>
        </div>
      </form>
    );
  }

  return (
    <article className="flex flex-col gap-3 py-5">
      <div className="flex items-baseline justify-between gap-4">
        {showBook ? (
          <h3 className="min-w-0 text-base font-bold leading-snug">
            <Link href={`/libro/${entry.bookId}`} className="hover:text-action hover:underline underline-offset-4">
              {entry.bookTitle}
            </Link>
          </h3>
        ) : (
          <span />
        )}
        {entry.pagesRead ? (
          <p className="tabular shrink-0 text-sm font-medium text-ink-soft">{entry.pagesRead} págs.</p>
        ) : null}
      </div>
      <p className="prose-entry text-[1.0625rem] leading-relaxed">{entry.content}</p>
      {entry.tags.length ? (
        <ul className="flex flex-wrap gap-1.5" aria-label="Etiquetas">
          {entry.tags.map((tag) => (
            <li key={tag}>
              <TagChip tag={tag} href={`/diario?etiqueta=${encodeURIComponent(tag)}`} />
            </li>
          ))}
        </ul>
      ) : null}
      <div className="-ml-3 flex items-center gap-1">
        <Button
          type="button"
          variant="quiet"
          className="min-h-9 px-3 text-sm"
          onClick={() => setEditFrom(state.savedAt ?? null)}
        >
          Editar
        </Button>
        {confirming ? (
          <form action={deleteEntry.bind(null, entry.id)} className="flex items-center gap-1">
            <SubmitButton variant="danger" pendingLabel="Eliminando…" className="min-h-9 px-3 text-sm">
              Sí, eliminar
            </SubmitButton>
            <Button type="button" variant="quiet" className="min-h-9 px-3 text-sm" onClick={() => setConfirming(false)}>
              No
            </Button>
          </form>
        ) : (
          <Button type="button" variant="quiet" className="min-h-9 px-3 text-sm" onClick={() => setConfirming(true)}>
            Eliminar
          </Button>
        )}
      </div>
    </article>
  );
}
