# Vmeste

A private PWA for two people, both on iPhone: steps, food, supermarket list and wishlist.
The scope and design are in `design/BRIEF.md` and `design/screens/*.html`. That folder is git-ignored because this repository is public. If it is missing, ask for it.

## Commands

```bash
npm start              # dev server on http://localhost:4200, with sample data
npm run start:live     # the same with the real database, needs signing in
npm run lint           # ESLint
npm test               # unit tests, watch mode
npm test -- --watch=false
npm run build          # production build with the real database
npm run build:demo     # production build with sample data, for showing publicly
npm run format         # Prettier
```

Database, with Docker: `npx supabase start`, `npx supabase db reset`, `npx supabase test db`.

## Rules

- Never stage, commit or push. The owner makes every git commit.
- Never put secrets or personal data in the code. The repository is public. Only the project address and publishable key belong in `environment.live.ts`.
- Ask before adding a dependency that is not in the brief.
- Work on one phase at a time, then stop and summarise. All six phases are built.
- A phase is done when lint, unit tests and the production build pass and its screens are checked in a browser at 390x844 in Greek, English and Russian. The app is mostly used on iPhones, so also check 320 px wide, landscape, touch, and the notch and home bar areas. Say clearly what could not be checked.
- Match the design screens closely, but don't copy the prototype code.

## Angular

- Angular 22 with TypeScript 6.0. Check the official docs before using an API.
- Standalone, zoneless and OnPush are the defaults, so don't write them out.
- Use signals, `input()`/`output()`/`model()`, `inject()`, `resource()`, built-in control flow and Signal Forms.
- Use `@Service()` for singletons. No NgModules, no `any`, no constructor injection.
- No UI library. SCSS with the CSS custom properties in `src/styles/_tokens.scss`.

## Conventions

