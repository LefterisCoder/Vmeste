-- Tries the steps codes and what an iPhone may send. Everything is rolled back.
begin;
create extension if not exists pgtap with schema extensions;
set search_path = public, extensions;
select no_plan();

delete from public.recipe_likes; delete from public.wishes; delete from public.shopping_items;
delete from public.daily_steps; delete from public.profiles;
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
create function pg_temp.day(ago integer) returns date language sql as $$
  select (now() at time zone 'utc')::date - ago
$$;
create function pg_temp.sent(ago integer, steps numeric) returns jsonb language sql as $$
  select jsonb_build_array(jsonb_build_object('date', pg_temp.day(ago), 'steps', steps))
$$;
create temporary table codes (name text primary key, code text);
grant all on codes to authenticated;

-- Making codes ---------------------------------------------------------------------------------
select pg_temp.sign_in('a');
insert into codes values ('a', create_steps_code());
select throws_ok('select * from private.steps_codes', '42501', null, 'codes cannot be read back');
select throws_ok($$ select record_steps('x', '[]') $$, '42501', null, 'the app cannot send steps');
select pg_temp.sign_in('b');
insert into codes values ('b', create_steps_code());
select pg_temp.sign_in('c');
select throws_ok('select create_steps_code()', '42501', null, 'a stranger gets no code');
set local role anon;
select throws_ok('select create_steps_code()', '42501', null, 'nor does someone not signed in');
select throws_ok($$ select record_steps('x', '[]') $$, '42501', null, 'who cannot send steps either');
reset role;
select matches((select code from codes where name = 'a'), '^vmeste_[0-9a-f]{64}$', 'a code is long');
select isnt((select code from codes where name = 'a'), (select code from codes where name = 'b'), 'and unique');
select is_empty(
  'select 1 from private.steps_codes join codes on position(code in steps_codes::text) > 0',
  'only the hash is stored');

-- Sending --------------------------------------------------------------------------------------
create function pg_temp.send(who text, days jsonb) returns text language sql as $$
  select public.record_steps((select code from codes where name = who), days)
$$;
create function pg_temp.steps(who text, ago integer) returns text language sql as $$
  select concat_ws(' ', automatic, 'corrected ' || corrected) from public.daily_steps
  where person = who and date = pg_temp.day(ago)
$$;
select is(pg_temp.send('a', pg_temp.sent(0, 6800) || pg_temp.sent(1, 9900)), 'saved', 'A sends two days');
select is(pg_temp.steps('a', 0), '6800', 'today is saved');
select is(pg_temp.steps('a', 1), '9900', 'and yesterday');
select is_empty($$ select 1 from daily_steps where person = 'b' $$, 'B has nothing');
select is(pg_temp.send('b', '[]'::jsonb || jsonb_set(pg_temp.sent(0, 10), '{0,person}', '"a"')), 'saved',
  'B claims to be A');
select is(pg_temp.steps('a', 0) || ', ' || pg_temp.steps('b', 0), '6800, 10', 'but the code decides');

select is(pg_temp.send('a', pg_temp.sent(0, 6800)), 'saved', 'sending twice is harmless');
select is(pg_temp.steps('a', 0), '6800', 'and changes nothing');
select pg_temp.send('a', pg_temp.sent(0, 0));
select is(pg_temp.steps('a', 0), '6800', 'a locked iPhone''s 0 does not replace a real number');
select pg_temp.send('a', pg_temp.sent(0, 7000));
select is(pg_temp.steps('a', 0), '7000', 'a higher number does');
select pg_temp.send('a', pg_temp.sent(0, 7100) || pg_temp.sent(0, 7200));
select is(pg_temp.steps('a', 0), '7200', 'the same day twice in one message is fine');

-- Corrections ----------------------------------------------------------------------------------
select pg_temp.sign_in('a');
select correct_steps(pg_temp.day(0), 5000);
reset role;
select pg_temp.send('a', pg_temp.sent(0, 12000));
select is(pg_temp.steps('a', 0), '12000 corrected 5000', 'a correction survives a later update');

-- What is refused ------------------------------------------------------------------------------
select is(pg_temp.send('a', days::jsonb), 'badDays', 'refused: ' || coalesce(days, 'nothing')) from (values
  (null), ('null'), ('[]'), ('{}'), ('"text"'), ('[1]'), ('[null]'), ('[{"date":"2026-12-26"}]'),
  ('[{"steps":1}]'), ('[{"date":"2026-02-31","steps":1}]'), ('[{"date":"today","steps":1}]'),
  ('[{"date":"26/12/2026","steps":1}]'), ('[{"date":"2000-01-01","steps":1}]'),
  ('[{"date":"2999-01-01","steps":1}]')
) as bad (days);
select is(pg_temp.send('a', pg_temp.sent(2, steps)), 'badDays', 'refused: ' || steps || ' steps')
from unnest(array[-1, 100001, 1e30, 9.9]) as steps;
select is(pg_temp.send('a', jsonb_set(pg_temp.sent(2, 1), '{0,steps}', '"5"')), 'badDays', 'refused: text');
select is(pg_temp.send('a', pg_temp.sent(3, 5) || pg_temp.sent(2, -1)), 'badDays', 'one bad day');
select is(pg_temp.steps('a', 3), null, 'means that nothing is saved');
select is(pg_temp.send('a', pg_temp.sent(4, 40) || pg_temp.sent(30, 1)), 'saved', 'an old day is left out');
select is(pg_temp.steps('a', 4) || coalesce(pg_temp.steps('a', 30), ''), '40', 'and the rest is saved');
select is(pg_temp.send('a', (select jsonb_agg(pg_temp.sent(0, 1) -> 0) from generate_series(1, 32))),
  'badDays', 'refused: too many days');
select is(record_steps('vmeste_wrong', pg_temp.sent(0, 1)), 'unknownCode', 'a wrong code');
select is(record_steps(null, pg_temp.sent(0, 1)), 'unknownCode', 'no code');

-- Replacing a code -----------------------------------------------------------------------------
select pg_temp.sign_in('a');
insert into codes values ('new', create_steps_code());
reset role;
select is(pg_temp.send('a', pg_temp.sent(0, 1)), 'unknownCode', 'the old code stops working');
select is(pg_temp.send('new', pg_temp.sent(0, 1)), 'saved', 'the new one works');
select is(pg_temp.send('b', pg_temp.sent(0, 1)), 'saved', 'and B''s code still does');

select * from finish();
rollback;
