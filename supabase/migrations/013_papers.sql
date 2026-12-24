-- Papers. Every coach has a profile with a certificate, and a gym or a sports centre also gives its business papers.
-- Without them a page cannot be sent for approval or published, by anyone. The files are private: only the business and
-- our staff open them, and trainees only a certificate the business chose to show, after we checked it.
-- Needs 009 to 012. The app reads the new columns, so apply this before releasing a version that has them.

/* ---------- private files ---------- */
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('papers', 'papers', false, 10485760, '{image/jpeg,application/pdf}');

/* ---------- certificates, and the papers of a business ----------
   `url` was a public address. Nothing was ever saved there; it stays, empty, for apps from before this. */
alter table public.certificates
  alter column url drop not null,
  add column kind text not null default 'coach' check (kind in ('coach', 'registration', 'licence', 'insurance', 'other')),
  add column member uuid, -- whose it is, by the id in businesses.team; null for a personal trainer's own
  add column path text unique check (path ~ '^[A-Za-z0-9-]+/[A-Za-z0-9-]+\.(jpg|pdf)$' and length(path) <= 200),
  add column shown boolean not null default false,
  add constraint certificates_has_file check (path is not null or url is not null),
  add constraint certificates_coach_only check (kind = 'coach' or (member is null and not shown));

drop policy "public reads checked certificates" on public.certificates;
create policy "trainees read shown certificates" on public.certificates for select to authenticated
  using (kind = 'coach' and shown and verified_at is not null and exists (select 1 from public.businesses b where b.id = business_id and b.published));

-- Security definer: the certificate decides who may open its file, whoever uploaded it.
create or replace function public.can_open_paper(p_path text) returns boolean
language sql stable security definer set search_path = public as $$
  select my_role() is not null or exists (
    select 1 from certificates c join businesses b on b.id = c.business_id
    where c.path = p_path and (b.owner_id = auth.uid() or (c.kind = 'coach' and c.shown and c.verified_at is not null and b.published)));
$$;
create or replace function public.paper_in_use(p_path text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from certificates where path = p_path);
$$;
create policy "own folder of papers, read" on storage.objects for select to authenticated
  using (bucket_id = 'papers' and ((storage.foldername(name))[1] = auth.uid()::text or public.can_open_paper(name)));
create policy "own folder of papers, add" on storage.objects for insert to authenticated
  with check (bucket_id = 'papers' and (storage.foldername(name))[1] = auth.uid()::text and lower(storage.extension(name)) in ('jpg', 'pdf'));
-- A file we rely on cannot be taken away behind our back; the row goes first. No update policy: a file never changes.
create policy "papers no longer used, delete" on storage.objects for delete to authenticated
  using (bucket_id = 'papers' and not public.paper_in_use(name) and ((storage.foldername(name))[1] = auth.uid()::text or public.my_role() is not null));

/* ---------- the team: each person has an id, and is a coach unless said otherwise ---------- */
create or replace function public.is_team(p_team jsonb) returns boolean
language sql immutable set search_path = public as $$
  select jsonb_typeof(p_team) = 'array' and jsonb_array_length(p_team) <= 20 and not exists (
    select 1 from jsonb_array_elements(p_team) m
    where jsonb_typeof(m) <> 'object'
      or length(trim(coalesce(m->>'name', ''))) not between 1 and 80
      or length(trim(coalesce(m->>'role', ''))) not between 1 and 80
      or length(coalesce(m->>'about', '')) > 300
      or not coalesce(is_photo_url(m->>'photo'), true)
      or not coalesce(m->>'id' ~ '^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$', true)
      or jsonb_typeof(coalesce(m->'coach', 'true')) <> 'boolean'
      or m - '{id,name,role,about,photo,coach,checked}'::text[] <> '{}'
  ) and (select count(m->>'id') = count(distinct m->>'id') from jsonb_array_elements(p_team) m);
$$;

-- A personal trainer whose own certificate we checked, also when the certificate itself is not shown.
alter table public.businesses add column certified boolean not null default false;

