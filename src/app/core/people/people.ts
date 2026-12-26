import { computed, Service, signal } from '@angular/core';

export type PersonId = 'a' | 'b';

export interface Profile {
  readonly id: PersonId;
  readonly displayName: string;
}

/** Made-up names for the sample version. The real ones are only in the database. */
const SAMPLE_PROFILES: readonly Profile[] = [
  { id: 'a', displayName: 'Nikos' },
  { id: 'b', displayName: 'Olena' },
];

@Service()
export class People {
  readonly #profiles = signal(SAMPLE_PROFILES);
  readonly #currentPerson = signal<PersonId>('a');

  readonly profiles = this.#profiles.asReadonly();
  readonly currentPerson = this.#currentPerson.asReadonly();
  readonly otherPerson = computed<PersonId>(() => (this.currentPerson() === 'a' ? 'b' : 'a'));

  /** Called by `Account` after signing in, before any screen opens. */
  use(profiles: readonly Profile[], currentPerson: PersonId): void {
    this.#profiles.set(profiles);
    this.#currentPerson.set(currentPerson);
  }

  nameOf(id: PersonId): string {
    return this.profiles().find((profile) => profile.id === id)?.displayName ?? '';
  }
}
