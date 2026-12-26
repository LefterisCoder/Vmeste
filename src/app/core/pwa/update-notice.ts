import { Component, inject } from '@angular/core';
import { I18n } from '../i18n/i18n';
import { AppUpdates } from './app-updates';

@Component({
  selector: 'app-update-notice',
  template: `
    <p role="status">{{ i18n.translate('update.ready') }}</p>
    <div>
      <button type="button" class="button" (click)="updates.apply()">
        {{ i18n.translate('update.apply') }}
      </button>
      <button type="button" class="button later" (click)="updates.later()">
        {{ i18n.translate('update.later') }}
      </button>
    </div>
  `,
  styles: `
    :host {
      position: fixed;
      right: max(0.75rem, calc(50% - var(--page-max-width) / 2 + 0.75rem));
      bottom: calc(var(--tab-bar-height) + env(safe-area-inset-bottom) + 0.75rem);
      left: max(0.75rem, calc(50% - var(--page-max-width) / 2 + 0.75rem));
      z-index: 2;
      display: grid;
      gap: 0.75rem;
      padding: 1rem;
      border-radius: var(--radius-field);
      background: var(--color-ink);
      color: var(--color-surface);
      line-height: 1.4;
    }

    div {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .button {
      min-height: var(--touch-target);
      border-color: var(--color-surface);
    }

    .later {
      border-color: transparent;
      background: transparent;
      color: var(--color-surface);
    }

    .button:focus-visible {
      outline-color: var(--color-person-b);
    }
  `,
})
export class UpdateNotice {
  protected readonly updates = inject(AppUpdates);
  protected readonly i18n = inject(I18n);
}
