-- How both sides agree that a workout took place, and how one-on-one coaching is asked for.
--   In person (a class, a pass, a membership, a course): the customer has a code, shown as a barcode to be scanned, with its
--   digits below in case the camera does not work. The business never sees the code in the app, so only someone who
--   met the customer can have it. Whatever has more than one visit gets a new code after each.
--   Online: the digits only, which the customer says or sends to the coach after each session. Online coaching is also
--   confirmed by the coach every month with one button, and the customer is told.
--   One-on-one: nobody picks an hour. The customer sends a request with a few words, and the coach has 24 hours to answer;
--   for a single session the coach's answer sets the time. Before the first training with a coach there is always an
--   intro call: a booking of kind 'intro', at the price the coach set (businesses.facts 'intro.price', in shekels). Classes keep their hours and the 30 minutes of 010.
-- Needs 010 to 015. The function "bookings" must be deployed after this.

-- As they were when it was booked: how many visits, over how many months, and where. note: what a customer wrote to a coach.
alter table public.bookings add column sessions int, add column months int,
  add column mode text not null default 'place' check (mode in ('place', 'online', 'both')),
  add column personal boolean not null default false,
  add column note text check (char_length(note) <= 300);
update public.bookings b set sessions = l.sessions, months = l.months from public.listings l where l.id = b.listing_id and b.kind <> 'session';
update public.bookings b set mode = l.mode from public.listings l where l.id = b.listing_id;

create table public.checkins (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings on delete cascade,
  code text,      -- the code that was given, or
  month_no int check (month_no > 0), -- the month of online coaching that was confirmed; 1 starts when the booking was approved
  created_at timestamptz not null default now(),
  created_by uuid references auth.users on delete set null,
  check ((code is null) <> (month_no is null)),
  unique (booking_id, month_no)
);
create index checkins_booking_id_idx on public.checkins (booking_id, created_at desc);
create index checkins_created_by_idx on public.checkins (created_by);
alter table public.checkins enable row level security; -- reached only through the functions below
revoke all on public.checkins from anon, authenticated;
grant all on public.checkins to service_role;

-- One-on-one: online coaching, a service for one person, and what a personal trainer or an online service offers without saying for how many.
-- The app has the same rule: oneOnOne in prototype/app.js.
create or replace function public.is_personal(l public.listings) returns boolean
language sql stable security definer set search_path = public as $$
  select l.kind = 'online' or coalesce(l.group_size,
    case when l.mode = 'online' or exists (select 1 from businesses where id = l.business_id and kind = 'pt') then 1 else 2 end) = 1;
$$;

-- The coach's price for the intro call, or null when it is not set yet. 0 is a free call.
create or replace function public.intro_price(p_business uuid) returns int
language sql stable security definer set search_path = public as $$
  select case when jsonb_typeof(facts->'intro.price') = 'number' then round((facts->>'intro.price')::numeric * 100)::int end from businesses where id = p_business;
$$;

-- As in 015, and whoever trains one-on-one has to set the price of the intro call.
create or replace function public.business_missing(p_id uuid) returns text[]
language sql stable security definer set search_path = public as $$
  select array_remove(array[
    case when coalesce(c.phone, '') = '' or cardinality(b.cats) = 0 or cardinality(b.langs) = 0 or b.kind is null then 'details' end,
    case when b.facts->>'place.mode' is distinct from 'online' and (coalesce(b.address, '') = '' or b.lat is null) then 'location' end,
    case when not exists (select 1 from listings l where l.business_id = b.id) then 'services' end,
    case when intro_price(b.id) is null and exists (select 1 from listings l where l.business_id = b.id and is_personal(l)) then 'intro' end,
    case when b.open_hours is null or not exists (select 1 from jsonb_array_elements(b.open_hours) d where d <> 'null') then 'hours' end,
    case when length(coalesce(b.bio, '')) < 20 then 'bio' end,
    case when cardinality(coalesce(b.photos, '{}')) < 3 then 'photos' end,
    case when cardinality(b.niches) = 0 or not b.facts ? 'common.level' then 'special' end,
    case when not b.facts ?& '{ins.biz,ins.client,pol.health,pol.cancel}' then 'cover' end,
    case when not exists (select 1 from partner_declarations d where d.business_id = b.id) then 'declarations' end
  ], null) || papers_missing(b.id, b.kind, b.team)
  from businesses b left join business_contacts c on c.business_id = b.id where b.id = p_id;
