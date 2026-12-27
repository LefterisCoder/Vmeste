import { Component, inject, input, output } from '@angular/core';
import { I18n } from '../../core/i18n/i18n';
import type { TranslationKey } from '../../core/i18n/translations/en';
import { Haptic } from '../haptics/haptic';

/** Says what could not be loaded and offers another try. */
@Component({
  selector: 'app-load-error',
  imports: [Haptic],
  host: { role: 'alert' },
  template: `
    <p>{{ i18n.translate(message()) }}</p>
    <button type="button" appHaptic class="button" (click)="retry.emit()">
      {{ i18n.translate('common.retry') }}
    </button>
  `,
  styles: `
    :host {
      display: grid;
      justify-items: start;
      gap: 0.75rem;
      padding: 1rem;
      border-radius: var(--radius-field);
      background: var(--color-field);
      line-height: 1.5;
    }
  `,
})
export class LoadError {
  protected readonly i18n = inject(I18n);
  readonly message = input.required<TranslationKey>();
  readonly retry = output();
}
