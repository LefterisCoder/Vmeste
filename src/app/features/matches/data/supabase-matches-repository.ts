import { inject, Service } from '@angular/core';
import { Backend } from '../../../core/backend/backend';
import { SavedData } from '../../../core/offline/saved-data';
import { MATCH_MINUTES } from '../match-hours';
import { Match } from './match';
import type { MatchesRepository } from './matches-repository';

@Service()
export class SupabaseMatchesRepository implements MatchesRepository {
  readonly #backend = inject(Backend);
  readonly #saved = inject(SavedData);

  async load(): Promise<readonly Match[]> {
    const { data } = await this.#backend.client
      .from('matches')
      .select(
        'id, kickoff, timeKnown:time_known, opponent, home, competition, checkedAt:checked_at',
      )
      // Also the one that is being played.
      .gt('kickoff', new Date(Date.now() - MATCH_MINUTES * 60_000).toISOString())
      .order('kickoff')
      .throwOnError();
    this.#saved.write('matches', data);
    return data;
  }

  saved(): readonly Match[] | undefined {
    return this.#saved.read('matches');
  }
}
