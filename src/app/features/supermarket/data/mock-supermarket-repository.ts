import { inject, Service, signal } from '@angular/core';
import { Amount } from '../../../core/amounts/amount';
import { newId } from '../../../core/ids/new-id';
import { Listeners } from '../../../core/listeners/listeners';
import { mockLatency } from '../../../core/mock/mock-support';
import { People } from '../../../core/people/people';
import { SAMPLE_OFTEN_BOUGHT, SAMPLE_SHOPPING_ITEMS } from './sample-shopping-items';
import { applyChange, ShoppingChange } from './shopping-change';
import {
  Aisle,
  BoughtProduct,
  RecipeIngredient,
  RecipeSource,
  ShoppingItem,
} from './shopping-item';
import type { SupermarketRepository } from './supermarket-repository';

/** Keeps the sample list in memory. Changes are lost when the page is reloaded. */
@Service()
export class MockSupermarketRepository implements SupermarketRepository {
  readonly #person = inject(People).currentPerson;
  readonly #listeners = new Listeners();
  readonly #ready = mockLatency();
  #items = SAMPLE_SHOPPING_ITEMS;
  readonly waiting = signal(0).asReadonly();

  async load(): Promise<readonly ShoppingItem[]> {
    await this.#ready;
    return this.#items;
  }

  /** Nothing is kept in the sample version. */
  saved(): undefined {
    return undefined;
  }

  async add(name: ShoppingItem['name'], aisle?: Aisle): Promise<void> {
    this.#change({ kind: 'add', id: newId(), name, aisle, by: this.#person() });
  }

  async addForRecipe(
    recipe: Pick<RecipeSource, 'recipeId' | 'name'>,
    ingredients: readonly RecipeIngredient[],
  ): Promise<void> {
    this.#change({
      kind: 'addForRecipe',
      recipe,
      ingredients: ingredients.map((ingredient) => ({ ...ingredient, itemId: newId() })),
      by: this.#person(),
    });
  }

  async setTicked(id: string, ticked: boolean): Promise<void> {
    this.#change({ kind: 'tick', id, ticked });
  }

  async setAmount(id: string, amount: Amount): Promise<void> {
    this.#change({ kind: 'amount', id, amount });
  }

  async remove(ids: readonly string[]): Promise<void> {
    this.#change({ kind: 'remove', ids });
  }

  async loadOftenBought(): Promise<readonly BoughtProduct[]> {
    await this.#ready;
    return SAMPLE_OFTEN_BOUGHT;
  }

  savedOftenBought(): undefined {
    return undefined;
  }

  onChange(listener: () => void): () => void {
    return this.#listeners.add(listener);
  }

  #change(change: ShoppingChange): void {
    this.#items = applyChange(this.#items, change);
    this.#listeners.notify();
  }
}
