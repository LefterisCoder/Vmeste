export type MeasureUnit = 'gram' | 'kilogram' | 'milliliter' | 'liter';
export type KitchenUnit = 'clove' | 'tablespoon' | 'teaspoon';

export interface Amount {
  readonly value: number;
  /** Null for things that are counted, such as four peppers. */
  readonly unit: MeasureUnit | KitchenUnit | null;
}

/** 1 kg rather than 1000 g. */
export function inLargestUnit(amount: Amount): Amount {
  const { value, unit } = amount;
  if (value < 1000 || (unit !== 'gram' && unit !== 'milliliter')) {
    return amount;
  }
  return { value: value / 1000, unit: unit === 'gram' ? 'kilogram' : 'liter' };
}
