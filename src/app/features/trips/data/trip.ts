import { LocalDate } from '../../../core/dates/local-date';
import { PersonId } from '../../../core/people/people';

/** One time that someone put something aside. */
export interface TripSaving {
  readonly id: string;
  readonly person: PersonId;
  readonly cents: number;
  readonly createdAt: string;
}

/** A trip we save for. It only keeps count: no real money moves. */
export interface Trip {
  readonly id: string;
  readonly name: string;
  readonly goalCents: number;
  readonly startsOn: LocalDate | null;
  /** Only with a start. */
  readonly endsOn: LocalDate | null;
  /** Newest first. */
  readonly savings: readonly TripSaving[];
}

export type TripDetails = Omit<Trip, 'id' | 'savings'>;
