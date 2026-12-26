import { Amount } from '../../../core/amounts/amount';
import { LocalizedText } from '../../../core/i18n/language';
import { PersonId } from '../../../core/people/people';
import { Aisle } from '../../supermarket/data/shopping-item';

export interface Ingredient {
  readonly id: string;
  readonly name: LocalizedText;
  readonly aisle: Aisle;
  readonly perPerson: Amount;
  /** Starts ticked, like olive oil. */
  readonly usuallyAtHome: boolean;
}

export interface CookingStep {
  readonly text: LocalizedText;
  /** Null for a step without a timer. */
  readonly minutes: number | null;
  /** What the other person can do during this step. */
  readonly meanwhile: { readonly person: PersonId; readonly task: LocalizedText } | null;
}

export interface Recipe {
  readonly id: string;
  readonly name: LocalizedText;
  readonly image: string;
  readonly minutes: number;
  /** Follows the time, such as "one pan". */
  readonly note: LocalizedText;
  readonly meat: boolean;
  readonly likedBy: readonly PersonId[];
  readonly ingredients: readonly Ingredient[];
  readonly steps: readonly CookingStep[];
}
