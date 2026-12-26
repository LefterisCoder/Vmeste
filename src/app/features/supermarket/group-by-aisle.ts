import { Aisle, AISLES, ShoppingItem } from './data/shopping-item';

export interface AisleGroup {
  /** Null for things that were just added and have no aisle. */
  readonly aisle: Aisle | null;
  readonly items: readonly ShoppingItem[];
}

/**
 * Groups in shop order, without the empty ones. Items keep their own order. An aisle that only a
 * newer version of the app knows counts as none, so that nothing disappears from the list.
 */
export function groupByAisle(items: readonly ShoppingItem[]): readonly AisleGroup[] {
  const known = ({ aisle }: ShoppingItem) => (aisle && AISLES.includes(aisle) ? aisle : null);
  return [null, ...AISLES]
    .map((aisle) => ({ aisle, items: items.filter((item) => known(item) === aisle) }))
    .filter((group) => group.items.length > 0);
}
