import { inject, Service } from '@angular/core';
import { Backend } from '../../../core/backend/backend';
import { LiveUpdates } from '../../../core/backend/live-updates';
import { newId } from '../../../core/ids/new-id';
import type { PersonId } from '../../../core/people/people';
import { NewWish, Wish, WishChanges, WishOwner } from './wish';
import type { WishlistRepository } from './wishlist-repository';

/** Nothing here filters surprises: the database never sends the other person's. */
@Service()
export class SupabaseWishlistRepository implements WishlistRepository {
  readonly #client = inject(Backend).client;
  readonly #live = inject(LiveUpdates);

  async load(): Promise<readonly Wish[]> {
    const { data } = await this.#client
      .from('wishes')
      .select(
        'id, name, priceCents:price_cents, note, owner, surprise, createdBy:created_by, bought',
      )
      .order('created_at', { ascending: false })
      .order('id')
      .overrideTypes<{ owner: WishOwner; createdBy: PersonId }[]>()
      .throwOnError();
    return data;
  }

  async add({ priceCents, ...wish }: NewWish): Promise<void> {
    await this.#client
      .from('wishes')
      .upsert({ ...wish, id: newId(), price_cents: priceCents }, { ignoreDuplicates: true })
      .throwOnError();
    this.#live.changed('wishes');
  }

  async update(id: string, { priceCents, ...changes }: WishChanges): Promise<void> {
    const { data } = await this.#client
      .from('wishes')
      .update({ ...changes, ...(priceCents !== undefined && { price_cents: priceCents }) })
      .eq('id', id)
      .select('id')
      .throwOnError();
    if (data.length === 0) {
      throw new Error('This wish no longer exists');
    }
    this.#live.changed('wishes');
  }

  async delete(id: string): Promise<void> {
    await this.#client.from('wishes').delete().eq('id', id).throwOnError();
    this.#live.changed('wishes');
  }

  async setBought(id: string, bought: boolean): Promise<void> {
    await this.#client.from('wishes').update({ bought }).eq('id', id).throwOnError();
    this.#live.changed('wishes');
  }

  onChange(listener: () => void): () => void {
    return this.#live.listen('wishes', listener);
  }
}
