-- Every business sets its own cancellation terms (businesses.facts): pol.cancel, until when it is free, and pol.late, what is
-- charged after that or on a no-show. The terms a customer saw stay with the booking, so a later change does not touch it.
-- Works before and after 016 (check-in).

alter table public.bookings add column terms jsonb;

create or replace function public.keep_terms() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  select jsonb_strip_nulls(jsonb_build_object('pol.cancel', b.facts->'pol.cancel', 'pol.late', b.facts->'pol.late', 'rules', b.house_rules))
    into new.terms from businesses b where b.id = new.business_id;
  return new;
end $$;
create trigger bookings_terms before insert on public.bookings for each row execute function public.keep_terms();

-- Hours before the start until which cancelling is free. Without terms, or without a charge, it is free until the start.
create or replace function public.free_hours(p_terms jsonb) returns int
language sql immutable set search_path = public as $$
  select case when coalesce(p_terms->>'pol.late', 'none') = 'none' then 0
    else case p_terms->>'pol.cancel' when 'h2' then 2 when 'h6' then 6 when 'h12' then 12 when 'h24' then 24 when 'h48' then 48 else 0 end end;
$$;

-- As in 010, with the terms of that booking in place of 8 hours.
create or replace function public.offer_open(b public.bookings) returns boolean
language sql stable security definer set search_path = public as $$
  select b.status = 'withdrawn' and b.offer is not null and b.offer_until > now() and not exists (
    select 1 from bookings n where n.gift = b.id
      and (n.status = 'approved' or n.status = 'pending' and n.expires_at > now()
        or n.status = 'cancelled' and n.decided_at > n.starts_at - make_interval(hours => free_hours(n.terms)) and n.approved_at is not null));
$$;

-- The terms of my own bookings, by booking.
create or replace function public.my_booking_terms() returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_object_agg(id, terms), '{}') from bookings where user_id = auth.uid() and terms is not null and created_at > now() - interval '1 year';
$$;

revoke execute on function public.keep_terms, public.free_hours, public.offer_open, public.my_booking_terms from public, anon, authenticated;
grant execute on function public.my_booking_terms to authenticated;

-- A page is sent for approval only with both answers. One word is added to business_missing as it is now, whichever version that is.
do $do$
declare v_old text := pg_get_functiondef('public.business_missing(uuid)'::regprocedure); v_new text;
begin
  v_new := replace(v_old, 'pol.health,pol.cancel}', 'pol.health,pol.cancel,pol.late}');
  if v_new = v_old then raise exception 'business_missing has changed: add pol.late by hand'; end if;
  execute v_new;
end $do$;
