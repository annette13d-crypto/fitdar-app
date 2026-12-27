-- What a service consists of: shown on its own page in the app, before booking.
-- `months` on a punch card is how long it is valid (on a course it stays the length of the course).
alter table public.listings
  add column about text check (length(about) <= 1000),
  add column includes text[] not null default '{}' check (cardinality(includes) <= 12 and length(array_to_string(includes, '')) <= 1200);
