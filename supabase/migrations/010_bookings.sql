-- Bookings. A customer asks, and the business has 20 minutes to answer: a reminder goes out then,
-- and after 30 minutes (or when the workout starts, if that is sooner) the request closes by itself.
-- When a business cancels something it approved, the customer gets everything back, and the business can make up for it
-- with a free or a half-price session.
-- Nothing is charged here. When payments open, the card is charged on approval and never before it.
create extension if not exists pg_net;

create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  business_id uuid not null references public.businesses on delete cascade,
  listing_id uuid references public.listings on delete set null,
  -- As they were when it was booked
  service text not null,
  kind text not null,
  minutes int,
  price_agorot int not null,
  starts_at timestamptz, -- single sessions only
  status text not null default 'pending' check (status in (
    'pending', 'approved', 'declined', 'expired', 'cancelled', -- by the customer
    'withdrawn')), -- approved, and then cancelled by the business
  offer text check (offer in ('free', 'half')), -- what the business gives for withdrawing
  offer_until timestamptz,
  gift uuid references public.bookings on delete set null, -- the withdrawn booking whose offer pays for this one
  code text not null default 'FD-' || lpad(floor(random() * 1000000)::int::text, 6, '0'),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,
  reminded_at timestamptz,
  approved_at timestamptz,
  decided_at timestamptz
);
create index bookings_user_id_idx on public.bookings (user_id, created_at desc);
create index bookings_business_id_idx on public.bookings (business_id, created_at desc);
create index bookings_listing_id_idx on public.bookings (listing_id, starts_at);
create index bookings_gift_idx on public.bookings (gift) where gift is not null;
create index bookings_pending_idx on public.bookings (expires_at) where status = 'pending';

-- One notification waiting to go out. The function "bookings" gets only the id, which nobody can guess, and it works once.
create table public.booking_pushes (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings on delete cascade,
  event text not null check (event in ('request', 'remind', 'approved', 'declined', 'expired', 'cancelled', 'withdrawn')),
  created_at timestamptz not null default now()
);
create index booking_pushes_booking_id_idx on public.booking_pushes (booking_id);

-- Both are reached only through the functions below.
alter table public.bookings enable row level security;
alter table public.booking_pushes enable row level security;
revoke all on public.bookings, public.booking_pushes from anon, authenticated;
grant all on public.bookings, public.booking_pushes to service_role;

