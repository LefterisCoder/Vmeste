# Vmeste

A private PWA for two people, both on iPhone: steps, food, supermarket list and wishlist.
The scope and design are in `design/BRIEF.md` and `design/screens/*.html`. That folder is git-ignored because this repository is public. If it is missing, ask for it.

## Commands

```bash
npm start              # dev server on http://localhost:4200
npm run lint           # ESLint
npm test               # unit tests, watch mode
npm test -- --watch=false
npm run build          # production build
npm run format         # Prettier
```

## Rules

- Never stage, commit or push. The owner makes every git commit.
- Never put secrets or personal data in the code. The repository is public.
- Ask before adding a dependency that is not in the brief.
- Work on one phase at a time, then stop and summarise. Phases 1 and 2 are built. Phase 3 needs approval.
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
- Components never talk to a backend. Each feature has a repository interface behind an `InjectionToken`, with a mock and later a real implementation.
- All visible text goes through `I18n.translate()` with a typed key. `translations/en.ts` defines the keys.
- Numbers, dates and times go through `I18n`, which uses `Intl`.
- Days are `LocalDate` strings (YYYY-MM-DD) in the phone's time zone, never `Date` objects.
- Load data that both phones can change with `liveResource()`. It reloads on changes and keeps the last value when a load fails.
- Money is whole cents. New ids come from `newId()`, which also works without HTTPS.
- The other person's surprises must never reach the phone. Filter them in the repository, never in a component.
- The step goal is set only in `core/config/goal.ts`.
- To add a walking route, add an entry to `features/steps/data/walk-routes.ts`.
- Person A is always blue and person B always amber. Use `.person-mark`, which gives amber its contrast outline.
