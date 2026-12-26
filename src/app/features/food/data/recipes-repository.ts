import { inject, InjectionToken } from '@angular/core';
import { MockRecipesRepository } from './mock-recipes-repository';
import { Recipe } from './recipe';

export interface RecipesRepository {
  load(): Promise<readonly Recipe[]>;
  /** Sets whether the signed-in person likes a recipe. */
  setLiked(id: string, liked: boolean): Promise<void>;
  /** Calls `listener` after any change, from either phone. Returns a function that stops it. */
  onChange(listener: () => void): () => void;
}

/** Swapped for the real implementation in Phase 4. */
export const RECIPES_REPOSITORY = new InjectionToken<RecipesRepository>('RecipesRepository', {
  factory: () => inject(MockRecipesRepository),
});
