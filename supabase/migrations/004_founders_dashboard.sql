-- Income log for the founders' dashboard. Entered by hand until payments open in the app.
create table public.sales (
  id uuid primary key default gen_random_uuid(),
  sold_on date not null default current_date,
  business_id uuid references public.businesses on delete set null,
  business_name text not null check (length(business_name) between 1 and 120), -- kept when the business is deleted
  customer text check (length(customer) <= 120),
  item text check (length(item) <= 160),
  kind text not null references public.commission_rates (kind),
  amount_agorot int not null check (amount_agorot > 0),
  commission_agorot int not null check (commission_agorot >= 0 and commission_agorot <= amount_agorot),
  vat_agorot int generated always as (round(commission_agorot * 0.18)::int) stored, -- paid by the business on top of the commission
  collected boolean not null default false,
  note text check (length(note) <= 500),
  created_by uuid default auth.uid() references public.profiles on delete set null,
  created_at timestamptz not null default now()
);
create index sales_sold_on_idx on public.sales (sold_on desc);
create index sales_business_id_idx on public.sales (business_id);
alter table public.sales enable row level security;
create policy "admins manage sales" on public.sales for all to authenticated
  using (public.my_role() in ('owner', 'admin')) with check (public.my_role() in ('owner', 'admin'));
revoke all on public.sales from anon, authenticated;
grant select, insert, update, delete on public.sales to authenticated;

create policy "staff read commission rates" on public.commission_rates for select to authenticated
  using (public.my_role() is not null);
grant select on public.commission_rates to authenticated;
