import { inject, Service } from '@angular/core';
import { Backend } from '../../../core/backend/backend';
import { LiveUpdates } from '../../../core/backend/live-updates';
import { LocalDate } from '../../../core/dates/local-date';
import { newId } from '../../../core/ids/new-id';
import { SavedData } from '../../../core/offline/saved-data';
import { Trip, TripDetails, TripSaving } from './trip';
import type { TripsRepository } from './trips-repository';

@Service()
export class SupabaseTripsRepository implements TripsRepository {
  readonly #backend = inject(Backend);
  readonly #saved = inject(SavedData);
  readonly #live = inject(LiveUpdates);

  async load(): Promise<readonly Trip[]> {
    const { data } = await this.#backend.client
      .from('trips')
      .select(
        `id, name, goalCents:goal_cents, startsOn:starts_on, endsOn:ends_on,
        savings:trip_savings(id, person, cents, createdAt:created_at)`,
      )
      .order('created_at')
      .order('id')
      .order('created_at', { referencedTable: 'trip_savings', ascending: false })
      .overrideTypes<
        { startsOn: LocalDate | null; endsOn: LocalDate | null; savings: TripSaving[] }[]
      >()
      .throwOnError();
    this.#saved.write('trips', data);
    return data;
  }

  saved(): readonly Trip[] | undefined {
    return this.#saved.read('trips');
  }

  async add(trip: TripDetails): Promise<void> {
    await this.#backend.client
      .from('trips')
      .insert({ id: newId(), ...toRow(trip) })
      .throwOnError();
    this.#live.changed('trips');
  }

  async update(id: string, trip: TripDetails): Promise<void> {
    const { data } = await this.#backend.client
      .from('trips')
      .update(toRow(trip))
      .eq('id', id)
      .select('id')
      .throwOnError();
    if (data.length === 0) {
      throw new Error('This trip no longer exists');
    }
    this.#live.changed('trips');
  }

  async delete(id: string): Promise<void> {
    await this.#backend.client.from('trips').delete().eq('id', id).throwOnError();
    this.#live.changed('trips');
  }

  async putAside(tripId: string, cents: number): Promise<void> {
    await this.#backend.client
      .from('trip_savings')
      .insert({ id: newId(), trip_id: tripId, cents })
      .throwOnError();
    this.#live.changed('trip_savings');
  }

  async removeSavings(ids: readonly string[]): Promise<void> {
    await this.#backend.client.from('trip_savings').delete().in('id', ids).throwOnError();
    this.#live.changed('trip_savings');
  }

  onChange(listener: () => void): () => void {
    const stops = [
      this.#live.listen('trips', listener),
      this.#live.listen('trip_savings', listener),
    ];
    return () => stops.forEach((stop) => stop());
  }
}

function toRow({ name, goalCents, startsOn, endsOn }: TripDetails) {
  return { name, goal_cents: goalCents, starts_on: startsOn, ends_on: endsOn };
}
