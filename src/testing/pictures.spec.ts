import { existsSync, readdirSync } from 'node:fs';
import { WALK_ROUTES } from '../app/features/steps/data/walk-routes';
import { PICTURE_NAMES } from '../app/shared/picture/picture-names';

describe('Pictures in the public folder', () => {
  it.each(WALK_ROUTES.map(({ id }) => id))('has the map of %s', (id) => {
    expect(existsSync(`public/maps/${id}.webp`)).toBe(true);
  });

  it('has exactly the pictures that we name, and their licence', () => {
    expect(readdirSync('public/pictures').sort()).toEqual(
      ['LICENSE.txt', ...PICTURE_NAMES.map((name) => `${name}.webp`)].sort(),
    );
  });
});
