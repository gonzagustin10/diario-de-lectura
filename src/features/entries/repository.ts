import type { SupabaseClient } from "@supabase/supabase-js";
import type { Entry, EntryFilters } from "./types";

type EntryRow = {
  id: string;
  book_id: string;
  entry_date: string;
  content: string;
  pages_read: number | null;
  tags: string[];
  created_at: string;
  books: { title: string; authors: string[] } | null;
};

const COLUMNS =
  "id, book_id, entry_date, content, pages_read, tags, created_at, books(title, authors)";

function toEntry(row: EntryRow): Entry {
  return {
    id: row.id,
    bookId: row.book_id,
    bookTitle: row.books?.title ?? "Libro eliminado",
    bookAuthors: row.books?.authors ?? [],
    entryDate: row.entry_date,
    content: row.content,
    pagesRead: row.pages_read,
    tags: row.tags,
    createdAt: row.created_at,
  };
}

export type EntryInput = {
  bookId: string;
  entryDate: string;
  content: string;
  pagesRead: number | null;
  tags: string[];
};

export function entriesRepository(supabase: SupabaseClient) {
  return {
    async list(filters: EntryFilters = {}): Promise<Entry[]> {
      let query = supabase
        .from("reading_entries")
        .select(COLUMNS)
        .order("entry_date", { ascending: false })
        .order("created_at", { ascending: false });

      if (filters.bookId) query = query.eq("book_id", filters.bookId);
      if (filters.tag) query = query.contains("tags", [filters.tag]);
      if (filters.from) query = query.gte("entry_date", filters.from);
      if (filters.to) query = query.lte("entry_date", filters.to);
      if (filters.q) {
        query = query.textSearch("search", filters.q, { config: "spanish", type: "websearch" });
      }
      const limit = filters.limit ?? 50;
      const offset = filters.offset ?? 0;
      query = query.range(offset, offset + limit - 1);

      const { data, error } = await query;
      if (error) throw error;
      return (data as unknown as EntryRow[]).map(toEntry);
    },

    async get(id: string): Promise<Entry | null> {
      const { data, error } = await supabase
        .from("reading_entries")
        .select(COLUMNS)
        .eq("id", id)
        .maybeSingle();
      if (error) throw error;
      return data ? toEntry(data as unknown as EntryRow) : null;
    },

    /** Fechas con entradas, para calcular la racha. */
    async recentDates(): Promise<string[]> {
      const { data, error } = await supabase
        .from("reading_entries")
        .select("entry_date")
        .order("entry_date", { ascending: false })
        .limit(800);
      if (error) throw error;
      return (data as { entry_date: string }[]).map((r) => r.entry_date);
    },

    /** Etiquetas usadas, de la más a la menos frecuente. */
    async tagCounts(): Promise<{ tag: string; count: number }[]> {
      const { data, error } = await supabase
        .from("reading_entries")
        .select("tags")
        .not("tags", "eq", "{}")
        .limit(2000);
      if (error) throw error;
      const counts = new Map<string, number>();
      for (const row of data as { tags: string[] }[]) {
        for (const tag of row.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
      return [...counts.entries()]
        .map(([tag, count]) => ({ tag, count }))
        .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, "es"));
    },

    async insert(input: EntryInput) {
      const { error } = await supabase.from("reading_entries").insert({
        book_id: input.bookId,
        entry_date: input.entryDate,
        content: input.content,
        pages_read: input.pagesRead,
        tags: input.tags,
      });
      if (error) throw error;
    },

    async update(id: string, input: Omit<EntryInput, "bookId">) {
      const { error } = await supabase
        .from("reading_entries")
        .update({
          entry_date: input.entryDate,
          content: input.content,
          pages_read: input.pagesRead,
          tags: input.tags,
        })
        .eq("id", id);
      if (error) throw error;
    },

    async remove(id: string) {
      const { error } = await supabase.from("reading_entries").delete().eq("id", id);
      if (error) throw error;
    },
  };
}
