-- Partner sign-up, step by step. What is special about each niche, insurance and house rules, signed declarations,
-- no commission for nonprofits and in everyone's first 3 months, and submissions that arrive from the website.
-- Needs 013. The app reads the new columns, so apply this before releasing a version that has them.

/* ---------- a business: what is special about it ----------
   The ids and their texts are in prototype/partner-form.js. `facts` is what people see on the page:
   {"yoga.style": ["vin", "yin"], "run.meet": "…", "gym.age": 16, "amenities": ["shower"], "ins.client": "incl"} */
create or replace function public.is_facts(p jsonb) returns boolean
language sql immutable set search_path = public as $$
  select jsonb_typeof(p) = 'object' and length(p::text) <= 12000
    and (select count(*) from jsonb_object_keys(p)) <= 150
    and not exists (select 1 from jsonb_each(p) e
      where e.key !~ '^[a-z0-9]{1,20}(\.[a-z0-9]{1,20})?$'
        or not case jsonb_typeof(e.value)
          when 'string' then length(e.value #>> '{}') between 1 and 200
          when 'number' then (e.value #>> '{}')::numeric between 0 and 10000
          when 'array' then jsonb_array_length(e.value) between 1 and 20
            and not exists (select 1 from jsonb_array_elements(e.value) x where jsonb_typeof(x) <> 'string' or x #>> '{}' !~ '^[a-z0-9]{1,20}$')
          else false end);
$$;

alter table public.businesses
  add column niches text[] not null default '{}' check (cardinality(niches) <= 10 and array_to_string(niches, '') ~ '^[a-z0-9]*$'),
  add column facts jsonb not null default '{}' check (public.is_facts(facts)),
  add column house_rules text check (length(house_rules) <= 1500),
  add column nonprofit_claimed boolean not null default false, -- what the business says
  add column nonprofit boolean not null default false;         -- what we checked: no commission

alter table public.business_contacts
  add column email text check (length(email) <= 200),
  add column owner_name text check (length(owner_name) <= 120),
  add column reg_no text check (reg_no ~ '^[0-9]{8,9}$');

alter table public.certificates drop constraint certificates_kind_check,
  add constraint certificates_kind_check check (kind in ('coach', 'registration', 'licence', 'insurance', 'nonprofit', 'other'));

/* Who confirmed what, and when. Rows are only added: a new version of the texts is signed again. */
create table public.partner_declarations (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  signed_by uuid references auth.users (id) on delete set null,
  signed_name text not null check (length(trim(signed_name)) between 2 and 120),
  version text not null check (length(version) between 1 and 20),
  items text[] not null check (cardinality(items) between 1 and 20),
  created_at timestamptz not null default now()
);
create index on public.partner_declarations (business_id);
alter table public.partner_declarations enable row level security;
revoke all on public.partner_declarations from anon, authenticated;
grant select on public.partner_declarations to authenticated;
create policy "owner and staff read declarations" on public.partner_declarations for select to authenticated
  using (my_role() is not null or exists (select 1 from public.businesses b where b.id = business_id and b.owner_id = auth.uid()));

create or replace function public.business_missing(p_id uuid) returns text[]
language sql stable security definer set search_path = public as $$
  select array_remove(array[
    case when coalesce(c.phone, '') = '' or cardinality(b.cats) = 0 or cardinality(b.langs) = 0 or b.kind is null then 'details' end,
    case when coalesce(b.address, '') = '' or b.lat is null then 'location' end,
    case when not exists (select 1 from listings l where l.business_id = b.id) then 'services' end,
    case when b.open_hours is null or not exists (select 1 from jsonb_array_elements(b.open_hours) d where d <> 'null') then 'hours' end,
    case when length(coalesce(b.bio, '')) < 20 then 'bio' end,
    case when cardinality(coalesce(b.photos, '{}')) < 3 then 'photos' end,
    case when cardinality(b.niches) = 0 or not b.facts ? 'common.level' then 'special' end,
    case when not b.facts ?& '{ins.biz,ins.client,pol.health,pol.cancel}' then 'cover' end,
    case when not exists (select 1 from partner_declarations d where d.business_id = b.id) then 'declarations' end
  ], null) || papers_missing(b.id, b.kind, b.team)
  from businesses b left join business_contacts c on c.business_id = b.id where b.id = p_id;
$$;

/* Saves only the parts that are sent. */
create or replace function public.save_business_facts(p_id uuid, p jsonb) returns void
language plpgsql security definer set search_path = public as $$
declare v_before text[] := business_missing(editable_business(p_id));
begin
  update businesses set
    niches = case when p ? 'niches' then array(select jsonb_array_elements_text(p->'niches')) else niches end,
    facts = case when p ? 'facts' then p->'facts' else facts end,
    house_rules = case when p ? 'rules' then nullif(trim(p->>'rules'), '') else house_rules end,
    nonprofit_claimed = coalesce((p->>'nonprofit')::boolean, nonprofit_claimed),
    updated_by = auth.uid()
  where id = p_id;
  if p ?| '{email,owner,reg}' then
    insert into business_contacts as c (business_id, email, owner_name, reg_no)
    values (p_id, nullif(trim(p->>'email'), ''), nullif(trim(p->>'owner'), ''), nullif(p->>'reg', ''))
    on conflict (business_id) do update set
      email = case when p ? 'email' then excluded.email else c.email end,
      owner_name = case when p ? 'owner' then excluded.owner_name else c.owner_name end,
      reg_no = case when p ? 'reg' then excluded.reg_no else c.reg_no end;
  end if;
  perform keep_complete(p_id, v_before);
end $$;

/* As in 006, but the team's profiles and the papers may come after sending. The page still cannot go public without them. */
create or replace function public.submit_business() returns void
language plpgsql security definer set search_path = public as $$
declare v_id uuid;
begin
  select id into v_id from businesses where owner_id = auth.uid() order by created_at limit 1;
  if v_id is null then raise exception 'not_found'; end if;
  if not business_missing(v_id) <@ '{team,papers}' then raise exception 'incomplete'; end if;
  update businesses set submitted_at = coalesce(submitted_at, now()), review_note = null where id = v_id and not published;
end $$;

create or replace function public.sign_declarations(p_id uuid, p_version text, p_items text[], p_name text) returns void
language plpgsql security definer set search_path = public as $$
begin
  -- Only whoever is responsible for the business can sign for it, not our staff.
  if not exists (select 1 from businesses where id = p_id and owner_id = auth.uid()) then raise exception 'not_allowed'; end if;
  if not p_items @> '{true,allowed,licensed,insured,safety,minors,photos}' then raise exception 'missing_details'; end if;
  if not within_limit('sign:' || auth.uid(), 20, '1 day') then raise exception 'too_many'; end if;
  insert into partner_declarations (business_id, signed_by, signed_name, version, items) values (p_id, auth.uid(), trim(p_name), p_version, p_items);
end $$;

/* What we know about one's own business and nobody else sees. */
create or replace function public.my_business_private() returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('email', c.email, 'owner', c.owner_name, 'reg', c.reg_no,
    'signed', (select jsonb_build_object('name', d.signed_name, 'at', d.created_at, 'version', d.version)
               from partner_declarations d where d.business_id = b.id order by d.created_at desc limit 1))
  from businesses b left join business_contacts c on c.business_id = b.id
  where b.owner_id = auth.uid() order by b.created_at limit 1;
$$;

/* ---------- no commission: a nonprofit we checked, and everyone's first 3 months ----------
   The 3 months start when the page first goes public, not while it is being filled in. */
alter table public.businesses add column free_until timestamptz;
update public.businesses set free_until = now() + interval '3 months' where published;
create or replace function public.start_free_months() returns trigger
language plpgsql set search_path = public as $$
begin
  new.free_until := now() + interval '3 months';
  return new;
end $$;
create trigger businesses_free_months before insert or update on public.businesses
  for each row when (new.published and new.free_until is null) execute function public.start_free_months();
revoke execute on function public.start_free_months from public, anon, authenticated;

create or replace function public.commission_for(p_listing uuid, p_amount_agorot int)
returns table (percent numeric, commission_agorot int, vat_agorot int, business_agorot int, rule text)
language sql stable set search_path = public as $$
  with terms as (
    select case when b.nonprofit or b.free_until > now() then 0 else coalesce(a.percent, r.percent) end as pct,
           case when a.percent is null and not (b.nonprofit or coalesce(b.free_until > now(), false)) then r.min_agorot end as lo,
           case when a.percent is null then r.max_agorot end as hi,
           l.kind || case when b.nonprofit then ':nonprofit' when b.free_until > now() then ':free_months' when a.percent is null then '' else ':agreed' end as why
    from listings l join commission_rates r on r.kind = l.kind
    join businesses b on b.id = l.business_id
    left join commission_agreements a on a.listing_id = l.id
    where l.id = p_listing
  ), fee as (
    select *, least(p_amount_agorot, coalesce(hi, p_amount_agorot),
                    greatest(coalesce(lo, 0), round(p_amount_agorot * pct / 100)))::int as c from terms
  )
  select pct, c, round(c * 0.18)::int, p_amount_agorot - c - round(c * 0.18)::int, why from fee;
$$;

/* ---------- submissions from the website ----------
   Written only by the edge function partner-apply. `draft` is a random id the browser made: whoever has it can
   complete the same submission until we take it further. */
create table public.partner_applications (
  id uuid primary key default gen_random_uuid(),
  no int generated always as identity (start with 1001) unique,
  draft uuid not null unique,
  status text not null default 'new' check (status in ('new', 'contacted', 'missing', 'approved', 'declined')),
  lang text not null check (lang in ('he', 'ar', 'ru', 'en')),
  name text not null check (length(name) between 1 and 120),
  kind text not null check (kind in ('gym', 'studio', 'pt', 'group', 'center')),
  contact text not null check (length(contact) between 1 and 120),
  phone text not null check (length(phone) between 9 and 20),
  email text not null check (length(email) between 5 and 200),
  city text not null check (length(city) between 1 and 80),
  data jsonb not null check (jsonb_typeof(data) = 'object' and length(data::text) <= 120000),
  staff_note text check (length(staff_note) <= 2000),
  business_id uuid references public.businesses (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on public.partner_applications (status, created_at desc);
alter table public.partner_applications enable row level security;
revoke all on public.partner_applications from anon, authenticated;
grant select, delete on public.partner_applications to authenticated;
grant update (status, staff_note, business_id) on public.partner_applications to authenticated;
grant all on public.partner_applications to service_role;
create policy "staff read applications" on public.partner_applications for select to authenticated using (my_role() is not null);
create policy "staff update applications" on public.partner_applications for update to authenticated using (my_role() is not null) with check (my_role() is not null);
create policy "admins delete applications" on public.partner_applications for delete to authenticated using (my_role() in ('owner', 'admin'));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('applications', 'applications', false, 10485760, '{image/jpeg,application/pdf}');
create policy "staff read application files" on storage.objects for select to authenticated
  using (bucket_id = 'applications' and public.my_role() is not null);
create policy "admins delete application files" on storage.objects for delete to authenticated
  using (bucket_id = 'applications' and public.my_role() in ('owner', 'admin'));

/* Files of people who started and never sent anything: not ours to keep. */
create or replace function public.stale_application_files() returns setof text
language sql stable security definer set search_path = public as $$
  select o.name from storage.objects o
  where o.bucket_id = 'applications' and o.created_at < now() - interval '30 days'
    and not exists (select 1 from partner_applications a where a.draft::text = split_part(o.name, '/', 1))
  limit 200;
$$;

revoke execute on function public.save_business_facts, public.sign_declarations, public.my_business_private, public.stale_application_files, public.is_facts from public, anon, authenticated;
grant execute on function public.save_business_facts, public.sign_declarations, public.my_business_private, public.is_facts to authenticated;
grant execute on function public.stale_application_files, public.is_facts to service_role;
