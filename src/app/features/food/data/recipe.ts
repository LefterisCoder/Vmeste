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
  /** For oil that mostly stays in the pan: how much of it ends up on the plate, from 0 to 1. */
  readonly eatenShare?: number;
}

export interface CookingStep {
  readonly text: LocalizedText;
  /** Null for a step without a timer. */
  readonly minutes: number | null;
  /** What the other person can do during this step. */
  readonly meanwhile: { readonly person: PersonId; readonly task: LocalizedText } | null;
}

export type Cuisine = 'greek' | 'ukrainian' | 'other';

/** The part of a recipe that comes with the app. */
export interface RecipeDetails {
  readonly id: string;
  readonly cuisine: Cuisine;
  readonly name: LocalizedText;
  readonly image: string;
  readonly minutes: number;
  /** Follows the time, such as "one pan". */
  readonly note: LocalizedText;
  readonly meat: boolean;
  readonly ingredients: readonly Ingredient[];
  readonly steps: readonly CookingStep[];
}

export interface Recipe extends RecipeDetails {
  /** Stored in the database. */
  readonly likedBy: readonly PersonId[];
}
