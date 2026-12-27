import { TestBed } from '@angular/core/testing';
import { LocalDate } from '../../core/dates/local-date';
import { I18n } from '../../core/i18n/i18n';
import { provideI18n } from '../../core/i18n/provide-i18n';
import { Trip, TripSaving } from './data/trip';
import { sortTrips, tripProgress, untilTrip } from './trip-progress';

describe('trip progress', () => {
  const today = '2027-01-01' as LocalDate;
  const saving = (person: 'a' | 'b', cents: number): TripSaving => ({
    id: `${person}${cents}`,
    person,
    cents,
    createdAt: '2026-12-01T10:00:00Z',
  });
  const trip = (name: string, startsOn: string | null, details: Partial<Trip> = {}): Trip => ({
    id: name,
    name,
    goalCents: 1000_00,
    startsOn: startsOn as LocalDate | null,
    endsOn: null,
    savings: [],
    ...details,
  });

  it('adds up what each of us put aside', () => {
    const savings = [saving('a', 100_00), saving('b', 50_50), saving('a', 20_00)];
    expect(tripProgress(trip('Lviv', null, { savings }), today)).toEqual({
      a: 120_00,
      b: 50_50,
      saved: 170_50,
      left: 829_50,
      reached: false,
      perMonth: null,
    });
  });

  it('is reached at the goal, and nothing is left beyond it', () => {
    const at = (cents: number) =>
      tripProgress(trip('Lviv', '2028-01-01', { savings: [saving('a', cents)] }), today);
    expect(at(999_99)).toMatchObject({ reached: false, left: 1 });
    expect(at(1000_00)).toMatchObject({ reached: true, left: 0, perMonth: null });
    expect(at(1500_00)).toMatchObject({ reached: true, left: 0 });
  });

  it('says how much a month is enough, in whole euros', () => {
    // 365 days are a little less than twelve average months.
    expect(tripProgress(trip('Lviv', '2028-01-01'), today).perMonth).toBe(84_00);
    expect(tripProgress(trip('Lviv', '2027-02-15'), today).perMonth).not.toBeNull();
    expect(tripProgress(trip('Lviv', '2027-02-14'), today).perMonth).toBeNull();
    expect(tripProgress(trip('Lviv', '2026-06-01'), today).perMonth).toBeNull();
  });

  it('puts the next trip first and the past ones last', () => {
    const trips = [
      trip('old', '2025-05-01'),
      trip('some day', null),
      trip('recent', '2026-05-01'),
      trip('far', '2027-09-01'),
      trip('there now', '2026-12-30', { endsOn: '2027-01-01' as LocalDate }),
      trip('near', '2027-03-01'),
    ];
    expect(sortTrips(trips, today).map(({ name }) => name)).toEqual([
      'there now',
      'near',
      'far',
      'some day',
      'recent',
      'old',
    ]);
  });

  it('says how long it still takes', async () => {
    TestBed.configureTestingModule({ providers: [provideI18n()] });
    const i18n = TestBed.inject(I18n);
    await i18n.use('en');
    const until = (startsOn: string | null, endsOn: string | null = null) =>
      untilTrip(i18n, trip('Lviv', startsOn, { endsOn: endsOn as LocalDate | null }), today);
    expect(until(null)).toBeNull();
    expect(until('2027-01-02')).toBe('In 1 day');
    expect(until('2027-01-31')).toBe('In 30 days');
    expect(until('2027-01-01')).toBe('You’re there now');
    expect(until('2026-12-28', '2027-01-01')).toBe('You’re there now');
    expect(until('2026-12-28', '2026-12-31')).toBe('Already over');
    await i18n.use('ru');
    expect(until('2027-01-22')).toBe('Через 21 день');
    expect(until('2027-01-04')).toBe('Через 3 дня');
    expect(until('2027-01-12')).toBe('Через 11 дней');
  });
});