$$;

/* ---------- codes ---------- */
-- Six digits that no other open booking of this business has.
create or replace function public.fresh_code(p_business uuid) returns text
language plpgsql volatile security definer set search_path = public as $$
declare v text;
begin
  loop
    v := 'FD-' || lpad((('x' || substr(md5(gen_random_uuid()::text), 1, 7))::bit(28)::int % 1000000)::text, 6, '0');
    exit when not exists (select 1 from bookings where business_id = p_business and code = v and status in ('pending', 'approved'))
      and not exists (select 1 from checkins c join bookings b on b.id = c.booking_id where b.business_id = p_business and c.code = v and c.created_at > now() - interval '7 days');
  end loop;
  return v;
end $$;

create or replace function public.prepare_booking() returns trigger
language plpgsql security definer set search_path = public as $$
declare l listings;
begin
  new.code := fresh_code(new.business_id);
  select * into l from listings where id = new.listing_id;
  new.mode := case when new.kind = 'intro' then 'online' else coalesce(l.mode, 'place') end;
  if new.kind not in ('session', 'intro') then
    new.sessions := l.sessions;
    new.months := l.months;
  end if;
  return new;
end $$;
create trigger bookings_prepare before insert on public.bookings for each row execute function public.prepare_booking();

-- How many months of coaching have begun by then: 1 from the first day, 2 a month later, and so on.
create or replace function public.months_begun(p_from timestamptz, p_at timestamptz) returns int
language sql immutable set search_path = public as $$
  select case when p_from is null or p_at < p_from then 0
    else (extract(year from a) * 12 + extract(month from a))::int + 1 end
  from (select age(p_at at time zone 'Asia/Jerusalem', p_from at time zone 'Asia/Jerusalem') a) x;
$$;

-- The business enters the code. Returns {"error": ...} instead of raising, because raising would also undo the count of wrong codes.
-- p_booking: when they chose the booking first; our staff always do.
create or replace function public.check_in(p_code text, p_booking uuid default null) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  b bookings; v_code text := 'FD-' || regexp_replace(coalesce(p_code, ''), '\D', '', 'g');
  v_me text := 'checkin:' || auth.uid(); v_used int;
begin
  if auth.uid() is null then raise exception 'not_signed_in'; end if;
  perform pg_advisory_xact_lock(hashtext(v_me)); -- one at a time, so guesses cannot be sent all at once
  if exists (select 1 from rate_limits where key = v_me and hits >= 10 and since > now() - interval '10 minutes'
    or key = v_me || ':day' and hits >= 60 and since > now() - interval '1 day') then
    return jsonb_build_object('error', 'too_many_codes');
  end if;
  select x.* into b from bookings x join businesses z on z.id = x.business_id
    where x.code = v_code and x.status = 'approved' and (p_booking is null or x.id = p_booking)
      and (z.owner_id = auth.uid() or p_booking is not null and my_role() is not null)
    order by x.created_at desc limit 1 for update of x;
  if b.id is null then
    -- a code of theirs that was already given
    if exists (select 1 from checkins c join bookings x on x.id = c.booking_id join businesses z on z.id = x.business_id
      where c.code = v_code and (p_booking is null or x.id = p_booking) and (z.owner_id = auth.uid() or p_booking is not null and my_role() is not null)) then
      return jsonb_build_object('error', 'code_used');
    end if;
    perform within_limit(v_me, 10, interval '10 minutes');
    perform within_limit(v_me || ':day', 60, interval '1 day');
    return jsonb_build_object('error', 'bad_code');
  end if;
  select count(*) into v_used from checkins where booking_id = b.id and code is not null;
  if b.kind in ('session', 'intro') then
    if v_used > 0 then return jsonb_build_object('error', 'code_used'); end if;
    if now() < b.starts_at - interval '2 hours' then return jsonb_build_object('error', 'code_early'); end if;
    if now() > b.starts_at + make_interval(mins => coalesce(b.minutes, 60)) + interval '48 hours' then return jsonb_build_object('error', 'code_late'); end if;
  elsif v_used >= b.sessions then
    return jsonb_build_object('error', 'used_up');
  end if;
  insert into checkins (booking_id, code, created_by) values (b.id, b.code, auth.uid());
  if b.kind not in ('session', 'intro') then update bookings set code = fresh_code(business_id) where id = b.id; end if;
  insert into booking_pushes (booking_id, event) values (b.id, 'arrived');
  return jsonb_build_object('booking', b.id);
