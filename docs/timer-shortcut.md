# The "Vmeste timer" Shortcut

A web app cannot ring on a locked iPhone, but the Clock app can. Vmeste opens `shortcuts://run-shortcut` with the seconds that a cooking step takes, and this Shortcut starts the timer. One person builds it once and shares it as an iCloud link. There is nothing private in it.

1. In the Shortcuts app, tap **+** and name the Shortcut `Vmeste timer`. iPhones find it by this name.
2. Add the action **Start Timer** (Clock). Set the time to the variable **Shortcut Input** and the unit to **seconds**.
3. Share it with **Copy iCloud Link**, and put the link in `src/app/core/config/timer-shortcut.ts`.

Vmeste cannot pause or stop a timer of the Clock app, and cannot see whether the Shortcut is there. **Settings** shows the link again.
