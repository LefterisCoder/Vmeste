import { inject, InjectionToken, Signal } from '@angular/core';
import { Amount } from '../../../core/amounts/amount';
import { Backend } from '../../../core/backend/backend';
import { MockSupermarketRepository } from './mock-supermarket-repository';
import { SupabaseSupermarketRepository } from './supabase-supermarket-repository';
import {
  Aisle,
  BoughtProduct,
  RecipeIngredient,
  RecipeSource,
  ShoppingItem,
} from './shopping-item';

/**
 * Changes resolve as soon as they are stored on the phone. Sending them to the other phone is
 * the repository's job, so the list keeps working without a signal.
 */
export interface SupermarketRepository {
  load(): Promise<readonly ShoppingItem[]>;
  /** The list on this phone, with the waiting changes, to show straight away and without a signal. */
  saved(): readonly ShoppingItem[] | undefined;
  /** How many changes still have to be sent. */
  readonly waiting: Signal<number>;
  /** Adds something that the signed-in person typed, or a product that we know the aisle of. */
  add(name: ShoppingItem['name'], aisle?: Aisle): Promise<void>;
  /**
   * Adds what is missing for a recipe. Doing it again, for example for more people, updates the
   * amounts that are still to buy instead of adding them twice.
   */
  addForRecipe(
    recipe: Pick<RecipeSource, 'recipeId' | 'name'>,
    ingredients: readonly RecipeIngredient[],
  ): Promise<void>;
  setTicked(id: string, ticked: boolean): Promise<void>;
  setAmount(id: string, amount: Amount): Promise<void>;
  /**
   * Removes exactly these items. Naming them keeps one that the other person ticked meanwhile,
   * even when the change is only sent later.
   */
  remove(ids: readonly string[]): Promise<void>;
  /** What was bought in the last months, on the most days first. */
  loadOftenBought(): Promise<readonly BoughtProduct[]>;
  savedOftenBought(): readonly BoughtProduct[] | undefined;
  /** Calls `listener` after any change, from either phone. Returns a function that stops it. */
  onChange(listener: () => void): () => void;
}

/** Sample data without a backend. */
export const SUPERMARKET_REPOSITORY = new InjectionToken<SupermarketRepository>(
  'SupermarketRepository',
  {
    factory: () =>
      inject(Backend).enabled
        ? inject(SupabaseSupermarketRepository)
        : inject(MockSupermarketRepository),
  },
);
