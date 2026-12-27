-- Tries to break the rules as A, as B, as a signed-in stranger and without signing in.
-- Run with `supabase test db`. Everything is rolled back.
begin;
create extension if not exists pgtap with schema extensions;
set search_path = public, extensions;
select no_plan();

-- Made-up accounts. Remove existing profiles only inside this transaction.
delete from public.purchases; delete from public.recipe_likes; delete from public.wishes; delete from public.shopping_items;
delete from public.daily_steps; delete from public.profiles;
delete from realtime.messages;
insert into auth.users (id, email) values
  ('00000000-0000-4000-8000-00000000000a', 'a@rules.test'),
  ('00000000-0000-4000-8000-00000000000b', 'b@rules.test'),
  ('00000000-0000-4000-8000-00000000000c', 'stranger@rules.test');
insert into public.profiles (user_id, person, display_name) values
  ('00000000-0000-4000-8000-00000000000a', 'a', 'Ada'),
  ('00000000-0000-4000-8000-00000000000b', 'b', 'Ben');

create function pg_temp.sign_in(who text) returns void language plpgsql as $$
begin
  perform set_config('request.jwt.claims', json_build_object(
    'sub', '00000000-0000-4000-8000-00000000000' || who, 'role', 'authenticated')::text, true);
  set local role authenticated;
end $$;

-- realtime.send() needs today's partition, which the Realtime server normally creates.
create function pg_temp.pings() returns text language sql as $$
  select coalesce(string_agg(topic || ' ' || event, ', ' order by topic, event), 'none')
  from realtime.messages where event = 'wishes'
$$;
do $$ begin
  execute format('create table if not exists realtime.%I partition of realtime.messages for values from (%L) to (%L)',
    'messages_' || to_char(now() at time zone 'utc', 'YYYY_MM_DD'),
    (now() at time zone 'utc')::date, (now() at time zone 'utc')::date + 1);
exception when others then null;
end $$;

-- Every table is protected -------------------------------------------------------------------
select is_empty(
  $$ select relname from pg_class where relnamespace = 'public'::regnamespace
     and relkind in ('r', 'p') and not relrowsecurity $$,
  'every table has row level security');
select is_empty(
  $$ select table_name, privilege_type from information_schema.role_table_grants
     where table_schema = 'public' and grantee in ('anon', 'PUBLIC') $$,
  'someone who is not signed in has no rights on any table');

-- A fills the lists --------------------------------------------------------------------------
select pg_temp.sign_in('a');
select lives_ok($$ insert into wishes (id, name, owner) values
  ('10000000-0000-4000-8000-000000000001', 'Visible', 'both') $$, 'A adds a wish');
reset role;
select is(pg_temp.pings(), 'person:a wishes, person:b wishes', 'both phones hear about a normal wish');
delete from realtime.messages;

select pg_temp.sign_in('a');
select lives_ok($$ insert into wishes (id, name, owner, surprise, price_cents) values
  ('10000000-0000-4000-8000-000000000002', 'Secret', 'b', true, 4500) $$, 'A adds a surprise');
select lives_ok($$ update wishes set name = 'Bigger secret', bought = true, link = 'https://shop.gr/secret',
  picture = 'data:image/jpeg;base64,/9j/4A=='
  where id = '10000000-0000-4000-8000-000000000002' $$, 'A changes the surprise');
select throws_ok($$ update wishes set link = 'javascript:alert(1)' $$, '23514', null, 'a link is a web address');
select throws_ok($$ update wishes set picture = 'https://shop.gr/lamp.jpg' $$, '23514', null, 'a picture never comes from somewhere else');
select throws_ok($$ update wishes set picture = 'data:image/svg+xml;base64,/9j/4A==' $$, '23514', null, 'or one with code');
select throws_ok($$ update wishes set picture = 'data:image/jpeg;base64,' || repeat('A', 40000) $$, '23514', null, 'or a big one');
select is((select count(*) from wishes)::int, 2, 'A sees both');
reset role;
select is(pg_temp.pings(), 'person:a wishes, person:a wishes', 'only A hears about the surprise');

-- B looks for the surprise --------------------------------------------------------------------
select pg_temp.sign_in('b');
select is((select string_agg(name, ',') from wishes), 'Visible', 'B sees only the normal wish');
select is((select coalesce(sum(price_cents), 0) from wishes)::int, 0, 'totals do not give it away');
select is((select count(link) from wishes)::int, 0, 'and neither do links');
select is_empty($$ update wishes set bought = false
  where id = '10000000-0000-4000-8000-000000000002' returning id $$, 'B cannot change it');
select is_empty($$ delete from wishes
  where id = '10000000-0000-4000-8000-000000000002' returning id $$, 'B cannot delete it');
