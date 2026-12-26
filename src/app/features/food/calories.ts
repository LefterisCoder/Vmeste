import type { Amount } from '../../core/amounts/amount';
import {
  CALORIES_PER_100_GRAMS,
  CALORIES_PER_100_MILLILITERS,
  GRAMS_PER_PIECE,
  GRAMS_PER_TABLESPOON,
} from './data/calorie-table';
import type { Ingredient, RecipeDetails } from './data/recipe';

const GRAMS_PER_CLOVE = 3;
const MILLILITERS_PER_TABLESPOON = 15;

export interface CalorieDensity {
  readonly calories: number;
  /** What the calories are for: 100 of these. */
  readonly per: 'gram' | 'milliliter';
}

/** The calories of a product by its English name, or null when it has none or we don't know. */
export function caloriesPer100(product: string): CalorieDensity | null {
  const solid = CALORIES_PER_100_GRAMS[product];
  if (solid !== undefined) {
    return { calories: solid, per: 'gram' };
  }
  const liquid = CALORIES_PER_100_MILLILITERS[product];
  return liquid === undefined ? null : { calories: liquid, per: 'milliliter' };
}

/** Estimated calories in this much of an ingredient. */
export function caloriesIn(
  { name, eatenShare }: Pick<Ingredient, 'name' | 'eatenShare'>,
  amount: Amount,
): number {
  const density = caloriesPer100(name.en);
  if (!density) {
    return 0;
  }
  const quantity = quantityOf(name.en, amount, density.per);
  return (quantity / 100) * density.calories * (eatenShare ?? 1);
}

/** Estimated calories for one person, to the nearest ten. */
export function caloriesPerPerson({ ingredients }: Pick<RecipeDetails, 'ingredients'>): number {
  const total = ingredients.reduce((sum, item) => sum + caloriesIn(item, item.perPerson), 0);
  return Math.round(total / 10) * 10;
}

/** An amount in grams or in millilitres. Not a number when we don't know what one piece or spoon weighs. */
export function quantityOf(
  product: string,
  { value, unit }: Amount,
  per: CalorieDensity['per'],
): number {
  return value * sizeOf(unit, product, per);
}

/** One unit in grams, or in millilitres for something that is poured. */
function sizeOf(unit: Amount['unit'], product: string, per: CalorieDensity['per']): number {
  const tablespoon =
    per === 'milliliter' ? MILLILITERS_PER_TABLESPOON : (GRAMS_PER_TABLESPOON[product] ?? NaN);
  switch (unit) {
    case 'gram':
    case 'milliliter':
      return 1;
    case 'kilogram':
    case 'liter':
      return 1000;
    case 'tablespoon':
      return tablespoon;
    case 'teaspoon':
      return tablespoon / 3;
    case 'clove':
      return GRAMS_PER_CLOVE;
    case null:
      return GRAMS_PER_PIECE[product] ?? NaN;
  }
}
