import { inject, Service, signal } from '@angular/core';
import { TIMER_SHORTCUT_LINK, TIMER_SHORTCUT_NAME } from '../../core/config/timer-shortcut';
import { Installation } from '../../core/pwa/installation';

const STORAGE_KEY = 'vmeste.timerShortcut';

/**
 * Starts a timer in the Clock app, through a Shortcut that everyone adds once. Only that rings on
 * a locked iPhone. A web app cannot see whether the Shortcut is there, so it asks the person.
 */
@Service()
export class IphoneTimerShortcut {
  /** Only iPhones and iPads have Shortcuts. */
  readonly supported = TIMER_SHORTCUT_LINK !== null && inject(Installation).appleTouchDevice;
  readonly #added = signal(readAdded());
  readonly added = this.#added.asReadonly();

  confirmAdded(): void {
    this.#added.set(true);
    try {
      localStorage.setItem(STORAGE_KEY, 'true');
    } catch {
      // Storage can be blocked. It then asks again after a restart.
    }
  }

  /** An address that runs the Shortcut when someone taps it. */
  link(milliseconds: number): string {
    const name = encodeURIComponent(TIMER_SHORTCUT_NAME);
    return `shortcuts://run-shortcut?name=${name}&input=text&text=${Math.ceil(milliseconds / 1000)}`;
  }
}

function readAdded(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) !== null;
  } catch {
    return false;
  }
}
