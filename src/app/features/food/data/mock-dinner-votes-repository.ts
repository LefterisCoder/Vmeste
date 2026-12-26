import { inject, Service } from '@angular/core';
import { LocalDate } from '../../../core/dates/local-date';
import { Listeners } from '../../../core/listeners/listeners';
import { mockLatency } from '../../../core/mock/mock-support';
import { People } from '../../../core/people/people';
import { DinnerVote } from './dinner-vote';
import type { DinnerVotesRepository } from './dinner-votes-repository';

/** What the other person wants, on any day. */
const WANTED_BY_OTHER = ['moussaka', 'borscht', 'greek-salad'];

/** Keeps the votes in memory. Changes are lost when the page is reloaded. */
@Service()
export class MockDinnerVotesRepository implements DinnerVotesRepository {
  readonly #people = inject(People);
  readonly #listeners = new Listeners();
  readonly #ready = mockLatency();
  #votes: readonly DinnerVote[] = [];

  async load(date: LocalDate): Promise<readonly DinnerVote[]> {
    await this.#ready;
    const person = this.#people.otherPerson();
    return [
      ...WANTED_BY_OTHER.map((recipeId) => ({ date, person, recipeId, wanted: true })),
      ...this.#votes.filter((vote) => vote.date === date),
    ];
  }

  /** Nothing is kept in the sample version. */
  saved(): undefined {
    return undefined;
  }

  async vote(date: LocalDate, recipeId: string, wanted: boolean): Promise<void> {
    const person = this.#people.currentPerson();
    this.#votes = [...this.#without(date, recipeId), { date, person, recipeId, wanted }];
    this.#listeners.notify();
  }

  async takeBack(date: LocalDate, recipeId: string): Promise<void> {
    this.#votes = this.#without(date, recipeId);
    this.#listeners.notify();
  }

  onChange(listener: () => void): () => void {
    return this.#listeners.add(listener);
  }

  #without(date: LocalDate, recipeId: string): readonly DinnerVote[] {
    return this.#votes.filter((vote) => vote.date !== date || vote.recipeId !== recipeId);
  }
}
