-- One recipe per day, chosen by either person.
create table public.planned_meals (
  date date primary key,
  -- The recipes themselves are part of the app.
  recipe_id text not null check (length(recipe_id) between 1 and 60),
  -- Whether the ingredients were put on the shopping list, so that nobody adds them again.
  added boolean not null default false
);

revoke all on public.planned_meals from public, anon, authenticated;
grant select, insert, update, delete on public.planned_meals to authenticated;
alter table public.planned_meals enable row level security;

create policy "Both people see the plan" on public.planned_meals
  for select to authenticated using ((select private.current_person()) is not null);
create policy "Both people plan meals" on public.planned_meals
  for insert to authenticated with check ((select private.current_person()) is not null);
create policy "Both people change the plan" on public.planned_meals
  for update to authenticated
  using ((select private.current_person()) is not null)
  with check ((select private.current_person()) is not null);
create policy "Both people clear a day" on public.planned_meals
  for delete to authenticated using ((select private.current_person()) is not null);

create trigger notify_both after insert or update or delete on public.planned_meals
  for each statement execute function private.notify_both();
