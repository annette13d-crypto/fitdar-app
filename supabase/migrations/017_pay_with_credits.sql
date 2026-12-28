-- Credits when paying: the customer picks credits or the card, and credits only when they cover the whole price.
-- "A friend brings a friend" gives both of them 20 shekels in credits after the first training that was paid through Fitdar.
-- Nothing here happens until payments_open() says true, which is changed together with the connection to Grow:
-- until then customers pay the business directly, and Fitdar has no money to pay it for a session bought with credits.

create or replace function public.payments_open() returns boolean language sql stable set search_path = public as $$ select false $$;

-- 'direct': paid to the business itself.
alter table public.bookings add column pay text not null default 'direct' check (pay in ('direct', 'card', 'credits'));

/* ---------- a request that is paid with credits ---------- */
-- As request_booking, and the credits are put aside in the same step: without enough of them nothing is sent.
create function public.request_with_credits(p_listing uuid, p_starts_at timestamptz, p_gift uuid default null, p_note text default null, p_intro int default null) returns uuid
language plpgsql security definer set search_path = public as $$
declare v_id uuid; b bookings;
begin
  if auth.uid() is null then raise exception 'not_signed_in'; end if;
  if not payments_open() then raise exception 'credits_closed'; end if;
  perform 1 from profiles where id = auth.uid() for update; -- two requests at once cannot use the same credits
  v_id := request_booking(p_listing, p_starts_at, p_gift, p_note, p_intro);
  select * into b from bookings where id = v_id;
  if b.kind = 'online' then raise exception 'credits_monthly'; end if; -- charged every month, so it needs a card
  if b.price_agorot > coalesce((select sum(amount_agorot) from credits where user_id = auth.uid()), 0) then raise exception 'credits_short'; end if;
  if b.price_agorot > 0 then
    insert into credits (user_id, amount_agorot, reason, ref) values (auth.uid(), -b.price_agorot, 'used', 'used:' || v_id);
  end if;
  update bookings set pay = 'credits' where id = v_id;
  return v_id;
end $$;

-- Not approved, or cancelled: the credits come back. A late cancellation by the customer costs what
-- the terms of that booking say, as with a card (free_hours and bookings.terms, 020): all of it, or half.
create function public.return_credits() returns trigger
language plpgsql security definer set search_path = public as $$
declare v_back int := new.price_agorot;
begin
  if new.status = 'cancelled' and old.status = 'approved' and new.starts_at < now() + make_interval(hours => free_hours(new.terms)) then
    v_back := case new.terms->>'pol.late' when 'full' then 0 else new.price_agorot - round(new.price_agorot / 2.0) end;
  end if;
  if v_back > 0 then
    insert into credits (user_id, amount_agorot, reason, ref) values (new.user_id, v_back, 'refund', 'back:' || new.id) on conflict (ref) do nothing;
  end if;
  return new;
end $$;
create trigger bookings_credits after update of status on public.bookings for each row
  when (new.pay = 'credits' and old.status in ('pending', 'approved') and new.status in ('declined', 'expired', 'cancelled', 'withdrawn'))
  execute function public.return_credits();

/* ---------- a friend brings a friend ---------- */
-- Once per invited person. The intro call is not a training yet, and a session paid outside Fitdar does not count.
create function public.credit_friends() returns trigger
language plpgsql security definer set search_path = public as $$
declare v_user uuid; v_friend uuid;
begin
  if not payments_open() then return new; end if;
  select b.user_id, p.invited_by into v_user, v_friend from bookings b join profiles p on p.id = b.user_id
  where b.id = new.booking_id and b.kind <> 'intro' and b.pay <> 'direct' and b.price_agorot > 0;
  if v_friend is null then return new; end if;
  insert into credits (user_id, amount_agorot, reason, ref)
  values (v_user, 2000, 'friend', 'friend:' || v_user), (v_friend, 2000, 'friend', 'inviter:' || v_user) on conflict (ref) do nothing;
  return new;
end $$;
create trigger checkins_friends after insert on public.checkins for each row execute function public.credit_friends();

revoke execute on function public.payments_open, public.request_with_credits, public.return_credits, public.credit_friends from public, anon, authenticated;
grant execute on function public.payments_open, public.request_with_credits to authenticated;
