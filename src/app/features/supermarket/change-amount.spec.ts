import { Amount } from '../../core/amounts/amount';
import { lessOf, moreOf } from './change-amount';

describe('changing an amount', () => {
  const values = (value: number, unit: Amount['unit'] = null) => [
    lessOf({ value, unit })?.value,
    moreOf({ value, unit }).value,
  ];

  it('counts from one when there is no amount', () => {
    expect(moreOf(null)).toEqual({ value: 2, unit: null });
    expect(lessOf(null)).toBeUndefined();
  });

  it('goes in whole steps that suit the unit', () => {
    expect(values(3)).toEqual([2, 4]);
    expect(values(1.5)).toEqual([1, 2]);
    expect(values(2, 'clove')).toEqual([1, 3]);
    expect(values(300, 'gram')).toEqual([250, 350]);
    expect(values(330, 'gram')).toEqual([300, 350]);
    expect(values(1, 'kilogram')).toEqual([0.5, 1.5]);
  });

  it('never gets to nothing', () => {
    expect(values(1)).toEqual([undefined, 2]);
    expect(values(0.5)).toEqual([undefined, 1]);
    expect(values(30, 'milliliter')).toEqual([undefined, 50]);
  });
});