create or replace function public.business_defaults() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  -- `cat` decides: whoever writes only that one still gets a matching list
  if new.cats is null or new.cats[1] is distinct from new.cat then
    new.cats := array[new.cat] || array_remove(coalesce(new.cats, '{}'), new.cat);
  end if;
  if new.published then new.submitted_at := null; new.review_note := null; end if;
  -- `checked` and `certified` are ours to say, never what was sent
  if is_team(new.team) then
    select coalesce(jsonb_agg(m || jsonb_build_object('id', x.id, 'coach', coalesce(m->'coach', 'true'),
        'checked', exists (select 1 from certificates c where c.business_id = new.id and c.member = x.id and c.verified_at is not null)) order by i), '[]')
      into new.team
      from jsonb_array_elements(new.team) with ordinality t(m, i), lateral (select coalesce((m->>'id')::uuid, gen_random_uuid()) id) x;
  end if;
  new.certified := exists (select 1 from certificates c where c.business_id = new.id and c.kind = 'coach' and c.member is null and c.verified_at is not null);
  return new;
end $$;

create or replace function public.certificate_changed() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  update businesses set team = team where id = coalesce(new.business_id, old.business_id); -- business_defaults counts again
  return null;
end $$;
create trigger certificates_changed after insert or delete or update of verified_at, member, kind on public.certificates
  for each row execute function public.certificate_changed();

/* ---------- what must be there ---------- */
create or replace function public.papers_missing(p_id uuid, p_kind text, p_team jsonb) returns text[]
language sql stable security definer set search_path = public as $$
  select array_remove(array[
    case when p_kind = 'pt' and not exists (select 1 from certificates where business_id = p_id and kind = 'coach' and member is null) then 'certificates' end,
    -- every coach has a certificate, and a studio or a training group has at least one coach
    case when exists (select 1 from jsonb_array_elements(p_team) m where coalesce((m->>'coach')::boolean, true)
                and not exists (select 1 from certificates c where c.business_id = p_id and c.member::text = m->>'id'))
           or p_kind in ('studio', 'group') and not exists (select 1 from jsonb_array_elements(p_team) m where coalesce((m->>'coach')::boolean, true))
         then 'team' end,
    case when p_kind in ('gym', 'center') and (select count(distinct kind) from certificates where business_id = p_id and kind in ('registration', 'licence', 'insurance')) < 3 then 'papers' end
  ], null);
$$;

create or replace function public.business_missing(p_id uuid) returns text[]
language sql stable security definer set search_path = public as $$
  select array_remove(array[
    case when coalesce(c.phone, '') = '' or cardinality(b.cats) = 0 or cardinality(b.langs) = 0 or b.kind is null then 'details' end,
    case when coalesce(b.address, '') = '' or b.lat is null then 'location' end,
    case when not exists (select 1 from listings l where l.business_id = b.id) then 'services' end,
    case when b.open_hours is null or not exists (select 1 from jsonb_array_elements(b.open_hours) d where d <> 'null') then 'hours' end,
    case when length(coalesce(b.bio, '')) < 20 then 'bio' end,
    case when cardinality(coalesce(b.photos, '{}')) < 3 then 'photos' end
  ], null) || papers_missing(b.id, b.kind, b.team)
  from businesses b left join business_contacts c on c.business_id = b.id where b.id = p_id;
$$;

-- On the table itself, so that our own staff and dashboard cannot skip it either. Pages that are already public stay.
create or replace function public.refuse_without_papers() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.kind is null or papers_missing(new.id, new.kind, new.team) <> '{}' then raise exception 'papers_missing'; end if;
  return new;
end $$;
create trigger businesses_need_papers before update on public.businesses
  for each row when (new.published and not old.published) execute function public.refuse_without_papers();
create trigger businesses_start_hidden before insert on public.businesses
  for each row when (new.published) execute function public.refuse_without_papers();

/* ---------- saving ---------- */
-- As in 006, but a business our staff add also starts hidden: its papers can only come after it exists.
create or replace function public.save_business(p_id uuid, p jsonb)
returns uuid language plpgsql security definer set search_path = public as $$
declare
  v_id uuid := p_id;
  v_staff boolean := my_role() is not null;
  v_langs text[] := array(select jsonb_array_elements_text(coalesce(p->'langs', '[]')));
  v_cats text[] := array(select jsonb_array_elements_text(coalesce(p->'cats', '[]')));
  v_before text[];
