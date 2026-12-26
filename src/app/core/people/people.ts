import { computed, Service, signal } from '@angular/core';

export type PersonId = 'a' | 'b';

export interface Profile {
  readonly id: PersonId;
  readonly displayName: string;
}

/** Sample profiles. They come from the signed-in account once the backend exists (Phase 4). */
const MOCK_PROFILES: readonly Profile[] = [
  { id: 'a', displayName: 'Terry' },
  { id: 'b', displayName: 'Oleksandra' },
];

@Service()
export class People {
  readonly profiles = signal(MOCK_PROFILES).asReadonly();
  readonly currentPerson = signal<PersonId>('a').asReadonly();
  readonly otherPerson = computed<PersonId>(() => (this.currentPerson() === 'a' ? 'b' : 'a'));

  nameOf(id: PersonId): string {
    return this.profiles().find((profile) => profile.id === id)?.displayName ?? '';
  }
}
