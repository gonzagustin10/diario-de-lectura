import { z } from "zod";
import { parseTags } from "./stats";

const pagesField = z
  .string()
  .trim()
  .transform((v) => (v === "" ? null : Number(v)))
  .pipe(
    z
      .number("Las páginas leídas tienen que ser un número.")
      .int("Las páginas leídas tienen que ser un número entero.")
      .min(0, "Las páginas leídas no pueden ser negativas.")
      .max(5000, "Esa cantidad de páginas en un día es demasiado alta.")
      .nullable(),
  );

export const entryFieldsSchema = z.object({
  entryDate: z.iso.date("Elegí una fecha válida."),
  content: z
    .string()
    .trim()
    .min(1, "Escribí al menos una idea de lo que leíste.")
    .max(20000, "El texto es demasiado largo (máximo 20.000 caracteres)."),
  pagesRead: pagesField,
  tags: z.string().transform(parseTags),
});

export const createEntrySchema = entryFieldsSchema.extend({
  bookId: z.uuid("Elegí un libro."),
});

export type EntryFormState = {
  error?: string;
  savedAt?: number;
};
