import { LocalDate, toEpochDay } from '../../core/dates/local-date';
import { I18n } from '../../core/i18n/i18n';
import { Trip } from './data/trip';

const DAYS_PER_MONTH = 365.25 / 12;
/** Closer than this, an amount per month says little. */
const MIN_DAYS_FOR_MONTHLY = 45;

export interface TripProgress {
  readonly a: number;
  readonly b: number;
  readonly saved: number;
  /** Never below zero. */
  readonly left: number;
  readonly reached: boolean;
  /** What to put aside each month to be ready in time. Null without a date, or when it is near. */
  readonly perMonth: number | null;
}

/** All amounts are cents. */
export function tripProgress(trip: Trip, today: LocalDate): TripProgress {
  const of = (person: 'a' | 'b') =>
    trip.savings.filter((s) => s.person === person).reduce((sum, { cents }) => sum + cents, 0);
  const [a, b] = [of('a'), of('b')];
  const left = Math.max(0, trip.goalCents - a - b);
  const days = trip.startsOn ? toEpochDay(trip.startsOn) - toEpochDay(today) : 0;
  return {
    a,
    b,
    saved: a + b,
    left,
    reached: left === 0,
    perMonth:
      left > 0 && days >= MIN_DAYS_FOR_MONTHLY
        ? // Whole euros, rounded up so that it is enough.
          Math.ceil(left / (days / DAYS_PER_MONTH) / 100) * 100
        : null,
  };
}

/** The next trip first, then those without a date, then the past ones with the latest first. */
export function sortTrips(trips: readonly Trip[], today: LocalDate): readonly Trip[] {
  const upcoming = trips.filter((trip) => trip.startsOn && !isPast(trip, today));
  const someDay = trips.filter(({ startsOn }) => !startsOn);
  const past = trips.filter((trip) => isPast(trip, today));
  return [...upcoming.sort(byStart), ...someDay, ...past.sort(byStart).reverse()];
}

export function isPast({ startsOn, endsOn }: Trip, today: LocalDate): boolean {
  const last = endsOn ?? startsOn;
  return last !== null && last < today;
}

/** Such as "In 45 days", or null without a date. */
export function untilTrip(i18n: I18n, trip: Trip, today: LocalDate): string | null {
  if (!trip.startsOn) {
    return null;
  }
  if (isPast(trip, today)) {
    return i18n.translate('trips.past');
  }
  const days = toEpochDay(trip.startsOn) - toEpochDay(today);
  return days > 0
    ? i18n.plural('trips.inDays', days, { count: i18n.number(days) })
    : i18n.translate('trips.now');
}

function byStart(first: Trip, second: Trip): number {
  return toEpochDay(first.startsOn as LocalDate) - toEpochDay(second.startsOn as LocalDate);
}
