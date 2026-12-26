-- Vmeste: tables, security rules and live updates for exactly two people.
--
-- Three layers keep the data private:
--   1. Grants say which columns the app may write at all.
--   2. Row level security says which rows. Someone without a profile sees and changes nothing.
--   3. Live updates only say "this list changed", on a channel per person, never what changed.

create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

-- People ---------------------------------------------------------------------------------------

create table public.profiles (
  user_id uuid primary key references auth.users (id) on delete restrict,
  -- A is always blue and B always amber, for both people.
  person text not null unique check (person in ('a', 'b')),
  display_name text not null check (length(trim(display_name)) between 1 and 40)
);

comment on table public.profiles is
  'The two people. Filled in by hand: without a profile, an account can do nothing.';

-- Reads past row level security, because the rules on profiles themselves need it.
create function private.current_person() returns text
  language sql stable security definer set search_path = ''
  as $$ select person from public.profiles where user_id = (select auth.uid()) $$;

revoke all on function private.current_person() from public, anon;
grant execute on function private.current_person() to authenticated;

-- Steps ----------------------------------------------------------------------------------------

create table public.daily_steps (
  person text not null default private.current_person() references public.profiles (person),
  date date not null,
  -- Two columns, so that an automatic update can never overwrite a correction.
  automatic integer check (automatic between 0 and 100000),
  automatic_at timestamptz,
  corrected integer check (corrected between 0 and 100000),
  updated_at timestamptz not null default now(),
  primary key (person, date)
);

create function private.touch_updated_at() returns trigger
  language plpgsql set search_path = ''
  as $$
begin
  new.updated_at := now();
  return new;
end
$$;

create trigger touch_updated_at before update on public.daily_steps
  for each row execute function private.touch_updated_at();

-- Sets the signed-in person's correction for a day. Null removes it.
create function public.correct_steps(day date, steps integer) returns void
  language sql security invoker set search_path = ''
  as $$
  insert into public.daily_steps (date, corrected) values (day, steps)
  on conflict (person, date) do update set corrected = excluded.corrected
$$;

-- When each iPhone last sent its steps. Null when it never did.
create view public.steps_connections with (security_invoker = true) as
  select profiles.person, max(daily_steps.automatic_at) as last_sent_at
  from public.profiles
  left join public.daily_steps on daily_steps.person = profiles.person
  group by profiles.person;

-- Supermarket ----------------------------------------------------------------------------------

