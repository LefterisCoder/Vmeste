begin;
create extension if not exists pgtap with schema extensions;
set local search_path = public, extensions;
select no_plan();

-- Two people with a phone in Athens and one in London -----------------------------------------
delete from public.matches;
delete from public.push_subscriptions;
insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-0000000000a1', 'a@match.test'),
  ('00000000-0000-0000-0000-0000000000b1', 'b@match.test'),
  ('00000000-0000-0000-0000-0000000000c1', 'c@match.test');
insert into public.profiles (user_id, person, display_name) values
  ('00000000-0000-0000-0000-0000000000a1', 'a', 'Ada'),
  ('00000000-0000-0000-0000-0000000000b1', 'b', 'Ben')
on conflict (person) do update set user_id = excluded.user_id;

create function pg_temp.sign_in(who text) returns void language sql as $$
  select set_config('role', 'authenticated', true), set_config('request.jwt.claims',
    json_build_object('sub', '00000000-0000-0000-0000-0000000000' || who || '1', 'role', 'authenticated')::text, true)
$$;
create function pg_temp.phone(name text, zone text) returns void language sql as $$
  insert into push_subscriptions (endpoint, p256dh, auth, language, time_zone)
  values ('https://web.push.apple.com/' || name, repeat('A', 87), repeat('B', 22), 'en', zone)
$$;

select pg_temp.sign_in('a');
select lives_ok($$ select pg_temp.phone('a', 'Europe/Athens') $$, 'A adds a phone');
select throws_ok($$ select pg_temp.phone('x', 'Mars/Base') $$, '23514', null, 'a time zone must exist');
select throws_ok($$ insert into push_subscriptions (endpoint, p256dh, auth, language, time_zone)
  values ('https://evil.test/web.push.apple.com/', repeat('A', 87), repeat('B', 22), 'en', 'UTC') $$,
  '23514', null, 'only push services are addresses');
select throws_ok($$ insert into push_subscriptions (endpoint, p256dh, auth, language, time_zone)
  values ('https://evilpush.apple.com.evil.test/', repeat('A', 87), repeat('B', 22), 'en', 'UTC') $$,
  '23514', null, 'also not one that looks like it');
select throws_ok($$ insert into push_subscriptions (person, endpoint, p256dh, auth, language, time_zone)
  values ('b', 'https://web.push.apple.com/y', repeat('A', 87), repeat('B', 22), 'en', 'UTC') $$,
  '42501', null, 'A cannot add a phone for B');
select lives_ok($$ insert into push_subscriptions (endpoint, p256dh, auth, language, time_zone)
  values ('https://web.push.apple.com/a', repeat('A', 87), repeat('B', 22), 'el', 'Europe/Athens')
  on conflict (endpoint) do update set endpoint = excluded.endpoint, p256dh = excluded.p256dh,
  auth = excluded.auth, language = excluded.language, time_zone = excluded.time_zone $$, 'A changes the language');
select throws_ok($$ insert into matches (id, kickoff, time_known, opponent, home, competition)
  values ('1', now(), true, 'Spurs', true, 'Cup') $$, '42501', null, 'nobody can make up a match');
select throws_ok($$ select claim_reminders() $$, '42501', null, 'or take the reminders');
select throws_ok($$ select push_keys() $$, '42501', null, 'or the keys');
select throws_ok($$ select is_matches_schedule('x') $$, '42501', null, 'or guess the secret');
select throws_ok($$ select save_matches('[]') $$, '42501', null, 'or save matches');

select pg_temp.sign_in('b');
select is_empty($$ select 1 from push_subscriptions $$, 'B does not see the phone of A');
select is_empty($$ delete from push_subscriptions returning endpoint $$, 'and cannot remove it');
select lives_ok($$ select pg_temp.phone('b', 'Europe/London') $$, 'B adds a phone');

