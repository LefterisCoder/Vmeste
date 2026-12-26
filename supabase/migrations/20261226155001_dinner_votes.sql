-- What each person would like to eat on a day. A dish that both want is a match.
create table public.dinner_votes (
  date date not null,
  person text not null default private.current_person() references public.profiles (person),
  -- The recipes themselves are part of the app.
  recipe_id text not null check (length(recipe_id) between 1 and 60),
  wanted boolean not null,
  primary key (date, person, recipe_id)
);

revoke all on public.dinner_votes from public, anon, authenticated;
-- Never the person, so nobody can vote for the other. Saving a vote again sets the other columns.
grant select, insert (date, recipe_id, wanted), update (date, recipe_id, wanted), delete
  on public.dinner_votes to authenticated;
alter table public.dinner_votes enable row level security;

create policy "Both people see all votes" on public.dinner_votes
  for select to authenticated using ((select private.current_person()) is not null);
create policy "People vote as themselves" on public.dinner_votes
  for insert to authenticated with check (person = (select private.current_person()));
create policy "People change their own votes" on public.dinner_votes
  for update to authenticated
  using (person = (select private.current_person()))
  with check (person = (select private.current_person()));
create policy "People take back their own votes" on public.dinner_votes
  for delete to authenticated using (person = (select private.current_person()));

create trigger notify_both after insert or update or delete on public.dinner_votes
  for each statement execute function private.notify_both();
