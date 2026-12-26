import { inject, InjectionToken } from '@angular/core';
import { People, PersonId } from '../../../core/people/people';
import { mockLatency } from '../../../core/mock/mock-support';

export interface StepsConnection {
  readonly person: PersonId;
  /** When this person's iPhone last sent steps. Null when it never did. */
  readonly lastSentAt: string | null;
}

export interface StepsConnectionRepository {
  load(): Promise<readonly StepsConnection[]>;
  /** Calls `listener` after any change. Returns a function that stops it. */
  onChange(listener: () => void): () => void;
}

/** Sample status from the design. Swapped for the real implementation in Phase 4. */
export const STEPS_CONNECTION_REPOSITORY = new InjectionToken<StepsConnectionRepository>(
  'StepsConnectionRepository',
  {
    factory: () => {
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
        onChange: () => () => undefined,
      };
    },
  },
);
