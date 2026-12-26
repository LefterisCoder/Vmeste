import { inject, InjectionToken } from '@angular/core';
import { Backend } from '../../../core/backend/backend';
import { MockRecipesRepository } from './mock-recipes-repository';
import { SupabaseRecipesRepository } from './supabase-recipes-repository';
import { Recipe } from './recipe';

export interface RecipesRepository {
  load(): Promise<readonly Recipe[]>;
  /** What this phone kept from the last load, to show straight away and without a signal. */
  saved(): readonly Recipe[] | undefined;
  /** Sets whether the signed-in person likes a recipe. */
  setLiked(id: string, liked: boolean): Promise<void>;
  /** Calls `listener` after any change, from either phone. Returns a function that stops it. */
  onChange(listener: () => void): () => void;
}

/** Sample data without a backend. */
export const RECIPES_REPOSITORY = new InjectionToken<RecipesRepository>('RecipesRepository', {
  factory: () =>
    inject(Backend).enabled ? inject(SupabaseRecipesRepository) : inject(MockRecipesRepository),
});
