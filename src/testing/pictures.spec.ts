import { existsSync } from 'node:fs';
import { WALK_ROUTES } from '../app/features/steps/data/walk-routes';

describe('Pictures in the public folder', () => {
  it.each(WALK_ROUTES.map(({ id }) => id))('has the map of %s', (id) => {
    expect(existsSync(`public/maps/${id}.webp`)).toBe(true);
  });
});
