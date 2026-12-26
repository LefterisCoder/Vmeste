import { inject, Service } from '@angular/core';
import { Backend } from '../../../core/backend/backend';
import { LiveUpdates } from '../../../core/backend/live-updates';
import type { PersonId } from '../../../core/people/people';
import type { StepsConnection, StepsConnectionRepository } from './steps-connection';

@Service()
export class SupabaseStepsConnectionRepository implements StepsConnectionRepository {
  readonly #client = inject(Backend).client;
  readonly #live = inject(LiveUpdates);

  async load(): Promise<readonly StepsConnection[]> {
    const { data } = await this.#client
      .from('steps_connections')
      .select('person, lastSentAt:last_sent_at')
      .order('person')
      .overrideTypes<{ person: PersonId }[]>()
      .throwOnError();
    return data;
  }

  async createCode(): Promise<string> {
    const { data } = await this.#client.rpc('create_steps_code').throwOnError();
    return data;
  }

  onChange(listener: () => void): () => void {
    return this.#live.listen('daily_steps', listener);
  }
}
