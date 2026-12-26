import { Component, inject, input, output } from '@angular/core';
import { Haptics } from './haptics';

/**
 * A button that gives a small tick when it is tapped. On an iPhone the finger lands on an
 * invisible switch over the button, because only that gives a tick there. Keyboards and screen
 * readers always use the button itself.
 */
@Component({
  selector: 'app-haptic-button',
  template: `
    <button type="button" [attr.aria-label]="label()" (click)="press()">
      <ng-content />
    </button>
    @if (haptics.needsSwitch) {
      <input type="checkbox" switch aria-hidden="true" tabindex="-1" (click)="pressed.emit()" />
    }
  `,
  styles: `
    :host {
      position: relative;
      display: grid;
    }

    button {
      display: grid;
      place-items: center;
      padding: 0;
      border: 0;
      border-radius: inherit;
      background: none;

      &:focus-visible {
        outline-color: var(--focus-color, var(--color-accent));
        outline-offset: -4px;
      }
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
export class HapticButton {
  protected readonly haptics = inject(Haptics);
  readonly label = input.required<string>();
  readonly pressed = output();

  protected press(): void {
    this.haptics.pulse();
    this.pressed.emit();
  }
}
