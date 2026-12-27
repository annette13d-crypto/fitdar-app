/* The 3 months without commission start when the app is in the App Store and the page is live, whichever is later.
   Until the founders press the launch button nobody pays a commission and no end date is saved. */
create table public.app_launch (
  only_row boolean primary key default true check (only_row),
  launched_at timestamptz
);
insert into public.app_launch default values;
alter table public.app_launch enable row level security;
revoke all on public.app_launch from anon, authenticated;
grant select on public.app_launch to authenticated;
create policy "staff read launch" on public.app_launch for select to authenticated using (my_role() is not null);

create or replace function public.app_is_out() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select launched_at <= now() from app_launch), false);
$$;
revoke execute on function public.app_is_out from public, anon;
grant execute on function public.app_is_out to authenticated, service_role;

create or replace function public.start_free_months() returns trigger
language plpgsql set search_path = public as $$
begin
  if app_is_out() then new.free_until := now() + interval '3 months'; end if;
  return new;
end $$;

/* Pages that are already live have not started counting. */
update public.businesses set free_until = null where free_until is not null;

/* Pressed once, by a founder, on the day the app is in the App Store. */
create or replace function public.launch_app() returns timestamptz
language plpgsql security definer set search_path = public as $$
declare v_at timestamptz;
begin
  if my_role() is distinct from 'owner' then raise exception 'not_allowed'; end if;
  update app_launch set launched_at = now() where launched_at is null returning launched_at into v_at;
  if v_at is null then raise exception 'already_launched'; end if;
  update businesses set free_until = v_at + interval '3 months' where published;
  return v_at;
end $$;
revoke execute on function public.launch_app from public, anon;
grant execute on function public.launch_app to authenticated;

create or replace function public.commission_for(p_listing uuid, p_amount_agorot int)
returns table (percent numeric, commission_agorot int, vat_agorot int, business_agorot int, rule text)
language sql stable set search_path = public as $$
  with terms as (
    select case when b.nonprofit or w.free then 0 else coalesce(a.percent, r.percent) end as pct,
           case when a.percent is null and not (b.nonprofit or w.free) then r.min_agorot end as lo,
           case when a.percent is null then r.max_agorot end as hi,
           l.kind || case when b.nonprofit then ':nonprofit' when w.free then ':free_months' when a.percent is null then '' else ':agreed' end as why
    from listings l join commission_rates r on r.kind = l.kind
    join businesses b on b.id = l.business_id
    cross join lateral (select not app_is_out() or coalesce(b.free_until > now(), false) as free) w
    left join commission_agreements a on a.listing_id = l.id
    where l.id = p_listing
  ), fee as (
    select *, least(p_amount_agorot, coalesce(hi, p_amount_agorot),
                    greatest(coalesce(lo, 0), round(p_amount_agorot * pct / 100)))::int as c from terms
  )
  select pct, c, round(c * 0.18)::int, p_amount_agorot - c - round(c * 0.18)::int, why from fee;
$$;
