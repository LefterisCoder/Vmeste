import { inject, InjectionToken } from '@angular/core';
import { Backend } from '../../../core/backend/backend';
import { MockWishlistRepository } from './mock-wishlist-repository';
import { SupabaseWishlistRepository } from './supabase-wishlist-repository';
import { NewWish, Product, Wish, WishChanges } from './wish';

export interface WishlistRepository {
  /**
   * Everything the signed-in person may see, newest first. The other person's surprises are
   * left out before the data reaches the phone, so nothing in the app can count or show them.
   */
  load(): Promise<readonly Wish[]>;
  /** What this phone kept from the last load, to show straight away and without a signal. */
  saved(): readonly Wish[] | undefined;
  add(wish: NewWish): Promise<void>;
  /**
   * Both people may edit any wish they can see, but only its creator may change `surprise`.
   * Fails when the wish no longer exists.
   */
  update(id: string, changes: WishChanges): Promise<void>;
  /** Also succeeds when the other phone has already deleted it. */
  delete(id: string): Promise<void>;
  setBought(id: string, bought: boolean): Promise<void>;
  /** Reads the page of a shop. Many shops don't allow that, and then little or nothing is known. */
  lookUp(link: string): Promise<Product>;
  /**
   * Calls `listener` after any visible change, from either phone. A surprise by the other
   * person must stay silent. Returns a function that stops it.
   */
  onChange(listener: () => void): () => void;
}

/** Sample data without a backend. */
export const WISHLIST_REPOSITORY = new InjectionToken<WishlistRepository>('WishlistRepository', {
  factory: () =>
    inject(Backend).enabled ? inject(SupabaseWishlistRepository) : inject(MockWishlistRepository),
});
