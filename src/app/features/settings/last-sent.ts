import { addDays, LocalDate, toLocalDate } from '../../core/dates/local-date';

export type LastSent =
  | { readonly kind: 'never' }
  | { readonly kind: 'today' | 'yesterday' | 'earlier'; readonly at: string };

/** How long ago an iPhone last sent its steps, in the days of this phone. */
export function lastSent(at: string | null, today: LocalDate): LastSent {
  if (at === null) {
    return { kind: 'never' };
  }
  const date = toLocalDate(new Date(at));
  if (date === today) {
    return { kind: 'today', at };
  }
  return { kind: date === addDays(today, -1) ? 'yesterday' : 'earlier', at };
}
