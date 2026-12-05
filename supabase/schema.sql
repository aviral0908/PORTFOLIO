-- ============================================================================
-- Supabase Schema for Dynamic Personal Portfolio
-- Run this SQL once in Supabase Dashboard -> SQL Editor -> New Query -> Run
-- ============================================================================

-- 1. Main portfolio_data table (stores complete portfolio JSON at id = 1 in 'content')
create table if not exists public.portfolio_data (
  id integer primary key,
  content jsonb not null,
  updated_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.portfolio_data enable row level security;

-- Grant table privileges required by PostgREST for anon/authenticated roles
grant usage on schema public to anon, authenticated;
grant select, insert, update on table public.portfolio_data to anon, authenticated;

-- Allow public visitors to read the live portfolio row (id = 1)
drop policy if exists "Public can read portfolio_data" on public.portfolio_data;
create policy "Public can read portfolio_data"
  on public.portfolio_data
  for select
  to anon, authenticated
  using (true);

-- Allow Admin Mode saves via publishable/anon key to insert/update portfolio_data
drop policy if exists "Allow portfolio_data insert" on public.portfolio_data;
create policy "Allow portfolio_data insert"
  on public.portfolio_data
  for insert
  to anon, authenticated
  with check (id = 1);

drop policy if exists "Allow portfolio_data update" on public.portfolio_data;
create policy "Allow portfolio_data update"
  on public.portfolio_data
  for update
  to anon, authenticated
  using (id = 1)
  with check (id = 1);

-- 2. Contact form messages table (optional, for saving visitor inquiries in Supabase)
create table if not exists public.portfolio_messages (
  id text primary key,
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.portfolio_messages enable row level security;

grant select, insert, update, delete on table public.portfolio_messages to anon, authenticated;

drop policy if exists "Anyone can submit contact messages" on public.portfolio_messages;
create policy "Anyone can submit contact messages"
  on public.portfolio_messages
  for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Allow reading and managing messages" on public.portfolio_messages;
create policy "Allow reading and managing messages"
  on public.portfolio_messages
  for all
  to anon, authenticated
  using (true)
  with check (true);

-- 3. Public Storage Bucket 'portfolio-images' for profile photos & project thumbnails
insert into storage.buckets (id, name, public)
values ('portfolio-images', 'portfolio-images', true)
on conflict (id) do update set public = true;

-- Storage Policies for 'portfolio-images'
drop policy if exists "Public read portfolio-images" on storage.objects;
create policy "Public read portfolio-images"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'portfolio-images');

drop policy if exists "Allow upload to portfolio-images" on storage.objects;
create policy "Allow upload to portfolio-images"
  on storage.objects
  for insert
  to anon, authenticated
  with check (bucket_id = 'portfolio-images');

drop policy if exists "Allow update in portfolio-images" on storage.objects;
create policy "Allow update in portfolio-images"
  on storage.objects
  for update
  to anon, authenticated
  using (bucket_id = 'portfolio-images')
  with check (bucket_id = 'portfolio-images');

-- Refresh PostgREST schema cache
notify pgrst, 'reload schema';