end $$;

-- Online coaching: confirms the oldest month that began and is not confirmed yet.
create or replace function public.confirm_month(p_booking uuid) returns void
language plpgsql security definer set search_path = public as $$
declare b bookings; v_done int;
begin
  if auth.uid() is null or not exists (select 1 from bookings where id = p_booking and answers_for(business_id)) then raise exception 'not_allowed'; end if;
  select * into b from bookings where id = p_booking and kind = 'online' and status = 'approved' for update;
  if b.id is null then raise exception 'too_late'; end if;
  select count(*) into v_done from checkins where booking_id = b.id and month_no is not null;
  if v_done >= months_begun(b.approved_at, now()) then raise exception 'month_done'; end if;
  insert into checkins (booking_id, month_no, created_by) values (b.id, v_done + 1, auth.uid());
  insert into booking_pushes (booking_id, event) values (b.id, 'month');
end $$;

/* ---------- one-on-one: a request without an hour, and 24 hours to answer ---------- */
-- As in 010, with p_note, and nobody picks the time of a one-on-one session. p_intro: the price of the intro call that the
-- customer agreed to, in agorot. The first request to a coach is always for that call, and the training is asked for after it.
drop function public.request_booking(uuid, timestamptz, uuid);
create function public.request_booking(p_listing uuid, p_starts_at timestamptz, p_gift uuid default null, p_note text default null, p_intro int default null) returns uuid
language plpgsql security definer set search_path = public as $$
declare l listings; g bookings; v_price int; v_local timestamp := p_starts_at at time zone 'Asia/Jerusalem'; v_id uuid;
  v_personal boolean; v_intro int; v_note text := nullif(trim(p_note), '');
begin
  if auth.uid() is null then raise exception 'not_signed_in'; end if;
  if not exists (select 1 from profiles where id = auth.uid() and coalesce(first_name, '') <> '' and deletion_requested_at is null) then
    raise exception 'missing_details';
  end if;
  -- locked, so two people cannot take the last place together
  select x.* into l from listings x join businesses b on b.id = x.business_id where x.id = p_listing and b.published for update of x;
  if l.id is null then raise exception 'not_offered'; end if;
  v_personal := is_personal(l);
  if v_personal and exists (select 1 from bookings where user_id = auth.uid() and business_id = l.business_id and kind = 'intro'
    and (status = 'pending' and expires_at > now() or status = 'approved' and starts_at > now())) then raise exception 'intro_waiting'; end if;
  if v_personal and not exists (select 1 from bookings where user_id = auth.uid() and business_id = l.business_id and kind = 'intro'
    and status = 'approved' and starts_at <= now()) then
    v_intro := intro_price(l.business_id);
    if v_intro is null then raise exception 'no_intro'; end if;
    if p_intro is distinct from v_intro then raise exception 'intro_changed'; end if;
  elsif p_intro is not null then raise exception 'intro_done';
  end if;
  if l.kind <> 'session' or v_personal then
    p_starts_at := null;
    if v_personal and (l.kind = 'session' or v_intro is not null) and v_note is null then raise exception 'missing_note'; end if;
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
  v_price := coalesce(v_intro, l.price_agorot);
  if v_intro is not null then p_gift := null; end if; -- a present is for a training, not for the call
  if p_gift is not null then
    select * into g from bookings where id = p_gift and user_id = auth.uid() for update;
    if g.id is null or not offer_open(g) or g.business_id <> l.business_id or l.kind <> 'session'
      or g.offer = 'free' and l.price_agorot > g.price_agorot then raise exception 'offer_gone'; end if;
    v_price := case g.offer when 'free' then 0 else round(l.price_agorot / 2.0) end;
  end if;
  insert into bookings (user_id, business_id, listing_id, service, kind, minutes, price_agorot, gift, starts_at, personal, note, expires_at)
  values (auth.uid(), l.business_id, l.id, l.name, case when v_intro is null then l.kind else 'intro' end,
    case when v_intro is null then l.minutes else 30 end, v_price, p_gift, p_starts_at, v_personal, case when v_personal then left(v_note, 300) end,
    case when v_personal then now() + interval '24 hours' else least(now() + interval '30 minutes', p_starts_at) end)
  returning id into v_id;
  return v_id;
