export type MeasureUnit = 'gram' | 'kilogram' | 'milliliter' | 'liter';
export type KitchenUnit = 'clove' | 'tablespoon' | 'teaspoon';

export interface Amount {
  readonly value: number;
  /** Null for things that are counted, such as four peppers. */
  readonly unit: MeasureUnit | KitchenUnit | null;
}
