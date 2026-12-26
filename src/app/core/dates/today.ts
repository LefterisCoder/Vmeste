import { DOCUMENT } from '@angular/common';
import { DestroyRef, inject, Service, signal } from '@angular/core';
import { toLocalDate } from './local-date';

/** The current calendar day. Stays right when the app is left open or resumed after midnight. */
@Service()
export class Today {
  readonly #date = signal(toLocalDate(new Date()));
  readonly date = this.#date.asReadonly();

  #timer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    const document = inject(DOCUMENT);
    const refresh = () => this.#refresh();

    // iOS pauses timers in the background, so check again whenever the app comes back.
    document.addEventListener('visibilitychange', refresh);
    this.#scheduleMidnight();

    inject(DestroyRef).onDestroy(() => {
      document.removeEventListener('visibilitychange', refresh);
      clearTimeout(this.#timer);
    });
  }

  #refresh(): void {
    this.#date.set(toLocalDate(new Date()));
    this.#scheduleMidnight();
  }

  #scheduleMidnight(): void {
    clearTimeout(this.#timer);
    const now = new Date();
    const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    this.#timer = setTimeout(() => this.#refresh(), midnight.getTime() - now.getTime());
  }
}
