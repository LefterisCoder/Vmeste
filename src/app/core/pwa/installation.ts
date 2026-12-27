import { DOCUMENT } from '@angular/common';
import { inject, Service } from '@angular/core';

/** Only Safari on iPhone and iPad has this property. */
interface AppleNavigator extends Navigator {
  readonly standalone?: boolean;
}

/** Whether Vmeste runs from the Home Screen. iPhones have no install button to offer. */
@Service()
export class Installation {
  readonly #navigator = inject(DOCUMENT).defaultView?.navigator as AppleNavigator | undefined;

  /** An iPhone or iPad, in Safari and from the Home Screen. */
  readonly appleTouchDevice =
    this.#navigator?.standalone !== undefined && this.#navigator.maxTouchPoints > 0;

  /** True in Safari on an iPhone, where the app can still be added to the Home Screen. */
  readonly possible = this.#navigator?.standalone === false && this.#navigator.maxTouchPoints > 0;
}
