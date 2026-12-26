-- Automatic steps. An iPhone cannot sign in from a Shortcut, so it sends a private code instead.

-- One code per person. Only its hash is kept, so nobody can read a code back, not even here.
create table private.steps_codes (
  person text primary key references public.profiles (person) on delete cascade,
  code_hash text not null unique,
  created_at timestamptz not null default now()
);

alter table private.steps_codes enable row level security;
revoke all on private.steps_codes from public, anon, authenticated;

create function private.hash_steps_code(code text) returns text
  language sql immutable set search_path = ''
  as $$ select encode(sha256(convert_to(code, 'UTF8')), 'hex') $$;

revoke all on function private.hash_steps_code(text) from public, anon, authenticated;

-- Makes a code for the signed-in person and returns it, once. Their old code stops working.
create function public.create_steps_code() returns text
  language plpgsql security definer set search_path = ''
  as $$
declare
  me text := private.current_person();
  -- Two random ids are 244 random bits, far too many to guess.
  code text := 'vmeste_' || replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '');
begin
  if me is null then
    raise exception 'Only the two people can make a code' using errcode = '42501';
  end if;
  insert into private.steps_codes (person, code_hash) values (me, private.hash_steps_code(code))
  on conflict (person) do update set code_hash = excluded.code_hash, created_at = now();
  return code;
end
$$;

revoke all on function public.create_steps_code() from public, anon;
grant execute on function public.create_steps_code() to authenticated;

-- Saves what an iPhone sent. Only the `steps` Edge Function calls it. Answers 'saved',
-- 'unknownCode' or 'badDays'. The code decides whose steps they are.
create function public.record_steps(code text, days jsonb) returns text
  language plpgsql security definer set search_path = ''
  as $$
declare
  -- The phone's date can be a day ahead of or behind the date here.
  oldest constant date := (now() at time zone 'utc')::date - 8;
  newest constant date := (now() at time zone 'utc')::date + 1;
  sender text;
begin
  select person into sender from private.steps_codes
  where code_hash = private.hash_steps_code(code);
  if sender is null then
    return 'unknownCode';
  end if;

  if jsonb_typeof(days) is distinct from 'array' or jsonb_array_length(days) not between 1 and 31 then
    return 'badDays';
  end if;
  if exists (
    select from jsonb_array_elements(days) as sent (day)
    where case
      when jsonb_typeof(day -> 'date') = 'string' and jsonb_typeof(day -> 'steps') = 'number'
        then day ->> 'date' ~ '^\d{4}-\d{2}-\d{2}$'
          and pg_input_is_valid(day ->> 'date', 'date')
          and (day ->> 'steps')::numeric between 0 and 100000
          -- A Greek phone could write 9,900 as 9.900. Refuse that instead of saving 10 steps.
          and (day ->> 'steps')::numeric % 1 = 0
      else false
    end is not true
  ) then
    return 'badDays';
  end if;

  -- Other days are left out instead of refused: "the last 7 days" can reach into an eighth.
  -- A day's count only grows, so a lower one is incomplete: a locked iPhone can report 0.
  insert into public.daily_steps as saved (person, date, automatic, automatic_at)
  select sender, (day ->> 'date')::date, max((day ->> 'steps')::numeric)::integer, now()
  from jsonb_array_elements(days) as sent (day)
  where (day ->> 'date')::date between oldest and newest
  group by (day ->> 'date')::date
  on conflict (person, date) do update
    set automatic = greatest(saved.automatic, excluded.automatic),
      automatic_at = excluded.automatic_at;

  return case when found then 'saved' else 'badDays' end;
end
$$;

revoke all on function public.record_steps(text, jsonb) from public, anon, authenticated;
grant execute on function public.record_steps(text, jsonb) to service_role;
