import { Component, computed, inject, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { RouterLink } from '@angular/router';
import { I18n } from '../../../core/i18n/i18n';
import type { TranslationKey } from '../../../core/i18n/translations/en';
import { liveResource } from '../../../shared/live-resource/live-resource';
import { LoadError } from '../../../shared/load-error/load-error';
import { OfflineNotice } from '../../../shared/offline-notice/offline-notice';
import { Recipe } from '../data/recipe';
import { caloriesPerPerson } from '../calories';
import { RECIPES_REPOSITORY } from '../data/recipes-repository';
import { filterRecipes, RecipeFilter } from '../filter-recipes';

@Component({
  selector: 'app-food-page',
  imports: [FormField, LoadError, OfflineNotice, RouterLink],
  templateUrl: './food-page.html',
  styleUrl: './food-page.scss',
})
export class FoodPage {
  readonly #repository = inject(RECIPES_REPOSITORY);
  protected readonly i18n = inject(I18n);

  protected readonly recipes = liveResource<readonly Recipe[], 'list'>({
    key: () => 'list',
    load: () => this.#repository.load(),
    saved: () => this.#repository.saved(),
    onChange: (listener) => this.#repository.onChange(listener),
  });
  readonly #model = signal({ query: '' });
  protected readonly form = form(this.#model);
  protected readonly filter = signal<RecipeFilter>('all');
  protected readonly filters: readonly { id: RecipeFilter; label: TranslationKey }[] = [
    { id: 'all', label: 'food.all' },
    { id: 'greek', label: 'food.greek' },
    { id: 'ukrainian', label: 'food.ukrainian' },
    { id: 'quick', label: 'food.quick' },
    { id: 'bothLike', label: 'food.bothLike' },
    { id: 'meat', label: 'food.meat' },
  ];

  protected readonly cards = computed(() =>
    filterRecipes(this.recipes.value() ?? [], this.#model().query, this.filter()).map(
      ({ id, name, image, minutes, ingredients }) => ({
        id,
        image,
        name: this.i18n.pick(name),
        time: this.#shortTime(minutes),
        calories: this.i18n.translate('food.calories', {
          count: this.i18n.number(caloriesPerPerson({ ingredients })),
        }),
      }),
    ),
  );

  #shortTime(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const rest = minutes % 60;
    return [
      hours > 0 && this.i18n.translate('food.hours', { count: this.i18n.number(hours) }),
      rest > 0 && this.i18n.translate('food.minutes', { count: this.i18n.number(rest) }),
    ]
      .filter(Boolean)
      .join(' ');
  }
}
