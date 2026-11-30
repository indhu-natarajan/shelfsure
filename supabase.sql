-- Run this once in Supabase → SQL Editor → New query → Run
create table if not exists public.events (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  type text not null,
  session text,
  chain text,
  data jsonb not null default '{}'::jsonb
);
alter table public.events enable row level security;
-- No public policies: only the server (service key) can write and read.

-- Handy views for the deck:
create or replace view public.shelf_results as
  select data->>'name' as product, data->>'result' as result, count(*) as n
  from public.events where type = 'shelf_result' and data->>'result' is not null
  group by 1,2 order by 1,2;

create or replace view public.searches as
  select data->>'q' as query, count(*) as n
  from public.events where type = 'search' group by 1 order by n desc;
