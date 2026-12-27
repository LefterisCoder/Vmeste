-- The end of a cooking timer, so that the phone that started it hears it with the app closed too.
-- Nobody else sees a timer, and an open app takes its own away before the message leaves.

create table private.cooking_timers (
  endpoint text not null references public.push_subscriptions (endpoint) on delete cascade,
  recipe_id text not null check (recipe_id ~ '^[a-z0-9-]{1,60}$'),
  -- Counted from 0.
  step smallint not null check (step between 0 and 99),
  -- In the language of the phone. The recipes are in the app, not here.
  dish text not null check (length(dish) between 1 and 100),
  ends_at timestamptz not null,
  primary key (endpoint, recipe_id, step)
);
create index cooking_timers_ends_at on private.cooking_timers (ends_at);
revoke all on private.cooking_timers from public, anon, authenticated;
alter table private.cooking_timers enable row level security;

-- The timers for which the Edge Function has to be awake: it waits for the last minute itself,
-- because the schedule only runs once a minute. After an interruption, 15 minutes count.
create function private.upcoming_cooking_timers(at timestamptz) returns setof private.cooking_timers
  language sql stable security definer set search_path = ''
  as $$
  select * from private.cooking_timers
  where ends_at <= at + interval '70 seconds' and ends_at > at - interval '15 minutes'
$$;

-- Both functions know the same secret. Does nothing until `project_url` is in the vault.
create function private.call_cooking_timers() returns void
  language sql security definer set search_path = ''
  as $$
  select net.http_post(
    url := address.decrypted_secret || '/functions/v1/cooking-timers',
    headers := jsonb_build_object(
      'Content-Type', 'application/json', 'X-Schedule-Secret', schedule.decrypted_secret
    ),
    timeout_milliseconds := 30000
  )
  from vault.decrypted_secrets as address, vault.decrypted_secrets as schedule
  where address.name = 'project_url' and schedule.name = 'matches_schedule'
    and exists (select from private.upcoming_cooking_timers(now()))
$$;

-- Replaces all timers of one phone, so sending the same again does no harm. The phone sends how
-- long a timer still takes and not when it ends, because its clock can be wrong.
create function public.set_cooking_timers(endpoint text, timers jsonb) returns void
  language plpgsql security definer set search_path = ''
  as $$
begin
  if not exists (
    select from public.push_subscriptions as phones
    where phones.endpoint = $1 and phones.person = private.current_person()
  ) then
    raise exception 'This is not a phone of yours' using errcode = '42501';
  end if;
  if jsonb_typeof(timers) is distinct from 'array' or jsonb_array_length(timers) > 20 then
    raise exception 'At most 20 timers' using errcode = '22023';
  end if;

  delete from private.cooking_timers as saved where saved.endpoint = $1;
  insert into private.cooking_timers (endpoint, recipe_id, step, dish, ends_at)
  select $1, timer.recipe_id, timer.step, timer.dish, now() + make_interval(secs => timer.seconds)
  from jsonb_to_recordset(timers)
    as timer (recipe_id text, step smallint, dish text, seconds double precision)
  where timer.seconds between 0 and 12 * 60 * 60;

  -- Too short to wait for the schedule.
  begin
    perform private.call_cooking_timers();
  exception when others then
    raise warning 'Could not ask for the timers: %', sqlerrm;
  end;
end
$$;

create function public.upcoming_cooking_timers()
  returns table (endpoint text, recipe_id text, step smallint, ends_at timestamptz, seconds double precision)
  language sql stable security definer set search_path = ''
  as $$
  select endpoint, recipe_id, step, ends_at, greatest(0, extract(epoch from ends_at - now()))
  from private.upcoming_cooking_timers(now())
$$;

-- Gives out a timer once, and only when it was not paused, changed or heard in the meantime.
create function public.claim_cooking_timer(endpoint text, recipe_id text, step smallint, ends_at timestamptz)
  returns table (
    endpoint text, p256dh text, auth text, language text,
    recipe_id text, step smallint, dish text, ends_at timestamptz
  )
  language sql security definer set search_path = ''
  as $$
  with claimed as (
    delete from private.cooking_timers as saved
    where saved.endpoint = $1 and saved.recipe_id = $2 and saved.step = $3 and saved.ends_at = $4
      and saved.ends_at <= now()
    returning saved.*
  )
  select phones.endpoint, phones.p256dh, phones.auth, phones.language,
    claimed.recipe_id, claimed.step, claimed.dish, claimed.ends_at
  from claimed join public.push_subscriptions as phones on phones.endpoint = claimed.endpoint
$$;

-- Takes back a timer that could not be sent, so that the next minute tries again.
create function public.return_cooking_timer(
  endpoint text, recipe_id text, step smallint, dish text, ends_at timestamptz
) returns void
  language sql security definer set search_path = ''
  as $$
  insert into private.cooking_timers (endpoint, recipe_id, step, dish, ends_at)
  select $1, $2, $3, $4, $5
  where exists (select from public.push_subscriptions as phones where phones.endpoint = $1)
  on conflict do nothing
$$;

revoke all on function private.upcoming_cooking_timers(timestamptz), private.call_cooking_timers(),
  public.set_cooking_timers(text, jsonb), public.upcoming_cooking_timers(),
  public.claim_cooking_timer(text, text, smallint, timestamptz),
  public.return_cooking_timer(text, text, smallint, text, timestamptz)
  from public, anon, authenticated;
grant execute on function public.set_cooking_timers(text, jsonb) to authenticated;
grant execute on function public.upcoming_cooking_timers(),
  public.claim_cooking_timer(text, text, smallint, timestamptz),
  public.return_cooking_timer(text, text, smallint, text, timestamptz) to service_role;

select cron.schedule('cooking-timers', '* * * * *', 'select private.call_cooking_timers()');
