-- Partner setup (several sports, photos, certificates, sending for approval), reviews, credits and the new rates.

-- Fitdar's commission: 17% of a purchase, 13% of a course. Online coaching stays at 12%.
update public.commission_rates set percent = 17 where kind in ('session', 'pass', 'membership');
update public.commission_rates set percent = 13 where kind = 'course';

-- A trainee gives an address, or shares the location of the phone instead. The position itself never reaches the server.
alter table public.profiles
  add column address text check (length(address) <= 160),
  add column share_location boolean not null default false;

-- Our own public photo addresses. Nothing else may be shown as a photo or a certificate.
create or replace function public.is_photo_url(p_url text) returns boolean
language sql immutable set search_path = public as $$
  select p_url ~ '^https://rbnjexnzefwlpkawwstj\.supabase\.co/storage/v1/object/public/photos/[A-Za-z0-9/_.-]+$' and length(p_url) <= 400;
$$;

/* ---------- what a business fills in ---------- */
alter table public.businesses
  add column cats text[] not null default '{}' check (cardinality(cats) <= 15), -- every sport; the first is `cat`, which draws the icon
  add column submitted_at timestamptz,  -- sent to us and waiting; null while it is being filled in, and once it is public
  add column review_note text check (length(review_note) <= 500), -- what we asked to fix when we sent it back
  add column logo text check (public.is_photo_url(logo)),
  add column rating numeric(2, 1),
  add column reviews_count int not null default 0;
update public.businesses set cats = array[cat];

create or replace function public.business_defaults() returns trigger
language plpgsql set search_path = public as $$
begin
  -- `cat` decides: whoever writes only that one still gets a matching list
  if new.cats is null or new.cats[1] is distinct from new.cat then
    new.cats := array[new.cat] || array_remove(coalesce(new.cats, '{}'), new.cat);
  end if;
  if new.published then new.submitted_at := null; new.review_note := null; end if;
  return new;
end $$;
create trigger businesses_defaults before insert or update on public.businesses
  for each row execute function public.business_defaults();

alter table public.listings
  add column photo text check (public.is_photo_url(photo)),
  add column mode text not null default 'place' check (mode in ('place', 'online', 'both'));
update public.listings set mode = 'online' where kind = 'online';
create or replace function public.listing_defaults() returns trigger
language plpgsql set search_path = public as $$
begin
  if new.kind = 'online' then new.mode := 'online'; end if;
  return new;
end $$;
create trigger listings_defaults before insert or update on public.listings
  for each row execute function public.listing_defaults();

-- Coaching certificates. Trainees see one only after we checked it.
create table public.certificates (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses on delete cascade,
  name text not null check (length(name) between 1 and 120),
  url text not null check (public.is_photo_url(url)),
  verified_at timestamptz,
  created_at timestamptz not null default now()
);
create index certificates_business_id_idx on public.certificates (business_id);
alter table public.certificates enable row level security;
create policy "public reads checked certificates" on public.certificates for select
  using (verified_at is not null and exists (select 1 from public.businesses b where b.id = business_id and b.published));
create policy "owner reads own certificates" on public.certificates for select to authenticated
  using (exists (select 1 from public.businesses b where b.id = business_id and b.owner_id = auth.uid()));
create policy "staff manage certificates" on public.certificates for all to authenticated
  using (public.my_role() is not null) with check (public.my_role() is not null);
revoke all on public.certificates from anon, authenticated;
grant select on public.certificates to anon;
grant select, insert, update, delete on public.certificates to authenticated;

-- Approving a business approves the certificates that came with it.
create or replace function public.business_published() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  update certificates set verified_at = now() where business_id = new.id and verified_at is null;
  return new;
end $$;
create trigger businesses_published after update on public.businesses
  for each row when (new.published and not old.published) execute function public.business_published();

-- Partners upload to photos/partners/<their id>/ and nowhere else.
create policy "partner reads own photos" on storage.objects for select to authenticated
  using (bucket_id = 'photos' and (storage.foldername(name))[1] = 'partners' and (storage.foldername(name))[2] = auth.uid()::text);
create policy "partner uploads own photos" on storage.objects for insert to authenticated
  with check (bucket_id = 'photos' and (storage.foldername(name))[1] = 'partners' and (storage.foldername(name))[2] = auth.uid()::text
    and lower(storage.extension(name)) = 'jpg');
create policy "partner deletes own photos" on storage.objects for delete to authenticated
  using (bucket_id = 'photos' and (storage.foldername(name))[1] = 'partners' and (storage.foldername(name))[2] = auth.uid()::text);
