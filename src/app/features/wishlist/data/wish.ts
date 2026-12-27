import { LocalizedText } from '../../../core/i18n/language';
import { PersonId } from '../../../core/people/people';

export type WishOwner = PersonId | 'both';

export interface NewWish {
  readonly name: string;
  /** Whole cents, so totals never pick up rounding errors. Null when nobody knows the price. */
  readonly priceCents: number | null;
  readonly note: string;
  /** Where it was found. */
  readonly link: string | null;
  /** A small copy of the shop's picture, as a data URL. */
  readonly picture: string | null;
  readonly owner: WishOwner;
  /** Hidden from the other person. */
  readonly surprise: boolean;
}

/** What the page of a shop says about a product. */
export interface Product {
  readonly name: string | null;
  /** Null when the page doesn't say, or not in euros. */
  readonly priceCents: number | null;
  /** As in a wish. Null when the page has none, or doesn't let us load it. */
  readonly picture: string | null;
}

/** Only the edited fields, so an edit never undoes what the other phone changed meanwhile. */
export type WishChanges = Partial<NewWish>;

export interface Wish extends Omit<NewWish, 'name' | 'note'> {
  readonly id: string;
  /** Typed text is plain. Only the sample data comes in every language. */
  readonly name: string | LocalizedText;
  readonly note: string | LocalizedText;
  readonly createdBy: PersonId;
  readonly bought: boolean;
}
