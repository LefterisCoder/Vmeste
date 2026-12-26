import type { Amount } from '../../../core/amounts/amount';
import type { LocalizedText } from '../../../core/i18n/language';
import type { CookingStep, Ingredient } from './recipe';

type IngredientName = Pick<Ingredient, 'id' | 'name' | 'aisle'>;

type StepOptions = { /** Starts a timer. */ readonly minutes?: number } & (
  | { readonly a?: LocalizedText; readonly b?: never }
  | { readonly b?: LocalizedText; readonly a?: never }
);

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

/** A cooking step. `a` or `b` is what that person can do meanwhile. */
export function step(text: LocalizedText, { minutes, a, b }: StepOptions = {}): CookingStep {
  const meanwhile = a
    ? ({ person: 'a', task: a } as const)
    : b
      ? ({ person: 'b', task: b } as const)
      : null;
  return { text, minutes: minutes ?? null, meanwhile };
}
