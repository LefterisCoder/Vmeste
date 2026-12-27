begin;
create extension if not exists pgtap with schema extensions;
set local search_path = public, extensions;
select no_plan();

delete from public.shopping_items;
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
create function pg_temp.add(number int, name text) returns void language sql as $$
  insert into shopping_items (id, name) values (pg_temp.item(number), to_jsonb(name))
$$;
-- Everything in a test happens at the same moment, so this asks what is due some time later.
create function pg_temp.due(later interval) returns text language sql as $$
  select coalesce(string_agg(right(endpoint, 2) || ' ' || added_by || ' ' || names::text, '; '
    order by endpoint), '') from claim_new_items(now() + later)
$$;

select pg_temp.sign_in('a');
select pg_temp.phone('a1');
select pg_temp.sign_in('b');
select pg_temp.phone('b1');
select pg_temp.phone('b2');

-- Who may do what ------------------------------------------------------------------------------
select isnt_empty($$ update push_subscriptions set shopping = false
  where endpoint like '%b2' returning 1 $$, 'B turns it off on one phone');
select is_empty($$ update push_subscriptions set shopping = false
  where endpoint like '%a1' returning 1 $$, 'but not on the phone of A');
select throws_ok('select claim_new_items()', '42501', null, 'nobody takes the messages');
select throws_ok($$ select return_new_items('x', '{}', now()) $$, '42501', null, 'or gives one back');
select throws_ok('select 1 from private.new_items', '42501', null, 'or looks at them');

-- What is sent, and when -----------------------------------------------------------------------
select pg_temp.sign_in('a');
select pg_temp.add(1, 'Milk');
select pg_temp.add(2, 'Bread');
select pg_temp.add(3, 'A mistake');
delete from shopping_items where id = pg_temp.item(3);
select set_config('role', 'service_role', true);
select is(pg_temp.due('20 seconds'), '', 'more may follow');
select is(pg_temp.due('30 seconds'), 'b1 Ada ["Milk", "Bread"]',
  'one message, for the other person, without what is gone or a phone that has it off');
select is(pg_temp.due('31 seconds'), '', 'only once');

select lives_ok($$ select return_new_items('https://web.push.apple.com/b1',
  array[pg_temp.item(1), pg_temp.item(2), pg_temp.item(9)], now()) $$, 'it could not be sent');
select pg_temp.sign_in('b');
update shopping_items set ticked = true where id = pg_temp.item(1);
select set_config('role', 'service_role', true);
select is(pg_temp.due('1 minute'), 'b1 Ada ["Bread"]', 'so it is tried again, without what was bought');

select pg_temp.sign_in('b');
select add_recipe_items('test', '"Test"',
  '[{"ingredient_id":"x","name":"Onion"},{"ingredient_id":"y","name":"Rice"}]');
select set_config('role', 'service_role', true);
select is(pg_temp.due('1 minute'), 'a1 Ben ["Onion", "Rice"]', 'a recipe is one message, for A');
select pg_temp.sign_in('b');
select add_recipe_items('test', '"Test"',
  '[{"ingredient_id":"x","name":"Onion","amount_value":2},{"ingredient_id":"y","name":"Rice"}]');
update shopping_items set amount_value = 3 where recipe_id = 'test';
select set_config('role', 'service_role', true);
select is(pg_temp.due('1 minute'), '', 'another amount is no news');

select pg_temp.sign_in('a');
select pg_temp.add(4, 'Eggs');
select set_config('role', 'service_role', true);
select is(pg_temp.due('4 hours'), '', 'nothing that is hours old');

-- Someone keeps adding
select pg_temp.sign_in('a');
select pg_temp.add(5, 'Tea');
select pg_temp.add(6, 'Salt');
select set_config('role', 'postgres', true);
update private.new_items set added_at = now() - interval '4 minutes' where item_id = pg_temp.item(5);
select is(pg_temp.due('10 seconds'), '', 'waits while things are added');
update private.new_items set added_at = now() - interval '5 minutes' where item_id = pg_temp.item(5);
select is(pg_temp.due('10 seconds'), 'b1 Ada ["Tea", "Salt"]', 'but not longer than five minutes');

select pg_temp.sign_in('a');
select pg_temp.add(7, 'Jam');
select pg_temp.sign_in('b');
update push_subscriptions set shopping = false;
select set_config('role', 'postgres', true);
select is(pg_temp.due('1 minute'), '', 'nothing after it was turned off');

select results_eq($$ select schedule from cron.job where jobname = 'shopping-alerts' $$,
  $$ values ('* * * * *') $$, 'runs every minute');
select lives_ok('select private.call_shopping_alerts()', 'the call works');
select is_empty('select 1 from net.http_request_queue where url like ''%shopping-alerts''',
  'and asks for nothing when nothing is due');

select * from finish();
rollback;
