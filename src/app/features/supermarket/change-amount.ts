import { Amount } from '../../core/amounts/amount';

/** The next whole step up: another one, or another 50 grams. No amount means one. */
export function moreOf(amount: Amount | null): Amount {
  const { value, unit } = amount ?? { value: 1, unit: null };
  const step = stepOf(unit);
  return { value: (Math.floor(value / step) + 1) * step, unit };
}

/** The next whole step down, or undefined when nothing would be left. */
export function lessOf(amount: Amount | null): Amount | undefined {
  const { value, unit } = amount ?? { value: 1, unit: null };
  const step = stepOf(unit);
  const less = (Math.ceil(value / step) - 1) * step;
  return less > 0 ? { value: less, unit } : undefined;
}

function stepOf(unit: Amount['unit']): number {
  switch (unit) {
    case 'gram':
    case 'milliliter':
      return 50;
    case 'kilogram':
    case 'liter':
      return 0.5;
    default:
      return 1;
  }
}
