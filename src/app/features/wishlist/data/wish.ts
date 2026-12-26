import { LocalizedText } from '../../../core/i18n/language';
import { PersonId } from '../../../core/people/people';

export type WishOwner = PersonId | 'both';

export interface NewWish {
  readonly name: string;
  /** Whole cents, so totals never pick up rounding errors. Null when nobody knows the price. */
  readonly priceCents: number | null;
  readonly note: string;
  readonly owner: WishOwner;
  /** Hidden from the other person. */
  readonly surprise: boolean;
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
