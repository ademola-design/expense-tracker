-- ============================================================
-- Expense Tracker — Supabase schema
-- Run this in the Supabase dashboard: SQL Editor -> New query -> Run
-- ============================================================

create table if not exists public.expenses (
  id          uuid primary key default gen_random_uuid(),
  description text not null check (length(trim(description)) > 0),
  category    text not null check (
                category in (
                  'Food',
                  'Transport',
                  'Entertainment',
                  'Utilities',
                  'Education',
                  'Shopping',
                  'Health',
                  'Others'
                )
              ),
  price       numeric(12, 2) not null check (price > 0),
  date        date not null default current_date,
  created_at  timestamptz not null default now()
);

-- Indexes for the filters the UI runs (date range, category, newest first)
create index if not exists expenses_date_idx       on public.expenses (date desc);
create index if not exists expenses_category_idx   on public.expenses (category);
create index if not exists expenses_created_at_idx on public.expenses (created_at desc);

-- ============================================================
-- Row Level Security
-- The app has no login yet, so it talks to Supabase as the
-- anonymous role. These policies open the table to `anon`.
-- NOTE: this means anyone with the publishable key can read and
-- write this table. Fine for a personal/demo project; see the
-- "adding auth later" block at the bottom before going public.
-- ============================================================

alter table public.expenses enable row level security;

drop policy if exists "anon can read expenses"   on public.expenses;
drop policy if exists "anon can insert expenses" on public.expenses;
drop policy if exists "anon can update expenses" on public.expenses;
drop policy if exists "anon can delete expenses" on public.expenses;

create policy "anon can read expenses"
  on public.expenses for select
  to anon, authenticated
  using (true);

create policy "anon can insert expenses"
  on public.expenses for insert
  to anon, authenticated
  with check (true);

create policy "anon can update expenses"
  on public.expenses for update
  to anon, authenticated
  using (true)
  with check (true);

create policy "anon can delete expenses"
  on public.expenses for delete
  to anon, authenticated
  using (true);

-- ============================================================
-- Seed rows (the old src/data.js contents) — optional
-- ============================================================

insert into public.expenses (description, category, price, date) values
  ('Groceries', 'Food',          1200, '2026-02-17'),
  ('Petrol',    'Transport',      800, '2026-04-21'),
  ('Movie',     'Entertainment',  600, '2026-06-05');

-- ============================================================
-- Adding auth later (do NOT run now — for reference)
-- ============================================================
--
-- alter table public.expenses
--   add column user_id uuid not null default auth.uid()
--   references auth.users (id) on delete cascade;
--
-- create index expenses_user_id_idx on public.expenses (user_id);
--
-- -- then replace the four policies above with owner-scoped ones:
-- drop policy "anon can read expenses"   on public.expenses;
-- drop policy "anon can insert expenses" on public.expenses;
-- drop policy "anon can update expenses" on public.expenses;
-- drop policy "anon can delete expenses" on public.expenses;
--
-- create policy "owners manage their expenses"
--   on public.expenses for all
--   to authenticated
--   using (user_id = auth.uid())
--   with check (user_id = auth.uid());
