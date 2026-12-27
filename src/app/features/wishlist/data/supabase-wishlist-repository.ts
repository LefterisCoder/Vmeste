import { inject, Service } from '@angular/core';
import { Backend } from '../../../core/backend/backend';
import { LiveUpdates } from '../../../core/backend/live-updates';
import { SavedData } from '../../../core/offline/saved-data';
import { newId } from '../../../core/ids/new-id';
import type { PersonId } from '../../../core/people/people';
import { smallPicture } from '../../../shared/picture/small-picture';
import { NewWish, Product, Wish, WishChanges, WishOwner } from './wish';
import type { WishlistRepository } from './wishlist-repository';

/** Nothing here filters surprises: the database never sends the other person's. */
@Service()
export class SupabaseWishlistRepository implements WishlistRepository {
  readonly #backend = inject(Backend);
  readonly #saved = inject(SavedData);
  readonly #live = inject(LiveUpdates);

  async load(): Promise<readonly Wish[]> {
    const { data } = await this.#backend.client
      .from('wishes')
      .select(
        'id, name, priceCents:price_cents, note, link, picture, owner, surprise, createdBy:created_by, bought',
      )
      .order('created_at', { ascending: false })
      .order('id')
      .overrideTypes<{ owner: WishOwner; createdBy: PersonId }[]>()
      .throwOnError();
    this.#saved.write('wishes', data);
    return data;
  }

  saved(): readonly Wish[] | undefined {
    return this.#saved.read('wishes');
  }

  async add({ priceCents, ...wish }: NewWish): Promise<void> {
    await this.#backend.client
      .from('wishes')
      .upsert({ ...wish, id: newId(), price_cents: priceCents }, { ignoreDuplicates: true })
      .throwOnError();
    this.#live.changed('wishes');
  }

  async update(id: string, { priceCents, ...changes }: WishChanges): Promise<void> {
    const { data } = await this.#backend.client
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
    await this.#backend.client.from('wishes').delete().eq('id', id).throwOnError();
    this.#live.changed('wishes');
  }

  async setBought(id: string, bought: boolean): Promise<void> {
    await this.#backend.client.from('wishes').update({ bought }).eq('id', id).throwOnError();
    this.#live.changed('wishes');
  }

  async lookUp(link: string): Promise<Product> {
    const { data, error } = await this.#backend.client.functions.invoke<Product>('product', {
      body: { link },
    });
    if (!data) {
      throw error ?? new Error('No answer');
    }
    return { ...data, picture: data.picture ? await smallPicture(data.picture) : null };
  }

  onChange(listener: () => void): () => void {
    return this.#live.listen('wishes', listener);
  }
}
