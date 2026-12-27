import { RouteStop } from '../data/walk-route';
import { nextStop, pointAt, routeProgress } from './route-progress';

const GOAL = 20_000;
const stop = (x: number, name: string | null): RouteStop => ({
  x,
  y: 0,
  label: name === null ? null : { name: { el: name, en: name, ru: name }, placement: 'right' },
});
/** 100 long: a bend without a name at 40 and stops at 0, 50 and 100. */
const stops = [stop(0, 'Start'), stop(40, null), stop(50, 'Middle'), stop(100, 'End')];
const next = (steps: number) => nextStop(stops, steps, GOAL)?.label?.name.en ?? null;

describe('routeProgress', () => {
  it('gives each person their share', () => {
    expect(routeProgress(5000, 2000, GOAL)).toEqual({ a: 0.25, b: 0.1 });
  });

  it('stops at the end of the route and fills A first', () => {
    expect(routeProgress(15_000, 15_000, GOAL)).toEqual({ a: 0.75, b: 0.25 });
    expect(routeProgress(25_000, 5000, GOAL)).toEqual({ a: 1, b: 0 });
  });

  it('is empty without steps', () => {
    expect(routeProgress(0, 0, GOAL)).toEqual({ a: 0, b: 0 });
  });
});

describe('nextStop', () => {
  it('starts with the first stop after the start', () => {
    expect(next(0)).toBe('Middle');
  });

  it('skips bends that have no name', () => {
    expect(next(6000)).toBe('Middle');
  });

  it('moves on exactly when a stop is reached', () => {
    expect(next(9999)).toBe('Middle');
    expect(next(10_000)).toBe('End');
  });

  it('is finished at the goal, not one step earlier', () => {
    expect(next(19_999)).toBe('End');
    expect(next(20_000)).toBeNull();
    expect(next(30_000)).toBeNull();
  });
});

describe('pointAt', () => {
  it.each([
    [0, 0],
    [0.45, 45],
    [0.5, 50],
    [1, 100],
  ])('finds the place at %d of the line', (share, x) => {
    expect(pointAt(stops, share)).toEqual({ x, y: 0 });
  });
});
