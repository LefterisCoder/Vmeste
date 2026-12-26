import { parseSteps } from './parse-steps';

describe('parseSteps', () => {
  it.each([
    ['6800', 6800],
    [' 6800 ', 6800],
    ['0', 0],
    ['6,800', 6800],
    ['6.800', 6800],
    ['6 800', 6800],
    ['6\u00a0800', 6800],
    ['99999', 99_999],
  ])('reads "%s"', (text, steps) => {
    expect(parseSteps(text)).toBe(steps);
  });

  it.each(['', '-5', '6.8', '68,00', '1e3', 'many', '100000'])('rejects "%s"', (text) => {
    expect(parseSteps(text)).toBeNull();
  });
});