select pg_temp.sign_in('c');
select is_empty($$ select 1 from matches $$, 'a stranger sees no matches');
select throws_ok($$ select pg_temp.phone('c', 'UTC') $$, null, null, 'and gets no reminders');
select set_config('role', 'anon', true);
select throws_ok($$ select 1 from matches $$, '42501', null, 'signed out: no matches');
select throws_ok($$ select 1 from push_subscriptions $$, '42501', null, 'signed out: no phones');

-- Loading the matches -------------------------------------------------------------------------
select set_config('role', 'service_role', true);
create function pg_temp.match(id text, kickoff timestamptz) returns jsonb language sql as $$
  select jsonb_build_object('id', id, 'kickoff', kickoff, 'time_known', true,
    'opponent', 'Spurs', 'home', true, 'competition', 'Premier League')
$$;
select is(save_matches(jsonb_build_array(
  pg_temp.match('m1', '2100-06-10 19:00Z'), pg_temp.match('m2', '2100-06-20 19:00Z'))), 2, 'saves two matches');
select is(save_matches(jsonb_build_array(pg_temp.match('m1', '2100-06-10 19:00Z'))), 1, 'saves again');
select results_eq('select id from matches', $$ values ('m1') $$, 'a match that is gone is removed');
select is(save_matches('[]'), 0, 'an empty answer');
select results_eq('select id from matches', $$ values ('m1') $$, 'removes nothing');

-- When reminders are due: kick-off is 22:00 in Athens and 20:00 in London -----------------------
create function pg_temp.due(at text) returns text language sql as $$
  select coalesce(string_agg(right(endpoint, 1) || days_before || case when moved then '!' else '' end,
    ',' order by endpoint), '') from claim_reminders(at::timestamptz)
$$;
select is(pg_temp.due('2100-06-07 12:00Z'), '', 'nothing three days before');
select is(pg_temp.due('2100-06-08 06:59Z'), '', 'nothing before ten in the morning');
select is(pg_temp.due('2100-06-08 07:02Z'), 'a2', 'at ten in Athens');
select is(pg_temp.due('2100-06-08 09:02Z'), 'b2', 'at ten in London, and not again in Athens');
select is(pg_temp.due('2100-06-08 10:02Z'), '', 'only once');
select is(pg_temp.due('2100-06-09 15:02Z'), 'a1,b1', 'the day before, also after missed hours');
select is(pg_temp.due('2100-06-09 22:30Z'), '', 'not at night');
select lives_ok($$ select return_reminder('m1', 'https://web.push.apple.com/a', 1::smallint, '2100-06-10 19:00Z') $$,
  'one could not be sent');
select is(pg_temp.due('2100-06-09 16:02Z'), 'a1', 'so it is tried again');
select is(save_matches(jsonb_build_array(pg_temp.match('m1', '2100-06-10 17:00Z'))), 1, 'the match moves');
select is(pg_temp.due('2100-06-09 17:02Z'), 'a1!,b1!', 'and both hear about the new time');
select is(pg_temp.due('2100-06-10 09:02Z'), 'a0!,b0!', 'on the day');
select is(pg_temp.due('2100-06-10 17:02Z'), '', 'nothing after kick-off');

-- Keys and the secret --------------------------------------------------------------------------
select set_config('role', 'postgres', true);
delete from private.push_keys;
select set_config('role', 'service_role', true);
select is_empty($$ select * from push_keys() $$, 'no keys yet');
select results_eq($$ select * from push_keys('p1', 's1') $$, $$ values ('p1', 's1') $$, 'the first keys are saved');
select results_eq($$ select * from push_keys('p2', 's2') $$, $$ values ('p1', 's1') $$, 'and stay');
select is(is_matches_schedule('wrong'), false, 'a wrong secret');
select set_config('role', 'postgres', true);
select is(is_matches_schedule((select decrypted_secret from vault.decrypted_secrets where name = 'matches_schedule')),
  true, 'the right secret');
select is((select schedule from cron.job where jobname = 'matches'), '2 * * * *', 'runs every hour');

select * from finish();
rollback;
