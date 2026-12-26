import { DOCUMENT } from '@angular/common';
import { DestroyRef, inject, Service, signal } from '@angular/core';

/** Whether the phone reports a network connection. */
@Service()
export class Connectivity {
  readonly #online = signal(true);
  readonly online = this.#online.asReadonly();

  constructor() {
    const window = inject(DOCUMENT).defaultView;
    if (!window) {
      return;
    }
    const update = () => this.#online.set(window.navigator.onLine);
    update();
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    inject(DestroyRef).onDestroy(() => {
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
    });
  }
}
