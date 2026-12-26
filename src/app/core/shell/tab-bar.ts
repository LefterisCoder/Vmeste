import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Icon, IconName } from '../../shared/icon/icon';
import { I18n } from '../i18n/i18n';
import type { TranslationKey } from '../i18n/translations/en';

interface Tab {
  readonly path: string;
  readonly icon: IconName;
  readonly label: TranslationKey;
}

@Component({
  selector: 'app-tab-bar',
  imports: [Icon, RouterLink, RouterLinkActive],
  template: `
    <nav [attr.aria-label]="i18n.translate('nav.label')">
      @for (tab of tabs; track tab.path) {
        <a [routerLink]="tab.path" routerLinkActive="active" ariaCurrentWhenActive="page">
          <app-icon [name]="tab.icon" />
          {{ i18n.translate(tab.label) }}
        </a>
      }
    </nav>
  `,
  styleUrl: './tab-bar.scss',
})
export class TabBar {
  protected readonly i18n = inject(I18n);
  protected readonly tabs: readonly Tab[] = [
    { path: '/today', icon: 'today', label: 'day.today' },
    { path: '/steps', icon: 'steps', label: 'nav.steps' },
    { path: '/food', icon: 'food', label: 'nav.food' },
    { path: '/supermarket', icon: 'supermarket', label: 'nav.shopping' },
    { path: '/wishlist', icon: 'wishlist', label: 'nav.wishlist' },
  ];
}
