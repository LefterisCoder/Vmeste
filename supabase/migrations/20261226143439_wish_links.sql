-- Where a wish was found. The existing rules for wishes also protect the link of a surprise.
alter table public.wishes add column link text
  constraint wishes_link_check check (link ~ '^https?://' and length(link) <= 2000);

grant insert (link), update (link) on public.wishes to authenticated;
