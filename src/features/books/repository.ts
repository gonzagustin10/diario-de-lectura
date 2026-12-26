import type { SupabaseClient } from "@supabase/supabase-js";
import type { Book, BookStatus, NewBook } from "./types";

type BookRow = {
  id: string;
  source: "gutenberg" | "manual";
  source_id: string | null;
  title: string;
  authors: string[];
  language: string | null;
  cover_url: string | null;
  subjects: string[];
  status: BookStatus;
  total_pages: number | null;
  started_on: string | null;
  finished_on: string | null;
  created_at: string;
};

const COLUMNS =
  "id, source, source_id, title, authors, language, cover_url, subjects, status, total_pages, started_on, finished_on, created_at";

export function toBook(row: BookRow): Book {
  return {
    id: row.id,
    source: row.source,
    sourceId: row.source_id,
    title: row.title,
    authors: row.authors,
    language: row.language,
    coverUrl: row.cover_url,
    subjects: row.subjects,
    status: row.status,
    totalPages: row.total_pages,
    startedOn: row.started_on,
    finishedOn: row.finished_on,
    createdAt: row.created_at,
  };
}

/** Acceso a datos de libros. Recibe el cliente para poder probarlo con uno falso. */
export function booksRepository(supabase: SupabaseClient) {
  return {
    async list(): Promise<Book[]> {
      const { data, error } = await supabase
        .from("books")
        .select(COLUMNS)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data as BookRow[]).map(toBook);
    },

    async get(id: string): Promise<Book | null> {
      const { data, error } = await supabase.from("books").select(COLUMNS).eq("id", id).maybeSingle();
      if (error) throw error;
      return data ? toBook(data as BookRow) : null;
    },

    /** IDs de Gutenberg que ya están en la biblioteca. */
    async gutenbergIds(): Promise<Map<string, string>> {
      const { data, error } = await supabase
        .from("books")
        .select("id, source_id")
        .eq("source", "gutenberg");
      if (error) throw error;
      return new Map((data as { id: string; source_id: string }[]).map((r) => [r.source_id, r.id]));
    },

    async insert(book: NewBook): Promise<{ id: string } | { duplicate: true }> {
      const { data, error } = await supabase
        .from("books")
        .insert({
          source: book.source,
          source_id: book.sourceId,
          title: book.title,
          authors: book.authors,
          language: book.language,
          cover_url: book.coverUrl,
          subjects: book.subjects,
          status: book.status ?? "por_leer",
          total_pages: book.totalPages ?? null,
        })
        .select("id")
        .single();
      if (error) {
        if (error.code === "23505") return { duplicate: true };
        throw error;
      }
      return { id: data.id as string };
    },

    async setStatus(id: string, status: BookStatus, today: string) {
      const current = await this.get(id);
      if (!current) return;
      const patch: Record<string, unknown> = { status };
      if (status === "leyendo" && !current.startedOn) patch.started_on = today;
      if (status === "terminado") {
        if (!current.startedOn) patch.started_on = today;
        patch.finished_on = today;
      } else {
        patch.finished_on = null;
      }
      const { error } = await supabase.from("books").update(patch).eq("id", id);
      if (error) throw error;
    },

    async remove(id: string) {
      const { error } = await supabase.from("books").delete().eq("id", id);
      if (error) throw error;
    },
  };
}
