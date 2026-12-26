import "server-only";
import { z } from "zod";
import { TtlCache } from "./cache";
import {
  CatalogError,
  type BookCatalogProvider,
  type CatalogPage,
  type SearchOptions,
} from "./provider";

// La API no es oficial y sus ejemplos no son consistentes: validamos solo lo que usamos
// y toleramos campos faltantes.
const rawBookSchema = z.object({
  id: z.union([z.number(), z.string()]),
  title: z.string().min(1),
  authors: z.array(z.object({ name: z.string() })).default([]),
  subjects: z.array(z.string()).default([]),
  cover_image: z.string().nullish(),
  languages: z.array(z.string()).nullish(),
  language: z.string().nullish(),
});

const rawPageSchema = z.object({
  next: z.string().nullish(),
  results: z.array(z.unknown()),
});

const COVER_HOST = "www.gutenberg.org";

/** Solo aceptamos portadas servidas por gutenberg.org. */
function safeCover(url: string | null | undefined) {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" && parsed.hostname === COVER_HOST ? parsed.toString() : null;
  } catch {
    return null;
  }
}

/** "Cervantes Saavedra, Miguel de" -> "Miguel de Cervantes Saavedra" */
export function displayAuthor(name: string) {
  const parts = name.split(",").map((s) => s.trim());
  return parts.length === 2 && parts[1] ? `${parts[1]} ${parts[0]}` : name.trim();
}

const cache = new TtlCache<CatalogPage>(10 * 60 * 1000, 100);

export class GutenbergApiProvider implements BookCatalogProvider {
  async search(query: string, options: SearchOptions = {}): Promise<CatalogPage> {
    const key = process.env.RAPIDAPI_KEY;
    const host = process.env.RAPIDAPI_HOST;
    if (!key || !host) {
      throw new CatalogError("not_configured", "Falta configurar la clave de la API de libros.");
    }

    const page = Math.max(1, options.page ?? 1);
    const pageSize = Math.min(30, Math.max(1, options.pageSize ?? 12));

    const params = new URLSearchParams({
      q: query,
      page: String(page),
      page_size: String(pageSize),
    });
    // La API ignora el filtro de idioma (verificado), así que no lo enviamos.

    const cacheKey = params.toString();
    const cached = cache.get(cacheKey);
    if (cached) return cached;

    let response: Response;
    try {
      response = await fetch(`https://${host}/books?${params}`, {
        headers: { "X-RapidAPI-Key": key, "X-RapidAPI-Host": host },
        cache: "no-store",
        signal: AbortSignal.timeout(12_000),
      });
    } catch {
      throw new CatalogError("unavailable", "No pudimos conectar con el catálogo de libros.");
    }

    if (response.status === 429) {
      throw new CatalogError(
        "rate_limited",
        "El catálogo recibió demasiadas búsquedas seguidas. Esperá un minuto y probá de nuevo.",
      );
    }
    if (!response.ok) {
      throw new CatalogError("unavailable", "El catálogo de libros no está disponible ahora.");
    }

    const body = rawPageSchema.safeParse(await response.json().catch(() => null));
    if (!body.success) {
      throw new CatalogError("bad_response", "El catálogo devolvió una respuesta inesperada.");
    }

    const results = body.data.results.flatMap((item) => {
      const book = rawBookSchema.safeParse(item);
      if (!book.success) return [];
      const b = book.data;
      return [
        {
          sourceId: String(b.id),
          title: b.title,
          authors: b.authors.map((a) => displayAuthor(a.name)),
          subjects: b.subjects.slice(0, 6),
          coverUrl: safeCover(b.cover_image),
          language: b.languages?.[0] ?? b.language ?? null,
        },
      ];
    });

    const result: CatalogPage = { results, hasNext: Boolean(body.data.next), page };
    cache.set(cacheKey, result);
    return result;
  }
}

export const catalog: BookCatalogProvider = new GutenbergApiProvider();
