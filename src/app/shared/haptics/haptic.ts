import { Component, ElementRef, inject } from '@angular/core';
import { HapticSwitch } from './haptic-switch';
import { Haptics } from './haptics';

/** Gives a small tick when this button or link is tapped. It works as it did without it. */
@Component({
  // eslint-disable-next-line @angular-eslint/component-selector -- it must stay a real button or link
  selector: 'button[appHaptic], a[appHaptic]',
  imports: [HapticSwitch],
  template: `
    <ng-content />
    <app-haptic-switch (tapped)="press()" />
  `,
  styles: `
    :host {
      position: relative;
    }

    :host(:disabled) app-haptic-switch {
      display: none;
    }
  `,
  host: { '(click)': 'pulse()' },
})
export class Haptic {
  readonly #haptics = inject(Haptics);
  readonly #element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  protected press(): void {
    this.#element.click();
  }

  protected pulse(): void {
    if (!this.#haptics.needsSwitch) {
      this.#haptics.pulse();
    }
  }
}
