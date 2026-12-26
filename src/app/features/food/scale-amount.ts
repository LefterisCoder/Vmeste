import { Amount } from '../../core/amounts/amount';

export const MIN_SERVINGS = 1;
export const MAX_SERVINGS = 12;

/** The amount for this many people: whole grams and millilitres, and quarters of the rest. */
export function scaleAmount({ value, unit }: Amount, servings: number): Amount {
  const total = value * servings;
  const weighed = unit === 'gram' || unit === 'milliliter';
  return { value: weighed ? Math.round(total) : Math.round(total * 4) / 4, unit };
}
