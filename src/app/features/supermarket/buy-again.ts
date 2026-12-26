import { BoughtProduct, ShoppingItem } from './data/shopping-item';

const MAX_PRODUCTS = 12;

/** The products to offer again: not what is on the list already, bought or not. */
export function buyAgain(
  oftenBought: readonly BoughtProduct[],
  items: readonly ShoppingItem[],
): readonly BoughtProduct[] {
  const onList = new Set(items.map(({ name }) => productKey(name)));
  return oftenBought.filter(({ name }) => !onList.has(productKey(name))).slice(0, MAX_PRODUCTS);
}

/** The same for "milk" that was typed and for the product, by the same rule as the database. */
export function productKey(name: ShoppingItem['name']): string {
  return (typeof name === 'string' ? name : name.en).trim().toLowerCase();
}
