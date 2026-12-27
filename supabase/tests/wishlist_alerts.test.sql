begin;
create extension if not exists pgtap with schema extensions;
set local search_path = public, extensions;
select no_plan();

delete from public.wishes;
delete from public.push_subscriptions;
insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-0000000000a1', 'a@wish.test'),
  ('00000000-0000-0000-0000-0000000000b1', 'b@wish.test'),
  ('00000000-0000-0000-0000-0000000000c1', 'c@wish.test');
insert into public.profiles (user_id, person, display_name) values
  ('00000000-0000-0000-0000-0000000000a1', 'a', 'Ada'),
  ('00000000-0000-0000-0000-0000000000b1', 'b', 'Ben')
on conflict (person) do update set user_id = excluded.user_id, display_name = excluded.display_name;

create function pg_temp.sign_in(who text) returns void language sql as $$
  select set_config('role', 'authenticated', true), set_config('request.jwt.claims',
    json_build_object('sub', '00000000-0000-0000-0000-0000000000' || who || '1', 'role', 'authenticated')::text, true)
$$;
create function pg_temp.phone(name text) returns void language sql as $$
  insert into push_subscriptions (endpoint, p256dh, auth, language, time_zone)
  values ('https://web.push.apple.com/' || name, repeat('A', 87), repeat('B', 22), 'en', 'Europe/Athens')
$$;
create function pg_temp.item(number int) returns uuid language sql immutable as $$
  select ('00000000-0000-0000-0000-00000000000' || number)::uuid
$$;
create function pg_temp.add(number int, name text, owner text, surprise boolean default false)
  returns void language sql as $$
  insert into wishes (id, name, owner, surprise) values (pg_temp.item(number), name, owner, surprise)
$$;
-- Everything in a test happens at the same moment, so this asks what is due some time later.
create function pg_temp.due(later interval) returns text language sql as $$
  select coalesce(string_agg(right(endpoint, 2) || ' ' || added_by || ' ' || names::text, '; '
    order by endpoint), '') from claim_new_wishes(now() + later)
$$;

select pg_temp.sign_in('a');
select pg_temp.phone('a1');
select pg_temp.sign_in('b');
select pg_temp.phone('b1');
select pg_temp.phone('b2');

-- Who may do what ------------------------------------------------------------------------------
select isnt_empty($$ update push_subscriptions set wishlist = false
  where endpoint like '%b2' returning 1 $$, 'B turns it off on one phone');
select throws_ok('select claim_new_wishes()', '42501', null, 'nobody takes the messages');
select throws_ok($$ select return_new_wishes('x', '{}', now()) $$, '42501', null, 'or gives one back');
select throws_ok('select 1 from private.new_wishes', '42501', null, 'or looks at them');

-- What is sent, and when -----------------------------------------------------------------------
select pg_temp.sign_in('a');
select pg_temp.add(1, 'Tent', 'both');
select pg_temp.add(2, 'Lamp', 'a');
select set_config('role', 'service_role', true);
select is(pg_temp.due('0 seconds'), 'b1 Ada ["Tent", "Lamp"]', 'at once, for the other person');
select is(pg_temp.due('1 minute'), '', 'only once');
select lives_ok($$ select return_new_wishes('https://web.push.apple.com/b1',
  array[pg_temp.item(1), pg_temp.item(2)], now()) $$, 'it could not be sent');
select pg_temp.sign_in('a');
update wishes set bought = true where id = pg_temp.item(1);
select set_config('role', 'service_role', true);
select is(pg_temp.due('1 minute'), 'b1 Ada ["Lamp"]', 'so it is tried again, without what was bought');

-- Without waiting for the schedule --------------------------------------------------------------
select set_config('role', 'postgres', true);
delete from vault.secrets where name in ('project_url', 'matches_schedule');
select vault.create_secret('https://project.test', 'project_url');
select vault.create_secret('secret', 'matches_schedule');
create function pg_temp.calls() returns bigint language sql security definer as $$
  select count(*) from net.http_request_queue
  where url = 'https://project.test/functions/v1/shopping-alerts'
$$;
select pg_temp.sign_in('a');
select pg_temp.add(9, 'Kite', 'a');
select set_config('role', 'postgres', true);
select is(pg_temp.calls(), 1::bigint, 'a new wish asks for the message itself');
delete from private.new_wishes;
select pg_temp.sign_in('a');
select pg_temp.add(3, 'Ring', 'b', true);
select set_config('role', 'postgres', true);
select is(pg_temp.calls(), 1::bigint, 'a surprise does not');
delete from public.wishes where id = pg_temp.item(3);
alter function private.call_shopping_alerts() rename to call_moved;
select pg_temp.sign_in('a');
select lives_ok($$ select pg_temp.add(3, 'Vase', 'a') $$, 'a wish is saved when that goes wrong');
select set_config('role', 'service_role', true);
select is(pg_temp.due('1 minute'), 'b1 Ada ["Vase"]', 'and the schedule still finds it');
select set_config('role', 'postgres', true);
alter function private.call_moved() rename to call_shopping_alerts;
delete from public.wishes where id = pg_temp.item(3);
delete from net.http_request_queue;

-- Surprises ------------------------------------------------------------------------------------
select pg_temp.sign_in('a');
select pg_temp.add(3, 'Ring', 'b', true);
select set_config('role', 'postgres', true);
select is_empty('select 1 from private.new_wishes', 'a surprise is not even written down');
select set_config('role', 'service_role', true);
select is(pg_temp.due('1 minute'), '', 'and never sent');
select lives_ok($$ select return_new_wishes('https://web.push.apple.com/b1',
  array[pg_temp.item(3)], now()) $$, 'also not when it is given back');
select is(pg_temp.due('1 minute'), '', 'by mistake');

select pg_temp.sign_in('a');
select pg_temp.add(4, 'Watch', 'b');
select pg_temp.add(5, 'Book', 'b');
update wishes set surprise = true where id = pg_temp.item(4);
select set_config('role', 'service_role', true);
select is(pg_temp.due('1 minute'), 'b1 Ada ["Book"]', 'a wish that became a surprise stays secret');

select pg_temp.sign_in('b');
select pg_temp.add(6, 'Boots', 'b');
select pg_temp.add(7, 'Mug', 'a', true);
select set_config('role', 'service_role', true);
select is(pg_temp.due('1 minute'), 'a1 Ben ["Boots"]', 'the other way round too');
select pg_temp.sign_in('b');
select pg_temp.add(8, 'Hat', 'b');
delete from wishes where id = pg_temp.item(8);
select set_config('role', 'service_role', true);
select is(pg_temp.due('1 minute'), '', 'nothing about a wish that is gone');

select set_config('role', 'postgres', true);
delete from net.http_request_queue;
select lives_ok('select private.call_shopping_alerts()', 'the call works');
select is_empty('select 1 from net.http_request_queue where url like ''%shopping-alerts''',
  'and asks for nothing when nothing is due');

select * from finish();
rollback;
