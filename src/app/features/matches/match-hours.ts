import { LocalDate, toLocalDate } from '../../core/dates/local-date';
import { I18n } from '../../core/i18n/i18n';
import { Match } from './data/match';

/** From kick-off, with the break and the added time. The reminders use the same number. */
export const MATCH_MINUTES = 120;

/** The day of a match, where this phone is. */
export function matchDay({ kickoff }: Match): LocalDate {
  return toLocalDate(new Date(kickoff));
}

/** Such as "21:00–23:00". */
export function matchHours(i18n: I18n, { kickoff, timeKnown }: Match): string {
  if (!timeKnown) {
    return i18n.translate('matches.timeUnknown');
  }
  const end = new Date(Date.parse(kickoff) + MATCH_MINUTES * 60_000).toISOString();
  return `${i18n.time(kickoff)}–${i18n.time(end)}`;
}
