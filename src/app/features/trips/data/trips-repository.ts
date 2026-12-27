import { inject, InjectionToken } from '@angular/core';
import { Backend } from '../../../core/backend/backend';
import { MockTripsRepository } from './mock-trips-repository';
import { SupabaseTripsRepository } from './supabase-trips-repository';
import { Trip, TripDetails } from './trip';

/** The trips of both people. Changing them needs a connection. */
export interface TripsRepository {
  /** In the order they were added. */
  load(): Promise<readonly Trip[]>;
  /** What this phone kept from the last load, to show straight away and without a signal. */
  saved(): readonly Trip[] | undefined;
  add(trip: TripDetails): Promise<void>;
  /** Fails when the trip no longer exists. */
  update(id: string, trip: TripDetails): Promise<void>;
  /** With everything that was saved for it. */
  delete(id: string): Promise<void>;
  /** In the name of the person who is signed in. */
  putAside(tripId: string, cents: number): Promise<void>;
  /** Also succeeds when the other phone has already removed them. */
  removeSavings(ids: readonly string[]): Promise<void>;
  /** Calls `listener` after any change, from either phone. Returns a function that stops it. */
  onChange(listener: () => void): () => void;
}

/** Sample data without a backend. */
export const TRIPS_REPOSITORY = new InjectionToken<TripsRepository>('TripsRepository', {
  factory: () =>
    inject(Backend).enabled ? inject(SupabaseTripsRepository) : inject(MockTripsRepository),
});
