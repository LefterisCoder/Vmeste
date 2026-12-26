-- Remembers what was bought, so that the app can offer it again after it leaves the list.
create table public.purchases (
  -- The item on the shopping list. It may be gone by now, so this is no reference.
  item_id uuid primary key,
  name jsonb not null,
  aisle text,
  bought_at timestamptz not null default now()
);

comment on table public.purchases is
  'Filled in by the database when an item is ticked. The app only reads it.';

revoke all on public.purchases from public, anon, authenticated;
grant select on public.purchases to authenticated;
alter table public.purchases enable row level security;

create policy "Both people see what was bought" on public.purchases
  for select to authenticated using ((select private.current_person()) is not null);

-- Unticking means that it was not bought after all. Ticking the same item twice counts once.
create function private.remember_purchase() returns trigger
  language plpgsql security definer set search_path = ''
  as $$
begin
  if new.ticked then
    insert into public.purchases (item_id, name, aisle) values (new.id, new.name, new.aisle)
    on conflict (item_id) do nothing;
  else
    delete from public.purchases where item_id = new.id;
  end if;
  return null;
end
$$;

revoke all on function private.remember_purchase() from public, anon, authenticated;

create trigger remember_purchase after update of ticked on public.shopping_items
  for each row when (old.ticked is distinct from new.ticked)
  execute function private.remember_purchase();

-- One row per product, counting the days on which it was bought: onions for two recipes on one
-- trip count once. The English name holds together the same product in every language.
create view public.often_bought with (security_invoker = true) as
  select
    (array_agg(name order by (jsonb_typeof(name) = 'object') desc, bought_at desc))[1] as name,
    (array_agg(aisle order by (aisle is null), bought_at desc))[1] as aisle,
    count(distinct (bought_at at time zone 'Europe/Athens')::date) as times,
    max(bought_at) as last_bought_at
  from public.purchases
  where bought_at > now() - interval '180 days'
  group by lower(trim(coalesce(name ->> 'en', name #>> '{}')));

revoke all on public.often_bought from public, anon, authenticated;
grant select on public.often_bought to authenticated;

-- What is ticked right now was bought too.
insert into public.purchases (item_id, name, aisle)
  select id, name, aisle from public.shopping_items where ticked;
