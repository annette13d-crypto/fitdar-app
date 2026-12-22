-- Trainee profiles, partner sign-up, account deletion, saved cards and invoices.

-- People who sign in with a phone number have no email until they fill in their details.
alter table public.profiles
  alter column email drop not null,
  add column first_name text,
  add column last_name text,
  add column city text,
  add column sports text[] not null default '{}',
  add column goals text[] not null default '{}' check (cardinality(goals) <= 3),
  add column bio text check (length(bio) <= 300),
  add column radius_km int check (radius_km between 1 and 100),
  add column deletion_requested_at timestamptz,
  add column friend_code text not null unique default upper(substr(md5(gen_random_uuid()::text), 1, 7)),
  add column invited_by uuid references public.profiles on delete set null;

-- Google sends given_name/family_name; our own sign-up sends nothing until the profile screen.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare r staff_role; m jsonb := coalesce(new.raw_user_meta_data, '{}');
begin
  select staff_role into r from staff_invites where lower(email) = lower(new.email);
  insert into profiles (id, email, full_name, first_name, last_name, phone, avatar_url, staff_role)
  values (new.id, new.email, coalesce(m->>'full_name', ''), m->>'given_name', m->>'family_name', '+' || nullif(new.phone, ''), m->>'picture', r);
  if r is not null then delete from staff_invites where lower(email) = lower(new.email); end if;
  return new;
end $$;

-- Profile photos: private, each person reaches only their own folder.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('avatars', 'avatars', false, 2097152, '{image/jpeg}');
create policy "own avatar" on storage.objects for all to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text)
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);

-- "A friend brings a friend": remembered once, credited when payments open.
create or replace function public.use_friend_code(p_code text) returns boolean
language plpgsql security definer set search_path = public as $$
declare v_friend uuid;
begin
  select id into v_friend from profiles where friend_code = upper(trim(p_code)) and id <> auth.uid();
  if v_friend is null then return false; end if;
  update profiles set invited_by = v_friend where id = auth.uid() and invited_by is null;
  return true;
end $$;

-- A partner's account owns a business. Businesses added by our staff are public at once; partners' own are checked first.
alter table public.businesses
  add column kind text check (kind in ('gym', 'studio', 'pt', 'group', 'center')),
  add column lat double precision check (lat between -90 and 90),
  add column lng double precision check (lng between -180 and 180),
  -- seven days from Sunday, each ["06:00","22:00"] or null when closed
  add column open_hours jsonb check (jsonb_typeof(open_hours) = 'array' and jsonb_array_length(open_hours) = 7),
  add column owner_id uuid references public.profiles on delete set null;
create index businesses_owner_id_idx on public.businesses (owner_id);
create policy "owner reads own business" on public.businesses for select to authenticated using (owner_id = auth.uid());

create or replace function public.save_business(p_id uuid, p jsonb)
returns uuid language plpgsql security definer set search_path = public as $$
declare
  v_id uuid := p_id;
  v_staff boolean := my_role() is not null;
  v_langs text[] := array(select jsonb_array_elements_text(coalesce(p->'langs', '[]')));
begin
  if auth.uid() is null then raise exception 'not_signed_in'; end if;
  if length(trim(coalesce(p->>'name', ''))) not between 1 and 120
     or length(trim(coalesce(p->>'city', ''))) not between 1 and 80
     or length(trim(coalesce(p->>'cat', ''))) not between 1 and 40
     or length(p->>'address') > 160 or length(p->>'bio') > 1000 then
    raise exception 'missing_details';
  end if;
  if not v_staff then
    select id into v_id from businesses where owner_id = auth.uid() order by created_at limit 1;
    if p_id is not null and v_id is distinct from p_id then raise exception 'not_allowed'; end if;
  end if;
  if v_id is null then
    insert into businesses (name, cat, city, created_by, owner_id, published)
    values (trim(p->>'name'), p->>'cat', trim(p->>'city'), auth.uid(), case when not v_staff then auth.uid() end, v_staff)
    returning id into v_id;
  end if;
  update businesses set name = trim(p->>'name'), kind = p->>'kind', cat = p->>'cat', city = trim(p->>'city'),
    address = nullif(trim(p->>'address'), ''), bio = nullif(trim(p->>'bio'), ''), langs = v_langs,
    lat = (p->>'lat')::double precision, lng = (p->>'lng')::double precision,
    open_hours = nullif(p->'open_hours', 'null'), updated_by = auth.uid()
  where id = v_id;
  if not found then raise exception 'not_found'; end if;
  return v_id;
