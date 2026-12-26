import { inject, Service } from '@angular/core';
import { Listeners } from '../../../core/listeners/listeners';
import { mockLatency } from '../../../core/mock/mock-support';
import { People } from '../../../core/people/people';
import { Recipe } from './recipe';
import type { RecipesRepository } from './recipes-repository';
import { SAMPLE_RECIPES } from './sample-recipes';

/** Keeps the likes in memory. Changes are lost when the page is reloaded. */
@Service()
export class MockRecipesRepository implements RecipesRepository {
  readonly #person = inject(People).currentPerson;
  readonly #listeners = new Listeners();
  readonly #ready = mockLatency();
  #recipes = SAMPLE_RECIPES;

  async load(): Promise<readonly Recipe[]> {
    await this.#ready;
    return this.#recipes;
  }

  /** Nothing is kept in the sample version. */
  saved(): undefined {
    return undefined;
  }

  async setLiked(id: string, liked: boolean): Promise<void> {
    const person = this.#person();
    this.#recipes = this.#recipes.map((recipe) => {
      if (recipe.id !== id) {
        return recipe;
      }
      const others = recipe.likedBy.filter((other) => other !== person);
      return { ...recipe, likedBy: liked ? [...others, person] : others };
    });
    this.#listeners.notify();
  }

  onChange(listener: () => void): () => void {
    return this.#listeners.add(listener);
  }
}