-- Typed text is a plain string. Text from a recipe has one string per language.
create function private.is_item_text(value jsonb) returns boolean
  language sql immutable set search_path = ''
  as $$
  select case jsonb_typeof(value)
    when 'string' then length(trim(value #>> '{}')) between 1 and 80
    when 'object' then
      jsonb_typeof(value -> 'el') = 'string'
      and jsonb_typeof(value -> 'en') = 'string'
      and jsonb_typeof(value -> 'ru') = 'string'
      and length(value::text) <= 600
    else false
  end is true
$$;

revoke all on function private.is_item_text(jsonb) from public, anon;
grant execute on function private.is_item_text(jsonb) to authenticated;

create table public.shopping_items (
  id uuid primary key default gen_random_uuid(),
  -- Keeps the order in which things were added, also within one recipe.
  position bigint generated always as identity,
  name jsonb not null check (private.is_item_text(name)),
  amount_value numeric check (amount_value > 0 and amount_value <= 100000),
  amount_unit text
    check (amount_unit in ('gram', 'kilogram', 'milliliter', 'liter', 'clove', 'tablespoon', 'teaspoon')),
  aisle text check (aisle in ('vegetables', 'meatAndDairy', 'cupboard')),
  added_by text not null default private.current_person() references public.profiles (person),
  recipe_id text check (length(recipe_id) between 1 and 60),
  ingredient_id text check (length(ingredient_id) between 1 and 60),
  recipe_name jsonb check (recipe_name is null or private.is_item_text(recipe_name)),
  ticked boolean not null default false,
  check (amount_value is not null or amount_unit is null),
  check (num_nulls(recipe_id, ingredient_id, recipe_name) in (0, 3))
);

create index shopping_items_added_by on public.shopping_items (added_by);

-- Adds what is missing for a recipe. What is already on the list and still to buy gets the new
-- amount instead of a second row.
create function public.add_recipe_items(recipe text, title jsonb, ingredients jsonb) returns void
  language plpgsql security invoker set search_path = ''
  as $$
begin
  -- One at a time, so that two phones adding the same recipe do not add it twice.
  perform pg_advisory_xact_lock(hashtext('add_recipe_items:' || recipe));

  with wanted as (
    select * from jsonb_to_recordset(ingredients)
      as item (ingredient_id text, amount_value numeric, amount_unit text)
  ),
  to_buy as (
    select distinct on (ingredient_id) id, ingredient_id
    from public.shopping_items
    where recipe_id = recipe and not ticked
    order by ingredient_id, position
  )
  update public.shopping_items as item
  set amount_value = wanted.amount_value, amount_unit = wanted.amount_unit
  from wanted join to_buy using (ingredient_id)
  where item.id = to_buy.id;

  insert into public.shopping_items
    (name, amount_value, amount_unit, aisle, recipe_id, ingredient_id, recipe_name)
  select wanted.name, wanted.amount_value, wanted.amount_unit, wanted.aisle,
    recipe, wanted.ingredient_id, title
  from rows from (
    jsonb_to_recordset(ingredients)
      as (ingredient_id text, name jsonb, amount_value numeric, amount_unit text, aisle text)
  ) with ordinality as wanted (ingredient_id, name, amount_value, amount_unit, aisle, place)
  where not exists (
    select from public.shopping_items as item
    where item.recipe_id = recipe and item.ingredient_id = wanted.ingredient_id and not item.ticked
  )
  order by wanted.place;
end
$$;

-- Wishlist -------------------------------------------------------------------------------------

create table public.wishes (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) between 1 and 200),
  price_cents integer check (price_cents between 0 and 100000000),
  note text not null default '' check (length(note) <= 1000),
  owner text not null check (owner in ('a', 'b', 'both')),
  -- Hidden from the other person, by the rules below.
  surprise boolean not null default false,
  bought boolean not null default false,
  created_by text not null default private.current_person() references public.profiles (person),
  created_at timestamptz not null default now()
);

create index wishes_created_by on public.wishes (created_by);

-- Food -----------------------------------------------------------------------------------------

-- The recipes themselves are part of the app.
create table public.recipe_likes (
  person text not null default private.current_person() references public.profiles (person),
  recipe_id text not null check (length(recipe_id) between 1 and 60),
  primary key (person, recipe_id)
);

-- Grants: Supabase gives everything to everyone by default, so start from nothing ---------------

revoke all on public.profiles, public.daily_steps, public.steps_connections,
  public.shopping_items, public.wishes, public.recipe_likes from public, anon, authenticated;

grant select on public.profiles, public.daily_steps, public.steps_connections,
  public.shopping_items, public.wishes, public.recipe_likes to authenticated;

grant insert (date, corrected), update (corrected) on public.daily_steps to authenticated;

grant insert (id, name, amount_value, amount_unit, aisle, recipe_id, ingredient_id, recipe_name),
  update (amount_value, amount_unit, ticked), delete on public.shopping_items to authenticated;

grant insert (id, name, price_cents, note, owner, surprise),
  update (name, price_cents, note, owner, surprise, bought), delete on public.wishes
  to authenticated;

grant insert (recipe_id), delete on public.recipe_likes to authenticated;

revoke all on function public.correct_steps(date, integer),
  public.add_recipe_items(text, jsonb, jsonb) from public, anon;
grant execute on function public.correct_steps(date, integer),
  public.add_recipe_items(text, jsonb, jsonb) to authenticated;

-- Row level security ---------------------------------------------------------------------------

alter table public.profiles enable row level security;
alter table public.daily_steps enable row level security;
alter table public.shopping_items enable row level security;
alter table public.wishes enable row level security;
alter table public.recipe_likes enable row level security;

create policy "Both people see both profiles" on public.profiles
  for select to authenticated using ((select private.current_person()) is not null);

create policy "Both people see all steps" on public.daily_steps
  for select to authenticated using ((select private.current_person()) is not null);
create policy "People correct their own steps" on public.daily_steps
  for insert to authenticated with check (person = (select private.current_person()));
create policy "People change their own correction" on public.daily_steps
  for update to authenticated
  using (person = (select private.current_person()))
  with check (person = (select private.current_person()));

