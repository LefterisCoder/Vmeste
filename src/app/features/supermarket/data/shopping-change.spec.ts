import { SAMPLE_SHOPPING_ITEMS } from './sample-shopping-items';
import { applyChange, ShoppingChange } from './shopping-change';
import { ShoppingItem } from './shopping-item';

const SOUP = { recipeId: 'soup', name: { el: 'Σούπα', en: 'Soup', ru: 'Суп' } };

const leek = (itemId: string, value: number): ShoppingChange => ({
  kind: 'addForRecipe',
  recipe: SOUP,
  by: 'a',
  ingredients: [
    { id: 'leek', itemId, name: SOUP.name, amount: { value, unit: null }, aisle: 'vegetables' },
  ],
});
const apply = (...changes: ShoppingChange[]) =>
  changes.reduce<readonly ShoppingItem[]>(applyChange, []);

describe('applyChange', () => {
  it('adds once, also when the change is applied again', () => {
    const milk = { kind: 'add', id: 'milk', name: 'Milk', by: 'b' } as const;
    expect(apply(milk, milk)).toMatchObject([{ id: 'milk', addedBy: 'b', ticked: false }]);
  });

  it('puts a product that we know in its aisle', () => {
    const add = { kind: 'add', id: '1', name: SOUP.name, aisle: 'cupboard', by: 'a' } as const;
    expect(apply(add)).toMatchObject([{ name: SOUP.name, aisle: 'cupboard', recipe: null }]);
  });

  it('changes the amount of one item', () => {
    const amount = { value: 6, unit: null };
    const [first, ...others] = SAMPLE_SHOPPING_ITEMS;
    const change = { kind: 'amount', id: first.id, amount } as const;
    expect(applyChange(SAMPLE_SHOPPING_ITEMS, change)).toEqual([{ ...first, amount }, ...others]);
    expect(apply(change)).toEqual([]);
  });

  it('does not bring back an item that is gone', () => {
    expect(apply({ kind: 'tick', id: 'gone', ticked: true })).toEqual([]);
  });

  it('updates an ingredient that is still to buy, and adds one that was bought again', () => {
    expect(apply(leek('1', 1), leek('2', 3))).toMatchObject([{ id: '1', amount: { value: 3 } }]);
    const bought = { kind: 'tick', id: '1', ticked: true } as const;
    expect(apply(leek('1', 1), bought, leek('2', 3)).map(({ id }) => id)).toEqual(['1', '2']);
    expect(apply(leek('1', 1), bought, leek('1', 1)).map(({ id }) => id)).toEqual(['1']);
  });

  it('keeps the identity of items that stay the same', () => {
    const changed = applyChange(SAMPLE_SHOPPING_ITEMS, {
      kind: 'tick',
      id: SAMPLE_SHOPPING_ITEMS[0].id,
      ticked: !SAMPLE_SHOPPING_ITEMS[0].ticked,
    });
    expect(changed[0]).not.toBe(SAMPLE_SHOPPING_ITEMS[0]);
    expect(changed[1]).toBe(SAMPLE_SHOPPING_ITEMS[1]);
  });
});
