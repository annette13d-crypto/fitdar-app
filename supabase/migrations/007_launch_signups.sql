-- People who ask to hear when the app is out, from the sign-up form on the website.
create table public.launch_signups (
  id uuid primary key default gen_random_uuid(),
  phone text not null check (phone ~ '^05[0-9]{8}$'),
  email text not null check (length(email) <= 254 and email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'),
  lang text not null check (lang in ('he', 'ar', 'ru', 'en')),
  agreed_at timestamptz not null default now(), -- when they ticked the terms and the privacy policy
  created_at timestamptz not null default now(),
  unique (email, phone)
);
create index launch_signups_created_at_idx on public.launch_signups (created_at desc);
alter table public.launch_signups enable row level security;
create policy "staff read launch signups" on public.launch_signups for select to authenticated
  using ((select public.my_role()) is not null);
create policy "admins delete launch signups" on public.launch_signups for delete to authenticated
  using ((select public.my_role()) in ('owner', 'admin'));
revoke all on public.launch_signups from anon, authenticated;
grant select, delete on public.launch_signups to authenticated;

-- The website can only add. It gets the same answer for a new person and a known one, so nobody can test who is listed.
create function public.join_launch(p_phone text, p_email text, p_lang text, p_agreed boolean) returns void
language plpgsql security definer set search_path = '' as $$
declare
  v_phone text := regexp_replace(regexp_replace(coalesce(p_phone, ''), '[^0-9]', '', 'g'), '^(00)?97[02]0?', '0');
begin
  if p_agreed is not true then raise exception 'terms_not_accepted' using errcode = '22023'; end if;
  if (select count(*) from public.launch_signups where created_at > now() - interval '1 minute') >= 100 then
    raise exception 'busy' using errcode = '53400'; -- a flood, not people
  end if;
  insert into public.launch_signups (phone, email, lang) values (v_phone, lower(btrim(p_email)), p_lang)
  on conflict (email, phone) do nothing;
end $$;
revoke all on function public.join_launch(text, text, text, boolean) from public, anon, authenticated;
grant execute on function public.join_launch(text, text, text, boolean) to anon, authenticated;