end $$;

-- Saved cards: what the person sees. Card numbers and tokens never reach this table.
create table public.payment_methods (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  brand text not null,
  last4 text not null check (last4 ~ '^[0-9]{4}$'),
  exp_month int not null check (exp_month between 1 and 12),
  exp_year int not null,
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);
create unique index payment_methods_one_default on public.payment_methods (user_id) where is_default;
create index payment_methods_user_id_idx on public.payment_methods (user_id);
alter table public.payment_methods enable row level security;
create policy "own cards read" on public.payment_methods for select to authenticated using (user_id = auth.uid());
create policy "own cards remove" on public.payment_methods for delete to authenticated using (user_id = auth.uid());

create or replace function public.set_default_card(p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from payment_methods where id = p_id and user_id = auth.uid()) then raise exception 'not_found'; end if;
  update payment_methods set is_default = false where user_id = auth.uid() and is_default;
  update payment_methods set is_default = true where id = p_id;
end $$;

-- Invoices outlive the account (7 years by law), so the buyer's details are copied in.
create table public.invoices (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete set null,
  number text not null unique,
  issued_at timestamptz not null default now(),
  seller text not null,
  description text not null,
  amount_agorot int not null,
  card_last4 text,
  status text not null default 'paid' check (status in ('paid', 'refunded')),
  buyer_name text not null,
  buyer_email text,
  pdf_url text,
  created_at timestamptz not null default now()
);
create index invoices_user_id_idx on public.invoices (user_id, issued_at desc);
alter table public.invoices enable row level security;
create policy "own invoices read" on public.invoices for select to authenticated using (user_id = auth.uid());

-- Only the server writes cards and invoices.
revoke all on public.payment_methods, public.invoices from anon, authenticated;
grant select, delete on public.payment_methods to authenticated;
grant select on public.invoices to authenticated;

-- Account deletion: hidden at once, erased after 30 days unless the person signs in and keeps it.
create or replace function public.request_account_deletion() returns timestamptz
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not_signed_in'; end if;
  if exists (select 1 from profiles where id = auth.uid() and staff_role is not null) then raise exception 'staff_account'; end if;
  update businesses set published = false where owner_id = auth.uid();
  delete from payment_methods where user_id = auth.uid();
  update profiles set deletion_requested_at = now(), avatar_url = null where id = auth.uid();
  return now() + interval '30 days';
end $$;

create or replace function public.cancel_account_deletion() returns void
language sql security definer set search_path = public as $$
  update profiles set deletion_requested_at = null where id = auth.uid();
$$;

create or replace function public.purge_deleted_accounts() returns int
language plpgsql security definer set search_path = public as $$
declare v_ids uuid[];
begin
  select array_agg(id) into v_ids from profiles
  where deletion_requested_at < now() - interval '30 days' and staff_role is null;
  if v_ids is null then return 0; end if;
  delete from business_contacts where business_id in (select id from businesses where owner_id = any (v_ids));
  delete from businesses where owner_id = any (v_ids);
  update businesses set created_by = null where created_by = any (v_ids);
  update businesses set updated_by = null where updated_by = any (v_ids);
  delete from auth.users where id = any (v_ids);
  return cardinality(v_ids);
end $$;

revoke execute on function public.save_business, public.use_friend_code, public.set_default_card, public.request_account_deletion,
  public.cancel_account_deletion, public.purge_deleted_accounts from public, anon, authenticated;
grant execute on function public.save_business, public.use_friend_code, public.set_default_card, public.request_account_deletion,
  public.cancel_account_deletion to authenticated;

create extension if not exists pg_cron;
select cron.schedule('purge-deleted-accounts', '17 1 * * *', 'select public.purge_deleted_accounts()');
