-- Tells a person what the other one added to the shopping list.

alter table public.push_subscriptions add column shopping boolean not null default true;
comment on column public.push_subscriptions.shopping is
  'Whether this phone also hears about new items on the shopping list.';
grant update (shopping) on public.push_subscriptions to authenticated;

-- What each phone still has to hear. An item that leaves the list takes its lines with it.
create table private.new_items (
  item_id uuid not null references public.shopping_items (id) on delete cascade,
  endpoint text not null references public.push_subscriptions (endpoint) on delete cascade,
  added_at timestamptz not null default now(),
  primary key (endpoint, item_id)
);
create index new_items_item on private.new_items (item_id);
revoke all on private.new_items from public, anon, authenticated;
alter table private.new_items enable row level security;

create function private.remember_new_items() returns trigger
  language plpgsql security definer set search_path = ''
  as $$
begin
  insert into private.new_items (item_id, endpoint)
  select added.id, phones.endpoint
  from added join public.push_subscriptions as phones
    on phones.person <> added.added_by and phones.shopping
  on conflict do nothing;
  return null;
end
$$;
revoke all on function private.remember_new_items() from public, anon, authenticated;

create trigger remember_new_items after insert on public.shopping_items
  referencing new table as added
  for each statement execute function private.remember_new_items();

-- Phones for which it is time. One message for everything: it waits until nothing was added for
-- half a minute, but never longer than five minutes.
create function private.phones_with_new_items(at timestamptz) returns setof text
  language sql stable security definer set search_path = ''
  as $$
  select endpoint from private.new_items
  group by endpoint
  having max(added_at) <= at - interval '30 seconds' or min(added_at) <= at - interval '5 minutes'
$$;

-- Gives out each item once, also when this runs twice at a time. Leaves out what is ticked by now
-- and, after an interruption, what is hours old.
create function public.claim_new_items(at timestamptz default now())
  returns table (
    endpoint text, p256dh text, auth text, language text,
    added_by text, names jsonb, item_ids uuid[], added_at timestamptz
  )
  language sql security definer set search_path = ''
  as $$
  with taken as (
    delete from private.new_items as waiting
    where waiting.endpoint in (select private.phones_with_new_items(at))
    returning waiting.endpoint, waiting.item_id, waiting.added_at
  )
  select phones.endpoint, phones.p256dh, phones.auth, phones.language, people.display_name,
    jsonb_agg(items.name order by items.position), array_agg(items.id order by items.position),
    min(taken.added_at)
  from taken
    join public.push_subscriptions as phones on phones.endpoint = taken.endpoint and phones.shopping
    join public.shopping_items as items on items.id = taken.item_id and not items.ticked
    join public.profiles as people on people.person = items.added_by and people.person <> phones.person
  where taken.added_at > at - interval '3 hours'
  group by phones.endpoint, people.display_name
$$;

-- Takes back a message that could not be sent, so that the next minute tries again.
create function public.return_new_items(endpoint text, item_ids uuid[], added_at timestamptz)
  returns void
  language sql security definer set search_path = ''
  as $$
  insert into private.new_items (item_id, endpoint, added_at)
  select items.id, phones.endpoint, $3
  from public.shopping_items as items cross join public.push_subscriptions as phones
  where items.id = any ($2) and phones.endpoint = $1
  on conflict do nothing
$$;

revoke all on function private.phones_with_new_items(timestamptz),
  public.claim_new_items(timestamptz), public.return_new_items(text, uuid[], timestamptz)
  from public, anon, authenticated;
grant execute on function public.claim_new_items(timestamptz),
  public.return_new_items(text, uuid[], timestamptz) to service_role;

-- Runs every minute, so it calls the Edge Function `shopping-alerts` only when there is work.
create function private.call_shopping_alerts() returns void
  language sql security definer set search_path = ''
  as $$
  select net.http_post(
    url := address.decrypted_secret || '/functions/v1/shopping-alerts',
    headers := jsonb_build_object(
      'Content-Type', 'application/json', 'X-Schedule-Secret', schedule.decrypted_secret
    ),
    timeout_milliseconds := 30000
  )
  from vault.decrypted_secrets as address, vault.decrypted_secrets as schedule
  where address.name = 'project_url' and schedule.name = 'matches_schedule'
    and exists (select private.phones_with_new_items(now()))
$$;
revoke all on function private.call_shopping_alerts() from public, anon, authenticated;

select cron.schedule('shopping-alerts', '* * * * *', 'select private.call_shopping_alerts()');
