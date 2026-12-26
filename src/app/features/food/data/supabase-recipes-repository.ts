import { inject, Service } from '@angular/core';
import { Backend } from '../../../core/backend/backend';
import { LiveUpdates } from '../../../core/backend/live-updates';
import { SavedData } from '../../../core/offline/saved-data';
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
  readonly #backend = inject(Backend);
  readonly #saved = inject(SavedData);
  readonly #live = inject(LiveUpdates);
  readonly #person = inject(People).currentPerson;

  async load(): Promise<readonly Recipe[]> {
    try {
      const { data } = await this.#backend.client
        .from('recipe_likes')
        .select('person, recipe_id')
        .order('person')
        .overrideTypes<Like[]>()
        .throwOnError();
      this.#saved.write('recipe-likes', data);
      return withLikes(data);
    } catch {
      // Without a signal the recipes still work, with the last known likes.
      return this.saved() ?? withLikes([]);
    }
  }

  saved(): readonly Recipe[] | undefined {
    const likes = this.#saved.read<readonly Like[]>('recipe-likes');
    return likes && withLikes(likes);
  }

  async setLiked(id: string, liked: boolean): Promise<void> {
    const likes = this.#backend.client.from('recipe_likes');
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

function withLikes(likes: readonly Like[]): readonly Recipe[] {
  return RECIPES.map((recipe) => ({
    ...recipe,
    likedBy: likes.filter(({ recipe_id }) => recipe_id === recipe.id).map(({ person }) => person),
  }));
}