end $$;

-- As in 010. p_starts_at: when a one-on-one session or an intro call takes place, which the coach decides.
drop function public.answer_booking(uuid, boolean);
create function public.answer_booking(p_id uuid, p_ok boolean, p_starts_at timestamptz default null) returns void
language plpgsql security definer set search_path = public as $$
declare v_timed boolean;
begin
  if auth.uid() is null or not exists (select 1 from bookings where id = p_id and answers_for(business_id)) then raise exception 'not_allowed'; end if;
  select personal and kind in ('session', 'intro') into v_timed from bookings where id = p_id;
  if p_ok and v_timed then
    if p_starts_at is null then raise exception 'need_time'; end if;
    if p_starts_at < now() + interval '10 minutes' then raise exception 'too_soon'; end if;
    if p_starts_at > now() + interval '60 days' then raise exception 'bad_time'; end if;
  end if;
  update bookings set status = case when p_ok then 'approved' else 'declined' end, decided_at = now(), approved_at = case when p_ok then now() end,
    starts_at = case when p_ok and v_timed then p_starts_at else starts_at end
  where id = p_id and status = 'pending' and expires_at > now();
  if not found then raise exception 'too_late'; end if;
end $$;

-- As in 010. The reminder comes after 20 minutes, and for one-on-one after 20 hours.
create or replace function public.tend_bookings() returns void
language sql security definer set search_path = public as $$
  update bookings set status = 'expired', decided_at = now() where status = 'pending' and expires_at <= now();
  with late as (
    update bookings set reminded_at = now()
    where status = 'pending' and reminded_at is null
      and created_at <= now() - case when personal then interval '20 hours' else interval '20 minutes' end returning id
  ) insert into booking_pushes (booking_id, event) select id, 'remind' from late;
$$;

/* ---------- after someone arrived, the session cannot be cancelled ---------- */
create or replace function public.refuse_after_arrival() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.kind in ('session', 'intro') and exists (select 1 from checkins where booking_id = new.id) then raise exception 'arrived'; end if;
  return new;
end $$;
create trigger bookings_arrived before update of status on public.bookings for each row
  when (old.status = 'approved' and new.status in ('cancelled', 'withdrawn')) execute function public.refuse_after_arrival();

/* ---------- notifications ---------- */
alter table public.booking_pushes drop constraint booking_pushes_event_check;
alter table public.booking_pushes add constraint booking_pushes_event_check check (event in (
  'request', 'remind', 'approved', 'declined', 'expired', 'cancelled', 'withdrawn', 'arrived', 'month', 'month_due'));

