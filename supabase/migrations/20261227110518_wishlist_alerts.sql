-- Tells a person what the other one added to the wishlist, in the same way as for the shopping
-- list. A surprise is never written down here, so no message can give it away.

alter table public.push_subscriptions add column wishlist boolean not null default true;
comment on column public.push_subscriptions.wishlist is
  'Whether this phone also hears about new wishes.';
grant update (wishlist) on public.push_subscriptions to authenticated;

create table private.new_wishes (
  wish_id uuid not null references public.wishes (id) on delete cascade,
  endpoint text not null references public.push_subscriptions (endpoint) on delete cascade,
  added_at timestamptz not null default now(),
  primary key (endpoint, wish_id)
);
create index new_wishes_wish on private.new_wishes (wish_id);
revoke all on private.new_wishes from public, anon, authenticated;
alter table private.new_wishes enable row level security;

create function private.remember_new_wishes() returns trigger
  language plpgsql security definer set search_path = ''
  as $$
begin
  insert into private.new_wishes (wish_id, endpoint)
  select added.id, phones.endpoint
  from added join public.push_subscriptions as phones
    on phones.person <> added.created_by and phones.wishlist
  where not added.surprise
  on conflict do nothing;
  return null;
end
$$;
revoke all on function private.remember_new_wishes() from public, anon, authenticated;

create trigger remember_new_wishes after insert on public.wishes
  referencing new table as added
  for each statement execute function private.remember_new_wishes();

-- The same patience as in `phones_with_new_items`.
create function private.phones_with_new_wishes(at timestamptz) returns setof text
  language sql stable security definer set search_path = ''
  as $$
  select endpoint from private.new_wishes
  group by endpoint
  having max(added_at) <= at - interval '30 seconds' or min(added_at) <= at - interval '5 minutes'
$$;

-- Like `claim_new_items`. A wish that became a surprise in the meantime is left out too.
create function public.claim_new_wishes(at timestamptz default now())
  returns table (
    endpoint text, p256dh text, auth text, language text,
    added_by text, names jsonb, item_ids uuid[], added_at timestamptz
  )
  language sql security definer set search_path = ''
  as $$
  with taken as (
    delete from private.new_wishes as waiting
    where waiting.endpoint in (select private.phones_with_new_wishes(at))
    returning waiting.endpoint, waiting.wish_id, waiting.added_at
  )
  select phones.endpoint, phones.p256dh, phones.auth, phones.language, people.display_name,
    jsonb_agg(wishes.name order by wishes.created_at, wishes.id),
    array_agg(wishes.id order by wishes.created_at, wishes.id), min(taken.added_at)
  from taken
    join public.push_subscriptions as phones on phones.endpoint = taken.endpoint and phones.wishlist
    join public.wishes on wishes.id = taken.wish_id and not wishes.surprise and not wishes.bought
    join public.profiles as people on people.person = wishes.created_by and people.person <> phones.person
  where taken.added_at > at - interval '3 hours'
  group by phones.endpoint, people.display_name
$$;

create function public.return_new_wishes(endpoint text, item_ids uuid[], added_at timestamptz)
  returns void
  language sql security definer set search_path = ''
  as $$
  insert into private.new_wishes (wish_id, endpoint, added_at)
  select wishes.id, phones.endpoint, $3
  from public.wishes cross join public.push_subscriptions as phones
  where wishes.id = any ($2) and phones.endpoint = $1 and not wishes.surprise
  on conflict do nothing
$$;

revoke all on function private.phones_with_new_wishes(timestamptz),
  public.claim_new_wishes(timestamptz), public.return_new_wishes(text, uuid[], timestamptz)
  from public, anon, authenticated;
grant execute on function public.claim_new_wishes(timestamptz),
  public.return_new_wishes(text, uuid[], timestamptz) to service_role;

-- The Edge Function `shopping-alerts` sends the news of both lists.
create or replace function private.call_shopping_alerts() returns void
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
    and (
      exists (select private.phones_with_new_items(now()))
      or exists (select private.phones_with_new_wishes(now()))
    )
$$;
