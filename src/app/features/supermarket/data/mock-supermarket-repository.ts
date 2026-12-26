import { inject, Service } from '@angular/core';
import { newId } from '../../../core/ids/new-id';
import { Listeners } from '../../../core/listeners/listeners';
import { mockLatency } from '../../../core/mock/mock-support';
import { People } from '../../../core/people/people';
import { SAMPLE_SHOPPING_ITEMS } from './sample-shopping-items';
import { RecipeIngredient, RecipeSource, ShoppingItem } from './shopping-item';
import type { SupermarketRepository } from './supermarket-repository';

/** Keeps the sample list in memory. Changes are lost when the page is reloaded. */
@Service()
export class MockSupermarketRepository implements SupermarketRepository {
  readonly #person = inject(People).currentPerson;
  readonly #listeners = new Listeners();
  readonly #ready = mockLatency();
  #items = SAMPLE_SHOPPING_ITEMS;

  async load(): Promise<readonly ShoppingItem[]> {
    await this.#ready;
    return this.#items;
  }

  async add(name: string): Promise<void> {
    this.#change([
      ...this.#items,
      {
        id: newId(),
        name,
        amount: null,
        aisle: null,
        addedBy: this.#person(),
        recipe: null,
        ticked: false,
      },
    ]);
  }

  async addForRecipe(
    { recipeId, name }: Pick<RecipeSource, 'recipeId' | 'name'>,
    ingredients: readonly RecipeIngredient[],
  ): Promise<void> {
    const wanted = new Map(ingredients.map((ingredient) => [ingredient.id, ingredient]));
    const updated = this.#items.map((item) => {
      const ingredientId = item.recipe?.recipeId === recipeId ? item.recipe.ingredientId : '';
      const ingredient = wanted.get(ingredientId);
      if (!ingredient || item.ticked) {
        return item;
      }
      wanted.delete(ingredientId);
      return { ...item, amount: ingredient.amount };
    });
    const added = [...wanted.values()].map((ingredient) => ({
      id: newId(),
      name: ingredient.name,
      amount: ingredient.amount,
      aisle: ingredient.aisle,
      addedBy: this.#person(),
      recipe: { recipeId, ingredientId: ingredient.id, name },
      ticked: false,
    }));
    this.#change([...updated, ...added]);
  }

  async setTicked(id: string, ticked: boolean): Promise<void> {
    this.#change(this.#items.map((item) => (item.id === id ? { ...item, ticked } : item)));
  }

  async remove(ids: readonly string[]): Promise<void> {
    this.#change(this.#items.filter(({ id }) => !ids.includes(id)));
  }

  onChange(listener: () => void): () => void {
    return this.#listeners.add(listener);
  }

  #change(items: readonly ShoppingItem[]): void {
    this.#items = items;
    this.#listeners.notify();
  }
}
