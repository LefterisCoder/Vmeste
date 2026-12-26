import { inject, Service } from '@angular/core';
import { Backend } from '../../../core/backend/backend';
import { LiveUpdates } from '../../../core/backend/live-updates';
import { LocalDate } from '../../../core/dates/local-date';
import { SavedData } from '../../../core/offline/saved-data';
import { People, PersonId } from '../../../core/people/people';
import { DinnerVote } from './dinner-vote';
import type { DinnerVotesRepository } from './dinner-votes-repository';

interface SavedVotes {
  readonly date: LocalDate;
  readonly votes: readonly DinnerVote[];
}

@Service()
export class SupabaseDinnerVotesRepository implements DinnerVotesRepository {
  readonly #backend = inject(Backend);
  readonly #saved = inject(SavedData);
  readonly #live = inject(LiveUpdates);
  readonly #person = inject(People).currentPerson;

  async load(date: LocalDate): Promise<readonly DinnerVote[]> {
    const { data } = await this.#backend.client
      .from('dinner_votes')
      .select('date, person, recipeId:recipe_id, wanted')
      .eq('date', date)
      .overrideTypes<{ date: LocalDate; person: PersonId }[]>()
      .throwOnError();
    this.#saved.write('dinner-votes', { date, votes: data } satisfies SavedVotes);
    return data;
  }

  saved(date: LocalDate): readonly DinnerVote[] | undefined {
    const saved = this.#saved.read<SavedVotes>('dinner-votes');
    return saved?.date === date ? saved.votes : undefined;
  }

  async vote(date: LocalDate, recipeId: string, wanted: boolean): Promise<void> {
    await this.#backend.client
      .from('dinner_votes')
      .upsert({ date, recipe_id: recipeId, wanted }, { onConflict: 'date,person,recipe_id' })
      .throwOnError();
    this.#live.changed('dinner_votes');
  }

  async takeBack(date: LocalDate, recipeId: string): Promise<void> {
    await this.#backend.client
      .from('dinner_votes')
      .delete()
      .eq('date', date)
      .eq('person', this.#person())
      .eq('recipe_id', recipeId)
      .throwOnError();
    this.#live.changed('dinner_votes');
  }

  onChange(listener: () => void): () => void {
    return this.#live.listen('dinner_votes', listener);
  }
}
