import { Component, inject } from '@angular/core';
import { I18n } from '../../core/i18n/i18n';
import { Connectivity } from '../connectivity/connectivity';

@Component({
  selector: 'app-offline-notice',
  host: { role: 'status' },
  template: `
    @if (!online()) {
      <p>{{ i18n.translate('common.offline') }}</p>
    }
  `,
  styles: `
    p {
      padding: 0.625rem var(--space-page);
      background: var(--color-selected);
      font-size: 0.875rem;
      line-height: 1.4;
    }
  `,
})
export class OfflineNotice {
  protected readonly i18n = inject(I18n);
  protected readonly online = inject(Connectivity).online;
}
