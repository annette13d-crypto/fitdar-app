-- The website form is short: services, prices, photos, hours, the team and the questions about the training
-- are filled in by the partner, from the dashboard, after our staff opened a page from the submission.
-- 1. The partner signs in with the Google or Apple account of the email in the submission, and the page is theirs.
-- 2. What was signed on the website is not signed again.

-- When the page first got an account. A page our staff disconnected later does not connect itself again.
alter table public.partner_applications add column claimed_at timestamptz;
update public.partner_applications a set claimed_at = now() from public.businesses b where b.id = a.business_id and b.owner_id is not null;
create or replace function public.application_claimed() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  update partner_applications set claimed_at = now() where business_id = new.id and claimed_at is null;
  return null;
end $$;
create trigger businesses_claimed after update of owner_id on public.businesses
  for each row when (new.owner_id is not null) execute function public.application_claimed();

-- Only an email that Google or Apple vouches for: anyone can type an address when signing up with a password.
create or replace function public.claim_business() returns boolean
language plpgsql security definer set search_path = public as $$
declare v_id uuid;
begin
  if auth.uid() is null or exists (select 1 from businesses where owner_id = auth.uid()) then return false; end if;
  select b.id into v_id from partner_applications a join businesses b on b.id = a.business_id
    where a.status = 'approved' and a.claimed_at is null and b.owner_id is null
      and lower(a.email) in (select lower(i.identity_data->>'email') from auth.identities i
        where i.user_id = auth.uid() and i.provider in ('google', 'apple') and i.identity_data->>'email_verified' = 'true')
    order by a.created_at limit 1 for update of b;
  if v_id is null then return false; end if;
  update businesses set owner_id = auth.uid() where id = v_id;
  return true;
end $$;
revoke execute on function public.application_claimed, public.claim_business from public, anon, authenticated;
grant execute on function public.claim_business to authenticated;

-- The latest signature for a business: in the app, or on the website before the page was opened.
create or replace function public.signature_of(p_id uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(
    (select jsonb_build_object('name', d.signed_name, 'at', d.created_at, 'version', d.version)
      from partner_declarations d where d.business_id = p_id order by d.created_at desc limit 1),
    (select jsonb_build_object('name', a.data->'declarations'->>'name', 'at', a.data->'declarations'->>'at', 'version', a.data->'declarations'->>'version')
      from partner_applications a where a.business_id = p_id and a.data->'declarations'->>'at' is not null order by a.updated_at desc limit 1));
$$;
revoke execute on function public.signature_of from public, anon, authenticated;

create or replace function public.my_business_private() returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('email', c.email, 'owner', c.owner_name, 'reg', c.reg_no, 'signed', signature_of(b.id))
  from businesses b left join business_contacts c on c.business_id = b.id
  where b.owner_id = auth.uid() order by b.created_at limit 1;
$$;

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
    case when signature_of(b.id) is null then 'declarations' end
  ], null) || papers_missing(b.id, b.kind, b.team)
  from businesses b left join business_contacts c on c.business_id = b.id where b.id = p_id;
$$;

-- If 016 (check-in) already ran, its line about the price of the intro call is put back: business_missing was just replaced above.
do $do$
declare v_old text := pg_get_functiondef('public.business_missing(uuid)'::regprocedure); v_new text;
begin
  if to_regprocedure('public.intro_price(uuid)') is null then return; end if;
  if v_old like '%intro_price%' then return; end if;
  v_new := replace(v_old, $$then 'services' end,$$, $$then 'services' end,
    case when intro_price(b.id) is null and exists (select 1 from listings l where l.business_id = b.id and is_personal(l)) then 'intro' end,$$);
  if v_new = v_old then raise exception 'business_missing has changed: add the intro line by hand'; end if;
  execute v_new;
end $do$;
