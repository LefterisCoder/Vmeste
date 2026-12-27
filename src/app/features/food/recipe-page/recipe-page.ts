import { Component, computed, inject, input, linkedSignal, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../../../core/i18n/i18n';
import { People } from '../../../core/people/people';
import { saveFailedMessage } from '../../../shared/connectivity/save-failed-message';
import { Icon } from '../../../shared/icon/icon';
import { liveResource } from '../../../shared/live-resource/live-resource';
import { LoadError } from '../../../shared/load-error/load-error';
import { OfflineNotice } from '../../../shared/offline-notice/offline-notice';
import { productPicture } from '../../supermarket/product-picture';
import { SUPERMARKET_REPOSITORY } from '../../supermarket/data/supermarket-repository';
import { Recipe } from '../data/recipe';
import { RECIPES_REPOSITORY } from '../data/recipes-repository';
import { caloriesIn, caloriesPerPerson } from '../calories';
import { MAX_SERVINGS, MIN_SERVINGS, scaleAmount } from '../scale-amount';
import { hasAtHome, RecipeSessions } from '../session/recipe-sessions';
import { Picture } from '../../../shared/picture/picture';
import { Haptic } from '../../../shared/haptics/haptic';
import { Toasts } from '../../../shared/toast/toasts';

@Component({
  selector: 'app-recipe-page',
  imports: [Haptic, Picture, Icon, LoadError, OfflineNotice, RouterLink],
  templateUrl: './recipe-page.html',
  styleUrl: './recipe-page.scss',
})
export class RecipePage {
  readonly #repository = inject(RECIPES_REPOSITORY);
  readonly #supermarket = inject(SUPERMARKET_REPOSITORY);
  readonly #sessions = inject(RecipeSessions);
  readonly #people = inject(People);
  readonly #toasts = inject(Toasts);
  protected readonly i18n = inject(I18n);
  protected readonly saveFailedMessage = saveFailedMessage();

  /** From the address. */
  readonly recipeId = input.required<string>();

  protected readonly minServings = MIN_SERVINGS;
  protected readonly maxServings = MAX_SERVINGS;
  protected readonly recipes = liveResource<readonly Recipe[], 'list'>({
    key: () => 'list',
    load: () => this.#repository.load(),
    saved: () => this.#repository.saved(),
    onChange: (listener) => this.#repository.onChange(listener),
  });
  protected readonly recipe = computed(() =>
    this.recipes.value()?.find(({ id }) => id === this.recipeId()),
  );
  protected readonly session = computed(() => this.#sessions.get(this.recipeId()));
  protected readonly liked = computed(
    () => this.recipe()?.likedBy.includes(this.#people.currentPerson()) ?? false,
  );
  protected readonly saveFailed = signal(false);

  protected readonly ingredients = computed(() => {
    const session = this.session();
    return (this.recipe()?.ingredients ?? []).map((ingredient) => {
      const amount = scaleAmount(ingredient.perPerson, session.servings);
      return {
        ...ingredient,
        amount,
        picture: productPicture(ingredient.name.en),
        label: this.i18n.pick(ingredient.name),
        amountLabel: this.i18n.amount(amount),
        calories: this.#calories(Math.round(caloriesIn(ingredient, amount))),
        have: hasAtHome(session, ingredient),
      };
    });
  });
  protected readonly caloriesEach = computed(() => {
    const recipe = this.recipe();
    return recipe && this.#calories(caloriesPerPerson(recipe));
  });
  protected readonly missing = computed(() => this.ingredients().filter(({ have }) => !have));

  /** Whether exactly these amounts were just added. Any change makes adding possible again. */
  readonly #added = linkedSignal({ source: this.missing, computation: () => false });
  protected readonly added = this.#added.asReadonly();
  protected readonly addLabel = computed(() => {
    const count = this.i18n.number(this.missing().length);
    if (this.missing().length === 0) {
      return this.i18n.translate('recipe.haveAll');
    }
    return this.i18n.translate(this.#added() ? 'recipe.added' : 'recipe.add', { count });
  });

  protected changeServings(by: number): void {
    const servings = this.session().servings + by;
    this.#sessions.update(this.recipeId(), {
      servings: Math.min(MAX_SERVINGS, Math.max(MIN_SERVINGS, servings)),
    });
  }

  protected setHave(id: string, have: boolean): void {
    const others = this.ingredients().filter((other) => other.have && other.id !== id);
    this.#sessions.update(this.recipeId(), {
      have: [...others.map((other) => other.id), ...(have ? [id] : [])],
    });
  }

  protected async toggleLiked(): Promise<void> {
    await this.#save(() => this.#repository.setLiked(this.recipeId(), !this.liked()));
  }

  protected async addMissing({ id, name }: Recipe): Promise<void> {
    const missing = this.missing().map((ingredient) => ({
      id: ingredient.id,
      name: ingredient.name,
      amount: ingredient.amount,
      aisle: ingredient.aisle,
    }));
    if (await this.#save(() => this.#supermarket.addForRecipe({ recipeId: id, name }, missing))) {
      this.#added.set(true);
      const count = this.i18n.number(missing.length);
      this.#toasts.show(this.i18n.translate('recipe.added', { count }));
    }
  }

  /** Null for spices and the like. */
  #calories(count: number): string | null {
    return count > 0
      ? this.i18n.translate('food.calories', { count: this.i18n.number(count) })
      : null;
  }

  async #save(change: () => Promise<void>): Promise<boolean> {
    this.saveFailed.set(false);
    try {
      await change();
      return true;
    } catch {
      this.saveFailed.set(true);
      return false;
    }
  }
}
