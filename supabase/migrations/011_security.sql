-- Security pass, 2026-12-23. Numbered after 009 and 010, but does not need them.

/* ---------- opening hours and weekly times: only real times ----------
   They were stored as sent and printed on the page as they were, so a business could have put code
   there that runs on the phone of everyone who opens its page. */
create or replace function public.is_open_hours(p jsonb) returns boolean
language sql immutable set search_path = public as $$
  select jsonb_typeof(p) = 'array' and jsonb_array_length(p) = 7 and not exists (
    select 1 from jsonb_array_elements(p) d
    where d <> 'null' and not coalesce(jsonb_typeof(d) = 'array' and d::text ~ '^\["([01][0-9]|2[0-3]):[0-5][0-9]", "([01][0-9]|2[0-3]):[0-5][0-9]"\]$', false)
  );
$$;
create or replace function public.is_times(p jsonb) returns boolean
language sql immutable set search_path = public as $$
  select jsonb_typeof(p) = 'array' and jsonb_array_length(p) <= 100 and not exists (
    select 1 from jsonb_array_elements(p) t
    where not coalesce(jsonb_typeof(t) = 'object' and t->>'at' ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'
      and jsonb_typeof(t->'day') = 'number' and t->>'day' ~ '^[0-6]$' and t - '{day,at}'::text[] = '{}', false)
  );
$$;
alter table public.businesses add constraint businesses_open_hours_times check (public.is_open_hours(open_hours));
alter table public.listings add constraint listings_times_real check (public.is_times(times));

-- The limits save_business already has, also for whoever writes straight to the table
alter table public.businesses
  add constraint businesses_text_length check (length(name) <= 120 and length(city) <= 80 and length(cat) <= 40 and length(address) <= 160 and length(bio) <= 1000);
alter table public.profiles
  add constraint profiles_text_length check (length(first_name) <= 80 and length(last_name) <= 80 and length(full_name) <= 200
    and length(phone) <= 30 and length(city) <= 80 and length(avatar_url) <= 2000 and cardinality(sports) <= 30);

/* ---------- a person edits their details, not what the system keeps about them ----------
   Kept quietly rather than refused: the app sends the email along with the other details. */
create or replace function public.guard_profile() returns trigger
language plpgsql set search_path = public as $$
begin
  if current_user in ('authenticated', 'anon') then
    new.id := old.id;
    new.email := coalesce(old.email, new.email);
    new.friend_code := old.friend_code;
    new.invited_by := old.invited_by;
    new.deletion_requested_at := old.deletion_requested_at;
    new.created_at := old.created_at;
    if my_role() is null or my_role() = 'editor' then new.active := old.active; end if;
  end if;
  return new;
end $$;
create trigger profiles_guard before update on public.profiles for each row execute function public.guard_profile();

/* ---------- nobody signed out reaches a table ----------
   The app shows samples until sign-in, and the website only calls join_launch. */
revoke all on all tables in schema public from anon;
alter default privileges for role postgres in schema public revoke all on tables from anon;
revoke truncate, references, trigger on all tables in schema public from authenticated;
revoke execute on function public.my_role(), public.is_photo_url(text), public.touch_updated(), public.guard_profile(),
  public.is_open_hours(jsonb), public.is_times(jsonb) from public, anon;
grant execute on function public.my_role(), public.is_photo_url(text), public.is_open_hours(jsonb), public.is_times(jsonb) to authenticated, service_role;

/* ---------- how often ---------- */
create table public.rate_limits (
  key text primary key,
  since timestamptz not null default now(),
  hits int not null default 1
);
create index rate_limits_since_idx on public.rate_limits (since);
alter table public.rate_limits enable row level security;
revoke all on public.rate_limits from anon, authenticated;
grant all on public.rate_limits to service_role;

/** Counts one more, and says whether it is still within the limit. */
create or replace function public.within_limit(p_key text, p_max int, p_window interval) returns boolean
language plpgsql security definer set search_path = public as $$
declare v_hits int;
begin
  insert into rate_limits as r (key) values (p_key)
  on conflict (key) do update set
    hits = case when r.since < now() - p_window then 1 else r.hits + 1 end,
    since = case when r.since < now() - p_window then now() else r.since end
  returning hits into v_hits;
  return v_hits <= p_max;
end $$;
revoke execute on function public.within_limit from public, anon, authenticated;
grant execute on function public.within_limit to service_role;

-- Where a request came from, scrambled: enough to count, not to know who. Cloudflare sets the first header itself.
create or replace function public.caller_key() returns text
language sql stable set search_path = public as $$
  select md5('fitdar' || coalesce(h->>'cf-connecting-ip', h->>'x-real-ip', h->>'x-forwarded-for', 'unknown'))
  from (select coalesce(nullif(current_setting('request.headers', true), ''), '{}')::jsonb h) x;
$$;
revoke execute on function public.caller_key from public, anon, authenticated;

select cron.schedule('purge-rate-limits', '37 * * * *', $$delete from public.rate_limits where since < now() - interval '1 day'$$);

-- As in 007, and one address can add 20 in ten minutes. Phones on one mobile network can share an address, so not fewer.
create or replace function public.join_launch(p_phone text, p_email text, p_lang text, p_agreed boolean) returns void
language plpgsql security definer set search_path = '' as $$
declare
  v_phone text := regexp_replace(regexp_replace(coalesce(p_phone, ''), '[^0-9]', '', 'g'), '^(00)?97[02]0?', '0');
begin
  if p_agreed is not true then raise exception 'terms_not_accepted' using errcode = '22023'; end if;
  if not public.within_limit('join:' || public.caller_key(), 20, interval '10 minutes')
     or (select count(*) from public.launch_signups where created_at > now() - interval '1 minute') >= 100 then
    raise exception 'busy' using errcode = '53400'; -- a flood, not people
  end if;
  insert into public.launch_signups (phone, email, lang) values (v_phone, lower(btrim(p_email)), p_lang)
  on conflict (email, phone) do nothing;
end $$;

-- As in 002, with a limit so codes cannot be guessed one after the other. A wrong code must still count, so no exception here.
create or replace function public.use_friend_code(p_code text) returns boolean
language plpgsql security definer set search_path = public as $$
declare v_friend uuid;
begin
  if auth.uid() is null or not within_limit('friend:' || auth.uid(), 10, interval '1 hour') then return false; end if;
  select id into v_friend from profiles where friend_code = upper(trim(p_code)) and id <> auth.uid();
  if v_friend is null then return false; end if;
  update profiles set invited_by = v_friend where id = auth.uid() and invited_by is null;
  return true;
end $$;

-- As in 006, with a limit
create or replace function public.save_review(p_business uuid, p_stars int, p_body text) returns void
language plpgsql security definer set search_path = public as $$
declare v_owner uuid;
begin
  if auth.uid() is null then raise exception 'not_signed_in'; end if;
  if not within_limit('review:' || auth.uid(), 20, interval '1 hour') then raise exception 'too_many'; end if;
  select owner_id into v_owner from businesses where id = p_business and published;
  if not found then raise exception 'not_found'; end if;
  if v_owner = auth.uid() then raise exception 'own_business'; end if;
  insert into reviews (business_id, user_id, stars, body) values (p_business, auth.uid(), p_stars, nullif(trim(p_body), ''))
  on conflict (business_id, user_id) do update set stars = excluded.stars, body = excluded.body, created_at = now();
end $$;

-- Two test invitations, left from building the first dashboard, would have made whoever used them an editor
delete from public.staff_invites where email in ('qa-editor@fitdar.test', 'qa-editor2@fitdar.test');
