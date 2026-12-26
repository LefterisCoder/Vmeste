import { inject, InjectionToken } from '@angular/core';
import { Backend } from '../../../core/backend/backend';
import { LocalDate } from '../../../core/dates/local-date';
import { DinnerVote } from './dinner-vote';
import { MockDinnerVotesRepository } from './mock-dinner-votes-repository';
import { SupabaseDinnerVotesRepository } from './supabase-dinner-votes-repository';

/** What both people would like to eat on a day. Voting needs a connection. */
export interface DinnerVotesRepository {
  load(date: LocalDate): Promise<readonly DinnerVote[]>;
  /** What this phone kept from the last load, if that was for the same day. */
  saved(date: LocalDate): readonly DinnerVote[] | undefined;
  /** Votes as the signed-in person. */
  vote(date: LocalDate, recipeId: string, wanted: boolean): Promise<void>;
  takeBack(date: LocalDate, recipeId: string): Promise<void>;
  /** Calls `listener` after any change, from either phone. Returns a function that stops it. */
  onChange(listener: () => void): () => void;
}

/** Sample data without a backend. */
export const DINNER_VOTES_REPOSITORY = new InjectionToken<DinnerVotesRepository>(
  'DinnerVotesRepository',
  {
    factory: () =>
      inject(Backend).enabled
        ? inject(SupabaseDinnerVotesRepository)
        : inject(MockDinnerVotesRepository),
  },
);
