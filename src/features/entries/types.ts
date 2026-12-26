export type Entry = {
  id: string;
  bookId: string;
  bookTitle: string;
  bookAuthors: string[];
  entryDate: string;
  content: string;
  pagesRead: number | null;
  tags: string[];
  createdAt: string;
};

export type EntryFilters = {
  bookId?: string;
  tag?: string;
  q?: string;
  from?: string;
  to?: string;
  limit?: number;
  offset?: number;
};