- `core` holds app-wide code, `shared` reusable UI, `features/<name>` one screen area.
- Components never talk to a backend. Each feature has a repository interface behind an `InjectionToken`, with a mock and a Supabase implementation. `Backend.enabled` picks one.
- All visible text goes through `I18n.translate()` with a typed key. `translations/en.ts` defines the keys.
- Numbers, dates and times go through `I18n`, which uses `Intl`.
- Days are `LocalDate` strings (YYYY-MM-DD) in the phone's time zone, never `Date` objects.
- Load data that both phones can change with `liveResource()`. It shows what the phone saved, reloads on changes and keeps the last value when a load fails.
- To add a recipe, add an entry to a file in `features/food/data/recipes`. Every text is needed in all three languages, and amounts must survive rounding to quarters. A new product also needs its price and calories. `sweet` keeps a dish out of "Tonight". `picture` is one of `PICTURE_NAMES`.
- Pictures are drawn, never photos, except for a wish with a link: it keeps a small copy of the shop's picture in `wishes.picture`, made by `smallPicture()`. Everywhere else `<app-picture>` shows `public/pictures/<name>.webp` (192×192), from Microsoft's Fluent Emoji in the 3D style. A new product needs a line in `features/supermarket/data/product-pictures.ts`. `pictureForText()` finds one for what people type, such as tasks, wishes and trips.
- The look is plain: white pages, 1px lines instead of boxes, weights 400 to 600, corners of 10px, buttons and text fields 16px. Plum is for the main buttons and what is chosen. One filled button (`.button--strong`) per area. Filters are `.tabs`, choices in a form `.chips`.
- Whoever adds something calls `Toasts.show()` once it is saved, never before. A change or a removal needs no toast.
- `app.ts` keeps the area behind the notch white, so signed-in screens don't add `safe-area-inset-top` themselves. `BrandBar` shows our logo above all of them, so what sticks to the top sticks below `--brand-bar-height`.
- "Today" is the first screen. It only shows what other features load, and each part opens its own screen. Settings opens from there.
- The to-do list (`features/tasks`, at `/today/tasks`) keeps a day and a time without a time zone, so each phone reminds at that time where it is.
- Trips (`features/trips`, at `/today/trips`) only keep count of what each person put aside. The database fills in who it was.
- Every product needs a price in `features/supermarket/data/price-table.ts`: per kilo when it is sold loose, otherwise per pack. They are our own estimates; change `PRICES_CHECKED` when you go through them again.
- The supermarket page suggests every recipe ingredient and `features/supermarket/data/everyday-products.ts`. A new aisle also needs a migration, applied before the app is deployed: the database refuses aisles it does not know.
- "Tonight" keeps one vote per person, day and recipe in `dinner_votes`. A recipe that both want is a match, which can be put in the week plan.
- "Our week" keeps one recipe per day in `planned_meals`. `added` says whether its ingredients are on the list, so that two phones never add them twice. Changing the recipe resets it.
- "Buy again" shows the view `often_bought`. A database trigger fills `purchases` when an item is ticked, and forgets it when it is unticked.
- Recipe amounts are for one person. Format them with `I18n.amount()` after `scaleAmount()`.
- Texts with a count use `I18n.plural()` with keys ending in `.one`, `.few`, `.many` and `.other`.
- Recipe steps are written for one cook. Preparation stands in the step where there is time for it, and nothing is addressed to the other person. The cooking screen shows them one by one or all on one page (`CookingView`).
- `RecipeSessions` keeps ticks, the cooking step and timers on the phone. Timers store their end time, never a countdown.
- Screens with the tab bar are children of `TabLayout` in `app.routes.ts`. Full-screen ones are next to it.
- Money is whole cents. New ids come from `newId()`, which also works without HTTPS.
- The other person's surprises must never reach the phone. The database rules on `wishes` enforce it, never the app.
- The step goal is set only in `core/config/goal.ts`.
- To add a walking route, add an entry to `features/steps/data/walk-routes.ts` and its map to `public/maps/<id>.webp` (1170×1260, drawn for x 0–390 and y −100–320 of the route's points, in greys with water in `#c9d5dd`). `testing/pictures.spec.ts` checks that no map or picture is missing.
- The opening screen is `#splash` in `index.html`, so that it shows before any script. `Splash` takes it away once the first page is there. The pictures in `public/splash` are the same screen for iOS, one per iPhone size.
- Person A is always plum and person B always rose, with `.person-mark`. Rose is too pale for text.
- Every `.button` also has `appHaptic`, which gives a small tick. On an iPhone only a real tap on a switch does that, so an invisible one lies over the button and passes the tap on.

## Database

- `supabase/migrations` is the only source of the schema. Never change the database by hand. Add a migration, test it locally, then apply it.
- Every new table needs grants, row level security and tests in `supabase/tests`. Try each rule as A, as B, as a stranger and signed out.
- Live updates only name the list that changed, on a private channel per person. Don't use Postgres Changes: it announces deleted surprises.
- After a schema change, generate `core/backend/database.types.ts` again.
- `Account` decides whether the screens open. An account without a row in `profiles` has no access.
- Arsenal's matches come from the Edge Function `supabase/functions/matches`, which pg_cron calls every hour. It reads football-data.org (`read-feed.ts`, with the secret `FOOTBALL_DATA_KEY`), whose free plan has no FA Cup or League Cup, and sends the reminders that `claim_reminders()` says are due. Keep those rules in the database function, where they are tested. It makes its own push keys the first time; replacing them turns reminders off on every phone. A new project needs its address in the vault as `project_url`.
- Reminders of tasks go through the Edge Function `supabase/functions/task-reminders`. pg_cron looks every minute, but calls it only when `claim_task_reminders()` would have something. With `tasks.repeat_hourly` a reminder comes again every hour until the task is done or its day is over. What both functions need is in `functions/_shared`.
- Every notification needs a `tag` and a `topic` that were never used before. An iPhone did not announce a reminder that had the label of an earlier one.
- News about the shopping list, the wishlist and the to-do list goes through `supabase/functions/shopping-alerts` in the same way. A trigger notes for each phone of the other person what was added, and `claim_new_items()` gives it out as one message when nothing was added for half a minute. A new wish asks for its message at once, and the schedule tries again what failed (`claim_new_wishes()`). A new task does the same (`claim_new_tasks()`). A surprise is never noted. `push_subscriptions.shopping`, `.wishlist` and `.tasks` turn it off for one phone.
- `Reminders` turns them on for one phone. iPhones only allow that from the Home Screen.
- Face ID is a passkey (`FaceId`). It shows only when the phone supports it and passkeys are on in the Supabase dashboard. Passkeys belong to one web address, so set the relying party to the final one and keep it.
- A cooking timer rings in `timer-alarm`, which is on every screen, and only while someone can see the app. For the rest of the time `TimerNotices` tells the server which timers run. The schedule calls `supabase/functions/cooking-timers` up to a minute early, and the function waits for the end and a few seconds more, in which an open app takes its timer away. Only the phone that started a timer gets the message.
- Only the Clock app rings on a locked iPhone. `shared/iphone-timer` starts its timer through a Shortcut, see `docs/timer-shortcut.md`.
- Steps arrive through the Edge Function `supabase/functions/steps`, which only passes them to `record_steps()`. Keep the rules in that database function, where they are tested. `docs/steps-shortcut.md` explains the Shortcut.
- The Edge Function `supabase/functions/product` reads the name, price and picture behind a shop's link. It opens only public addresses (`safe-link.ts`). Skroutz answers only the database, so `open_shop_page()` opens its pages. The log says which shop could not be read and why, never which product. `src/testing/product-function.spec.ts` tests it.

## Without a signal

- `SavedData` keeps the last lists, the membership and the waiting changes on the phone. Signing out deletes them. Raise the number in its prefix when the shape of saved data changes.
- `Account` opens the screens from the saved membership and checks the session afterwards.
- Only the supermarket list can be changed offline. `SupabaseSupermarketRepository` queues every change, sends them in order and shows them on top of the last list. `applyChange()` must follow the same rules as the database.
- Sending a change twice must do no harm, because an answer can get lost. So ids are made on the phone.
- `Backend.client` throws while offline, so read it when it is needed and never keep it in a field.

## Going online

- `docs/deploy.md` explains the hosting. The app may only connect to addresses in `vercel.json`, so add new ones there.
- The service worker runs only in production builds. New kinds of files must be listed in `ngsw-config.json` to work offline.
- Never reload the page without asking. `AppUpdates` offers new versions.