/* ---------- who answers ---------- */
-- The owner; our staff can answer too, and they are the only ones for a business without an owner.
create or replace function public.answers_for(p_business uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select my_role() is not null or exists (select 1 from businesses where id = p_business and owner_id = auth.uid());
$$;

-- A business sees the photo of whoever booked with it, and of nobody else.
create or replace function public.booked_with_me(p_user text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from bookings b where b.user_id::text = p_user and b.created_at > now() - interval '90 days' and answers_for(b.business_id));
$$;
create policy "business sees its customers" on storage.objects for select to authenticated
  using (bucket_id = 'avatars' and public.booked_with_me((storage.foldername(name))[1]));

/* ---------- notifications ---------- */
create or replace function public.send_booking_push() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  perform net.http_post(
    url := 'https://rbnjexnzefwlpkawwstj.supabase.co/functions/v1/bookings',
    body := jsonb_build_object('id', new.id)
  );
  return new;
end $$;
create trigger booking_pushes_send after insert on public.booking_pushes for each row execute function public.send_booking_push();

create or replace function public.booking_changed() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    insert into booking_pushes (booking_id, event) values (new.id, 'request');
  elsif new.status <> old.status then
    insert into booking_pushes (booking_id, event) values (new.id, new.status);
  end if;
  return new;
end $$;
create trigger bookings_changed after insert or update on public.bookings for each row execute function public.booking_changed();

-- For the function "bookings" only: takes the notification and says what it is about and which phones get it.
create or replace function public.take_booking_push(p_id uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
declare v booking_pushes; b bookings; biz businesses; v_customer boolean;
begin
  delete from booking_pushes where id = p_id returning * into v;
  if v.id is null then return null; end if;
  select * into b from bookings where id = v.booking_id;
  -- answered in the meantime
  if v.event in ('request', 'remind') and (b.status <> 'pending' or b.expires_at <= now()) then return null; end if;
  select * into biz from businesses where id = b.business_id;
  v_customer := v.event in ('approved', 'declined', 'expired', 'withdrawn');
  return jsonb_build_object(
    'event', v.event, 'booking', b.id, 'side', case when v_customer then 't' when biz.owner_id is null then 's' else 'p' end,
    'service', b.service, 'starts_at', b.starts_at, 'expires_at', b.expires_at, 'offer', b.offer, 'business', biz.name,
    'customer', (select trim(concat_ws(' ', first_name, last_name)) from profiles where id = b.user_id),
    'phones', (select coalesce(jsonb_agg(jsonb_build_object('token', d.token, 'lang', d.lang)), '[]') from push_devices d
      where d.platform = 'ios' and case when v_customer then d.user_id = b.user_id
        when biz.owner_id is not null then d.user_id = biz.owner_id
        else d.user_id in (select id from profiles where active and staff_role in ('owner', 'admin')) end));
end $$;

create or replace function public.tend_bookings() returns void
language sql security definer set search_path = public as $$
  update bookings set status = 'expired', decided_at = now() where status = 'pending' and expires_at <= now();
  with late as (
    update bookings set reminded_at = now()
    where status = 'pending' and reminded_at is null and created_at <= now() - interval '20 minutes' returning id
  ) insert into booking_pushes (booking_id, event) select id, 'remind' from late;
$$;
select cron.schedule('tend-bookings', '* * * * *', 'select public.tend_bookings()');

/* ---------- booking ---------- */
-- An offer is used once. It comes back when that booking did not happen: no answer, declined, withdrawn,
-- or cancelled by the customer while cancelling was still free (8 hours before).
create or replace function public.offer_open(b public.bookings) returns boolean
language sql stable security definer set search_path = public as $$
  select b.status = 'withdrawn' and b.offer is not null and b.offer_until > now() and not exists (
    select 1 from bookings n where n.gift = b.id
      and (n.status = 'approved' or n.status = 'pending' and n.expires_at > now()
        or n.status = 'cancelled' and n.decided_at > n.starts_at - interval '8 hours' and n.approved_at is not null));
$$;

create or replace function public.request_booking(p_listing uuid, p_starts_at timestamptz, p_gift uuid default null) returns uuid
language plpgsql security definer set search_path = public as $$
declare l listings; g bookings; v_price int; v_local timestamp := p_starts_at at time zone 'Asia/Jerusalem'; v_id uuid;
begin
  if auth.uid() is null then raise exception 'not_signed_in'; end if;
  if not exists (select 1 from profiles where id = auth.uid() and coalesce(first_name, '') <> '' and deletion_requested_at is null) then
    raise exception 'missing_details';
  end if;
  -- locked, so two people cannot take the last place together
  select x.* into l from listings x join businesses b on b.id = x.business_id where x.id = p_listing and b.published for update of x;
  if l.id is null then raise exception 'not_offered'; end if;
  if l.kind <> 'session' then
    p_starts_at := null;
  elsif p_starts_at is null or p_starts_at > now() + interval '60 days' then raise exception 'bad_time';
  elsif p_starts_at < now() + interval '10 minutes' then raise exception 'too_soon';
  elsif jsonb_array_length(l.times) > 0 and not exists (
    select 1 from jsonb_array_elements(l.times) t
    where (t->>'day')::int = extract(dow from v_local) and t->>'at' = to_char(v_local, 'HH24:MI') and extract(second from v_local) = 0
  ) then raise exception 'bad_time';
  end if;
  if exists (
    select 1 from bookings where user_id = auth.uid() and listing_id = l.id and starts_at is not distinct from p_starts_at
      and (status = 'pending' and expires_at > now() or status = 'approved' and starts_at is not null)
  ) then raise exception 'already_booked'; end if;
  if (select count(*) from bookings where user_id = auth.uid() and status = 'pending' and expires_at > now()) >= 5 then raise exception 'too_many'; end if;
  -- asking and cancelling over and over would flood the business with notifications
  if (select count(*) from bookings where user_id = auth.uid() and created_at > now() - interval '1 hour') >= 15 then raise exception 'too_many'; end if;
  if p_starts_at is not null and l.group_size is not null and (
    select count(*) from bookings where listing_id = l.id and starts_at = p_starts_at and (status = 'approved' or status = 'pending' and expires_at > now())
  ) >= l.group_size then raise exception 'full'; end if;
  v_price := l.price_agorot;
  if p_gift is not null then
    select * into g from bookings where id = p_gift and user_id = auth.uid() for update;
    if g.id is null or not offer_open(g) or g.business_id <> l.business_id or l.kind <> 'session'
      or g.offer = 'free' and l.price_agorot > g.price_agorot then raise exception 'offer_gone'; end if;
    v_price := case g.offer when 'free' then 0 else round(l.price_agorot / 2.0) end;
  end if;
  insert into bookings (user_id, business_id, listing_id, service, kind, minutes, price_agorot, gift, starts_at, expires_at)
  values (auth.uid(), l.business_id, l.id, l.name, l.kind, l.minutes, v_price, p_gift, p_starts_at, least(now() + interval '30 minutes', p_starts_at))
  returning id into v_id;
  return v_id;
end $$;

create or replace function public.answer_booking(p_id uuid, p_ok boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null or not exists (select 1 from bookings where id = p_id and answers_for(business_id)) then raise exception 'not_allowed'; end if;
  update bookings set status = case when p_ok then 'approved' else 'declined' end, decided_at = now(), approved_at = case when p_ok then now() end
  where id = p_id and status = 'pending' and expires_at > now();
  if not found then raise exception 'too_late'; end if;
end $$;

-- The business cancels what it approved, until it starts. p_offer: 'free', 'half' or null for nothing.
create or replace function public.withdraw_booking(p_id uuid, p_offer text) returns void
language plpgsql security definer set search_path = public as $$
declare v_gift uuid;
begin
  if auth.uid() is null or not exists (select 1 from bookings where id = p_id and answers_for(business_id)) then raise exception 'not_allowed'; end if;
  -- a booking that was itself an offer: that offer comes back instead of a new one
  update bookings set status = 'withdrawn', decided_at = now(),
    offer = case when gift is null then p_offer end, offer_until = case when gift is null and p_offer is not null then now() + interval '60 days' end
  where id = p_id and status = 'approved' and (starts_at is null or starts_at > now()) returning gift into v_gift;
  if not found then raise exception 'too_late'; end if;
  update bookings set offer_until = greatest(offer_until, now() + interval '30 days') where id = v_gift;
end $$;

create or replace function public.cancel_booking(p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  update bookings set status = 'cancelled', decided_at = now()
  where id = p_id and user_id = auth.uid()
    and (status = 'pending' and expires_at > now() or status = 'approved' and (starts_at is null or starts_at > now()));
  if not found then raise exception 'too_late'; end if;
end $$;

-- 't': what I booked, with the phone of the business. 'p': what was booked with me. 's': our staff, businesses without an owner.
create or replace function public.load_bookings(p_side text) returns table (
  id uuid, business_id uuid, listing_id uuid, business text, address text, city text, lat double precision, lng double precision, photo text, phone text,
  service text, kind text, minutes int, price_agorot int, starts_at timestamptz, status text, code text,
  created_at timestamptz, expires_at timestamptz, customer text, customer_photo text,
  offer text, offer_until timestamptz, offer_open boolean, gift uuid
) language sql stable security definer set search_path = public as $$
  select b.id, b.business_id, b.listing_id, z.name, z.address, z.city, z.lat, z.lng, coalesce(l.photo, z.photos[1]), case when p_side = 't' then c.phone end,
    b.service, b.kind, b.minutes, b.price_agorot, b.starts_at,
    case when b.status = 'pending' and b.expires_at <= now() then 'expired' else b.status end,
    case when b.status = 'approved' then b.code end, b.created_at, b.expires_at,
    case when p_side <> 't' then trim(concat_ws(' ', u.first_name, u.last_name)) end, case when p_side <> 't' then u.avatar_url end,
    b.offer, b.offer_until, offer_open(b), b.gift
  from bookings b join businesses z on z.id = b.business_id join profiles u on u.id = b.user_id
    left join listings l on l.id = b.listing_id left join business_contacts c on c.business_id = z.id
  where auth.uid() is not null and case p_side when 't' then b.user_id = auth.uid() when 'p' then z.owner_id = auth.uid()
    when 's' then z.owner_id is null and my_role() is not null else false end
  order by b.created_at desc limit 200;
$$;

/* ---------- phones ---------- */
-- A phone is told about its owner's bookings once the person allowed notifications. News and deals need their own yes.
alter table public.push_devices add column news boolean not null default true;
create or replace function public.register_push(p_token text, p_platform text, p_lang text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  insert into push_devices (token, user_id, platform, lang) values (p_token, auth.uid(), p_platform, p_lang)
  on conflict (token) do update set
    agreed_at = case when push_devices.user_id = excluded.user_id and push_devices.news then push_devices.agreed_at else now() end,
    user_id = excluded.user_id, platform = excluded.platform, lang = excluded.lang, news = true;
end $$;
create or replace function public.register_phone(p_token text, p_platform text, p_lang text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not_signed_in'; end if;
  insert into push_devices (token, user_id, platform, lang, news) values (p_token, auth.uid(), p_platform, p_lang, false)
  on conflict (token) do update set user_id = excluded.user_id, platform = excluded.platform, lang = excluded.lang, news = false;
end $$;

-- As in 009, and open bookings are called off, so the business does not wait for someone who left.
create or replace function public.request_account_deletion() returns timestamptz
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not_signed_in'; end if;
  if exists (select 1 from profiles where id = auth.uid() and staff_role is not null) then raise exception 'staff_account'; end if;
  update bookings set status = 'cancelled', decided_at = now()
    where user_id = auth.uid() and (status = 'pending' or status = 'approved' and starts_at > now());
  update bookings set status = case status when 'pending' then 'declined' else 'withdrawn' end, decided_at = now()
    where business_id in (select id from businesses where owner_id = auth.uid()) and (status = 'pending' or status = 'approved' and starts_at > now());
  update businesses set published = false, submitted_at = null, photos = '{}', logo = null, team = '[]' where owner_id = auth.uid();
  update listings set photo = null where business_id in (select id from businesses where owner_id = auth.uid());
  delete from certificates where business_id in (select id from businesses where owner_id = auth.uid());
  delete from payment_methods where user_id = auth.uid();
  update profiles set deletion_requested_at = now(), avatar_url = null where id = auth.uid();
  return now() + interval '30 days';
end $$;

/* ---------- reviews ---------- */
-- Someone whose booking was cancelled by the business may review it too, and the review says so.
alter table public.reviews add column withdrawn boolean not null default false;
create or replace function public.save_review(p_business uuid, p_stars int, p_body text) returns void
language plpgsql security definer set search_path = public as $$
declare v_owner uuid; v_withdrawn boolean;
begin
  if auth.uid() is null then raise exception 'not_signed_in'; end if;
  if not within_limit('review:' || auth.uid(), 20, interval '1 hour') then raise exception 'too_many'; end if; -- from 011
  select owner_id into v_owner from businesses where id = p_business and published;
  if not found then raise exception 'not_found'; end if;
  if v_owner = auth.uid() then raise exception 'own_business'; end if;
  -- what their latest booking there came to
  v_withdrawn := coalesce((select status = 'withdrawn' from bookings where user_id = auth.uid() and business_id = p_business
    and (status = 'withdrawn' or status = 'approved' and starts_at <= now()) order by coalesce(starts_at, decided_at) desc limit 1), false);
  insert into reviews (business_id, user_id, stars, body, withdrawn) values (p_business, auth.uid(), p_stars, nullif(trim(p_body), ''), v_withdrawn)
  on conflict (business_id, user_id) do update set stars = excluded.stars, body = excluded.body, withdrawn = excluded.withdrawn, created_at = now();
end $$;
drop function public.load_reviews(uuid);
create function public.load_reviews(p_business uuid)
returns table (id uuid, author text, stars int, body text, created_at timestamptz, mine boolean, withdrawn boolean)
language sql stable security definer set search_path = public as $$
  select r.id, case when p.deletion_requested_at is null then nullif(trim(concat_ws(' ', p.first_name, left(p.last_name, 1) || '.')), '') end,
    r.stars, r.body, r.created_at, r.user_id is not distinct from auth.uid(), r.withdrawn
  from reviews r join businesses b on b.id = r.business_id left join profiles p on p.id = r.user_id
  where r.business_id = p_business and (b.published or b.owner_id = auth.uid() or my_role() is not null)
  order by (r.user_id is not distinct from auth.uid()) desc, r.created_at desc limit 100;
$$;

revoke execute on function public.answers_for, public.booked_with_me, public.send_booking_push, public.booking_changed, public.take_booking_push, public.tend_bookings,
  public.request_booking, public.offer_open, public.answer_booking, public.withdraw_booking, public.cancel_booking, public.load_bookings, public.register_phone, public.load_reviews from public, anon, authenticated;
grant execute on function public.booked_with_me, public.request_booking, public.answer_booking, public.withdraw_booking, public.cancel_booking, public.load_bookings, public.register_phone, public.load_reviews to authenticated;
grant execute on function public.take_booking_push to service_role;
