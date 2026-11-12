-- Desktop notifications for new contact messages + live inbox updates.
-- Run once in Supabase → SQL Editor, AFTER schema.sql.
-- Replace NOTIFY_SECRET_HERE with the NOTIFY_SECRET value set in Vercel
-- (a ready-to-run copy with it filled in is kept locally in notifications.private.sql, which git ignores).

create extension if not exists pg_net;

-- Browsers where you turned on alerts in #admin
create table if not exists public.push_subscriptions (
  endpoint   text primary key,
  keys       jsonb not null,
  created_at timestamptz not null default now()
);
alter table public.push_subscriptions enable row level security;

drop policy if exists "owner manages subscriptions" on public.push_subscriptions;
create policy "owner manages subscriptions" on public.push_subscriptions
  for all to authenticated
  using ((auth.jwt() ->> 'email') = 'rjpines310@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'rjpines310@gmail.com');

-- On every new message, ask the site's /api/notify function to push it to those browsers
create or replace function public.notify_new_message() returns trigger
language plpgsql security definer set search_path = public as $$
declare subs jsonb;
begin
  select coalesce(jsonb_agg(jsonb_build_object('endpoint', endpoint, 'keys', keys)), '[]'::jsonb) into subs from public.push_subscriptions;
  if jsonb_array_length(subs) > 0 then
    perform net.http_post(
      url     := 'https://rjpines.vercel.app/api/notify',
      body    := jsonb_build_object(
                   'message', jsonb_build_object('name', new.name, 'subject', new.subject, 'message', left(new.message, 200)),
                   'subscriptions', subs),
      headers := jsonb_build_object('Content-Type', 'application/json', 'x-notify-secret', 'NOTIFY_SECRET_HERE')
    );
  end if;
  return new;
end $$;

drop trigger if exists on_new_message on public.messages;
create trigger on_new_message after insert on public.messages
  for each row execute function public.notify_new_message();

-- Live inbox: new messages appear in #admin without refreshing (still limited by the policies above)
do $$ begin
  alter publication supabase_realtime add table public.messages;
exception when duplicate_object then null; end $$;

notify pgrst, 'reload schema';
