import { inject, Service } from '@angular/core';
import { newId } from '../../../core/ids/new-id';
import { Listeners, mockLatency } from '../../../core/mock/mock-support';
import { People } from '../../../core/people/people';
import { SAMPLE_SHOPPING_ITEMS } from './sample-shopping-items';
import { ShoppingItem } from './shopping-item';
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
