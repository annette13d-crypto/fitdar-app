-- One button for a business that is full, on holiday or closed for repairs: it stays in the app, marked as not taking
-- customers, and nobody can book until it opens again. What was already booked or asked for is not touched.
-- Needs 009 to 011. The app reads this column, so apply this before releasing a version that has the button.
alter table public.businesses add column paused boolean not null default false;

create or replace function public.set_business_paused(p_id uuid, p_paused boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
  update businesses set paused = p_paused, updated_by = auth.uid() where id = editable_business(p_id);
end $$;

-- On the table itself, so that no way of booking gets around it.
create or replace function public.refuse_when_paused() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if exists (select 1 from businesses where id = new.business_id and paused) then raise exception 'paused'; end if;
  return new;
end $$;
create trigger bookings_not_paused before insert on public.bookings for each row execute function public.refuse_when_paused();

revoke execute on function public.set_business_paused, public.refuse_when_paused from public, anon, authenticated;
grant execute on function public.set_business_paused to authenticated;
