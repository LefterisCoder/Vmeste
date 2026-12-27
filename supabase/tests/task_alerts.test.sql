begin;
create extension if not exists pgtap with schema extensions;
set local search_path = public, extensions;
select no_plan();

delete from public.tasks;
delete from public.push_subscriptions;
insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-0000000000a1', 'a@alert.test'),
  ('00000000-0000-0000-0000-0000000000b1', 'b@alert.test'),
  ('00000000-0000-0000-0000-0000000000c1', 'c@alert.test');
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
create function pg_temp.add(number int, title text, person text default 'both')
  returns void language sql as $$
  insert into tasks (id, title, person) values (pg_temp.item(number), title, person)
$$;
-- Everything in a test happens at the same moment, so this asks what is due some time later.
create function pg_temp.due(later interval) returns text language sql as $$
  select coalesce(string_agg(right(endpoint, 2) || ' ' || added_by || ' ' || names::text, '; '
    order by endpoint), '') from claim_new_tasks(now() + later)
$$;

select pg_temp.sign_in('a');
select pg_temp.phone('a1');
select pg_temp.sign_in('b');
select pg_temp.phone('b1');
select pg_temp.phone('b2');

-- Who may do what ------------------------------------------------------------------------------
select isnt_empty($$ update push_subscriptions set tasks = false
  where endpoint like '%b2' returning 1 $$, 'B turns it off on one phone');
select throws_ok('select claim_new_tasks()', '42501', null, 'nobody takes the messages');
select throws_ok($$ select return_new_tasks('x', '{}', now()) $$, '42501', null, 'or gives one back');
select throws_ok('select 1 from private.new_tasks', '42501', null, 'or looks at them');
select throws_ok($$ insert into tasks (title, created_by) values ('x', 'a') $$, '42501', null,
  'nobody adds a task in the name of the other one');

-- What is sent, and when -----------------------------------------------------------------------
select pg_temp.sign_in('a');
select pg_temp.add(1, 'Pay the rent');
select pg_temp.add(2, 'Call the plumber', 'a');
select set_config('role', 'service_role', true);
select is(pg_temp.due('0 seconds'), 'b1 Ada ["Pay the rent", "Call the plumber"]',
  'at once, for the other person, whoever does it');
select is(pg_temp.due('1 minute'), '', 'only once');
select lives_ok($$ select return_new_tasks('https://web.push.apple.com/b1',
  array[pg_temp.item(1), pg_temp.item(2)], now()) $$, 'it could not be sent');
select pg_temp.sign_in('a');
update tasks set done = true where id = pg_temp.item(1);
select set_config('role', 'service_role', true);
select is(pg_temp.due('1 minute'), 'b1 Ada ["Call the plumber"]', 'so it is tried again, without what is done');
select pg_temp.sign_in('b');
update tasks set title = 'Call them' where id = pg_temp.item(2);
select pg_temp.add(3, 'Bins');
select set_config('role', 'service_role', true);
select is(pg_temp.due('1 minute'), 'a1 Ben ["Bins"]', 'the other way round too, and not for a change');
select pg_temp.sign_in('b');
select pg_temp.add(4, 'Lamp');
delete from tasks where id = pg_temp.item(4);
select pg_temp.add(5, 'Old');
select set_config('role', 'service_role', true);
select is(pg_temp.due('4 hours'), '', 'nothing about a task that is gone, or hours late');

-- Without waiting for the schedule --------------------------------------------------------------
select set_config('role', 'postgres', true);
delete from net.http_request_queue;
delete from vault.secrets where name in ('project_url', 'matches_schedule');
select vault.create_secret('https://project.test', 'project_url');
select vault.create_secret('secret', 'matches_schedule');
create function pg_temp.calls() returns bigint language sql security definer as $$
  select count(*) from net.http_request_queue
  where url = 'https://project.test/functions/v1/shopping-alerts'
$$;
select pg_temp.sign_in('a');
select pg_temp.add(6, 'Plants');
select set_config('role', 'postgres', true);
select is(pg_temp.calls(), 1::bigint, 'a new task asks for the message itself');
delete from private.new_tasks;
alter function private.call_shopping_alerts() rename to call_moved;
select pg_temp.sign_in('a');
select lives_ok($$ select pg_temp.add(7, 'Car') $$, 'a task is saved when that goes wrong');
select set_config('role', 'service_role', true);
select is(pg_temp.due('1 minute'), 'b1 Ada ["Car"]', 'and the schedule still finds it');
select set_config('role', 'postgres', true);
alter function private.call_moved() rename to call_shopping_alerts;
delete from net.http_request_queue;
select private.call_shopping_alerts();
select is(pg_temp.calls(), 0::bigint, 'nothing is asked when nothing is due');

select * from finish();
rollback;
