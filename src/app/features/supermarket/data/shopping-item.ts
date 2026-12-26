import { Amount } from '../../../core/amounts/amount';
import { LocalizedText } from '../../../core/i18n/language';
import { PersonId } from '../../../core/people/people';

/** In the order they appear on the list. Items without an aisle come first. */
export const AISLES = [
  'vegetables',
  'bakery',
  'meatAndFish',
  'dairy',
  // Only for items from before meat and dairy were separate.
  'meatAndDairy',
  'cupboard',
  'snacks',
  'drinks',
  'frozen',
  'household',
  'personalCare',
] as const;

export type Aisle = (typeof AISLES)[number];

export interface RecipeSource {
  readonly recipeId: string;
  readonly ingredientId: string;
  readonly name: LocalizedText;
}

/** An ingredient to buy for a recipe. */
export interface RecipeIngredient {
  readonly id: string;
  readonly name: LocalizedText;
  readonly amount: Amount;
  readonly aisle: Aisle;
}

/** Something that was bought before and can be put on the list again. */
export type BoughtProduct = Pick<ShoppingItem, 'name' | 'aisle'>;

export interface ShoppingItem {
  readonly id: string;
  /** Typed items are plain text. Ingredients from a recipe come in every language. */
  readonly name: string | LocalizedText;
  readonly amount: Amount | null;
  readonly aisle: Aisle | null;
  readonly addedBy: PersonId;
  /** The recipe it was added for. */
  readonly recipe: RecipeSource | null;
  readonly ticked: boolean;
  /** Set while a change to it still has to be sent. */
  readonly waiting?: boolean;
}
