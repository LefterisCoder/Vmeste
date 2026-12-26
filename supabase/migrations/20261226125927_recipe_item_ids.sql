-- The phone now chooses the ids of recipe ingredients too. Something added and ticked without a
-- signal is then the same item when both changes arrive. Versions of the app that send no id
-- still work, and sending the same change twice adds nothing twice.
create or replace function public.add_recipe_items(recipe text, title jsonb, ingredients jsonb)
  returns void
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
    (id, name, amount_value, amount_unit, aisle, recipe_id, ingredient_id, recipe_name)
  select coalesce(wanted.id, gen_random_uuid()), wanted.name, wanted.amount_value,
    wanted.amount_unit, wanted.aisle, recipe, wanted.ingredient_id, title
  from rows from (
    jsonb_to_recordset(ingredients)
      as (id uuid, ingredient_id text, name jsonb, amount_value numeric, amount_unit text, aisle text)
  ) with ordinality as wanted (id, ingredient_id, name, amount_value, amount_unit, aisle, place)
  where not exists (
    select from public.shopping_items as item
    where item.recipe_id = recipe and item.ingredient_id = wanted.ingredient_id and not item.ticked
  )
  order by wanted.place
  on conflict (id) do nothing;
end
$$;
