-- The people a business works with: photo, name, role and a few words. Shown on its page, in this order.
create or replace function public.is_team(p_team jsonb) returns boolean
language sql immutable set search_path = public as $$
  select jsonb_typeof(p_team) = 'array' and jsonb_array_length(p_team) <= 20 and not exists (
    select 1 from jsonb_array_elements(p_team) m
    where jsonb_typeof(m) <> 'object'
      or length(trim(coalesce(m->>'name', ''))) not between 1 and 80
      or length(trim(coalesce(m->>'role', ''))) not between 1 and 80
      or length(coalesce(m->>'about', '')) > 300
      or not coalesce(is_photo_url(m->>'photo'), true)
      or m - '{name,role,about,photo}'::text[] <> '{}'
  );
$$;

alter table public.businesses add column team jsonb not null default '[]' check (public.is_team(team));

create or replace function public.set_business_team(p_id uuid, p_team jsonb) returns void
language plpgsql security definer set search_path = public as $$
begin
  update businesses set team = p_team, updated_by = auth.uid() where id = editable_business(p_id);
end $$;
revoke execute on function public.set_business_team from public, anon, authenticated;
grant execute on function public.set_business_team to authenticated;

-- As in 006, and the team comes off the page too.
create or replace function public.request_account_deletion() returns timestamptz
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not_signed_in'; end if;
  if exists (select 1 from profiles where id = auth.uid() and staff_role is not null) then raise exception 'staff_account'; end if;
  update businesses set published = false, submitted_at = null, photos = '{}', logo = null, team = '[]' where owner_id = auth.uid();
  update listings set photo = null where business_id in (select id from businesses where owner_id = auth.uid());
  delete from certificates where business_id in (select id from businesses where owner_id = auth.uid());
  delete from payment_methods where user_id = auth.uid();
  update profiles set deletion_requested_at = now(), avatar_url = null where id = auth.uid();
  return now() + interval '30 days';
end $$;
