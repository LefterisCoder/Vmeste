import { Component, inject, input } from '@angular/core';
import { I18n } from '../../core/i18n/i18n';
import type { TranslationKey } from '../../core/i18n/translations/en';

/** Stands in for a tab that is built in a later phase. */
@Component({
  selector: 'app-placeholder-page',
  template: `
    <header class="page-header">
      <h1 class="page-title">{{ i18n.translate(titleKey()) }}</h1>
    </header>
    <p>{{ i18n.translate('common.comingSoon') }}</p>
  `,
  styles: `
    p {
      padding: var(--space-page);
      line-height: 1.5;
    }
  `,
})
export class PlaceholderPage {
  protected readonly i18n = inject(I18n);
  readonly titleKey = input.required<TranslationKey>();
}