begin
  if auth.uid() is null then raise exception 'not_signed_in'; end if;
  if length(trim(coalesce(p->>'name', ''))) not between 1 and 120
     or length(trim(coalesce(p->>'city', ''))) not between 1 and 80
     or length(trim(coalesce(p->>'cat', ''))) not between 1 and 40
     or length(p->>'address') > 160 or length(p->>'bio') > 1000 or length(p->>'phone') > 20 then
    raise exception 'missing_details';
  end if;
  if not v_staff then
    select id into v_id from businesses where owner_id = auth.uid() order by created_at limit 1;
    if p_id is not null and v_id is distinct from p_id then raise exception 'not_allowed'; end if;
  end if;
  if v_id is null then
    insert into businesses (name, cat, city, created_by, owner_id, published)
    values (trim(p->>'name'), p->>'cat', trim(p->>'city'), auth.uid(), case when not v_staff then auth.uid() end, false)
    returning id into v_id;
  end if;
  v_before := business_missing(v_id);
  update businesses set name = trim(p->>'name'), kind = p->>'kind', cat = p->>'cat', city = trim(p->>'city'),
    -- an app from before several sports sends only `cat`: the other sports stay
    cats = case when p ? 'cats' then v_cats else cats end,
    address = nullif(trim(p->>'address'), ''), bio = nullif(trim(p->>'bio'), ''), langs = v_langs,
    lat = (p->>'lat')::double precision, lng = (p->>'lng')::double precision,
    open_hours = nullif(p->'open_hours', 'null'), updated_by = auth.uid()
  where id = v_id;
  if not found then raise exception 'not_found'; end if;
  if p ? 'phone' then
    insert into business_contacts (business_id, phone) values (v_id, nullif(trim(p->>'phone'), ''))
    on conflict (business_id) do update set phone = excluded.phone;
  end if;
  perform keep_complete(v_id, v_before);
  return v_id;
end $$;

create or replace function public.set_business_team(p_id uuid, p_team jsonb) returns void
language plpgsql security definer set search_path = public as $$
declare v_before text[] := business_missing(editable_business(p_id)); v_old jsonb;
begin
  select team into v_old from businesses where id = p_id;
  update businesses set team = p_team, updated_by = auth.uid() where id = p_id;
  -- another name may be another person, so we look at the certificate again
  if my_role() is null then
    update certificates c set verified_at = null
      from jsonb_array_elements(v_old) o join jsonb_array_elements(p_team) n on n->>'id' = o->>'id'
      where c.business_id = p_id and c.member::text = o->>'id' and trim(n->>'name') <> trim(o->>'name') and c.verified_at is not null;
  end if;
  delete from certificates c where c.business_id = p_id and c.member is not null
    and not exists (select 1 from jsonb_array_elements(p_team) m where m->>'id' = c.member::text);
  perform keep_complete(p_id, v_before);
end $$;

-- The member may be new: the certificate is saved first, and the team that has them right after.
drop function public.add_certificate(uuid, text, text);
create or replace function public.add_certificate(p_business uuid, p_kind text, p_member uuid, p_name text, p_path text, p_shown boolean) returns uuid
language plpgsql security definer set search_path = public as $$
declare v_id uuid;
begin
  perform editable_business(p_business);
  if split_part(p_path, '/', 1) <> auth.uid()::text then raise exception 'not_allowed'; end if;
  if (select count(*) from certificates where business_id = p_business) >= 100 then raise exception 'too_many_files'; end if;
  insert into certificates (business_id, kind, member, name, path, shown, verified_at)
  values (p_business, p_kind, p_member, trim(p_name), p_path, p_shown, case when my_role() is not null then now() end) returning id into v_id;
  return v_id;
end $$;

create or replace function public.show_certificate(p_id uuid, p_shown boolean) returns void
language plpgsql security definer set search_path = public as $$
declare v_business uuid;
begin
  select business_id into v_business from certificates where id = p_id;
  perform editable_business(v_business);
  update certificates set shown = p_shown where id = p_id;
end $$;

revoke execute on function public.can_open_paper, public.paper_in_use, public.certificate_changed, public.papers_missing,
  public.refuse_without_papers, public.add_certificate, public.show_certificate from public, anon, authenticated;
grant execute on function public.can_open_paper, public.paper_in_use, public.add_certificate, public.show_certificate to authenticated;
