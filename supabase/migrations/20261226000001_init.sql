-- Diario de lectura: esquema inicial

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table public.books (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  source text not null check (source in ('gutenberg', 'manual')),
  source_id text,
  title text not null check (char_length(title) between 1 and 300),
  authors text[] not null default '{}',
  language text,
  cover_url text,
  subjects text[] not null default '{}',
  status text not null default 'por_leer' check (status in ('por_leer', 'leyendo', 'terminado')),
  total_pages integer check (total_pages is null or total_pages > 0),
  started_on date,
  finished_on date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint books_source_id_required check (source = 'manual' or source_id is not null),
  constraint books_id_user_unique unique (id, user_id)
);

create unique index books_user_source_unique
  on public.books (user_id, source, source_id)
  where source_id is not null;
create index books_user_status_idx on public.books (user_id, status);

create table public.reading_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  book_id uuid not null,
  entry_date date not null default current_date,
  content text not null check (char_length(content) between 1 and 20000),
  pages_read integer check (pages_read is null or pages_read >= 0),
  tags text[] not null default '{}',
  search tsvector generated always as (to_tsvector('spanish', content)) stored,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  -- el libro tiene que ser del mismo usuario
  constraint entries_book_same_user
    foreign key (book_id, user_id) references public.books (id, user_id) on delete cascade
);

create index entries_user_date_idx on public.reading_entries (user_id, entry_date desc);
create index entries_book_idx on public.reading_entries (book_id, entry_date desc);
create index entries_tags_idx on public.reading_entries using gin (tags);
create index entries_search_idx on public.reading_entries using gin (search);

create trigger books_set_updated_at before update on public.books
  for each row execute function public.set_updated_at();
create trigger entries_set_updated_at before update on public.reading_entries
  for each row execute function public.set_updated_at();

alter table public.books enable row level security;
alter table public.reading_entries enable row level security;

create policy "books: ver las propias" on public.books
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "books: crear las propias" on public.books
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "books: editar las propias" on public.books
  for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "books: borrar las propias" on public.books
  for delete to authenticated using ((select auth.uid()) = user_id);

create policy "entries: ver las propias" on public.reading_entries
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "entries: crear las propias" on public.reading_entries
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "entries: editar las propias" on public.reading_entries
  for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "entries: borrar las propias" on public.reading_entries
  for delete to authenticated using ((select auth.uid()) = user_id);

-- Sin acceso anónimo
revoke all on public.books from anon;
revoke all on public.reading_entries from anon;
