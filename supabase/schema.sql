-- Run once in the Supabase SQL Editor.
-- One row ("main") holds all synced progress for the single user.
create table if not exists public.progress (
  id         text primary key,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Row Level Security ON with NO policies: the public anon key can read/write nothing.
-- Only the server (SUPABASE_SECRET_KEY, which bypasses RLS) can access this table.
alter table public.progress enable row level security;
