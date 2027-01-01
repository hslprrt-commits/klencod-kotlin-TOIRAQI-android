create table public.projects (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null check (char_length(trim(name)) between 1 and 60),
  kind text not null check (char_length(kind) <= 30),
  description text not null check (char_length(trim(description)) between 1 and 2000),
  updated_at timestamptz not null default now()
);
create index on public.projects (owner_id, updated_at desc);
alter table public.projects enable row level security;
revoke all on public.projects from anon;
grant select, insert, update, delete on public.projects to authenticated;
create policy "owner only" on public.projects for all to authenticated
  using ((select auth.uid()) = owner_id) with check ((select auth.uid()) = owner_id);

-- AI rate limit: 10 requests per user per hour
create table public.ai_usage (user_id uuid not null references auth.users(id) on delete cascade, at timestamptz not null default now());
create index on public.ai_usage (user_id, at);
alter table public.ai_usage enable row level security;  -- no policies: only the function can touch it
revoke all on public.ai_usage from anon, authenticated;
create function public.consume_ai_quota() returns boolean
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid();
begin
  if uid is null then return false; end if;
  perform pg_advisory_xact_lock(hashtext(uid::text));
  delete from public.ai_usage where user_id = uid and at < now() - interval '1 hour';
  if (select count(*) from public.ai_usage where user_id = uid) >= 10 then return false; end if;
  insert into public.ai_usage (user_id) values (uid);
  return true;
end $$;
revoke execute on function public.consume_ai_quota() from public, anon;
grant execute on function public.consume_ai_quota() to authenticated;
