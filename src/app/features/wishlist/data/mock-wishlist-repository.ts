import { inject, Service } from '@angular/core';
import { newId } from '../../../core/ids/new-id';
import { Listeners } from '../../../core/listeners/listeners';
import { mockLatency } from '../../../core/mock/mock-support';
import { People } from '../../../core/people/people';
import { SAMPLE_WISHES } from './sample-wishes';
import { NewWish, Product, Wish, WishChanges } from './wish';
import type { WishlistRepository } from './wishlist-repository';

/**
 * Keeps the sample wishes in memory. Changes are lost when the page is reloaded.
 * It leaves out the other person's surprises like the database will. The real protection is
 * the database rule in Phase 4, because this one runs on the phone.
 */
@Service()
export class MockWishlistRepository implements WishlistRepository {
  readonly #person = inject(People).currentPerson;
  readonly #listeners = new Listeners();
  readonly #ready = mockLatency();
  #wishes = SAMPLE_WISHES;

  async load(): Promise<readonly Wish[]> {
    await this.#ready;
    return this.#wishes.filter((wish) => !wish.surprise || wish.createdBy === this.#person());
  }

  /** Nothing is kept in the sample version. */
  saved(): undefined {
    return undefined;
  }

  async add(wish: NewWish): Promise<void> {
    this.#change([
      { ...wish, id: newId(), createdBy: this.#person(), bought: false },
      ...this.#wishes,
    ]);
  }

  async update(id: string, changes: WishChanges): Promise<void> {
    if (!this.#wishes.some((wish) => wish.id === id)) {
      throw new Error('This wish no longer exists');
    }
    this.#change(this.#wishes.map((wish) => (wish.id === id ? { ...wish, ...changes } : wish)));
  }

  async delete(id: string): Promise<void> {
    this.#change(this.#wishes.filter((wish) => wish.id !== id));
  }

  async setBought(id: string, bought: boolean): Promise<void> {
    this.#change(this.#wishes.map((wish) => (wish.id === id ? { ...wish, bought } : wish)));
  }

  async lookUp(): Promise<Product> {
    await mockLatency();
    return { name: 'Coffee machine', priceCents: 149_90, picture: 'pictures/hot-beverage.webp' };
  }

  onChange(listener: () => void): () => void {
    return this.#listeners.add(listener);
  }

  #change(wishes: readonly Wish[]): void {
    this.#wishes = wishes;
    this.#listeners.notify();
  }
}
