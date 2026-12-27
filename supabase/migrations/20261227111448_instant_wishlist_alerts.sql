-- News about a wish leaves as soon as the wish is saved. Wishes come one at a time, so there is
-- nothing to wait for. The schedule stays, and tries again what could not be sent.

create or replace function private.phones_with_new_wishes(at timestamptz) returns setof text
  language sql stable security definer set search_path = ''
  as $$
  select distinct endpoint from private.new_wishes where added_at <= at
$$;

create or replace function private.remember_new_wishes() returns trigger
  language plpgsql security definer set search_path = ''
  as $$
begin
  insert into private.new_wishes (wish_id, endpoint)
  select added.id, phones.endpoint
  from added join public.push_subscriptions as phones
    on phones.person <> added.created_by and phones.wishlist
  where not added.surprise
  on conflict do nothing;
  if found then
    begin
      -- The request leaves only after the wish is saved.
      perform private.call_shopping_alerts();
    exception when others then
      -- A wish must be saved in any case. The schedule sends the news within a minute.
      raise warning 'Could not ask for the alerts: %', sqlerrm;
    end;
  end if;
  return null;
end
$$;
