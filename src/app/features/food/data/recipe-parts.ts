import type { Amount } from '../../../core/amounts/amount';
import type { LocalizedText } from '../../../core/i18n/language';
import type { CookingStep, Ingredient } from './recipe';

type IngredientName = Pick<Ingredient, 'id' | 'name' | 'aisle'>;

/** An ingredient to buy, with the amount for one person. */
export function toBuy(
  ingredient: IngredientName,
  value: number,
  unit: Amount['unit'] = null,
): Ingredient {
  return { ...ingredient, perPerson: { value, unit }, usuallyAtHome: false };
}

/** An ingredient that is usually in the kitchen, with the amount for one person. */
export function atHome(
  ingredient: IngredientName,
  value: number,
  unit: Amount['unit'] = null,
): Ingredient {
  return { ...toBuy(ingredient, value, unit), usuallyAtHome: true };
}

/** A cooking step, written for one cook. `minutes` gives it a timer. */
export function step(
  text: LocalizedText,
  { minutes }: { readonly minutes?: number } = {},
): CookingStep {
  return { text, minutes: minutes ?? null };
}
