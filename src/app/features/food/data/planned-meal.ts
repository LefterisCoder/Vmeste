import { LocalDate } from '../../../core/dates/local-date';

/** What we eat on a day. */
export interface PlannedMeal {
  readonly date: LocalDate;
  readonly recipeId: string;
  /** Whether its ingredients were put on the supermarket list. */
  readonly added: boolean;
}