select throws_ok($$ update wishes set surprise = true
  where id = '10000000-0000-4000-8000-000000000001' $$, '42501', null,
  'B cannot turn A''s wish into a surprise');
select throws_ok($$ insert into wishes (name, owner, created_by) values ('Fake', 'a', 'a') $$,
  '42501', null, 'B cannot add a wish as A');
select throws_ok($$ update wishes set created_by = 'b' $$, '42501', null,
  'nobody can change who added a wish');
select isnt_empty($$ update wishes set bought = true
  where id = '10000000-0000-4000-8000-000000000001' returning id $$, 'B can buy a visible wish');
reset role;
delete from realtime.messages;

-- Live updates when a wish changes sides
select pg_temp.sign_in('a');
delete from wishes where id = '10000000-0000-4000-8000-000000000002';
reset role;
select is(pg_temp.pings(), 'person:a wishes', 'deleting a surprise stays silent for B');
delete from realtime.messages;
select pg_temp.sign_in('a');
update wishes set surprise = true where id = '10000000-0000-4000-8000-000000000001';
reset role;
select is(pg_temp.pings(), 'person:a wishes, person:b wishes',
  'B hears when a visible wish becomes a surprise, so it disappears');
select is((select count(*) from realtime.messages where payload::text ~ 'Visible|secret')::int, 0,
  'messages never contain a wish');

-- Channels -----------------------------------------------------------------------------------
select pg_temp.sign_in('a');
select set_config('realtime.topic', 'person:a', true);
select isnt_empty('select 1 from realtime.messages', 'A can listen to A''s channel');
select set_config('realtime.topic', 'person:b', true);
select is_empty('select 1 from realtime.messages', 'A cannot listen to B''s channel');
select throws_ok($$ insert into realtime.messages (topic, extension, event, private)
  values ('person:b', 'broadcast', 'wishes', true) $$, '42501', null, 'a phone cannot send messages');
reset role;

-- Steps -------------------------------------------------------------------------------------
insert into daily_steps (person, date, automatic, automatic_at) values
  ('a', '2026-12-25', 9900, now()), ('b', '2026-12-25', 7200, now());
select pg_temp.sign_in('a');
select lives_ok($$ select correct_steps('2026-12-25', 12000) $$, 'A corrects a day');
select lives_ok($$ select correct_steps('2026-12-24', 5000) $$, 'A corrects a day without steps');
select results_eq(
  $$ select person, automatic, corrected from daily_steps where date = '2026-12-25' order by person $$,
  $$ values ('a', 9900, 12000), ('b', 7200, null::int) $$,
  'the automatic number stays and B is untouched');
select throws_ok($$ update daily_steps set automatic = 1 $$, '42501', null,
  'the app cannot change automatic steps');
select throws_ok($$ insert into daily_steps (person, date, corrected)
  values ('b', '2026-12-20', 1) $$, '42501', null, 'A cannot add steps for B');
select is_empty($$ update daily_steps set corrected = 1 where person = 'b' returning person $$,
  'A cannot correct B');
select throws_ok($$ select correct_steps('2026-12-25', 100001) $$, '23514', null, 'steps have a limit');
reset role;
update daily_steps set automatic = 10100 where person = 'a' and date = '2026-12-25';
select is((select corrected from daily_steps where person = 'a' and date = '2026-12-25'), 12000,
  'a later automatic update keeps the correction');
select pg_temp.sign_in('a');
select lives_ok($$ select correct_steps('2026-12-25', null) $$, 'A goes back to the automatic number');
select results_eq($$ select automatic, corrected from daily_steps
  where person = 'a' and date = '2026-12-25' $$, $$ values (10100, null::int) $$, 'and it is still there');
select is((select count(*) from steps_connections where last_sent_at is not null)::int, 2,
  'Settings can show when each iPhone sent steps');

-- Supermarket -------------------------------------------------------------------------------
select lives_ok($$ insert into shopping_items (name) values ('"Milk"') $$, 'A adds milk');
select throws_ok($$ insert into shopping_items (name) values ('" "') $$, '23514', null, 'no empty items');
select lives_ok($$ select add_recipe_items('soup', '{"el":"Σ","en":"S","ru":"С"}',
  '[{"ingredient_id":"onion","name":{"el":"Κ","en":"Onion","ru":"Л"},"amount_value":1,"aisle":"vegetables"},
    {"ingredient_id":"rice","name":{"el":"Ρ","en":"Rice","ru":"Р"},"amount_value":100,"amount_unit":"gram","aisle":"cupboard"}]') $$,
  'A adds a recipe');
select pg_temp.sign_in('b');
select isnt_empty($$ update shopping_items set ticked = true
  where ingredient_id = 'onion' returning id $$, 'B ticks what A added');
