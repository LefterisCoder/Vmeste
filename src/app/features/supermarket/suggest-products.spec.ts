import { Language } from '../../core/i18n/language';
import { suggestProducts } from './suggest-products';

describe('suggestProducts', () => {
  const names = (typed: string, language: Language = 'en') =>
    suggestProducts(typed, language).map(({ name }) => name[language]);

  it('suggests nothing until something is typed', () => {
    expect(names('')).toEqual([]);
    expect(names('  ')).toEqual([]);
    expect(names('xyz')).toEqual([]);
  });

  it('finds words from their start, without accents or capitals', () => {
    expect(names('CREAM')).toEqual(['Sour cream']);
    expect(names('ream')).toEqual([]);
    expect(names('μελιτζανεσ', 'el')).toEqual(['Μελιτζάνες']);
    expect(names('ξινη κρ', 'el')).toEqual(['Ξινή κρέμα']);
  });

  it('puts names that start with the text first', () => {
    expect(names('oil')).toEqual(['Olive oil', 'Sesame oil', 'Sunflower oil']);
    expect(names('red')[0]).toBe('Red pepper');
    expect(names('red').at(-1)).toBe('Canned red beans');
  });

  it('also finds names in the other languages', () => {
    expect(names('сметана', 'el')).toEqual(['Ξινή κρέμα']);
  });

  it('stays short', () => {
    expect(names('p')).toHaveLength(6);
  });
});
