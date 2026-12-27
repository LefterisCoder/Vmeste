begin;
create extension if not exists pgtap with schema extensions;
set local search_path = public, extensions;
select no_plan();

delete from public.push_subscriptions;
insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-0000000000a1', 'a@timer.test'),
  ('00000000-0000-0000-0000-0000000000b1', 'b@timer.test'),
  ('00000000-0000-0000-0000-0000000000c1', 'c@timer.test');
insert into public.profiles (user_id, person, display_name) values
  ('00000000-0000-0000-0000-0000000000a1', 'a', 'Ada'),
  ('00000000-0000-0000-0000-0000000000b1', 'b', 'Ben')
on conflict (person) do update set user_id = excluded.user_id;

create function pg_temp.sign_in(who text) returns void language sql as $$
  select set_config('role', 'authenticated', true), set_config('request.jwt.claims',
    json_build_object('sub', '00000000-0000-0000-0000-0000000000' || who || '1', 'role', 'authenticated')::text, true)
$$;
create function pg_temp.phone(name text) returns void language sql as $$
  insert into push_subscriptions (endpoint, p256dh, auth, language, time_zone)
  values ('https://web.push.apple.com/' || name, repeat('A', 87), repeat('B', 22), 'en', 'Europe/Athens')
$$;
create function pg_temp.start(phone text, step int, seconds numeric) returns void language sql as $$
  select set_cooking_timers('https://web.push.apple.com/' || phone, jsonb_build_array(jsonb_build_object(
    'recipe_id', 'moussaka', 'step', step, 'dish', 'Moussaka', 'seconds', seconds)))
$$;
create function pg_temp.saved() returns text language sql security definer as $$
  select coalesce(string_agg(right(endpoint, 1) || step || ' ' || extract(epoch from ends_at - now())::int, ','
    order by endpoint, step), '') from private.cooking_timers
$$;

-- Who may do what ------------------------------------------------------------------------------
select pg_temp.sign_in('b');
select pg_temp.phone('b');
select pg_temp.sign_in('a');
select pg_temp.phone('a');
select lives_ok($$ select pg_temp.start('a', 3, 1800) $$, 'A starts a timer');
select throws_ok($$ select pg_temp.start('b', 3, 60) $$, '42501', null, 'not on the phone of B');
select throws_ok($$ select * from private.cooking_timers $$, '42501', null, 'nobody reads the table');
select throws_ok($$ select upcoming_cooking_timers() $$, '42501', null, 'nor what is next');
select throws_ok($$ select claim_cooking_timer('x', 'x', 1::smallint, now()) $$, '42501', null, 'nor takes one');
select pg_temp.sign_in('c');
select throws_ok($$ select pg_temp.start('a', 3, 60) $$, '42501', null, 'a stranger starts none');
select set_config('role', 'anon', true);
select throws_ok($$ select pg_temp.start('a', 3, 60) $$, '42501', null, 'signed out: none');

-- What is kept -----------------------------------------------------------------------------------
select pg_temp.sign_in('b');
select pg_temp.start('b', 1, 600);
select pg_temp.sign_in('a');
select is(pg_temp.saved(), 'a3 1800,b1 600', 'each phone has its own');
select pg_temp.start('a', 4, 900);
select is(pg_temp.saved(), 'a4 900,b1 600', 'the new ones replace the old ones of this phone only');
select set_cooking_timers('https://web.push.apple.com/a', '[]');
select is(pg_temp.saved(), 'b1 600', 'a paused timer is gone');
select pg_temp.start('a', 4, 50000);
select is(pg_temp.saved(), 'b1 600', 'none that is too long');
select throws_ok($$ select set_cooking_timers('https://web.push.apple.com/a', '{}') $$, '22023', null, 'a list is needed');
select throws_ok($$ select set_cooking_timers('https://web.push.apple.com/a',
  (select jsonb_agg('{}'::jsonb) from generate_series(1, 21))) $$, '22023', null, 'and not a long one');
select throws_ok($$ select set_cooking_timers('https://web.push.apple.com/a',
  '[{"recipe_id": "../x", "step": 1, "dish": "x", "seconds": 5}]') $$, '23514', null, 'the recipe must be an id');

-- When it is sent --------------------------------------------------------------------------------
create function pg_temp.next() returns text language sql as $$
  select coalesce(string_agg(right(endpoint, 1) || step || ' ' || seconds::int, ',' order by endpoint), '')
  from upcoming_cooking_timers()
$$;
create function pg_temp.claim(seconds int) returns text language sql as $$
  select coalesce(string_agg(dish || step || p256dh, ','), '') from claim_cooking_timer(
    'https://web.push.apple.com/a', 'moussaka', 4::smallint, now() + make_interval(secs => seconds))
$$;
select pg_temp.start('a', 4, 71);
select set_config('role', 'service_role', true);
select is(pg_temp.next(), '', 'the function sleeps until the last minute');
select pg_temp.sign_in('a');
select pg_temp.start('a', 4, 69);
select set_config('role', 'service_role', true);
select is(pg_temp.next(), 'a4 69', 'then it waits');
select is(pg_temp.claim(69), '', 'nothing before the end');
select set_config('role', 'postgres', true);
select isnt_empty($$ update private.cooking_timers set ends_at = now() - interval '5 seconds'
  where step = 4 returning 1 $$, 'time passes');
select set_config('role', 'service_role', true);
select is(pg_temp.next(), 'a4 0', 'one that just ended is sent at once');
select is(pg_temp.claim(-9), '', 'nothing when the end moved');
select is(pg_temp.claim(-5), 'Moussaka4' || repeat('A', 87), 'at the end it goes out');
select is(pg_temp.claim(-5), '', 'only once');
select lives_ok($$ select return_cooking_timer('https://web.push.apple.com/a', 'moussaka', 4::smallint,
  'Moussaka', now() - interval '5 seconds') $$, 'it could not be sent');
select is(pg_temp.next(), 'a4 0', 'so it is tried again');
select lives_ok($$ select return_cooking_timer('https://web.push.apple.com/z', 'moussaka', 4::smallint,
  'Moussaka', now()) $$, 'a phone that is gone does no harm');
select set_config('role', 'postgres', true);
select isnt_empty($$ update private.cooking_timers set ends_at = now() - interval '16 minutes'
  where step = 4 returning 1 $$, 'a quarter of an hour passes');
select is((select count(*) from private.upcoming_cooking_timers(now())), 0::bigint, 'then nobody needs it');

delete from public.push_subscriptions;
select is(pg_temp.saved(), '', 'without the phone its timers go');
select results_eq($$ select schedule from cron.job where jobname = 'cooking-timers' $$,
  $$ values ('* * * * *') $$, 'runs every minute');
select lives_ok('select private.call_cooking_timers()', 'the call works');
select is_empty('select 1 from net.http_request_queue where url like ''%cooking-timers''',
  'and asks for nothing when nothing is due');

select * from finish();
rollback;
