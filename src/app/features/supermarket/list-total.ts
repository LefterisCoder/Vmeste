import { Component, computed, inject, input } from '@angular/core';
import { I18n } from '../../core/i18n/i18n';
import { PRICES_CHECKED } from './data/price-table';

/** What the whole list will cost, and how far that can be trusted. */
@Component({
  selector: 'app-list-total',
  template: `
    <h2>{{ i18n.translate('supermarket.total', { price: price() }) }}</h2>
    <p>{{ i18n.translate('supermarket.totalNote', { month: month() }) }}</p>
    @if (withoutPrice().length > 0) {
      <p>{{ i18n.translate('supermarket.withoutPrice', { names: withoutPrice().join(', ') }) }}</p>
    }
  `,
  styles: `
    :host {
      display: block;
      padding: 1rem;
      border-radius: var(--radius-field);
      background: var(--page-tint);
    }

    h2 {
      font-size: 1.25rem;
      font-weight: 700;
    }

    p {
      margin-top: 0.375rem;
      overflow-wrap: anywhere;
      font-size: 0.875rem;
      line-height: 1.45;
    }
  `,
})
export class ListTotal {
  protected readonly i18n = inject(I18n);
  readonly price = input.required<string>();
  /** The names of the items that are not in the total. */
  readonly withoutPrice = input.required<readonly string[]>();
  protected readonly month = computed(() => this.i18n.monthAndYear(PRICES_CHECKED));
}
