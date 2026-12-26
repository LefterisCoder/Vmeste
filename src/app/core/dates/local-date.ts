/** A calendar day in the phone's own time zone, written YYYY-MM-DD. */
export type LocalDate = string & { readonly __brand: 'LocalDate' };

const MS_PER_DAY = 86_400_000;

export function toLocalDate(date: Date): LocalDate {
  const year = String(date.getFullYear()).padStart(4, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}` as LocalDate;
}

/** Days since 1970-01-01. Works in UTC, so daylight saving never shifts a day. */
export function toEpochDay(date: LocalDate): number {
  return Date.parse(`${date}T00:00:00Z`) / MS_PER_DAY;
}

export function fromEpochDay(epochDay: number): LocalDate {
  return new Date(epochDay * MS_PER_DAY).toISOString().slice(0, 10) as LocalDate;
}

export function addDays(date: LocalDate, days: number): LocalDate {
  return fromEpochDay(toEpochDay(date) + days);
}

/** The seven days, Monday to Sunday, of the week that contains `date`. */
export function weekOf(date: LocalDate): readonly LocalDate[] {
  const epochDay = toEpochDay(date);
  // 1970-01-01 was a Thursday, three days after Monday.
  const daysSinceMonday = modulo(epochDay + 3, 7);
  return Array.from({ length: 7 }, (_, index) => fromEpochDay(epochDay - daysSinceMonday + index));
}

/** Remainder that stays positive for negative numbers. */
export function modulo(value: number, divisor: number): number {
  return ((value % divisor) + divisor) % divisor;
}
