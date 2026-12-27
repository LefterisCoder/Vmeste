-- Trips we save for. It only keeps count: no real money moves.

create table public.trips (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(name) between 1 and 80 and name = btrim(name)),
  goal_cents integer not null check (goal_cents between 1 and 100000000),
  starts_on date,
  ends_on date,
  created_at timestamptz not null default now(),
  constraint the_end_comes_after_the_start check (ends_on is null or ends_on >= starts_on),
  constraint an_end_needs_a_start check (ends_on is null or starts_on is not null)
);

-- Each time that someone put something aside.
create table public.trip_savings (
  id uuid primary key default gen_random_uuid(),
  trip_id uuid not null references public.trips (id) on delete cascade,
  person text not null default private.current_person() references public.profiles (person),
  cents integer not null check (cents between 1 and 100000000),
  created_at timestamptz not null default now()
);
create index trip_savings_trip on public.trip_savings (trip_id);
create index trip_savings_person on public.trip_savings (person);

revoke all on public.trips, public.trip_savings from public, anon, authenticated;
grant select, delete, insert (id, name, goal_cents, starts_on, ends_on),
  update (name, goal_cents, starts_on, ends_on) on public.trips to authenticated;
-- Never the person, so nobody can save in the name of the other.
grant select, delete, insert (id, trip_id, cents) on public.trip_savings to authenticated;
alter table public.trips enable row level security;
alter table public.trip_savings enable row level security;

create policy "Both people see the trips" on public.trips
  for select to authenticated using ((select private.current_person()) is not null);
create policy "Both people add trips" on public.trips
  for insert to authenticated with check ((select private.current_person()) is not null);
create policy "Both people change trips" on public.trips
  for update to authenticated
  using ((select private.current_person()) is not null)
  with check ((select private.current_person()) is not null);
create policy "Both people delete trips" on public.trips
  for delete to authenticated using ((select private.current_person()) is not null);

create policy "Both people see what is saved" on public.trip_savings
  for select to authenticated using ((select private.current_person()) is not null);
create policy "People save as themselves" on public.trip_savings
  for insert to authenticated with check (person = (select private.current_person()));
create policy "Both people correct what is saved" on public.trip_savings
  for delete to authenticated using ((select private.current_person()) is not null);

create trigger notify_both after insert or update or delete on public.trips
  for each statement execute function private.notify_both();
create trigger notify_both after insert or update or delete on public.trip_savings
  for each statement execute function private.notify_both();