-- As in 010, with the three new events and which month it is about.
create or replace function public.take_booking_push(p_id uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
declare v booking_pushes; b bookings; biz businesses; v_customer boolean; v_done int;
begin
  delete from booking_pushes where id = p_id returning * into v;
  if v.id is null then return null; end if;
  select * into b from bookings where id = v.booking_id;
  -- answered in the meantime
  if v.event in ('request', 'remind') and (b.status <> 'pending' or b.expires_at <= now()) then return null; end if;
  select * into biz from businesses where id = b.business_id;
  select count(*) into v_done from checkins where booking_id = b.id and month_no is not null;
  v_customer := v.event in ('approved', 'declined', 'expired', 'withdrawn', 'arrived', 'month');
  return jsonb_build_object(
    'event', v.event, 'booking', b.id, 'side', case when v_customer then 't' when biz.owner_id is null then 's' else 'p' end,
    'service', b.service, 'starts_at', b.starts_at, 'expires_at', b.expires_at, 'offer', b.offer, 'personal', b.personal, 'intro', b.kind = 'intro', 'business', biz.name,
    'month', case v.event when 'month' then v_done when 'month_due' then v_done + 1 end,
    'customer', (select trim(concat_ws(' ', first_name, last_name)) from profiles where id = b.user_id),
    'phones', (select coalesce(jsonb_agg(jsonb_build_object('token', d.token, 'lang', d.lang)), '[]') from push_devices d
      where d.platform = 'ios' and case when v_customer then d.user_id = b.user_id
        when biz.owner_id is not null then d.user_id = biz.owner_id
        else d.user_id in (select id from profiles where active and staff_role in ('owner', 'admin')) end));
end $$;

-- Once a day: a new month of coaching began since yesterday, and the coach has not confirmed it.
create or replace function public.remind_months() returns void
language sql security definer set search_path = public as $$
  insert into booking_pushes (booking_id, event)
  select b.id, 'month_due' from bookings b
  where b.kind = 'online' and b.status = 'approved'
    and months_begun(b.approved_at, now()) > months_begun(b.approved_at, now() - interval '1 day')
    and months_begun(b.approved_at, now()) > (select count(*) from checkins c where c.booking_id = b.id and c.month_no is not null);
$$;
select cron.schedule('remind-months', '0 8 * * *', 'select public.remind_months()');

/* ---------- lists ---------- */
-- As in 010. The code goes only to the customer. visits: the last ones, newest first.
drop function public.load_bookings(text);
create function public.load_bookings(p_side text) returns table (
  id uuid, business_id uuid, listing_id uuid, business text, address text, city text, lat double precision, lng double precision, photo text, phone text,
  service text, kind text, minutes int, price_agorot int, starts_at timestamptz, status text, code text,
  created_at timestamptz, expires_at timestamptz, customer text, customer_photo text,
  offer text, offer_until timestamptz, offer_open boolean, gift uuid,
  sessions int, months int, approved_at timestamptz, used int, months_done int, months_due int, visits jsonb, mode text, personal boolean, note text
) language sql stable security definer set search_path = public as $$
  select b.id, b.business_id, b.listing_id, z.name, z.address, z.city, z.lat, z.lng, coalesce(l.photo, z.photos[1]), case when p_side = 't' then c.phone end,
    b.service, b.kind, b.minutes, b.price_agorot, b.starts_at,
    case when b.status = 'pending' and b.expires_at <= now() then 'expired' else b.status end,
    case when p_side = 't' and b.status = 'approved' then b.code end, b.created_at, b.expires_at,
    case when p_side <> 't' then trim(concat_ws(' ', u.first_name, u.last_name)) end, case when p_side <> 't' then u.avatar_url end,
    b.offer, b.offer_until, offer_open(b), b.gift,
    b.sessions, b.months, b.approved_at, v.used, v.done,
    case when b.kind = 'online' and b.status = 'approved' then greatest(months_begun(b.approved_at, now()) - v.done, 0) else 0 end, v.list, b.mode, b.personal, b.note
  from bookings b join businesses z on z.id = b.business_id join profiles u on u.id = b.user_id
    left join listings l on l.id = b.listing_id left join business_contacts c on c.business_id = z.id
    cross join lateral (
      select count(*) filter (where month_no is null)::int used, count(month_no)::int done,
        coalesce((select jsonb_agg(jsonb_build_object('at', y.created_at, 'month', y.month_no) order by y.created_at desc)
          from (select * from checkins where booking_id = b.id order by created_at desc limit 12) y), '[]') list
      from checkins k where k.booking_id = b.id) v
  where auth.uid() is not null and case p_side when 't' then b.user_id = auth.uid() when 'p' then z.owner_id = auth.uid()
    when 's' then z.owner_id is null and my_role() is not null else false end
  order by b.created_at desc limit 200;
$$;

revoke execute on function public.fresh_code, public.prepare_booking, public.months_begun, public.check_in, public.confirm_month,
  public.refuse_after_arrival, public.is_personal, public.intro_price, public.business_missing, public.request_booking, public.answer_booking, public.tend_bookings, public.take_booking_push, public.remind_months, public.load_bookings from public, anon, authenticated;
grant execute on function public.check_in, public.confirm_month, public.request_booking, public.answer_booking, public.load_bookings to authenticated;
grant execute on function public.take_booking_push to service_role;
