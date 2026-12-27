-- A small copy of the shop's picture. It is part of the wish, so the rules that hide a surprise
-- also hide its picture, and it goes when the wish goes. The app makes it small enough.
alter table public.wishes add column picture text check (
  length(picture) <= 40000 and picture ~ '^data:image/jpeg;base64,[A-Za-z0-9+/]+=*$'
);

grant insert (picture), update (picture) on public.wishes to authenticated;
