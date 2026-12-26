import { LocalDate } from '../../../core/dates/local-date';
import { PersonId } from '../../../core/people/people';

export interface DailySteps {
  readonly person: PersonId;
  readonly date: LocalDate;
  /** Sent by the phone. Kept even while a correction is in place. */
  readonly automatic: number | null;
  /** Typed in by the person. Wins over `automatic` until it is cleared. */
  readonly corrected: number | null;
  readonly updatedAt: string | null;
}

/** The number to show, or null when nothing has arrived for that day. */
export function effectiveSteps(entry: DailySteps | undefined): number | null {
  return entry?.corrected ?? entry?.automatic ?? null;
}
