-- Star Kabab website er database. Supabase > SQL Editor e puro file paste kore Run korun.
-- Ekadhik bar chalaleo somossa nei, purono data muche na.

create table if not exists public.sk_site (
  id int primary key check (id = 1),
  data jsonb not null
);

create table if not exists public.sk_orders (
  id text primary key,
  created_at timestamptz not null default now(),
  data jsonb not null
);

create table if not exists public.sk_reservations (
  id text primary key,
  created_at timestamptz not null default now(),
  data jsonb not null
);

-- Rate limit er hisab
create table if not exists public.sk_limits (
  id text primary key,
  hits int not null,
  reset_at timestamptz not null
);

create or replace function public.sk_hit(p_id text, p_seconds int)
returns int
language sql
security invoker
set search_path = ''
as $$
  insert into public.sk_limits as l (id, hits, reset_at)
  values (p_id, 1, now() + make_interval(secs => p_seconds))
  on conflict (id) do update set
    hits = case when l.reset_at < now() then 1 else l.hits + 1 end,
    reset_at = case when l.reset_at < now() then excluded.reset_at else l.reset_at end
  returning hits;
$$;

-- Security: browser theke (anon / logged in user) kono access nei.
-- Shudhu website er server secret key diye porte ar likhte pare.
alter table public.sk_site enable row level security;
alter table public.sk_orders enable row level security;
alter table public.sk_reservations enable row level security;
alter table public.sk_limits enable row level security;

revoke all on public.sk_site, public.sk_orders, public.sk_reservations, public.sk_limits from anon, authenticated;
grant select, insert, update on public.sk_site, public.sk_orders, public.sk_reservations, public.sk_limits to service_role;

revoke execute on function public.sk_hit(text, int) from public, anon, authenticated;
grant execute on function public.sk_hit(text, int) to service_role;

-- Admin er upload kora photo (private bucket)
insert into storage.buckets (id, name, public)
values ('sk-uploads', 'sk-uploads', false)
on conflict (id) do nothing;
