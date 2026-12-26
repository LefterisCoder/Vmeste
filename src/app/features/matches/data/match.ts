/** A match of Arsenal, during which we are busy. */
export interface Match {
  readonly id: string;
  /** Date and time, in ISO format. */
  readonly kickoff: string;
  /** False while only the day is certain. */
  readonly timeKnown: boolean;
  readonly opponent: string;
  readonly home: boolean;
  readonly competition: string;
  /** When the source last confirmed this. */
  readonly checkedAt: string;
}
