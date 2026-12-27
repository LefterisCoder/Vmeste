import { Routes } from '@angular/router';
import { TabLayout } from './core/shell/tab-layout';
import { titleKey } from './core/i18n/translated-title-strategy';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'today' },
  // Before the recipes, so that food/week and food/tonight are not taken for one.
  {
    path: '',
    component: TabLayout,
    children: [
      {
        path: 'today',
        title: titleKey('day.today'),
        loadComponent: () => import('./features/today/today-page').then((m) => m.TodayPage),
      },
      {
        path: 'today/tasks',
        title: titleKey('tasks.title'),
        loadComponent: () => import('./features/tasks/tasks-page').then((m) => m.TasksPage),
      },
      {
        path: 'today/trips',
        title: titleKey('trips.title'),
        loadComponent: () =>
          import('./features/trips/trips-page/trips-page').then((m) => m.TripsPage),
      },
      {
        path: 'today/trips/:tripId',
        title: titleKey('trips.title'),
        loadComponent: () => import('./features/trips/trip-page/trip-page').then((m) => m.TripPage),
      },
      {
        path: 'steps',
        title: titleKey('steps.title'),
        loadComponent: () =>
          import('./features/steps/steps-page/steps-page').then((m) => m.StepsPage),
      },
      {
        path: 'food',
        title: titleKey('nav.food'),
        loadComponent: () => import('./features/food/food-page/food-page').then((m) => m.FoodPage),
      },
      {
        path: 'food/tonight',
        title: titleKey('dinner.title'),
        loadComponent: () =>
          import('./features/food/tonight-page/tonight-page').then((m) => m.TonightPage),
      },
      {
        path: 'food/week',
        title: titleKey('week.title'),
        loadComponent: () => import('./features/food/week-page/week-page').then((m) => m.WeekPage),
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
        loadComponent: () =>
          import('./features/wishlist/wishlist-page').then((m) => m.WishlistPage),
      },
      {
        path: 'matches',
        title: titleKey('matches.title'),
        loadComponent: () =>
          import('./features/matches/matches-page/matches-page').then((m) => m.MatchesPage),
      },
      {
        path: 'settings',
        title: titleKey('settings.title'),
        loadComponent: () =>
          import('./features/settings/settings-page').then((m) => m.SettingsPage),
      },
      {
        path: 'photo-credits',
        title: titleKey('credits.title'),
        loadComponent: () =>
          import('./features/photo-credits/photo-credits-page').then((m) => m.PhotoCreditsPage),
      },
    ],
  },
  {
    path: 'food/:recipeId',
    title: titleKey('recipe.title'),
    loadComponent: () =>
      import('./features/food/recipe-page/recipe-page').then((m) => m.RecipePage),
  },
  {
    path: 'food/:recipeId/cook',
    title: titleKey('cook.title'),
    loadComponent: () => import('./features/food/cook-page/cook-page').then((m) => m.CookPage),
  },
  { path: '**', redirectTo: 'today' },
];
