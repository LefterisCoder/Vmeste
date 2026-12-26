import { PRODUCTS } from '../supermarket/products';
import { caloriesIn, caloriesPer100, caloriesPerPerson } from './calories';
import {
  CALORIES_PER_100_GRAMS,
  CALORIES_PER_100_MILLILITERS,
  WITHOUT_CALORIES,
} from './data/calorie-table';
import { INGREDIENTS } from './data/ingredients';
import { RECIPES } from './data/recipes';

describe('calories', () => {
  it('knows every food we sell or cook with, exactly once, and nothing else', () => {
    const food = PRODUCTS.filter(({ aisle }) => aisle !== 'household' && aisle !== 'personalCare');
    const known = [
      ...Object.keys(CALORIES_PER_100_GRAMS),
      ...Object.keys(CALORIES_PER_100_MILLILITERS),
      ...WITHOUT_CALORIES,
    ];
    expect(known.sort()).toEqual([...new Set(food.map(({ name }) => name.en))].sort());
  });

  it('stays within what food can have', () => {
    for (const [name, calories] of Object.entries(CALORIES_PER_100_GRAMS)) {
      expect(calories, name).toBeGreaterThan(0);
      expect(calories, name).toBeLessThanOrEqual(900);
    }
  });

  it('counts by weight, spoon, piece and clove', () => {
    const of = (
      item: keyof typeof INGREDIENTS,
      value: number,
      unit: Parameters<typeof caloriesIn>[1]['unit'],
    ) => Math.round(caloriesIn(INGREDIENTS[item], { value, unit }));
    expect(of('spaghetti', 100, 'gram')).toBe(371);
    expect(of('oliveOil', 1, 'tablespoon')).toBe(124);
    expect(of('oliveOil', 1, 'teaspoon')).toBe(41);
    expect(of('honey', 1, 'tablespoon')).toBe(64);
    expect(of('eggs', 2, null)).toBe(143);
    expect(of('garlic', 1, 'clove')).toBe(4);
    expect(of('oregano', 1, 'teaspoon')).toBe(0);
  });

  it('counts only what is eaten of the oil for frying', () => {
    const oil = { ...INGREDIENTS.vegetableOil, eatenShare: 0.1 };
    expect(caloriesIn(oil, { value: 100, unit: 'milliliter' })).toBeCloseTo(82.4);
  });

  it('knows nothing about other things', () => {
    expect(caloriesPer100('Shampoo')).toBeNull();
    expect(caloriesPer100('Water')).toBeNull();
    expect(caloriesPer100('Milk')).toEqual({ calories: 64, per: 'milliliter' });
  });

  it.each(RECIPES)('$id has a sensible total', (recipe) => {
    expect(caloriesPerPerson(recipe)).toBeGreaterThanOrEqual(150);
    expect(caloriesPerPerson(recipe)).toBeLessThanOrEqual(1300);
  });
});
