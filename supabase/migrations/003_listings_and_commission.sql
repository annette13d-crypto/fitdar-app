-- What businesses sell (classes, passes, memberships, courses, online programs) and Fitdar's commission on it.

create table public.listings (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses on delete cascade,
  kind text not null check (kind in ('session', 'pass', 'membership', 'course', 'online')),
  name text not null check (length(name) between 1 and 120),
  price_agorot int not null check (price_agorot > 0),
  sessions int check (sessions > 0),
  months int check (months > 0),
  group_size int check (group_size > 0),
  trial_agorot int check (trial_agorot > 0),   -- a single paid trial, courses only
  minutes int check (minutes between 5 and 600),
  times jsonb not null default '[]' check (jsonb_typeof(times) = 'array'), -- weekly: [{"day":0,"at":"18:00"}], 0 is Sunday
  platform text check (length(platform) <= 60), -- online programs, e.g. TrainingPeaks
  created_at timestamptz not null default now(),
  check (kind = 'course' or trial_agorot is null),
  check (kind <> 'course' or (sessions is not null and months is not null))
);
create index listings_business_id_idx on public.listings (business_id);
alter table public.listings enable row level security;
create policy "owner manages own listings" on public.listings for all to authenticated
  using (exists (select 1 from public.businesses b where b.id = business_id and b.owner_id = auth.uid()))
  with check (exists (select 1 from public.businesses b where b.id = business_id and b.owner_id = auth.uid()));
create policy "public reads published listings" on public.listings for select
  using (exists (select 1 from public.businesses b where b.id = business_id and b.published));
create policy "staff manage listings" on public.listings for all to authenticated
  using (public.my_role() is not null) with check (public.my_role() is not null);

-- Commission in percent of the price, before VAT. min/max in agorot; null means no limit.
create table public.commission_rates (
  kind text primary key,
  percent numeric(5, 2) not null check (percent between 0 and 100),
  min_agorot int,
  max_agorot int
);
insert into public.commission_rates (kind, percent, max_agorot) values
  ('session', 20, 25000), ('pass', 20, 25000), ('membership', 20, 25000),
  ('course', 12, null), ('online', 12, null);
alter table public.commission_rates enable row level security;

-- A percentage agreed with one business, for courses above ₪600 a month.
create table public.commission_agreements (
  listing_id uuid primary key references public.listings on delete cascade,
  percent numeric(5, 2) not null check (percent between 0 and 100),
  note text,
  agreed_at timestamptz not null default now()
);
alter table public.commission_agreements enable row level security;
revoke all on public.commission_rates, public.commission_agreements from anon, authenticated;

-- The one place that works out the split. Store its result, rule included, with each transaction.
-- 18% VAT is added to the commission only, and the business pays it.
create or replace function public.commission_for(p_listing uuid, p_amount_agorot int)
returns table (percent numeric, commission_agorot int, vat_agorot int, business_agorot int, rule text)
language sql stable set search_path = public as $$
  with terms as (
    select coalesce(a.percent, r.percent) as pct,
           case when a.percent is null then r.min_agorot end as lo,
           case when a.percent is null then r.max_agorot end as hi,
           l.kind || case when a.percent is null then '' else ':agreed' end as why
    from listings l join commission_rates r on r.kind = l.kind
    left join commission_agreements a on a.listing_id = l.id
    where l.id = p_listing
  ), fee as (
    select *, least(p_amount_agorot, coalesce(hi, p_amount_agorot),
                    greatest(coalesce(lo, 0), round(p_amount_agorot * pct / 100)))::int as c from terms
  )
  select pct, c, round(c * 0.18)::int, p_amount_agorot - c - round(c * 0.18)::int, why from fee;
$$;
revoke execute on function public.commission_for from public, anon, authenticated;
