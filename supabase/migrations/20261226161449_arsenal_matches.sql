-- Arsenal's matches, and a reminder two days before, the day before and on the day.
-- The Edge Function `matches` runs every hour: it loads the matches and sends what is due.

create extension if not exists pg_cron;
create extension if not exists pg_net with schema extensions;

create table public.matches (
  id text primary key check (length(id) between 1 and 40),
  kickoff timestamptz not null,
  -- False while only the day is certain.
  time_known boolean not null,
  opponent text not null check (length(opponent) between 1 and 100),
  home boolean not null,
  competition text not null check (length(competition) between 1 and 100),
  -- When the source last confirmed this, so that the app can tell when the times are old.
  checked_at timestamptz not null default now()
);

create function private.is_time_zone(name text) returns boolean
  language sql stable set search_path = ''
  as $$ select exists (select from pg_catalog.pg_timezone_names as zones where zones.name = $1) $$;

-- One row for every phone with reminders on.
create table public.push_subscriptions (
  -- The server posts to this address, so only the push services of the browsers are allowed.
  endpoint text primary key check (
    length(endpoint) <= 2000
    and endpoint ~ '^https://([a-z0-9-]+\.)*(push\.apple\.com|fcm\.googleapis\.com|push\.services\.mozilla\.com|notify\.windows\.com)/'
  ),
  person text not null default private.current_person()
    references public.profiles (person) on delete cascade,
  p256dh text not null check (p256dh ~ '^[A-Za-z0-9_-]{87}=?$'),
  auth text not null check (auth ~ '^[A-Za-z0-9_-]{22}(==)?$'),
  language text not null check (language in ('el', 'en', 'ru')),
  time_zone text not null check (private.is_time_zone(time_zone))
);
create index push_subscriptions_person on public.push_subscriptions (person);

create table private.sent_reminders (
  match_id text not null,
  endpoint text not null references public.push_subscriptions (endpoint) on delete cascade,
  days_before smallint not null,
  -- A match that moves gets its reminder again.
  kickoff timestamptz not null,
  primary key (endpoint, match_id, days_before, kickoff)
);

-- The key pair that proves to the push services who sends. The function makes it once.
create table private.push_keys (
  only_one boolean primary key default true check (only_one),
  public_key text not null,
  private_key text not null
);

revoke all on public.matches, public.push_subscriptions, private.sent_reminders, private.push_keys
  from public, anon, authenticated;
grant select on public.matches to authenticated;
grant select, insert (endpoint, p256dh, auth, language, time_zone),
  update (endpoint, p256dh, auth, language, time_zone), delete
  on public.push_subscriptions to authenticated;
revoke all on function private.is_time_zone(text) from public, anon;
grant execute on function private.is_time_zone(text) to authenticated;

alter table public.matches enable row level security;
alter table public.push_subscriptions enable row level security;
alter table private.sent_reminders enable row level security;
alter table private.push_keys enable row level security;

create policy "Both people see the matches" on public.matches
  for select to authenticated using ((select private.current_person()) is not null);
create policy "People see their own phones" on public.push_subscriptions
  for select to authenticated using (person = (select private.current_person()));
create policy "People add their own phones" on public.push_subscriptions
  for insert to authenticated with check (person = (select private.current_person()));
create policy "People change their own phones" on public.push_subscriptions
  for update to authenticated
  using (person = (select private.current_person()))
  with check (person = (select private.current_person()));
create policy "People remove their own phones" on public.push_subscriptions
  for delete to authenticated using (person = (select private.current_person()));

-- Replaces the coming matches by what the source says now.
create function public.save_matches(feed jsonb) returns integer
  language plpgsql security definer set search_path = ''
  as $$
declare
  saved integer;
begin
  insert into public.matches as known
    (id, kickoff, time_known, opponent, home, competition, checked_at)
  select id, kickoff, time_known, opponent, home, competition, now()
  from jsonb_to_recordset(feed) as match
    (id text, kickoff timestamptz, time_known boolean, opponent text, home boolean, competition text)
  on conflict (id) do update
    set (kickoff, time_known, opponent, home, competition, checked_at) =
      (excluded.kickoff, excluded.time_known, excluded.opponent, excluded.home,
        excluded.competition, excluded.checked_at);
  get diagnostics saved = row_count;

  -- An empty answer is more likely a problem than a cancelled season.
  if saved > 0 then
    delete from public.matches
    where kickoff > now()
      and id not in (select match ->> 'id' from jsonb_array_elements(feed) as match);
  end if;
  delete from public.matches where kickoff < now() - interval '7 days';
  return saved;
