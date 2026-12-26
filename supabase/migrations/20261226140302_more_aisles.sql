-- More aisles, in shop order. 'meatAndDairy' stays for older items and older versions of the app.
alter table public.shopping_items
  drop constraint shopping_items_aisle_check,
  add constraint shopping_items_aisle_check check (aisle in (
    'vegetables', 'bakery', 'meatAndFish', 'dairy', 'meatAndDairy', 'cupboard', 'snacks',
    'drinks', 'frozen', 'household', 'personalCare'
  ));
