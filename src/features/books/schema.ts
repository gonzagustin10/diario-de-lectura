import { z } from "zod";
import { BOOK_STATUSES } from "./types";

export const uuidSchema = z.uuid("Libro inválido.");

export const catalogBookSchema = z.object({
  sourceId: z.string().regex(/^\d{1,9}$/, "Libro inválido."),
  title: z.string().trim().min(1).max(300),
  authors: z.array(z.string().max(200)).max(10),
  subjects: z.array(z.string().max(200)).max(10),
  coverUrl: z.url().nullable(),
});

export const manualBookSchema = z.object({
  title: z.string().trim().min(1, "Escribí el título.").max(300, "El título es muy largo."),
  authors: z
    .string()
    .trim()
    .max(400, "Demasiados autores.")
    .transform((value) =>
      value
        .split(/[,;\n]+/)
        .map((a) => a.trim())
        .filter(Boolean)
        .slice(0, 10),
    ),
  totalPages: z
    .string()
    .trim()
    .transform((v) => (v === "" ? null : Number(v)))
    .pipe(
      z
        .number("Las páginas tienen que ser un número.")
        .int("Las páginas tienen que ser un número entero.")
        .min(1, "Las páginas tienen que ser al menos 1.")
        .max(20000, "Esa cantidad de páginas es demasiado alta.")
        .nullable(),
    ),
  status: z.enum(BOOK_STATUSES, "Elegí un estado."),
});

export const statusSchema = z.enum(BOOK_STATUSES);

export type BookFormState = { error?: string };