create policy "Both people see the shopping list" on public.shopping_items
  for select to authenticated using ((select private.current_person()) is not null);
create policy "People add items as themselves" on public.shopping_items
  for insert to authenticated with check (added_by = (select private.current_person()));
create policy "Both people change items" on public.shopping_items
  for update to authenticated
  using ((select private.current_person()) is not null)
  with check ((select private.current_person()) is not null);
create policy "Both people remove items" on public.shopping_items
  for delete to authenticated using ((select private.current_person()) is not null);

-- The rule that matters most: a surprise exists only for the person who created it. The checks on
-- changed rows also mean that nobody can turn the other person's wish into a surprise.
create policy "People see wishes, but not the other person's surprises" on public.wishes
  for select to authenticated using (
    (select private.current_person()) is not null
    and (not surprise or created_by = (select private.current_person()))
  );
create policy "People add wishes as themselves" on public.wishes
  for insert to authenticated with check (created_by = (select private.current_person()));
create policy "People change wishes they can see" on public.wishes
  for update to authenticated
  using (
    (select private.current_person()) is not null
    and (not surprise or created_by = (select private.current_person()))
  )
  with check (
    (select private.current_person()) is not null
    and (not surprise or created_by = (select private.current_person()))
  );
create policy "People delete wishes they can see" on public.wishes
  for delete to authenticated using (
    (select private.current_person()) is not null
    and (not surprise or created_by = (select private.current_person()))
  );

create policy "Both people see all likes" on public.recipe_likes
  for select to authenticated using ((select private.current_person()) is not null);
create policy "People like recipes as themselves" on public.recipe_likes
  for insert to authenticated with check (person = (select private.current_person()));
create policy "People take back their own likes" on public.recipe_likes
  for delete to authenticated using (person = (select private.current_person()));

-- Live updates ---------------------------------------------------------------------------------
--
-- Not "Postgres Changes": it tells everyone about deleted rows, which would give away a deleted
-- surprise. Each person has a private channel instead, and a message only names the list to load
-- again. Loading then goes through the rules above.

create function private.notify_person(person text, list text) returns void
  language sql security definer set search_path = ''
  as $$ select realtime.send('{}'::jsonb, list, 'person:' || person, true) $$;

revoke all on function private.notify_person(text, text) from public, anon, authenticated;

create function private.notify_both() returns trigger
  language plpgsql security definer set search_path = ''
  as $$
begin
  perform private.notify_person('a', tg_table_name);
  perform private.notify_person('b', tg_table_name);
  return null;
end
$$;

revoke all on function private.notify_both() from public, anon, authenticated;

create trigger notify_both after insert or update or delete on public.daily_steps
  for each statement execute function private.notify_both();
create trigger notify_both after insert or update or delete on public.shopping_items
  for each statement execute function private.notify_both();
create trigger notify_both after insert or update or delete on public.recipe_likes
  for each statement execute function private.notify_both();

create function private.notify_about_wish() returns trigger
  language plpgsql security definer set search_path = ''
  as $$
declare
  creator text := coalesce(new.created_by, old.created_by);
  other text := case creator when 'a' then 'b' else 'a' end;
begin
  perform private.notify_person(creator, tg_table_name);
  -- The other person hears about it only if they could see the wish before or can see it now.
  -- A wish that becomes a surprise has to disappear from their phone, so that counts too.
  if (tg_op <> 'INSERT' and not old.surprise) or (tg_op <> 'DELETE' and not new.surprise) then
    perform private.notify_person(other, tg_table_name);
  end if;
  return null;
end
$$;

revoke all on function private.notify_about_wish() from public, anon, authenticated;
revoke all on function private.touch_updated_at() from public, anon, authenticated;

create trigger notify_about_wish after insert or update or delete on public.wishes
  for each row execute function private.notify_about_wish();

-- Listening only. Without a policy for inserts, no phone can send messages itself.
create policy "People listen to their own channel" on realtime.messages
  for select to authenticated using (
    extension = 'broadcast'
    and (select realtime.topic()) = 'person:' || (select private.current_person())
  );

-- Supabase's own trigger that switches on row level security for new tables. It needs no callers.
do $$
begin
  if to_regprocedure('public.rls_auto_enable()') is not null then
    revoke all on function public.rls_auto_enable() from public, anon, authenticated;
  end if;
end
$$;
