import { PRODUCTS_BY_PICTURE } from './data/product-pictures';
import { PRODUCTS } from './products';
import { itemPicture, productPicture } from './product-picture';

describe('Product pictures', () => {
  it('has exactly one for every product, and none for something else', () => {
    expect(Object.values(PRODUCTS_BY_PICTURE).flat().sort()).toEqual(
      PRODUCTS.map(({ name }) => name.en).sort(),
    );
    expect(productPicture('Eggplant')).toBe('eggplant');
  });

  it('knows products that were typed, in any language', () => {
    expect(itemPicture('μελιτζανεσ', null)).toBe(itemPicture('Eggplant', null));
    expect(itemPicture('лук', null)).toBe('onion');
  });

  it('knows other forms and longer names, but not other words', () => {
    expect(itemPicture('Lemons', 'vegetables')).toBe('lemon');
    expect(itemPicture('Λεμόνια', null)).toBe('lemon');
    expect(itemPicture('два лимона', null)).toBe('lemon');
    expect(itemPicture('Organic whole wheat bread', null)).toBe('bread');
    expect(itemPicture('Gingerbread', null)).toBe('shopping-cart');
  });

  it('uses words, then the aisle, then a shopping cart', () => {
    expect(itemPicture('Δώρο για τη Μαρία', null)).toBe('wrapped-gift');
    expect(itemPicture('Something new', 'bakery')).toBe('bread');
    expect(itemPicture('Something new', null)).toBe('shopping-cart');
  });
});
