-- Contact inbox for the portfolio.
-- Run this once in Supabase: Dashboard → SQL Editor → New query → paste → Run.
-- Before running, the email below (3 places) must match the user you log in with.

create table if not exists public.messages (
  id         uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name       text not null check (char_length(name) between 1 and 100),
  email      text not null check (char_length(email) between 3 and 200),
  subject    text check (char_length(subject) <= 200),
  message    text not null check (char_length(message) between 1 and 5000),
  read       boolean not null default false
);

alter table public.messages enable row level security;

-- Visitors (not logged in) can only send. They can never read, edit or delete.
drop policy if exists "anyone can send a message" on public.messages;
create policy "anyone can send a message" on public.messages
  for insert to anon, authenticated
  with check (read = false);

-- Only your account can read, mark as read, and delete.
drop policy if exists "owner can read" on public.messages;
create policy "owner can read" on public.messages
  for select to authenticated
  using ((auth.jwt() ->> 'email') = 'rjpines310@gmail.com');

drop policy if exists "owner can update" on public.messages;
create policy "owner can update" on public.messages
  for update to authenticated
  using ((auth.jwt() ->> 'email') = 'rjpines310@gmail.com');

drop policy if exists "owner can delete" on public.messages;
create policy "owner can delete" on public.messages
  for delete to authenticated
  using ((auth.jwt() ->> 'email') = 'rjpines310@gmail.com');

-- make the API see the new table right away
notify pgrst, 'reload schema';
