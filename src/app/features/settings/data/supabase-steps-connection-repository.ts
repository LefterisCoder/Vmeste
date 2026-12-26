import { inject, Service } from '@angular/core';
import { Backend } from '../../../core/backend/backend';
import { LiveUpdates } from '../../../core/backend/live-updates';
import { SavedData } from '../../../core/offline/saved-data';
import type { PersonId } from '../../../core/people/people';
import type { StepsConnection, StepsConnectionRepository } from './steps-connection';

@Service()
export class SupabaseStepsConnectionRepository implements StepsConnectionRepository {
  readonly #backend = inject(Backend);
  readonly #saved = inject(SavedData);
  readonly #live = inject(LiveUpdates);

  async load(): Promise<readonly StepsConnection[]> {
    const { data } = await this.#backend.client
      .from('steps_connections')
      .select('person, lastSentAt:last_sent_at')
      .order('person')
      .overrideTypes<{ person: PersonId }[]>()
      .throwOnError();
    this.#saved.write('steps-connections', data);
    return data;
  }

  saved(): readonly StepsConnection[] | undefined {
    return this.#saved.read('steps-connections');
  }

  async createCode(): Promise<string> {
    const { data } = await this.#backend.client.rpc('create_steps_code').throwOnError();
    return data;
  }

  onChange(listener: () => void): () => void {
    return this.#live.listen('daily_steps', listener);
  }
}