end
$$;

-- What has to be sent now. Each reminder is given out once, also when this runs twice at a time.
-- The days and hours are those of the phone. After a missed hour the next one catches up.
create function public.claim_reminders(at timestamptz default now())
  returns table (
    endpoint text, p256dh text, auth text, language text, time_zone text,
    match_id text, days_before smallint, kickoff timestamptz, time_known boolean,
    opponent text, home boolean, competition text, moved boolean
  )
  language sql security definer set search_path = ''
  as $$
  with due as (
    select phones.*, matches.id as match_id, matches.kickoff, matches.time_known,
      matches.opponent, matches.home, matches.competition,
      ((matches.kickoff at time zone phones.time_zone)::date
        - (at at time zone phones.time_zone)::date)::smallint as days_before,
      exists (
        select from private.sent_reminders as sent
        where sent.endpoint = phones.endpoint and sent.match_id = matches.id
          and sent.kickoff <> matches.kickoff
      ) as moved
    from public.push_subscriptions as phones cross join public.matches
    where matches.kickoff > at
      and extract(hour from at at time zone phones.time_zone) between 10 and 21
  ), claimed as (
    insert into private.sent_reminders as sent (match_id, endpoint, days_before, kickoff)
    select due.match_id, due.endpoint, due.days_before, due.kickoff from due
    where due.days_before between 0 and 2
    on conflict do nothing
    returning sent.match_id, sent.endpoint, sent.days_before
  )
  select due.endpoint, due.p256dh, due.auth, due.language, due.time_zone, due.match_id,
    due.days_before, due.kickoff, due.time_known, due.opponent, due.home, due.competition, due.moved
  from due join claimed using (match_id, endpoint, days_before)
$$;

-- Takes back a reminder that could not be sent, so that the next hour tries again.
create function public.return_reminder(
  match_id text, endpoint text, days_before smallint, kickoff timestamptz
) returns void
  language sql security definer set search_path = ''
  as $$
  delete from private.sent_reminders as sent
  where sent.match_id = $1 and sent.endpoint = $2 and sent.days_before = $3 and sent.kickoff = $4
$$;

-- Saves the first key pair it is given, and always answers with the saved one.
create function public.push_keys(new_public_key text default null, new_private_key text default null)
  returns table (public_key text, private_key text)
  language plpgsql security definer set search_path = ''
  as $$
begin
  if new_public_key is not null and new_private_key is not null then
    insert into private.push_keys (public_key, private_key)
    values (new_public_key, new_private_key) on conflict do nothing;
  end if;
  return query select keys.public_key, keys.private_key from private.push_keys as keys;
end
$$;

-- The schedule and the function share a secret that is made here and never leaves the server.
select vault.create_secret(
  replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''),
  'matches_schedule', 'Proves to the Edge Function matches that the schedule calls it'
);

create function public.is_matches_schedule(secret text) returns boolean
  language sql security definer set search_path = ''
  as $$
  select exists (
    select from vault.decrypted_secrets
    -- The view has a column `secret` too, so name the parameter in full.
    where name = 'matches_schedule' and decrypted_secret = is_matches_schedule.secret
  )
$$;

revoke all on function public.save_matches(jsonb), public.claim_reminders(timestamptz),
  public.return_reminder(text, text, smallint, timestamptz), public.push_keys(text, text),
  public.is_matches_schedule(text) from public, anon, authenticated;
grant execute on function public.save_matches(jsonb), public.claim_reminders(timestamptz),
  public.return_reminder(text, text, smallint, timestamptz), public.push_keys(text, text),
  public.is_matches_schedule(text) to service_role;

-- Does nothing until the address of the project is in the vault as `project_url`.
create function private.call_matches() returns void
  language sql security definer set search_path = ''
  as $$
  select net.http_post(
    url := address.decrypted_secret || '/functions/v1/matches',
    headers := jsonb_build_object(
      'Content-Type', 'application/json', 'X-Schedule-Secret', schedule.decrypted_secret
    ),
    timeout_milliseconds := 30000
  )
  from vault.decrypted_secrets as address, vault.decrypted_secrets as schedule
  where address.name = 'project_url' and schedule.name = 'matches_schedule'
$$;
revoke all on function private.call_matches() from public, anon, authenticated;

select cron.schedule('matches', '2 * * * *', 'select private.call_matches()');
