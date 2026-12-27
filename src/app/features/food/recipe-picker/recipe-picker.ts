import { Component, computed, inject, input, output, signal, viewChild } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { I18n } from '../../../core/i18n/i18n';
import { BottomSheet } from '../../../shared/bottom-sheet/bottom-sheet';
import { Recipe } from '../data/recipe';
import { filterRecipes } from '../filter-recipes';
import { recipeCard } from '../recipe-card';
import { Picture } from '../../../shared/picture/picture';
import { Haptic } from '../../../shared/haptics/haptic';

/** A sheet to choose the recipe for a day. What both people like comes first. */
@Component({
  selector: 'app-recipe-picker',
  imports: [Haptic, Picture, BottomSheet, FormField],
  templateUrl: './recipe-picker.html',
  styleUrl: './recipe-picker.scss',
})
export class RecipePicker {
  protected readonly i18n = inject(I18n);

  /** Such as "Monday". */
  readonly day = input.required<string>();
  readonly recipes = input.required<readonly Recipe[]>();
  /** The id of the recipe that is planned now. */
  readonly current = input<string>();
  /** Why the last choice was not saved. */
  readonly error = input<string | null>(null);
  readonly saving = input(false);

  readonly chosen = output<string>();
  readonly cleared = output();
  readonly closed = output();

  protected readonly sheet = viewChild.required(BottomSheet);
  readonly #model = signal({ query: '' });
  protected readonly form = form(this.#model);
  protected readonly cards = computed(() =>
    [...filterRecipes(this.recipes(), this.#model().query, 'all')]
      .sort((a, b) => b.likedBy.length - a.likedBy.length)
      .map((recipe) => ({
        ...recipeCard(this.i18n, recipe),
        bothLike: recipe.likedBy.length === 2,
      })),
  );

  protected choose(id: string): void {
    if (id === this.current()) {
      this.sheet().close();
    } else {
      this.chosen.emit(id);
    }
  }
}
