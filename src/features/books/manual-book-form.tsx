"use client";

import { useActionState } from "react";
import { Button, Field, Notice, inputClass } from "@/components/ui";
import { addManualBook } from "./actions";
import type { BookFormState } from "./schema";

const initial: BookFormState = {};

export function ManualBookForm() {
  const [state, action, pending] = useActionState(addManualBook, initial);
  return (
    <form action={action} className="flex flex-col gap-4">
      <Field label="Título" htmlFor="b-title">
        <input id="b-title" name="title" required maxLength={300} className={inputClass} />
      </Field>
      <Field label="Autor o autores" htmlFor="b-authors" hint="Si son varios, separalos con comas.">
        <input id="b-authors" name="authors" maxLength={400} className={inputClass} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Cantidad de páginas" htmlFor="b-pages">
          <input
            id="b-pages"
            name="totalPages"
            type="number"
            inputMode="numeric"
            min={1}
            max={20000}
            placeholder="Opcional"
            className={inputClass}
          />
        </Field>
        <Field label="Estado" htmlFor="b-status">
          <select id="b-status" name="status" defaultValue="leyendo" className={inputClass}>
            <option value="leyendo">Leyendo</option>
            <option value="por_leer">Por leer</option>
            <option value="terminado">Terminado</option>
          </select>
        </Field>
      </div>
      {state.error ? <Notice>{state.error}</Notice> : null}
      <Button type="submit" disabled={pending} className="w-fit min-w-44">
        {pending ? "Guardando…" : "Agregar libro"}
      </Button>
    </form>
  );
}
