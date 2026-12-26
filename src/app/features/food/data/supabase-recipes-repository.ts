import { inject, Service } from '@angular/core';
import { Backend } from '../../../core/backend/backend';
import { LiveUpdates } from '../../../core/backend/live-updates';
import { People, PersonId } from '../../../core/people/people';
import { Recipe } from './recipe';
import { RECIPES } from './recipes';
import type { RecipesRepository } from './recipes-repository';

interface Like {
  readonly person: PersonId;
  readonly recipe_id: string;
}

/** The recipes are part of the app. Only the likes come from the database. */
@Service()
export class SupabaseRecipesRepository implements RecipesRepository {
  readonly #client = inject(Backend).client;
  readonly #live = inject(LiveUpdates);
  readonly #person = inject(People).currentPerson;
  #likes: readonly Like[] = [];

  async load(): Promise<readonly Recipe[]> {
    const { data } = await this.#client
      .from('recipe_likes')
      .select('person, recipe_id')
      .order('person')
      .overrideTypes<Like[]>();
    // Without a signal the recipes still work, with the last known likes.
    this.#likes = data ?? this.#likes;
    return RECIPES.map((recipe) => ({
      ...recipe,
      likedBy: this.#likes
        .filter(({ recipe_id }) => recipe_id === recipe.id)
        .map(({ person }) => person),
    }));
  }

  async setLiked(id: string, liked: boolean): Promise<void> {
    const likes = this.#client.from('recipe_likes');
    await (
      liked
        ? likes.upsert(
            { recipe_id: id },
            { ignoreDuplicates: true, onConflict: 'person,recipe_id' },
          )
        : likes.delete().eq('recipe_id', id).eq('person', this.#person())
    ).throwOnError();
    this.#live.changed('recipe_likes');
  }

  onChange(listener: () => void): () => void {
    return this.#live.listen('recipe_likes', listener);
  }
}
