import { scaleAmount } from './scale-amount';

describe('scaleAmount', () => {
  it('scales by the number of people', () => {
    expect(scaleAmount({ value: 150, unit: 'gram' }, 2)).toEqual({ value: 300, unit: 'gram' });
    expect(scaleAmount({ value: 0.5, unit: null }, 3)).toEqual({ value: 1.5, unit: null });
    expect(scaleAmount({ value: 0.25, unit: null }, 1).value).toBe(0.25);
  });

  it('gives whole grams, and quarters of what is counted', () => {
    expect(scaleAmount({ value: 33.3, unit: 'gram' }, 2).value).toBe(67);
    expect(scaleAmount({ value: 0.3, unit: 'teaspoon' }, 1).value).toBe(0.25);
  });
});
