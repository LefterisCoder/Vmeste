import { Component, inject } from '@angular/core';
import { Icon } from '../../shared/icon/icon';
import { I18n } from '../i18n/i18n';
import { Installation } from './installation';

/** Explains how to add the app to the Home Screen. Shows nothing once it is there. */
@Component({
  selector: 'app-install-guide',
  imports: [Icon],
  template: `
    @if (possible) {
      <section aria-labelledby="install-title">
        <h2 id="install-title">{{ i18n.translate('install.title') }}</h2>
        <p>{{ i18n.translate('install.why') }}</p>
        <ol>
          <li>
            <app-icon name="share" />
            {{ i18n.translate('install.share') }}
          </li>
          <li>{{ i18n.translate('install.add') }}</li>
          <li>{{ i18n.translate('install.open') }}</li>
        </ol>
      </section>
    }
  `,
  styles: `
    :host:not(:has(section)) {
      display: none;
    }

    section {
      padding: 1rem;
      border-radius: var(--radius-field);
      background: var(--color-selected);
      line-height: 1.45;
    }

    h2 {
      font-size: 1.0625rem;
      font-weight: 600;
      line-height: 1.3;
    }

    p {
      margin-top: 0.25rem;
    }

    ol {
      display: grid;
      gap: 0.5rem;
      margin: 0.75rem 0 0;
      padding-left: 1.375rem;
    }

    app-icon {
      display: inline-block;
      width: 1.25rem;
      height: 1.25rem;
      vertical-align: -0.1875rem;
    }
  `,
})
export class InstallGuide {
  protected readonly possible = inject(Installation).possible;
  protected readonly i18n = inject(I18n);
}
