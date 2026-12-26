import { inject, Service } from '@angular/core';
import { addDays, LocalDate } from '../../../core/dates/local-date';
import { Today } from '../../../core/dates/today';
import { Listeners } from '../../../core/listeners/listeners';
import { mockLatency } from '../../../core/mock/mock-support';
import { People, PersonId } from '../../../core/people/people';
import { DailySteps } from './daily-steps';
import type { StepsRepository } from './steps-repository';

/** Sample steps from the design. The last number is today. */
const SAMPLE: Readonly<Record<PersonId, readonly number[]>> = {
  a: [8200, 10400, 7100, 11300, 9900, 6800],
  b: [7600, 10100, 9200, 10800, 7200, 4400],
};

/** Keeps sample data in memory. Corrections are lost when the page is reloaded. */
@Service()
export class MockStepsRepository implements StepsRepository {
  readonly #person = inject(People).currentPerson;
  readonly #listeners = new Listeners();
  readonly #entries = new Map<string, DailySteps>();

  constructor() {
    const today = inject(Today).date();
    const updatedAt = new Date().toISOString();
    for (const person of ['a', 'b'] as const) {
      SAMPLE[person].forEach((automatic, index, all) => {
        const date = addDays(today, index - all.length + 1);
        this.#put({ person, date, automatic, corrected: null, updatedAt });
      });
    }
  }

  async loadRange(from: LocalDate, to: LocalDate): Promise<readonly DailySteps[]> {
    await mockLatency();
    return [...this.#entries.values()].filter(({ date }) => date >= from && date <= to);
  }

  /** Nothing is kept in the sample version. */
  savedRange(): undefined {
    return undefined;
  }

  async correct(date: LocalDate, steps: number): Promise<void> {
    await this.#update(date, steps);
  }

  async clearCorrection(date: LocalDate): Promise<void> {
    await this.#update(date, null);
  }

  onChange(listener: () => void): () => void {
    return this.#listeners.add(listener);
  }

  async #update(date: LocalDate, corrected: number | null): Promise<void> {
    await mockLatency();
    const person = this.#person();
    const automatic = this.#entries.get(entryKey(person, date))?.automatic ?? null;
    this.#put({ person, date, automatic, corrected, updatedAt: new Date().toISOString() });
    this.#listeners.notify();
  }

  #put(entry: DailySteps): void {
    this.#entries.set(entryKey(entry.person, entry.date), entry);
  }
}

function entryKey(person: PersonId, date: LocalDate): string {
  return `${person}/${date}`;
}
