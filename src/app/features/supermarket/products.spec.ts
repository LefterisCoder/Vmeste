import { Language, LANGUAGES } from '../../core/i18n/language';
import { findProduct, PRODUCTS, suggestProducts } from './products';

describe('PRODUCTS', () => {
  it.each(LANGUAGES)('has every product once, in the right script (%s)', (language) => {
    const script = {
      el: /^[\p{Script=Greek}\P{L}]+$/u,
      en: /^[\p{Script=Latin}\P{L}]+$/u,
      ru: /^[\p{Script=Cyrillic}\P{L}]+$/u,
    }[language];
    const names = PRODUCTS.map(({ name }) => name[language]);
    expect(names.filter((name) => !script.test(name))).toEqual([]);
    expect(names.filter((name, index) => names.indexOf(name) !== index)).toEqual([]);
  });
});

describe('suggestProducts', () => {
  const names = (typed: string, language: Language = 'en') =>
    suggestProducts(typed, language).map(({ name }) => name[language]);

  it('suggests nothing until something is typed', () => {
    expect(names('')).toEqual([]);
    expect(names('  ')).toEqual([]);
    expect(names('xyz')).toEqual([]);
  });

  it('finds words from their start, without accents or capitals', () => {
    expect(names('SHAMP')).toEqual(['Shampoo']);
    expect(names('ampoo')).toEqual([]);
    expect(names('μελιτζανεσ', 'el')).toEqual(['Μελιτζάνες']);
    expect(names('χαρτι υγ', 'el')).toEqual(['Χαρτί υγείας']);
  });

  it('puts names that start with the text first', () => {
    expect(names('milk')[0]).toBe('Milk');
    expect(names('milk')).toContain('Almond milk');
    expect(names('γαλα', 'el')[0]).toBe('Γάλα');
  });

  it('also finds names in the other languages', () => {
    expect(names('сметана', 'el')).toEqual(['Ξινή κρέμα']);
  });

  it('stays short', () => {
    expect(names('p')).toHaveLength(6);
  });
});

describe('findProduct', () => {
  it('needs the whole name, in any language', () => {
    expect(findProduct('γαλα')?.name.en).toBe('Milk');
    expect(findProduct('Вода')?.aisle).toBe('drinks');
    expect(findProduct('Mil')).toBeUndefined();
    expect(findProduct('')).toBeUndefined();
  });
});
