-- What has to be done at home, by one person or by both, with a reminder at a time of the day.

create table public.tasks (
  id uuid primary key default gen_random_uuid(),
  title text not null check (length(title) between 1 and 120 and title = btrim(title)),
  person text not null default 'both' check (person in ('a', 'b', 'both')),
  day date,
  -- When to remind, in the time zone of the phone that gets the reminder.
  remind_at time,
  done boolean not null default false,
  created_at timestamptz not null default now(),
  constraint a_reminder_needs_a_day check (remind_at is null or day is not null)
);

revoke all on public.tasks from public, anon, authenticated;
grant select, delete, insert (id, title, person, day, remind_at),
  update (title, person, day, remind_at, done) on public.tasks to authenticated;
alter table public.tasks enable row level security;

create policy "Both people see the tasks" on public.tasks
  for select to authenticated using ((select private.current_person()) is not null);
create policy "Both people add tasks" on public.tasks
  for insert to authenticated with check ((select private.current_person()) is not null);
create policy "Both people change tasks" on public.tasks
  for update to authenticated
  using ((select private.current_person()) is not null)
  with check ((select private.current_person()) is not null);
create policy "Both people remove tasks" on public.tasks
  for delete to authenticated using ((select private.current_person()) is not null);

create trigger notify_both after insert or update or delete on public.tasks
  for each statement execute function private.notify_both();

create table private.sent_task_reminders (
  task_id uuid not null references public.tasks (id) on delete cascade,
  endpoint text not null references public.push_subscriptions (endpoint) on delete cascade,
  -- A task that moves gets its reminder again.
  due timestamptz not null,
  primary key (endpoint, task_id, due)
);
create index sent_task_reminders_task on private.sent_task_reminders (task_id);
revoke all on private.sent_task_reminders from public, anon, authenticated;
alter table private.sent_task_reminders enable row level security;

-- What has to be sent at a moment. After an interruption, reminders of the last three hours follow.
create function private.due_task_reminders(at timestamptz)
  returns table (
    endpoint text, p256dh text, auth text, language text, time_zone text,
    task_id uuid, title text, person text, due timestamptz
  )
  language sql stable security definer set search_path = ''
  as $$
  select phones.endpoint, phones.p256dh, phones.auth, phones.language, phones.time_zone,
    tasks.id, tasks.title, tasks.person, moment.due
  from public.tasks
    join public.push_subscriptions as phones on tasks.person in ('both', phones.person)
    cross join lateral (select (tasks.day + tasks.remind_at) at time zone phones.time_zone) as moment (due)
  where not tasks.done
    and moment.due <= at and moment.due > at - interval '3 hours'
    and not exists (
      select from private.sent_task_reminders as sent
      where sent.endpoint = phones.endpoint and sent.task_id = tasks.id and sent.due = moment.due
    )
$$;

-- Gives out each reminder once, also when this runs twice at a time.
create function public.claim_task_reminders(at timestamptz default now())
  returns table (
    endpoint text, p256dh text, auth text, language text, time_zone text,
    task_id uuid, title text, person text, due timestamptz
  )
  language sql security definer set search_path = ''
  as $$
  with due as (
    select * from private.due_task_reminders(at)
  ), claimed as (
    insert into private.sent_task_reminders as sent (task_id, endpoint, due)
    select due.task_id, due.endpoint, due.due from due
    on conflict do nothing
    returning sent.task_id, sent.endpoint
  )
  select due.* from due join claimed using (task_id, endpoint)
$$;

-- Takes back a reminder that could not be sent, so that the next minute tries again.
create function public.return_task_reminder(task_id uuid, endpoint text, due timestamptz)
  returns void
  language sql security definer set search_path = ''
  as $$
  delete from private.sent_task_reminders as sent
  where sent.task_id = $1 and sent.endpoint = $2 and sent.due = $3
$$;

revoke all on function private.due_task_reminders(timestamptz),
  public.claim_task_reminders(timestamptz), public.return_task_reminder(uuid, text, timestamptz)
  from public, anon, authenticated;
grant execute on function public.claim_task_reminders(timestamptz),
  public.return_task_reminder(uuid, text, timestamptz) to service_role;

-- Runs every minute, so it calls the Edge Function `task-reminders` only when there is work.
-- Both functions know the same secret. Does nothing until `project_url` is in the vault.
create function private.call_task_reminders() returns void
  language sql security definer set search_path = ''
  as $$
  select net.http_post(
    url := address.decrypted_secret || '/functions/v1/task-reminders',
    headers := jsonb_build_object(
      'Content-Type', 'application/json', 'X-Schedule-Secret', schedule.decrypted_secret
    ),
    timeout_milliseconds := 30000
  )
  from vault.decrypted_secrets as address, vault.decrypted_secrets as schedule
  where address.name = 'project_url' and schedule.name = 'matches_schedule'
    and exists (select from private.due_task_reminders(now()))
$$;
revoke all on function private.call_task_reminders() from public, anon, authenticated;

select cron.schedule('task-reminders', '* * * * *', 'select private.call_task_reminders()');
-- pg_cron writes a line for every run and never removes any.
select cron.schedule('forget-runs', '17 3 * * *',
  $$delete from cron.job_run_details where end_time < now() - interval '7 days'$$);
