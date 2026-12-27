import { Component, computed, inject, input } from '@angular/core';
import { I18n } from '../../core/i18n/i18n';
import { PRICES_CHECKED } from './data/price-table';

/** What the whole list will cost, and how far that can be trusted. */
@Component({
  selector: 'app-price-note',
  template: `
    <p>{{ i18n.translate('supermarket.totalNote', { month: month() }) }}</p>
    @if (withoutPrice().length > 0) {
      <p>{{ i18n.translate('supermarket.withoutPrice', { names: withoutPrice().join(', ') }) }}</p>
    }
  `,
  styles: `
    p {
      margin-top: 0.75rem;
      color: var(--color-muted);
      overflow-wrap: anywhere;
      font-size: 0.8125rem;
      line-height: 1.45;
    }
  `,
})
export class PriceNote {
  protected readonly i18n = inject(I18n);
  /** The names of the items that are not in the total. */
  readonly withoutPrice = input.required<readonly string[]>();
  protected readonly month = computed(() => this.i18n.monthAndYear(PRICES_CHECKED));
}
