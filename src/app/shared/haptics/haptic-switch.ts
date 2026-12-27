import { Component, inject, output } from '@angular/core';
import { Haptics } from './haptics';

const MAX_TAP_MOVEMENT = 10;

/**
 * An invisible switch that covers the button it belongs to, only where a tick needs a real tap on
 * one, as on an iPhone. The parent needs a `position`.
 */
@Component({
  selector: 'app-haptic-switch',
  template: `
    @if (haptics.needsSwitch) {
      <input
        type="checkbox"
        switch
        aria-hidden="true"
        tabindex="-1"
        (touchstart)="start($event)"
        (touchmove)="move($event)"
        (click)="tap($event)"
      />
    }
  `,
  styles: `
    :host {
      display: contents;
    }

    input {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      margin: 0;
      opacity: 0;
    }
  `,
})
export class HapticSwitch {
  protected readonly haptics = inject(Haptics);
  readonly tapped = output();
  #start = { x: 0, y: 0 };
  #dragged = false;

  protected start(event: TouchEvent): void {
    this.#start = position(event);
    this.#dragged = false;
  }

  protected move(event: TouchEvent): void {
    const { x, y } = position(event);
    this.#dragged ||= Math.hypot(x - this.#start.x, y - this.#start.y) > MAX_TAP_MOVEMENT;
  }

  /** An iPhone also flips a switch at the end of a drag, for example when someone scrolls. */
  protected tap(event: Event): void {
    event.stopPropagation();
    if (!this.#dragged) {
      this.tapped.emit();
    }
    this.#dragged = false;
  }
}

function position(event: TouchEvent): { x: number; y: number } {
  const { clientX, clientY } = event.touches[0];
  return { x: clientX, y: clientY };
}
