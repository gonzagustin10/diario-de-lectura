export const BOOK_STATUSES = ["por_leer", "leyendo", "terminado"] as const;
export type BookStatus = (typeof BOOK_STATUSES)[number];

export const STATUS_LABEL: Record<BookStatus, string> = {
  por_leer: "Por leer",
  leyendo: "Leyendo",
  terminado: "Terminado",
};

export type Book = {
  id: string;
  source: "gutenberg" | "manual";
  sourceId: string | null;
  title: string;
  authors: string[];
  language: string | null;
  coverUrl: string | null;
  subjects: string[];
  status: BookStatus;
  totalPages: number | null;
  startedOn: string | null;
  finishedOn: string | null;
  createdAt: string;
};

export type NewBook = Pick<
  Book,
  "source" | "sourceId" | "title" | "authors" | "language" | "coverUrl" | "subjects"
> &
  Partial<Pick<Book, "status" | "totalPages">>;
