import { inject, InjectionToken } from '@angular/core';
import { Backend } from '../../../core/backend/backend';
import { People, PersonId } from '../../../core/people/people';
import { mockLatency } from '../../../core/mock/mock-support';
import { SupabaseStepsConnectionRepository } from './supabase-steps-connection-repository';

export interface StepsConnection {
  readonly person: PersonId;
  /** When this person's iPhone last sent steps. Null when it never did. */
  readonly lastSentAt: string | null;
}

export interface StepsConnectionRepository {
  load(): Promise<readonly StepsConnection[]>;
  /** What this phone kept from the last load, to show straight away and without a signal. */
  saved(): readonly StepsConnection[] | undefined;
  /** Makes a private code for this person's iPhone. Their old code stops working. */
  createCode(): Promise<string>;
  /** Calls `listener` after any change. Returns a function that stops it. */
  onChange(listener: () => void): () => void;
}

/** The sample status from the design without a backend. */
export const STEPS_CONNECTION_REPOSITORY = new InjectionToken<StepsConnectionRepository>(
  'StepsConnectionRepository',
  {
    factory: () => {
      if (inject(Backend).enabled) {
        return inject(SupabaseStepsConnectionRepository);
      }
      const people = inject(People);
      const openedAt = new Date().toISOString();
      return {
        load: async () => {
          await mockLatency();
          const me = people.currentPerson();
          return people
            .profiles()
            .map(({ id }) => ({ person: id, lastSentAt: id === me ? openedAt : null }));
        },
        saved: () => undefined,
        createCode: async () => {
          await mockLatency();
          return 'vmeste_sample_code_that_does_not_work';
        },
        onChange: () => () => undefined,
      };
    },
  },
);
