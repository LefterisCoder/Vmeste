import { parsePrice } from './parse-price';

describe('parsePrice', () => {
  it.each([
    ['120', 12_000],
    ['0', 0],
    ['12,5', 1250],
    ['12.50', 1250],
    ['19,99 €', 1999],
    ['€19.99', 1999],
    ['1.200', 120_000],
    ['1,200', 120_000],
    ['1 200,50', 120_050],
    ['1.234,56', 123_456],
  ])('reads "%s"', (text, cents) => {
    expect(parsePrice(text)).toBe(cents);
  });

  it.each(['', '-5', 'cheap', '12,', '1.2.3', '12,3456', '1000000.01'])('rejects "%s"', (text) => {
    expect(parsePrice(text)).toBeNull();
  });
});
