import { buyAgain } from './buy-again';
import { BoughtProduct, ShoppingItem } from './data/shopping-item';

const MILK: BoughtProduct = { name: { el: 'Γάλα', en: 'Milk', ru: 'Молоко' }, aisle: 'dairy' };
const CANDLES: BoughtProduct = { name: 'Candles', aisle: null };
const item = (name: ShoppingItem['name'], ticked = false): ShoppingItem => ({
  id: 'id',
  name,
  amount: null,
  aisle: null,
  addedBy: 'a',
  recipe: null,
  ticked,
});

describe('buyAgain', () => {
  it('leaves out what is on the list, also when it was typed or is in the basket', () => {
    expect(buyAgain([MILK, CANDLES], [])).toEqual([MILK, CANDLES]);
    expect(buyAgain([MILK, CANDLES], [item(' milk ')])).toEqual([CANDLES]);
    expect(buyAgain([MILK, CANDLES], [item(MILK.name, true), item('candles')])).toEqual([]);
  });

  it('offers the first twelve', () => {
    const many = Array.from({ length: 20 }, (_, index) => ({ name: `Item ${index}`, aisle: null }));
    expect(buyAgain(many, [item('Item 3')]).at(-1)?.name).toBe('Item 12');
  });
});
