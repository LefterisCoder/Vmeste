begin;
create extension if not exists pgtap with schema extensions;
set local search_path = public, extensions;
select no_plan();

delete from public.trips;
insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-0000000000a1', 'a@trip.test'),
  ('00000000-0000-0000-0000-0000000000b1', 'b@trip.test'),
  ('00000000-0000-0000-0000-0000000000c1', 'c@trip.test');
insert into public.profiles (user_id, person, display_name) values
  ('00000000-0000-0000-0000-0000000000a1', 'a', 'Ada'),
  ('00000000-0000-0000-0000-0000000000b1', 'b', 'Ben')
on conflict (person) do update set user_id = excluded.user_id;

create function pg_temp.sign_in(who text) returns void language sql as $$
  select set_config('role', 'authenticated', true), set_config('request.jwt.claims',
    json_build_object('sub', '00000000-0000-0000-0000-0000000000' || who || '1', 'role', 'authenticated')::text, true)
$$;
create function pg_temp.trip() returns uuid language sql immutable as $$
  select '00000000-0000-0000-0000-000000000001'::uuid
$$;

select pg_temp.sign_in('a');
select lives_ok($$ insert into trips (id, name, goal_cents, starts_on, ends_on)
  values (pg_temp.trip(), 'Lviv', 80000, '2100-05-01', '2100-05-08') $$, 'A plans a trip');
select lives_ok($$ insert into trips (name, goal_cents) values ('Some day', 100) $$, 'dates are optional');
select throws_ok($$ insert into trips (name, goal_cents) values ('x', 0) $$, '23514', null, 'a goal is needed');
select throws_ok($$ insert into trips (name, goal_cents) values (' ', 100) $$, '23514', null, 'and a name');
select throws_ok($$ insert into trips (name, goal_cents, starts_on, ends_on)
  values ('x', 100, '2100-05-08', '2100-05-01') $$, '23514', null, 'the end comes after the start');
select throws_ok($$ insert into trips (name, goal_cents, ends_on) values ('x', 100, '2100-05-01') $$,
  '23514', null, 'an end needs a start');
select lives_ok($$ insert into trip_savings (trip_id, cents) values (pg_temp.trip(), 5000) $$, 'A saves');
select throws_ok($$ insert into trip_savings (trip_id, cents, person) values (pg_temp.trip(), 5000, 'b') $$,
  '42501', null, 'never in the name of B');
select throws_ok($$ insert into trip_savings (trip_id, cents) values (pg_temp.trip(), -100) $$, '23514', null,
  'only amounts above zero');
select throws_ok($$ update trip_savings set cents = 1 $$, '42501', null, 'an amount is not rewritten');

select pg_temp.sign_in('b');
select lives_ok($$ insert into trip_savings (trip_id, cents) values (pg_temp.trip(), 2500) $$, 'B saves too');
select results_eq('select person, cents from trip_savings order by person',
  $$ values ('a', 5000), ('b', 2500) $$, 'and both see who saved what');
select isnt_empty($$ update trips set goal_cents = 90000 where id = pg_temp.trip() returning id $$, 'B changes the goal');

select pg_temp.sign_in('c');
select is_empty($$ select 1 from trips $$, 'a stranger sees no trips');
select is_empty($$ select 1 from trip_savings $$, 'and no savings');
select throws_ok($$ insert into trips (name, goal_cents) values ('x', 100) $$, '42501', null, 'adds none');
select throws_ok($$ insert into trip_savings (trip_id, cents) values (pg_temp.trip(), 100) $$, null, null, 'saves nothing');
select is_empty($$ update trips set name = 'x' returning id $$, 'changes none');
select is_empty($$ delete from trips returning id $$, 'deletes none');
select is_empty($$ delete from trip_savings returning id $$, 'and takes nothing');
select set_config('role', 'anon', true);
select throws_ok($$ select 1 from trips $$, '42501', null, 'signed out: no trips');
select throws_ok($$ select 1 from trip_savings $$, '42501', null, 'signed out: no savings');

select pg_temp.sign_in('b');
select isnt_empty($$ delete from trip_savings where person = 'a' returning id $$, 'a mistake can be removed');
select isnt_empty($$ delete from trips where id = pg_temp.trip() returning id $$, 'a trip can be deleted');
select is_empty($$ select 1 from trip_savings $$, 'with its savings');

select * from finish();
rollback;
