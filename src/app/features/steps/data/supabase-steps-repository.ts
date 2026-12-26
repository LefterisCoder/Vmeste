import { inject, Service } from '@angular/core';
import { Backend } from '../../../core/backend/backend';
import { LiveUpdates } from '../../../core/backend/live-updates';
import type { LocalDate } from '../../../core/dates/local-date';
import { People, PersonId } from '../../../core/people/people';
import { DailySteps } from './daily-steps';
import type { StepsRepository } from './steps-repository';

@Service()
export class SupabaseStepsRepository implements StepsRepository {
  readonly #client = inject(Backend).client;
  readonly #live = inject(LiveUpdates);
  readonly #person = inject(People).currentPerson;

  async loadRange(from: LocalDate, to: LocalDate): Promise<readonly DailySteps[]> {
    const { data } = await this.#client
      .from('daily_steps')
      .select('person, date, automatic, corrected, updatedAt:updated_at')
      .gte('date', from)
      .lte('date', to)
      .overrideTypes<{ person: PersonId; date: LocalDate }[]>()
      .throwOnError();
    return data;
  }

  async correct(date: LocalDate, steps: number): Promise<void> {
    await this.#client.rpc('correct_steps', { day: date, steps }).throwOnError();
    this.#live.changed('daily_steps');
  }

  async clearCorrection(date: LocalDate): Promise<void> {
    await this.#client
      .from('daily_steps')
      .update({ corrected: null })
      .eq('person', this.#person())
      .eq('date', date)
      .throwOnError();
    this.#live.changed('daily_steps');
  }

  onChange(listener: () => void): () => void {
    return this.#live.listen('daily_steps', listener);
  }
}
