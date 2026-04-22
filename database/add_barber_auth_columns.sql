-- Run in Supabase SQL editor (or your Postgres) once, before using barber login.
-- Adjust table name if your barbers table differs.

alter table public.barbers
  add column if not exists username text;

alter table public.barbers
  add column if not exists password_hash text;

-- Case-insensitive uniqueness for login names
create unique index if not exists barbers_username_lower_idx
  on public.barbers (lower(username))
  where username is not null and length(trim(username)) > 0;

comment on column public.barbers.username is 'Unique login name (store lowercase)';
comment on column public.barbers.password_hash is 'bcrypt hash; never store plain text';
