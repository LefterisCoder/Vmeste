-- Skroutz answers the database, but not the Edge Function `product`. So the function can ask the
-- database to open a page there, and to nowhere else.

create function public.open_shop_page(link text) returns bigint
  language sql security definer set search_path = ''
  as $$
  select net.http_get(
    url := link,
    headers := jsonb_build_object(
      'Accept', 'text/html,application/xhtml+xml',
      'Accept-Language', 'el,en;q=0.8',
      'User-Agent', 'Mozilla/5.0 (compatible; LinkPreview/1.0)'
    ),
    timeout_milliseconds := 8000
  )
  where link ~ '^https://www\.skroutz\.gr/s/\d+/[^\s\\]*$' and length(link) <= 2000
$$;

-- Gives out a page once and forgets it, because it may be a surprise. Null while it is on its way.
create function public.take_shop_page(request bigint) returns jsonb
  language sql security definer set search_path = ''
  as $$
  delete from net._http_response where id = request
  returning jsonb_build_object('status', coalesce(status_code, 0), 'html', coalesce(content, ''))
$$;

revoke all on function public.open_shop_page(text), public.take_shop_page(bigint)
  from public, anon, authenticated;
grant execute on function public.open_shop_page(text), public.take_shop_page(bigint)
  to service_role;
