import { Routes } from '@angular/router';
import { titleKey } from './core/i18n/translated-title-strategy';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'steps' },
  {
    path: 'steps',
    title: titleKey('steps.title'),
    loadComponent: () => import('./features/steps/steps-page/steps-page').then((m) => m.StepsPage),
  },
  {
    path: 'food',
    title: titleKey('nav.food'),
    loadComponent: () => import('./features/food/food-page').then((m) => m.FoodPage),
  },
  {
    path: 'supermarket',
    title: titleKey('nav.supermarket'),
    loadComponent: () =>
      import('./features/supermarket/supermarket-page').then((m) => m.SupermarketPage),
  },
  {
    path: 'wishlist',
    title: titleKey('nav.wishlist'),
    loadComponent: () => import('./features/wishlist/wishlist-page').then((m) => m.WishlistPage),
  },
  {
    path: 'settings',
    title: titleKey('settings.title'),
    loadComponent: () => import('./features/settings/settings-page').then((m) => m.SettingsPage),
  },
  { path: '**', redirectTo: 'steps' },
];
