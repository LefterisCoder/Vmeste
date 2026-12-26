import { LocalizedText } from '../../../core/i18n/language';
import { PersonId } from '../../../core/people/people';

/** In the order they appear on the list. Items without an aisle come first. */
export const AISLES = ['vegetables', 'meatAndDairy', 'cupboard'] as const;

export type Aisle = (typeof AISLES)[number];

export interface Amount {
  readonly value: number;
  /** Null for things that are counted, such as four peppers. */
  readonly unit: 'gram' | 'kilogram' | 'milliliter' | 'liter' | null;
}

export interface ShoppingItem {
  readonly id: string;
  /** Typed items are plain text. Ingredients from a recipe come in every language. */
  readonly name: string | LocalizedText;
  readonly amount: Amount | null;
  readonly aisle: Aisle | null;
  readonly addedBy: PersonId;
  readonly recipe: LocalizedText | null;
  readonly ticked: boolean;
}
