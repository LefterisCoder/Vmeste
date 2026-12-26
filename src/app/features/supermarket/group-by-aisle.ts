import { Aisle, AISLES, ShoppingItem } from './data/shopping-item';

export interface AisleGroup {
  /** Null for things that were just added and have no aisle. */
  readonly aisle: Aisle | null;
  readonly items: readonly ShoppingItem[];
}

/** Groups in shop order, without the empty ones. Items keep their own order. */
export function groupByAisle(items: readonly ShoppingItem[]): readonly AisleGroup[] {
  return [null, ...AISLES]
    .map((aisle) => ({ aisle, items: items.filter((item) => item.aisle === aisle) }))
    .filter((group) => group.items.length > 0);
}
