-- Garmin (direct sign-in) and notifications.
-- Garmin sends new data to our server instead of answering questions, so what it sends has to wait here
-- until the person's phone reads it. Only the "wearables" function touches these tables.
create table public.garmin_links (
  user_id uuid primary key references auth.users on delete cascade,
  garmin_id text not null unique,
  access_token text not null,
  refresh_token text not null,
  expires_at timestamptz not null,
  connected_at timestamptz not null default now()
);
create table public.garmin_workouts (
  garmin_id text not null references public.garmin_links (garmin_id) on delete cascade,
  id text not null,
  type text not null,
  start_at timestamptz not null,
  minutes int not null,
  km numeric,
  heart_rate int,
  primary key (garmin_id, id)
);
create table public.garmin_days (
  garmin_id text not null references public.garmin_links (garmin_id) on delete cascade,
  day date not null,
  sleep_minutes int,
  resting_heart_rate int,
  primary key (garmin_id, day)
);

-- Phones that get notifications. A row exists only after the person switched news and deals on.
create table public.push_devices (
  token text primary key check (length(token) between 32 and 4096),
  user_id uuid not null references auth.users on delete cascade,
  platform text not null check (platform in ('ios', 'android')),
  lang text not null check (lang in ('he', 'ar', 'ru', 'en')),
  agreed_at timestamptz not null default now()
);
create index push_devices_user_id_idx on public.push_devices (user_id);

-- News and deals from Fitdar. Everyone signed in reads them in the app, also without notifications.
-- title and body: {"he": "...", "ar": "...", ...}; a missing language falls back to the first one written.
create table public.announcements (
  id uuid primary key default gen_random_uuid(),
  title jsonb not null check (jsonb_typeof(title) = 'object'),
  body jsonb not null check (jsonb_typeof(body) = 'object'),
  created_by uuid references public.profiles on delete set null,
  created_at timestamptz not null default now(),
  phones int not null default 0
);

alter table public.garmin_links enable row level security;
alter table public.garmin_workouts enable row level security;
alter table public.garmin_days enable row level security;
alter table public.push_devices enable row level security;
alter table public.announcements enable row level security;
revoke all on public.garmin_links, public.garmin_workouts, public.garmin_days, public.push_devices, public.announcements
  from anon, authenticated;
grant all on public.garmin_links, public.garmin_workouts, public.garmin_days, public.push_devices, public.announcements
  to service_role;
grant select (id, title, body, created_at) on public.announcements to authenticated;
create policy "signed in reads news" on public.announcements for select to authenticated using (true);

-- A phone belongs to whoever is signed in on it now.
create or replace function public.register_push(p_token text, p_platform text, p_lang text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  insert into push_devices (token, user_id, platform, lang) values (p_token, auth.uid(), p_platform, p_lang)
  on conflict (token) do update set
    agreed_at = case when push_devices.user_id = excluded.user_id then push_devices.agreed_at else now() end,
    user_id = excluded.user_id, platform = excluded.platform, lang = excluded.lang;
end $$;
create or replace function public.unregister_push(p_token text) returns void
language sql security definer set search_path = public as $$
  delete from push_devices where token = p_token and user_id = auth.uid();
$$;
revoke execute on function public.register_push, public.unregister_push from public, anon, authenticated;
grant execute on function public.register_push, public.unregister_push to authenticated;

-- The app shows four weeks; nothing older is kept.
select cron.schedule('purge-garmin-data', '27 1 * * *', $$
  delete from public.garmin_workouts where start_at < now() - interval '35 days';
  delete from public.garmin_days where day < current_date - 35;
$$);
