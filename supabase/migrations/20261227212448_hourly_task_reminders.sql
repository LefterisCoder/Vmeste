-- A reminder can come again every hour, until the task is done or its day is over.

alter table public.tasks add column repeat_hourly boolean not null default false;
grant insert (repeat_hourly), update (repeat_hourly) on public.tasks to authenticated;

-- What has to be sent at a moment. After an interruption, reminders of the last three hours
-- follow, but of a task that repeats only the latest one.
create or replace function private.due_task_reminders(at timestamptz)
  returns table (
    endpoint text, p256dh text, auth text, language text, time_zone text,
    task_id uuid, title text, person text, due timestamptz
  )
  language sql stable security definer set search_path = ''
  as $$
  select phones.endpoint, phones.p256dh, phones.auth, phones.language, phones.time_zone,
    tasks.id, tasks.title, tasks.person, latest.due
  from public.tasks
    join public.push_subscriptions as phones on tasks.person in ('both', phones.person)
    cross join lateral (
      select (tasks.day + tasks.remind_at) at time zone phones.time_zone
    ) as first (due)
    cross join lateral (
      select first.due + case when tasks.repeat_hourly
        then greatest(0, floor(extract(epoch from at - first.due) / 3600)) * interval '1 hour'
        else interval '0' end
    ) as latest (due)
  where not tasks.done
    and latest.due <= at and latest.due > at - interval '3 hours'
    and (latest.due at time zone phones.time_zone)::date = tasks.day
    and not exists (
      select from private.sent_task_reminders as sent
      where sent.endpoint = phones.endpoint and sent.task_id = tasks.id and sent.due = latest.due
    )
$$;
