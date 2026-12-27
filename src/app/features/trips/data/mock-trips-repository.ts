import { inject, Service } from '@angular/core';
import { addDays } from '../../../core/dates/local-date';
import { Today } from '../../../core/dates/today';
import { newId } from '../../../core/ids/new-id';
import { Listeners } from '../../../core/listeners/listeners';
import { mockLatency } from '../../../core/mock/mock-support';
import { People } from '../../../core/people/people';
import { Trip, TripDetails, TripSaving } from './trip';
import type { TripsRepository } from './trips-repository';

/** Keeps the trips in memory. Changes are lost when the page is reloaded. */
@Service()
export class MockTripsRepository implements TripsRepository {
  readonly #person = inject(People).currentPerson;
  readonly #listeners = new Listeners();
  readonly #ready = mockLatency();
  readonly #today = inject(Today).date();
  #trips: readonly Trip[] = [
    {
      id: 'lviv',
      name: 'Lviv',
      goalCents: 900_00,
      startsOn: addDays(this.#today, 120),
      endsOn: addDays(this.#today, 127),
      savings: [
        saving('b', 60_00, new Date()),
        saving('a', 120_00, new Date(Date.now() - 86_400_000)),
        saving('b', 150_00, new Date(Date.now() - 20 * 86_400_000)),
      ],
    },
    {
      id: 'japan',
      name: 'Japan',
      goalCents: 4_500_00,
      startsOn: null,
      endsOn: null,
      savings: [],
    },
  ];

  async load(): Promise<readonly Trip[]> {
    await this.#ready;
    return this.#trips;
  }

  /** Nothing is kept in the sample version. */
  saved(): undefined {
    return undefined;
  }

  async add(trip: TripDetails): Promise<void> {
    this.#set([...this.#trips, { ...trip, id: newId(), savings: [] }]);
  }

  async update(id: string, details: TripDetails): Promise<void> {
    if (!this.#trips.some((trip) => trip.id === id)) {
      throw new Error('This trip no longer exists');
    }
    this.#set(this.#trips.map((trip) => (trip.id === id ? { ...trip, ...details } : trip)));
  }

  async delete(id: string): Promise<void> {
    this.#set(this.#trips.filter((trip) => trip.id !== id));
  }

  async putAside(tripId: string, cents: number): Promise<void> {
    const added = saving(this.#person(), cents, new Date());
    this.#set(
      this.#trips.map((trip) =>
        trip.id === tripId ? { ...trip, savings: [added, ...trip.savings] } : trip,
      ),
    );
  }

  async removeSavings(ids: readonly string[]): Promise<void> {
    this.#set(
      this.#trips.map((trip) => ({
        ...trip,
        savings: trip.savings.filter(({ id }) => !ids.includes(id)),
      })),
    );
  }

  onChange(listener: () => void): () => void {
    return this.#listeners.add(listener);
  }

  #set(trips: readonly Trip[]): void {
    this.#trips = trips;
    this.#listeners.notify();
  }
}

function saving(person: TripSaving['person'], cents: number, date: Date): TripSaving {
  return { id: newId(), person, cents, createdAt: date.toISOString() };
}