update storage.buckets set file_size_limit = 10485760, allowed_mime_types = '{image/jpeg,image/png,image/webp}' where id = 'photos';

/* ---------- the checklist: nothing is sent before it is complete ---------- */
create or replace function public.business_missing(p_id uuid) returns text[]
language sql stable security definer set search_path = public as $$
  select array_remove(array[
    case when coalesce(c.phone, '') = '' or cardinality(b.cats) = 0 or cardinality(b.langs) = 0 or b.kind is null then 'details' end,
    case when coalesce(b.address, '') = '' or b.lat is null then 'location' end,
    case when not exists (select 1 from listings l where l.business_id = b.id) then 'services' end,
    case when b.open_hours is null or not exists (select 1 from jsonb_array_elements(b.open_hours) d where d <> 'null') then 'hours' end,
    case when length(coalesce(b.bio, '')) < 20 then 'bio' end,
    case when cardinality(coalesce(b.photos, '{}')) < 3 then 'photos' end,
    case when b.kind = 'pt' and not exists (select 1 from certificates x where x.business_id = b.id) then 'certificates' end
  ], null)
  from businesses b left join business_contacts c on c.business_id = b.id where b.id = p_id;
$$;

-- The caller's business, or for staff any business; raises when it is someone else's.
create or replace function public.editable_business(p_id uuid) returns uuid
language plpgsql stable security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not_signed_in'; end if;
  if not exists (select 1 from businesses where id = p_id and (owner_id = auth.uid() or my_role() is not null)) then
    raise exception 'not_allowed';
  end if;
  return p_id;
end $$;

-- Once a business is public or waiting, its owner can change it but not empty it. Before that anything goes.
create or replace function public.keep_complete(p_id uuid, p_before text[]) returns void
language plpgsql security definer set search_path = public as $$
begin
  if my_role() is null and exists (select 1 from businesses where id = p_id and (published or submitted_at is not null))
     and not (business_missing(p_id) <@ p_before) then
    raise exception 'incomplete';
  end if;
end $$;

create or replace function public.save_business(p_id uuid, p jsonb)
returns uuid language plpgsql security definer set search_path = public as $$
declare
  v_id uuid := p_id;
  v_staff boolean := my_role() is not null;
  v_langs text[] := array(select jsonb_array_elements_text(coalesce(p->'langs', '[]')));
  v_cats text[] := array(select jsonb_array_elements_text(coalesce(p->'cats', '[]')));
  v_before text[];
begin
  if auth.uid() is null then raise exception 'not_signed_in'; end if;
  if length(trim(coalesce(p->>'name', ''))) not between 1 and 120
     or length(trim(coalesce(p->>'city', ''))) not between 1 and 80
     or length(trim(coalesce(p->>'cat', ''))) not between 1 and 40
     or length(p->>'address') > 160 or length(p->>'bio') > 1000 or length(p->>'phone') > 20 then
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
  v_before := business_missing(v_id);
  update businesses set name = trim(p->>'name'), kind = p->>'kind', cat = p->>'cat', city = trim(p->>'city'),
    -- an app from before several sports sends only `cat`: the other sports stay
    cats = case when p ? 'cats' then v_cats else cats end,
    address = nullif(trim(p->>'address'), ''), bio = nullif(trim(p->>'bio'), ''), langs = v_langs,
    lat = (p->>'lat')::double precision, lng = (p->>'lng')::double precision,
    open_hours = nullif(p->'open_hours', 'null'), updated_by = auth.uid()
  where id = v_id;
  if not found then raise exception 'not_found'; end if;
  if p ? 'phone' then
    insert into business_contacts (business_id, phone) values (v_id, nullif(trim(p->>'phone'), ''))
    on conflict (business_id) do update set phone = excluded.phone;
  end if;
  perform keep_complete(v_id, v_before);
  return v_id;
end $$;

create or replace function public.set_business_photos(p_id uuid, p_photos text[]) returns void
language plpgsql security definer set search_path = public as $$
declare v_before text[] := business_missing(editable_business(p_id));
begin
  if cardinality(p_photos) > 6 or exists (select 1 from unnest(p_photos) u where u is null or not is_photo_url(u)) then
    raise exception 'bad_photos';
  end if;
  update businesses set photos = p_photos, updated_by = auth.uid() where id = p_id;
  perform keep_complete(p_id, v_before);
end $$;

