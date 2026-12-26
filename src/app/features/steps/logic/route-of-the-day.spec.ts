import { addDays, LocalDate } from '../../../core/dates/local-date';
import { WALK_ROUTES } from '../data/walk-routes';
import { routeOfTheDay } from './route-of-the-day';

const monday = '2026-12-21' as LocalDate;
const days = (count: number, from = monday) =>
  Array.from({ length: count }, (_, index) => routeOfTheDay(addDays(from, index), WALK_ROUTES));

describe('routeOfTheDay', () => {
  it('always gives the same route for the same date', () => {
    expect(routeOfTheDay(monday, WALK_ROUTES)).toBe(routeOfTheDay(monday, WALK_ROUTES));
    expect(routeOfTheDay(monday, WALK_ROUTES).id).toBe('samaria-gorge');
  });

  it('alternates countries every day, also before the first day', () => {
    const route = days(400, addDays(monday, -200));
    for (let index = 1; index < route.length; index++) {
      expect(route[index].country).not.toBe(route[index - 1].country);
    }
  });

  it('uses every route', () => {
    expect(new Set(days(8).map(({ id }) => id)).size).toBe(WALK_ROUTES.length);
  });
});

describe('WALK_ROUTES', () => {
  it.each(WALK_ROUTES.map((route) => [route.id, route] as const))(
    '%s is complete',
    (id, { stops }) => {
      expect(stops.length).toBeGreaterThan(1);
      expect(stops.at(0)?.label).not.toBeNull();
      expect(stops.at(-1)?.label).not.toBeNull();
      expect(WALK_ROUTES.filter((route) => route.id === id)).toHaveLength(1);
    },
  );
});
