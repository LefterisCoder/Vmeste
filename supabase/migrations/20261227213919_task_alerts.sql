-- Tells a person what the other one added to the to-do list, in the same way as for the wishlist:
-- as soon as it is saved, and the schedule tries again what could not be sent.

-- Empty for tasks from before this. Nobody can set it, so it is always who is signed in.
alter table public.tasks add column created_by text
  default private.current_person() references public.profiles (person);
create index tasks_created_by on public.tasks (created_by);

alter table public.push_subscriptions add column tasks boolean not null default true;
comment on column public.push_subscriptions.tasks is
  'Whether this phone also hears about new tasks.';
grant update (tasks) on public.push_subscriptions to authenticated;

create table private.new_tasks (
  task_id uuid not null references public.tasks (id) on delete cascade,
  endpoint text not null references public.push_subscriptions (endpoint) on delete cascade,
  added_at timestamptz not null default now(),
  primary key (endpoint, task_id)
);
create index new_tasks_task on private.new_tasks (task_id);
revoke all on private.new_tasks from public, anon, authenticated;
alter table private.new_tasks enable row level security;

create function private.phones_with_new_tasks(at timestamptz) returns setof text
  language sql stable security definer set search_path = ''
  as $$
  select distinct endpoint from private.new_tasks where added_at <= at
$$;

-- The Edge Function `shopping-alerts` sends the news of all three lists.
create or replace function private.call_shopping_alerts() returns void
  language sql security definer set search_path = ''
  as $$
  select net.http_post(
    url := address.decrypted_secret || '/functions/v1/shopping-alerts',
    headers := jsonb_build_object(
      'Content-Type', 'application/json', 'X-Schedule-Secret', schedule.decrypted_secret
    ),
    timeout_milliseconds := 30000
  )
  from vault.decrypted_secrets as address, vault.decrypted_secrets as schedule
  where address.name = 'project_url' and schedule.name = 'matches_schedule'
    and (
      exists (select private.phones_with_new_items(now()))
      or exists (select private.phones_with_new_wishes(now()))
      or exists (select private.phones_with_new_tasks(now()))
    )
$$;

create function private.remember_new_tasks() returns trigger
  language plpgsql security definer set search_path = ''
  as $$
begin
  insert into private.new_tasks (task_id, endpoint)
  select added.id, phones.endpoint
  from added join public.push_subscriptions as phones
    on phones.person <> added.created_by and phones.tasks
  on conflict do nothing;
  if found then
    begin
      -- The request leaves only after the task is saved.
      perform private.call_shopping_alerts();
    exception when others then
      -- A task must be saved in any case. The schedule sends the news within a minute.
      raise warning 'Could not ask for the alerts: %', sqlerrm;
    end;
  end if;
  return null;
end
$$;

create trigger remember_new_tasks after insert on public.tasks
  referencing new table as added
  for each statement execute function private.remember_new_tasks();

-- Like `claim_new_wishes`.
create function public.claim_new_tasks(at timestamptz default now())
  returns table (
    endpoint text, p256dh text, auth text, language text,
    added_by text, names jsonb, item_ids uuid[], added_at timestamptz
  )
  language sql security definer set search_path = ''
  as $$
  with taken as (
    delete from private.new_tasks as waiting
    where waiting.endpoint in (select private.phones_with_new_tasks(at))
    returning waiting.endpoint, waiting.task_id, waiting.added_at
  )
  select phones.endpoint, phones.p256dh, phones.auth, phones.language, people.display_name,
    jsonb_agg(tasks.title order by tasks.created_at, tasks.id),
    array_agg(tasks.id order by tasks.created_at, tasks.id), min(taken.added_at)
  from taken
    join public.push_subscriptions as phones on phones.endpoint = taken.endpoint and phones.tasks
    join public.tasks on tasks.id = taken.task_id and not tasks.done
    join public.profiles as people on people.person = tasks.created_by and people.person <> phones.person
  where taken.added_at > at - interval '3 hours'
  group by phones.endpoint, people.display_name
$$;

create function public.return_new_tasks(endpoint text, item_ids uuid[], added_at timestamptz)
  returns void
  language sql security definer set search_path = ''
  as $$
  insert into private.new_tasks (task_id, endpoint, added_at)
  select tasks.id, phones.endpoint, $3
  from public.tasks cross join public.push_subscriptions as phones
  where tasks.id = any ($2) and phones.endpoint = $1
  on conflict do nothing
$$;

revoke all on function private.phones_with_new_tasks(timestamptz), private.remember_new_tasks(),
  public.claim_new_tasks(timestamptz), public.return_new_tasks(text, uuid[], timestamptz)
  from public, anon, authenticated;
grant execute on function public.claim_new_tasks(timestamptz),
  public.return_new_tasks(text, uuid[], timestamptz) to service_role;
