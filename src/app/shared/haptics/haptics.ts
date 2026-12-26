import { DOCUMENT } from '@angular/common';
import { inject, Service } from '@angular/core';

const PULSE_MILLISECONDS = 12;

/**
 * A short tick under the finger. Android phones have the vibration API. iPhones do not: there
 * only a switch gives a tick. Newer iOS versions also want a real tap on it, see `HapticButton`,
 * so there `pulse()` does nothing.
 */
@Service()
export class Haptics {
  readonly #document = inject(DOCUMENT);
  /** Whether a tick needs a tap on a switch, as on an iPhone. */
  readonly needsSwitch =
    !('vibrate' in navigator) && 'switch' in HTMLInputElement.prototype && matchesTouch();

  pulse(): void {
    if ('vibrate' in navigator) {
      navigator.vibrate(PULSE_MILLISECONDS);
    } else if (this.needsSwitch) {
      this.#clickSwitch();
    }
  }

  /** Works on iOS versions that let a script do this. */
  #clickSwitch(): void {
    const label = this.#document.createElement('label');
    label.hidden = true;
    label.ariaHidden = 'true';
    const input = this.#document.createElement('input');
    input.type = 'checkbox';
    input.setAttribute('switch', '');
    label.append(input);
    this.#document.body.append(label);
    label.click();
    label.remove();
  }
}

function matchesTouch(): boolean {
  return navigator.maxTouchPoints > 0;
}
