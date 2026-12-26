import type { Amount } from '../../core/amounts/amount';
import { RECIPES } from '../food/data/recipes';
import {
  PACKS_IN_GRAMS,
  PACKS_IN_MILLILITERS,
  PACKS_IN_PIECES,
  PRICES_PER_KILO,
} from './data/price-table';
import { estimatePrices } from './estimate-prices';
import { findProduct, PRODUCTS } from './products';

const RECIPE = { recipeId: 'x', ingredientId: 'x', name: { el: 'x', en: 'x', ru: 'x' } };

describe('estimatePrices', () => {
  const typed = (name: string, value: number | null = null, unit: Amount['unit'] = null) => ({
    name,
    amount: value === null ? null : { value, unit },
    recipe: null,
  });
  const cooked = (name: string, value: number, unit: Amount['unit'] = null) => ({
    name: findProduct(name)!.name,
    amount: { value, unit },
    recipe: RECIPE,
  });
  const estimates = (...items: (ReturnType<typeof typed> | ReturnType<typeof cooked>)[]) => {
    const all = estimatePrices(items.map((item, index) => ({ ...item, id: String(index) })));
    return items.map((_, index) => all.get(String(index)));
  };
  const cents = (...items: Parameters<typeof estimates>) =>
    estimates(...items).map((estimate) => estimate?.cents);

  it('has a price for every product, exactly once, and for nothing else', () => {
    const priced = [PRICES_PER_KILO, PACKS_IN_GRAMS, PACKS_IN_MILLILITERS, PACKS_IN_PIECES].flatMap(
      (table) => Object.keys(table),
    );
    expect(priced.sort()).toEqual(PRODUCTS.map(({ name }) => name.en).sort());
  });

  it('knows a product by its name in any language, and nothing about other things', () => {
    expect(cents(typed('Milk'), typed('γαλα'), typed('Birthday card'))).toEqual([
      160,
      160,
      undefined,
    ]);
  });

  it('weighs what is sold loose', () => {
    expect(cents(cooked('Ground beef', 300, 'gram'), cooked('Onion', 2))).toEqual([390, 30]);
    expect(cents(typed('Potatoes'), typed('Feta', 0.5, 'kilogram'))).toEqual([300, 650]);
  });

  it('buys whole packs', () => {
    expect(cents(cooked('Spaghetti', 200, 'gram'))).toEqual([90]);
    expect(cents(cooked('Spaghetti', 600, 'gram'))).toEqual([180]);
    expect(cents(cooked('Olive oil', 2, 'tablespoon'), cooked('Eggs', 7))).toEqual([800, 480]);
    expect(cents(cooked('Oregano', 1, 'teaspoon'))).toEqual([120]);
  });

  it('pays once for a pack that two recipes share', () => {
    expect(
      cents(
        cooked('Honey', 2, 'tablespoon'),
        cooked('Honey', 1, 'tablespoon'),
        cooked('Oregano', 1, 'teaspoon'),
        cooked('Oregano', 1, 'teaspoon'),
      ),
    ).toEqual([650, 0, 120, 0]);
    expect(cents(cooked('Spaghetti', 300, 'gram'), cooked('Spaghetti', 300, 'gram'))).toEqual([
      90, 90,
    ]);
  });

  it('takes a number without a recipe as that many of what people usually buy', () => {
    expect(cents(typed('Milk', 3), typed('Apples', 2))).toEqual([480, 380]);
  });

  it('says how much is bought when the list does not', () => {
    const bought = (...items: Parameters<typeof estimates>) =>
      estimates(...items).map((estimate) => estimate?.bought);
    expect(bought(typed('Apples', 2), cooked('Spaghetti', 600, 'gram'))).toEqual([
      { packs: 1, size: { value: 2000, unit: 'gram' } },
      { packs: 2, size: { value: 500, unit: 'gram' } },
    ]);
    expect(
      bought(typed('Shampoo'), cooked('Onion', 1), cooked('Ground beef', 300, 'gram')),
    ).toEqual([null, null, null]);
    expect(bought(typed('Yogurt', 1, 'kilogram'), cooked('Eggs', 6))).toEqual([null, null]);
  });

  it.each(RECIPES)('has a sensible price for all of $id', ({ ingredients }) => {
    const items = ingredients.map(({ id, name, perPerson }) => ({
      id,
      name,
      amount: { ...perPerson, value: perPerson.value * 2 },
      recipe: RECIPE,
    }));
    const prices = estimatePrices(items);
    expect(prices.size).toBe(items.length);
    for (const [id, price] of prices) {
      expect(price.cents, id).toBeGreaterThan(0);
      expect(price.cents, id).toBeLessThanOrEqual(1500);
    }
  });

  it('can weigh every ingredient that is sold loose', () => {
    const loose = RECIPES.flatMap(({ ingredients }) => ingredients).filter(
      ({ name, perPerson }) => PRICES_PER_KILO[name.en] && perPerson.unit === null,
    );
    const without = loose.filter(({ name }) => PRICES_PER_KILO[name.en]?.[2] === undefined);
    expect([...new Set(without.map(({ name }) => name.en))]).toEqual([]);
  });
});
