import { inject, InjectionToken } from '@angular/core';
import { MockSupermarketRepository } from './mock-supermarket-repository';
import { ShoppingItem } from './shopping-item';

/**
 * Changes resolve as soon as they are stored on the phone. Sending them to the other phone is
 * the repository's job, so the list keeps working without a signal.
 */
export interface SupermarketRepository {
  load(): Promise<readonly ShoppingItem[]>;
  /** Adds something typed by the signed-in person. */
  add(name: string): Promise<void>;
  setTicked(id: string, ticked: boolean): Promise<void>;
  /**
   * Removes exactly these items. Naming them keeps one that the other person ticked meanwhile,
   * even when the change is only sent later.
   */
  remove(ids: readonly string[]): Promise<void>;
  /** Calls `listener` after any change, from either phone. Returns a function that stops it. */
  onChange(listener: () => void): () => void;
}

/** Swapped for the real implementation in Phase 4. */
export const SUPERMARKET_REPOSITORY = new InjectionToken<SupermarketRepository>(
  'SupermarketRepository',
  { factory: () => inject(MockSupermarketRepository) },
);
