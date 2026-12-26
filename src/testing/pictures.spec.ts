import { existsSync, readdirSync } from 'node:fs';
import { RECIPES } from '../app/features/food/data/recipes';
import { dishPhoto, largeDishPhoto } from '../app/features/food/data/dish-photos';
import { PHOTO_CREDITS } from '../app/features/photo-credits/photo-credits';
import { WALK_ROUTES } from '../app/features/steps/data/walk-routes';

const isPublic = (path: string) => existsSync(`public/${path}`);

describe('Pictures in the public folder', () => {
  it.each(RECIPES.map(({ id }) => id))('has both photos of %s and names their maker', (id) => {
    expect(isPublic(dishPhoto(id))).toBe(true);
    expect(isPublic(largeDishPhoto(id))).toBe(true);
    const credit = PHOTO_CREDITS[id];
    expect(credit.author).not.toBe('');
    expect(credit.source).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
    // Only licences that allow a cropped copy, with a link unless it is in the public domain.
    expect(credit.license).toMatch(/^(CC0|CC BY|Public domain)/);
    expect(credit.license).not.toMatch(/NC|ND/);
    expect(credit.licenseUrl === null).toBe(credit.license === 'Public domain');
  });

  it('has no photo without a recipe', () => {
    const files = readdirSync('public/dishes').filter((name) => name.endsWith('.webp'));
    expect(files.map((name) => name.replace('.webp', '')).sort()).toEqual(
      RECIPES.map(({ id }) => id).sort(),
    );
    expect(Object.keys(PHOTO_CREDITS)).toHaveLength(RECIPES.length);
  });

  it.each(WALK_ROUTES.map(({ id }) => id))('has the map of %s', (id) => {
    expect(isPublic(`maps/${id}.webp`)).toBe(true);
  });
});
