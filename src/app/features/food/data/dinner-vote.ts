import { LocalDate } from '../../../core/dates/local-date';
import { PersonId } from '../../../core/people/people';

/** Whether a person would like to eat a recipe on a day. */
export interface DinnerVote {
  readonly date: LocalDate;
  readonly person: PersonId;
  readonly recipeId: string;
  readonly wanted: boolean;
}