create or replace function public.set_business_logo(p_id uuid, p_url text) returns void
language plpgsql security definer set search_path = public as $$
begin
  update businesses set logo = p_url, updated_by = auth.uid() where id = editable_business(p_id);
end $$;

create or replace function public.add_certificate(p_business uuid, p_name text, p_url text) returns uuid
language plpgsql security definer set search_path = public as $$
declare v_id uuid;
begin
  perform editable_business(p_business);
  if (select count(*) from certificates where business_id = p_business) >= 10 then raise exception 'too_many'; end if;
  insert into certificates (business_id, name, url, verified_at)
  values (p_business, trim(p_name), p_url, case when my_role() is not null then now() end) returning id into v_id;
  return v_id;
end $$;

create or replace function public.remove_certificate(p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
declare v_business uuid; v_before text[];
begin
  select business_id into v_business from certificates where id = p_id;
  v_before := business_missing(editable_business(v_business));
  delete from certificates where id = p_id;
  perform keep_complete(v_business, v_before);
end $$;

-- Listings are written directly by their owner, so the last one is protected here.
create or replace function public.keep_one_listing() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if exists (select 1 from businesses where id = old.business_id and owner_id = auth.uid()) then
    perform keep_complete(old.business_id, array_remove(business_missing(old.business_id), 'services'));
  end if;
  return old;
end $$;
create trigger listings_keep_one after delete on public.listings for each row execute function public.keep_one_listing();

-- The phone we call the partner on. business_contacts itself also holds our own notes, so it stays closed to them.
create or replace function public.my_business_phone() returns text
language sql stable security definer set search_path = public as $$
  select c.phone from businesses b join business_contacts c on c.business_id = b.id
  where b.owner_id = auth.uid() order by b.created_at limit 1;
$$;

create or replace function public.submit_business() returns void
language plpgsql security definer set search_path = public as $$
declare v_id uuid;
begin
  select id into v_id from businesses where owner_id = auth.uid() order by created_at limit 1;
  if v_id is null then raise exception 'not_found'; end if;
  if business_missing(v_id) <> '{}' then raise exception 'incomplete'; end if;
  update businesses set submitted_at = coalesce(submitted_at, now()), review_note = null where id = v_id and not published;
end $$;

-- Staff: approve, or send back with a word on what to fix.
create or replace function public.review_business(p_id uuid, p_ok boolean, p_note text default null) returns void
language plpgsql security definer set search_path = public as $$
begin
  if my_role() is null then raise exception 'not_allowed'; end if;
  if p_ok then update businesses set published = true, updated_by = auth.uid() where id = p_id;
  else
    if coalesce(trim(p_note), '') = '' then raise exception 'missing_details'; end if;
    update businesses set published = false, submitted_at = null, review_note = trim(p_note), updated_by = auth.uid() where id = p_id;
  end if;
  if not found then raise exception 'not_found'; end if;
end $$;

/* ---------- reviews ---------- */
create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses on delete cascade,
  user_id uuid references public.profiles on delete set null, -- the review stays, without a name, when the account goes
  stars int not null check (stars between 1 and 5),
  body text check (length(body) <= 600),
  created_at timestamptz not null default now(),
  unique (business_id, user_id)
);
create index reviews_user_id_idx on public.reviews (user_id);
alter table public.reviews enable row level security;
create policy "staff read reviews" on public.reviews for select to authenticated using (public.my_role() is not null);
create policy "staff delete reviews" on public.reviews for delete to authenticated using (public.my_role() is not null);
revoke all on public.reviews from anon, authenticated;
grant select, delete on public.reviews to authenticated; -- staff only, by the policies; everyone else goes through the functions

create or replace function public.count_reviews() returns trigger
language plpgsql security definer set search_path = public as $$
declare v_business uuid := coalesce(new.business_id, old.business_id);
begin
  update businesses b set (rating, reviews_count) =
    (select round(avg(stars), 1), count(*) from reviews r where r.business_id = v_business) where b.id = v_business;
  return null;
end $$;
create trigger reviews_count after insert or update of stars or delete on public.reviews
  for each row execute function public.count_reviews();

create or replace function public.save_review(p_business uuid, p_stars int, p_body text) returns void
language plpgsql security definer set search_path = public as $$
declare v_owner uuid;
begin
  if auth.uid() is null then raise exception 'not_signed_in'; end if;
  select owner_id into v_owner from businesses where id = p_business and published;
  if not found then raise exception 'not_found'; end if;
  if v_owner = auth.uid() then raise exception 'own_business'; end if;
  insert into reviews (business_id, user_id, stars, body) values (p_business, auth.uid(), p_stars, nullif(trim(p_body), ''))
  on conflict (business_id, user_id) do update set stars = excluded.stars, body = excluded.body, created_at = now();
