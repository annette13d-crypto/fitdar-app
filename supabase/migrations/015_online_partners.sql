-- A partner who trains people only online has no address to give. Everything else is as in 014.
create or replace function public.business_missing(p_id uuid) returns text[]
language sql stable security definer set search_path = public as $$
  select array_remove(array[
    case when coalesce(c.phone, '') = '' or cardinality(b.cats) = 0 or cardinality(b.langs) = 0 or b.kind is null then 'details' end,
    case when b.facts->>'place.mode' is distinct from 'online' and (coalesce(b.address, '') = '' or b.lat is null) then 'location' end,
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
