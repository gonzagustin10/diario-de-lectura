/** Un libro del catálogo externo, ya normalizado para la app. */
export type CatalogBook = {
  sourceId: string;
  title: string;
  authors: string[];
  subjects: string[];
  coverUrl: string | null;
  language: string | null;
};

export type CatalogPage = {
  results: CatalogBook[];
  hasNext: boolean;
  page: number;
};

export type CatalogErrorCode = "rate_limited" | "unavailable" | "bad_response" | "not_configured";

export class CatalogError extends Error {
  constructor(
    public code: CatalogErrorCode,
    message: string,
  ) {
    super(message);
    this.name = "CatalogError";
  }
}

export type SearchOptions = {
  page?: number;
  pageSize?: number;
};

/** Contrato de cualquier fuente de libros (hoy Gutenberg API; mañana otra). */
export interface BookCatalogProvider {
  search(query: string, options?: SearchOptions): Promise<CatalogPage>;
}