end $$;

create or replace function public.remove_review(p_business uuid) returns void
language sql security definer set search_path = public as $$
  delete from reviews where business_id = p_business and user_id = auth.uid();
$$;

-- First name and an initial, nothing that leads to the person.
create or replace function public.load_reviews(p_business uuid)
returns table (id uuid, author text, stars int, body text, created_at timestamptz, mine boolean)
language sql stable security definer set search_path = public as $$
  select r.id, case when p.deletion_requested_at is null then nullif(trim(concat_ws(' ', p.first_name, left(p.last_name, 1) || '.')), '') end,
    r.stars, r.body, r.created_at, r.user_id is not distinct from auth.uid()
  from reviews r join businesses b on b.id = r.business_id left join profiles p on p.id = r.user_id
  where r.business_id = p_business and (b.published or b.owner_id = auth.uid() or my_role() is not null)
  order by (r.user_id is not distinct from auth.uid()) desc, r.created_at desc limit 100;
$$;

/* ---------- credits: 3% of every purchase comes back to the trainee ---------- */
create table public.credits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  amount_agorot int not null check (amount_agorot <> 0), -- negative when it is used
  reason text not null check (reason in ('purchase', 'refund', 'used', 'friend', 'gift')),
  ref text unique, -- the purchase it belongs to, so that one purchase is never credited twice
  created_at timestamptz not null default now()
);
create index credits_user_id_idx on public.credits (user_id, created_at desc);
alter table public.credits enable row level security;
create policy "own credits read" on public.credits for select to authenticated using (user_id = auth.uid());
revoke all on public.credits from anon, authenticated;
grant select on public.credits to authenticated;

-- Called by the payment server once a purchase is paid. Not available to the apps.
create or replace function public.credit_purchase(p_user uuid, p_amount_agorot int, p_ref text) returns int
language plpgsql security definer set search_path = public as $$
declare v_credit int := round(p_amount_agorot * 0.03);
begin
  if v_credit < 1 then return 0; end if;
  insert into credits (user_id, amount_agorot, reason, ref) values (p_user, v_credit, 'purchase', p_ref) on conflict (ref) do nothing;
  return case when found then v_credit else 0 end;
end $$;

-- What a partner sold through Fitdar, without our own notes.
create or replace function public.my_sales()
returns table (id uuid, sold_on date, item text, kind text, customer text, amount_agorot int, commission_agorot int, vat_agorot int, collected boolean)
language sql stable security definer set search_path = public as $$
  select s.id, s.sold_on, s.item, s.kind, s.customer, s.amount_agorot, s.commission_agorot, s.vat_agorot, s.collected
  from sales s join businesses b on b.id = s.business_id
  where b.owner_id = auth.uid() order by s.sold_on desc, s.created_at desc;
$$;

-- Deleting an account also takes the photos and certificates off the page. The app removes the files.
create or replace function public.request_account_deletion() returns timestamptz
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not_signed_in'; end if;
  if exists (select 1 from profiles where id = auth.uid() and staff_role is not null) then raise exception 'staff_account'; end if;
  update businesses set published = false, submitted_at = null, photos = '{}', logo = null where owner_id = auth.uid();
  update listings set photo = null where business_id in (select id from businesses where owner_id = auth.uid());
  delete from certificates where business_id in (select id from businesses where owner_id = auth.uid());
  delete from payment_methods where user_id = auth.uid();
  update profiles set deletion_requested_at = now(), avatar_url = null where id = auth.uid();
  return now() + interval '30 days';
end $$;

revoke execute on function public.business_defaults, public.listing_defaults, public.business_published, public.business_missing,
  public.editable_business, public.keep_complete, public.keep_one_listing, public.count_reviews, public.credit_purchase,
  public.set_business_photos, public.set_business_logo, public.add_certificate, public.remove_certificate, public.my_business_phone, public.submit_business,
  public.review_business, public.save_review, public.remove_review, public.load_reviews, public.my_sales
  from public, anon, authenticated;
grant execute on function public.set_business_photos, public.set_business_logo, public.add_certificate, public.remove_certificate, public.my_business_phone,
  public.submit_business, public.review_business, public.save_review, public.remove_review, public.load_reviews, public.my_sales
  to authenticated;