select lives_ok($$ select add_recipe_items('soup', '{"el":"Σ","en":"S","ru":"С"}',
  '[{"ingredient_id":"onion","name":{"el":"Κ","en":"Onion","ru":"Л"},"amount_value":2,"aisle":"vegetables"},
    {"ingredient_id":"rice","name":{"el":"Ρ","en":"Rice","ru":"Р"},"amount_value":200,"amount_unit":"gram","aisle":"cupboard"}]') $$,
  'B adds it again for more people');
select results_eq(
  $$ select coalesce(ingredient_id, name #>> '{}'), amount_value::int, added_by, ticked
     from shopping_items order by position $$,
  $$ values ('Milk', null::int, 'a', false), ('onion', 1, 'a', true),
            ('rice', 200, 'a', false), ('onion', 2, 'b', false) $$,
  'what is still to buy is updated, a bought one is added again');
delete from shopping_items where recipe_id = 'soup' and not ticked;
select lives_ok($$ select add_recipe_items('stew', '{"el":"Σ","en":"S","ru":"С"}', item) from (values
  ('[{"id":"00000000-0000-4000-8000-0000000000e1","ingredient_id":"leek","name":{"el":"Π","en":"Leek","ru":"Л"},"amount_value":1,"aisle":"vegetables"}]'::jsonb)
  ) as sent (item) $$, 'the phone can choose the id of an ingredient');
select isnt_empty($$ update shopping_items set ticked = true
  where id = '00000000-0000-4000-8000-0000000000e1' returning id $$, 'so a later tick finds it');
select lives_ok($$ select add_recipe_items('stew', '{"el":"Σ","en":"S","ru":"С"}',
  '[{"id":"00000000-0000-4000-8000-0000000000e1","ingredient_id":"leek","name":{"el":"Π","en":"Leek","ru":"Л"},"amount_value":1,"aisle":"vegetables"}]') $$,
  'sending the same change again is fine');
select is((select count(*) from shopping_items where recipe_id = 'stew'), 1::bigint, 'and adds nothing twice');
delete from shopping_items where recipe_id = 'stew';
select throws_ok($$ insert into shopping_items (name, added_by) values ('"X"', 'a') $$, '42501', null,
  'B cannot add an item as A');
select isnt_empty($$ delete from shopping_items where ticked returning id $$, 'B removes ticked items');

-- Buy again ---------------------------------------------------------------------------------
reset role;
delete from purchases; delete from shopping_items;
select pg_temp.sign_in('a');
insert into shopping_items (id, name, aisle) values
  ('00000000-0000-4000-8000-0000000000f1', '{"el":"Γάλα","en":"Milk","ru":"Молоко"}', 'dairy'),
  ('00000000-0000-4000-8000-0000000000f2', '" milk "', null),
  ('00000000-0000-4000-8000-0000000000f3', '"Candles"', null);
select is_empty($$ select * from often_bought $$, 'nothing is bought before it is ticked');
update shopping_items set ticked = true;
update shopping_items set ticked = true;
select pg_temp.sign_in('b');
select results_eq($$ select name, aisle, times from often_bought order by aisle $$,
  $$ values ('{"el":"Γάλα","en":"Milk","ru":"Молоко"}'::jsonb, 'dairy', 1::bigint),
            ('"Candles"'::jsonb, null, 1::bigint) $$,
  'B sees what was bought, the same product once per day');
update shopping_items set ticked = false where name = '"Candles"';
delete from shopping_items;
select results_eq($$ select name ->> 'en' from often_bought $$, $$ values ('Milk') $$,
  'unticked is forgotten, removed from the list is not');
select throws_ok($$ insert into purchases (item_id, name) values (gen_random_uuid(), '"X"') $$,
  '42501', null, 'nobody adds purchases by hand');
select throws_ok($$ update purchases set name = '"X"' $$, '42501', null, 'or changes them');
select throws_ok($$ delete from purchases $$, '42501', null, 'or deletes them');
reset role;
insert into purchases (item_id, name, bought_at) values
  (gen_random_uuid(), '{"el":"Γ","en":"Milk","ru":"М"}', now() - interval '7 days'),
  (gen_random_uuid(), '"Sun cream"', now() - interval '200 days');
select pg_temp.sign_in('a');
select results_eq($$ select name ->> 'el', times from often_bought $$, $$ values ('Γάλα', 2::bigint) $$,
  'counts days, uses the latest name and leaves out what is long ago');
select pg_temp.sign_in('b');

-- Our week ----------------------------------------------------------------------------------
delete from planned_meals;
select lives_ok($$ insert into planned_meals (date, recipe_id) values ('2026-12-28', 'soup'), ('2026-12-29', 'stew') $$,
  'B plans two days');
select pg_temp.sign_in('a');
select lives_ok($$ insert into planned_meals (date, recipe_id, added) values ('2026-12-28', 'pie', false)
  on conflict (date) do update set date = excluded.date, recipe_id = excluded.recipe_id, added = excluded.added $$,
  'A chooses something else for one of them');
select isnt_empty($$ update planned_meals set added = true
  where date in ('2026-12-28', '2026-12-29') and not added returning recipe_id $$, 'the first to add the ingredients');
select is((select count(*) from planned_meals where added), 2::bigint, 'gets every meal');
select pg_temp.sign_in('b');
select is_empty($$ update planned_meals set added = true
  where date in ('2026-12-28', '2026-12-29') and not added returning recipe_id $$, 'the second gets none');
select isnt_empty($$ delete from planned_meals where date = '2026-12-29' returning date $$, 'B clears a day of A');
select throws_ok($$ insert into planned_meals (date, recipe_id) values ('2026-12-30', '') $$, '23514', null,
  'a planned day has a recipe');

-- Tonight -----------------------------------------------------------------------------------
select lives_ok($$ insert into dinner_votes (date, recipe_id, wanted) values ('2026-12-28', 'soup', true) $$, 'B votes');
select lives_ok($$ insert into dinner_votes (date, recipe_id, wanted) values ('2026-12-28', 'soup', true)
  on conflict (date, person, recipe_id) do update
  set date = excluded.date, recipe_id = excluded.recipe_id, wanted = excluded.wanted $$, 'B can send a vote again');
select throws_ok($$ insert into dinner_votes (date, person, recipe_id, wanted) values ('2026-12-28', 'a', 'soup', true) $$,
  '42501', null, 'B cannot vote as A');
select pg_temp.sign_in('a');
select isnt_empty($$ select 1 from dinner_votes where person = 'b' and wanted $$, 'A sees what B wants');
select is_empty($$ update dinner_votes set wanted = false returning recipe_id $$, 'A cannot change a vote of B');
select is_empty($$ delete from dinner_votes returning recipe_id $$, 'A cannot take back a vote of B');
select throws_ok($$ update dinner_votes set person = 'a' $$, '42501', null, 'or make it their own');
select pg_temp.sign_in('b');

-- Likes and profiles ------------------------------------------------------------------------
select lives_ok($$ insert into recipe_likes (recipe_id) values ('soup') $$, 'B likes a recipe');
select throws_ok($$ insert into recipe_likes (person, recipe_id) values ('a', 'soup') $$, '42501', null,
  'B cannot like something as A');
select pg_temp.sign_in('a');
select is_empty($$ delete from recipe_likes returning recipe_id $$, 'A cannot take back B''s like');
select throws_ok($$ update profiles set person = 'b' $$, '42501', null, 'nobody can change a profile');

-- A stranger with an account ----------------------------------------------------------------
select pg_temp.sign_in('c');
select is((select count(*) from profiles) + (select count(*) from daily_steps)
  + (select count(*) from shopping_items) + (select count(*) from wishes)
  + (select count(*) from recipe_likes) + (select count(*) from purchases)
  + (select count(*) from often_bought) + (select count(*) from planned_meals) + (select count(*) from dinner_votes)
  + (select count(*) from steps_connections), 0::bigint,
  'a stranger sees nothing');
select throws_ok($$ insert into shopping_items (name) values ('"Spam"') $$, null, null, 'a stranger adds nothing');
select throws_ok($$ insert into wishes (name, owner) values ('Spam', 'a') $$, null, null, 'not even a wish');
select throws_ok($$ insert into planned_meals (date, recipe_id) values ('2027-01-01', 'spam') $$, '42501', null, 'or a meal');
select throws_ok($$ insert into dinner_votes (date, recipe_id, wanted) values ('2027-01-01', 'spam', true) $$, null, null, 'a stranger has no vote');
select is_empty($$ update planned_meals set recipe_id = 'spam' returning date $$, 'a stranger changes no plan');
select throws_ok($$ select correct_steps('2026-12-25', 1) $$, null, null, 'or steps');
select throws_ok($$ insert into profiles values
  ('00000000-0000-4000-8000-00000000000c', 'a', 'Eve') $$, '42501', null, 'and cannot join');
select is_empty($$ delete from shopping_items returning id $$, 'a stranger deletes nothing');
select set_config('realtime.topic', 'person:a', true);
select is_empty('select 1 from realtime.messages', 'a stranger hears nothing');

-- Not signed in -----------------------------------------------------------------------------
select set_config('request.jwt.claims', '{"role":"anon"}', true);
set local role anon;
select throws_ok('select * from wishes', '42501', null, 'without signing in there is no reading');
select throws_ok('select * from steps_connections', '42501', null, 'not through the view either');
select throws_ok($$ select correct_steps('2026-12-25', 1) $$, '42501', null, 'and no calling functions');
select throws_ok($$ select add_recipe_items('x', '"x"', '[]') $$, '42501', null, 'none of them');
reset role;

select * from finish();
rollback;
