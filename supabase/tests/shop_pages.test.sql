begin;
create extension if not exists pgtap with schema extensions;
set local search_path = public, extensions;
select no_plan();
delete from net.http_request_queue;

select set_config('role', 'authenticated', true);
select throws_ok($$ select open_shop_page('https://www.skroutz.gr/s/1/a.html') $$, '42501', null,
  'people cannot open pages');
select throws_ok('select take_shop_page(1)', '42501', null, 'or read what came back');
select set_config('role', 'anon', true);
select throws_ok('select take_shop_page(1)', '42501', null, 'and nobody else can');

select set_config('role', 'service_role', true);
select is(open_shop_page(link), null, 'does not open ' || link) from unnest(array[
  'http://www.skroutz.gr/s/1/a.html', 'https://www.skroutz.gr/account/', 'https://skroutz.gr.evil.test/s/1/a',
  'https://www.skroutz.gr@evil.test/s/1/a', 'https://www.skroutz.gr:81/s/1/a', 'http://127.0.0.1/s/1/a',
  E'https://www.skroutz.gr/s/1/a\nhttps://evil.test', 'https://evil.test/?https://www.skroutz.gr/s/1/a'
]) as link;
select isnt(open_shop_page('https://www.skroutz.gr/s/57912615/Lamp.html?utm_source=ios'), null, 'opens a product');
select set_config('role', 'postgres', true);
select results_eq('select url from net.http_request_queue',
  array['https://www.skroutz.gr/s/57912615/Lamp.html?utm_source=ios'], 'and only that');

insert into net._http_response (id, status_code, content) values (-7, 200, '<p>'), (-8, null, null);
select set_config('role', 'service_role', true);
select is(take_shop_page(-9), null, 'still on its way');
select is(take_shop_page(-7), '{"status": 200, "html": "<p>"}'::jsonb, 'the page');
select is(take_shop_page(-7), null, 'is forgotten afterwards');
select is(take_shop_page(-8), '{"status": 0, "html": ""}'::jsonb, 'the shop did not answer');

select * from finish();
rollback;
