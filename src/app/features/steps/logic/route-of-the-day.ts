import { LocalDate, modulo, toEpochDay } from '../../../core/dates/local-date';
import { COUNTRIES, WalkRoute } from '../data/walk-route';

/** Day one of the rotation, a Monday. Changing it moves every date to another route. */
const FIRST_DAY = '2026-12-21' as LocalDate;

/**
 * Picks the route from the date alone, so both phones always agree.
 * Countries take turns day by day, and each country goes through its own routes in order.
 */
export function routeOfTheDay(date: LocalDate, routes: readonly WalkRoute[]): WalkRoute {
  const day = toEpochDay(date) - toEpochDay(FIRST_DAY);
  const country = COUNTRIES[modulo(day, COUNTRIES.length)];
  const candidates = routes.filter((route) => route.country === country);
  const turn = Math.floor(day / COUNTRIES.length);
  const route = candidates[modulo(turn, candidates.length)];
  if (!route) {
    throw new Error(`There is no route for ${country}`);
  }
  return route;
}
