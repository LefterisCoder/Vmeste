begin;
create extension if not exists pgtap with schema extensions;
set local search_path = public, extensions;
select no_plan();

delete from public.tasks;
delete from public.push_subscriptions;
insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-0000000000a1', 'a@task.test'),
  ('00000000-0000-0000-0000-0000000000b1', 'b@task.test'),
  ('00000000-0000-0000-0000-0000000000c1', 'c@task.test');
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
create function pg_temp.task(number int) returns uuid language sql immutable as $$
  select ('00000000-0000-0000-0000-00000000000' || number)::uuid
$$;

-- Who may do what ------------------------------------------------------------------------------
select pg_temp.sign_in('a');
select pg_temp.phone('a', 'Europe/Athens');
select lives_ok($$ insert into tasks (id, title, person, day, remind_at)
  values (pg_temp.task(1), 'Pay the electricity', 'both', '2100-06-10', '18:00') $$, 'A adds a task');
select lives_ok($$ insert into tasks (id, title, person, day, remind_at)
  values (pg_temp.task(2), 'Call the plumber', 'b', '2100-06-10', '18:00') $$, 'also one for B');
select lives_ok($$ insert into tasks (id, title) values (pg_temp.task(3), 'Fix the lamp') $$, 'a day is optional');
select throws_ok($$ insert into tasks (title, remind_at) values ('x', '18:00') $$, '23514', null,
  'a reminder needs a day');
select throws_ok($$ insert into tasks (title) values ('  ') $$, '23514', null, 'a title is needed');
select throws_ok($$ insert into tasks (title, person) values ('x', 'c') $$, '23514', null, 'for one of the two');
select throws_ok($$ update tasks set created_at = now() $$, '42501', null, 'nobody changes when it was added');
select throws_ok($$ select claim_task_reminders() $$, '42501', null, 'nobody takes the reminders');

select pg_temp.sign_in('b');
select pg_temp.phone('b', 'Europe/London');
select results_eq('select count(*) from tasks', $$ values (3::bigint) $$, 'B sees all of them');
select isnt_empty($$ update tasks set done = true where id = pg_temp.task(3) returning id $$, 'B ticks one of A');
select isnt_empty($$ delete from tasks where id = pg_temp.task(3) returning id $$, 'and removes it');

select pg_temp.sign_in('c');
select is_empty($$ select 1 from tasks $$, 'a stranger sees none');
select throws_ok($$ insert into tasks (title) values ('x') $$, '42501', null, 'adds none');
select is_empty($$ update tasks set done = true returning id $$, 'changes none');
select is_empty($$ delete from tasks returning id $$, 'and removes none');
select set_config('role', 'anon', true);
select throws_ok($$ select 1 from tasks $$, '42501', null, 'signed out: nothing');

-- When reminders are due: 18:00 is 15:00Z in Athens and 17:00Z in London --------------------------
select set_config('role', 'service_role', true);
create function pg_temp.due(at text) returns text language sql as $$
  select coalesce(string_agg(right(endpoint, 1) || right(task_id::text, 1), ','
    order by endpoint, task_id), '') from claim_task_reminders(at::timestamptz)
$$;
select is(pg_temp.due('2100-06-10 14:59Z'), '', 'nothing too early');
select is(pg_temp.due('2100-06-10 15:00Z'), 'a1', 'A at six in Athens, without the task of B');
select is(pg_temp.due('2100-06-10 15:01Z'), '', 'only once');
select is(pg_temp.due('2100-06-10 17:30Z'), 'b1,b2', 'B at six in London, also after an interruption');
select lives_ok($$ select return_task_reminder(pg_temp.task(2), 'https://web.push.apple.com/b', '2100-06-10 17:00Z') $$,
  'one could not be sent');
select is(pg_temp.due('2100-06-10 17:31Z'), 'b2', 'so it is tried again');

select pg_temp.sign_in('a');
update tasks set remind_at = '20:00' where id = pg_temp.task(1);
update tasks set remind_at = '20:00', done = true where id = pg_temp.task(2);
select set_config('role', 'service_role', true);
select is(pg_temp.due('2100-06-10 19:00Z'), 'a1,b1', 'a new time reminds again, but not when it is done');
select pg_temp.sign_in('a');
update tasks set day = '2100-06-11' where id = pg_temp.task(1);
select set_config('role', 'service_role', true);
select is(pg_temp.due('2100-06-12 06:00Z'), '', 'nothing that is hours old');

-- Every hour --------------------------------------------------------------------------------------
select pg_temp.sign_in('a');
delete from tasks;
select lives_ok($$ insert into tasks (id, title, person, day, remind_at, repeat_hourly)
  values (pg_temp.task(4), 'Bins', 'a', '2100-06-20', '20:30', true) $$, 'a reminder can repeat');
select set_config('role', 'service_role', true);
select is(pg_temp.due('2100-06-20 17:29Z'), '', 'nothing before the first');
select is(pg_temp.due('2100-06-20 17:30Z'), 'a4', 'the first at half past eight');
select is(pg_temp.due('2100-06-20 18:29Z'), '', 'then an hour of silence');
select is(pg_temp.due('2100-06-20 18:30Z'), 'a4', 'the next one an hour later');
select is(pg_temp.due('2100-06-20 18:31Z'), '', 'once');
select is(pg_temp.due('2100-06-20 20:40Z'), 'a4', 'only the latest one after an interruption');
select is(pg_temp.due('2100-06-20 21:30Z'), '', 'none after midnight in Athens');
select is(pg_temp.due('2100-06-21 17:30Z'), '', 'and none the next day');
select pg_temp.sign_in('a');
update tasks set day = '2100-06-22', remind_at = '09:00' where id = pg_temp.task(4);
select set_config('role', 'service_role', true);
select is(pg_temp.due('2100-06-22 06:00Z'), 'a4', 'again on a new day');
select pg_temp.sign_in('a');
update tasks set done = true where id = pg_temp.task(4);
select set_config('role', 'service_role', true);
select is(pg_temp.due('2100-06-22 07:00Z'), '', 'silent once it is done');
select pg_temp.sign_in('a');
update tasks set done = false, remind_at = null where id = pg_temp.task(4);
select set_config('role', 'service_role', true);
select is(pg_temp.due('2100-06-22 08:00Z'), '', 'and without a time');

select set_config('role', 'postgres', true);
select results_eq($$ select schedule from cron.job where jobname = 'task-reminders' $$,
  $$ values ('* * * * *') $$, 'runs every minute');
select lives_ok('select private.call_task_reminders()', 'the call works');
select is_empty('select 1 from net.http_request_queue where url like ''%task-reminders''',
  'and asks for nothing when nothing is due');

select * from finish();
rollback;
