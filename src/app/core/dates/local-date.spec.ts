import { addDays, LocalDate, toLocalDate, weekOf } from './local-date';

const date = (value: string) => value as LocalDate;

describe('local dates', () => {
  it('uses the calendar day of the phone, not UTC', () => {
    expect(toLocalDate(new Date(2026, 0, 5, 0, 1))).toBe('2026-01-05');
    expect(toLocalDate(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05');
  });

  it('adds days across month, year and daylight saving changes', () => {
    expect(addDays(date('2026-12-31'), 1)).toBe('2027-01-01');
    expect(addDays(date('2026-03-28'), 2)).toBe('2026-03-30');
    expect(addDays(date('2026-03-01'), -1)).toBe('2026-02-28');
  });

  it.each(['2026-12-21', '2026-12-26', '2026-12-27'])(
    'puts %s in the week of 21 December',
    (day) => {
      const week = weekOf(date(day));
      expect(week).toHaveLength(7);
      expect(week[0]).toBe('2026-12-21');
      expect(week[6]).toBe('2026-12-27');
    },
  );
});
