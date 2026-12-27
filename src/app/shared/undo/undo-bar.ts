import { Component, inject, input, output } from '@angular/core';
import { I18n } from '../../core/i18n/i18n';
import { HapticButton } from '../haptics/haptic-button';

/** Says what was just removed, with a button to take it back. Floats above the tab bar. */
@Component({
  selector: 'app-undo-bar',
  imports: [HapticButton],
  template: `
    <p role="status">{{ message() }}</p>
    @if (message()) {
      <app-haptic-button [label]="i18n.translate('common.undo')" (pressed)="undone.emit()">
        {{ i18n.translate('common.undo') }}
      </app-haptic-button>
    }
  `,
  host: { '[class.shown]': 'message() !== null' },
  styles: `
    :host {
      position: fixed;
      right: 0;
      bottom: calc(
        var(--tab-bar-height) + env(safe-area-inset-bottom) + var(--undo-offset, 0rem) + 0.75rem
      );
      left: 0;
      z-index: 2;
      display: flex;
      align-items: center;
      width: calc(100% - 2 * var(--space-page));
      max-width: calc(var(--page-max-width) - 2 * var(--space-page));
      margin-inline: auto;
      border-radius: var(--radius-field);
      color: var(--color-surface);
    }

    :host(.shown) {
      background: var(--color-ink);
    }

    p {
      flex: 1;
      min-width: 0;
      overflow-wrap: anywhere;
      line-height: 1.35;

      &:not(:empty) {
        padding: 0.75rem 0 0.75rem 1rem;
      }
    }

    app-haptic-button {
      --focus-color: var(--color-surface);

      min-width: 5rem;
      min-height: 3.25rem;
      padding-inline: 0.75rem;
      border-radius: inherit;
      font-weight: 600;
      text-decoration: underline;
      text-underline-offset: 0.2em;
    }
  `,
})
export class UndoBar {
  protected readonly i18n = inject(I18n);
  readonly message = input.required<string | null>();
  readonly undone = output();
}
