import { LocalDate } from '../../core/dates/local-date';
import { ShoppingItem } from '../supermarket/data/shopping-item';
import { INGREDIENTS } from './data/ingredients';
import { PlannedMeal } from './data/planned-meal';
import { RecipeDetails } from './data/recipe';
import { atHome, toBuy } from './data/recipe-parts';
import { RecipeSession } from './session/recipe-sessions';
import { ingredientsFor } from './week-ingredients';

const NAME = { el: 'Σ', en: 'Soup', ru: 'С' };
const SOUP: RecipeDetails = {
  id: 'soup',
  picture: 'pot-of-food',
  cuisine: 'other',
  name: NAME,
  minutes: 10,
  note: NAME,
  meat: false,
  ingredients: [
    toBuy(INGREDIENTS.onion, 0.5),
    toBuy(INGREDIENTS.rice, 50, 'gram'),
    atHome(INGREDIENTS.oliveOil, 1, 'tablespoon'),
  ],
  steps: [],
};
const SESSION: RecipeSession = { servings: 2, have: null, step: null, timers: {}, changedAt: 0 };
const meal = (day: number, added = false, recipeId = 'soup'): PlannedMeal => ({
  date: `2026-12-0${day}` as LocalDate,
  recipeId,
  added,
});
const onList = (ingredientId: string, ticked = false): ShoppingItem => ({
  id: ingredientId,
  name: 'x',
  amount: null,
  aisle: null,
  addedBy: 'a',
  recipe: { recipeId: 'soup', ingredientId, name: NAME },
  ticked,
});

describe('ingredientsFor', () => {
  const amounts = (
    meals: readonly PlannedMeal[],
    options: Partial<Parameters<typeof ingredientsFor>[1]> = {},
  ) =>
    ingredientsFor(meals, {
      plan: meals,
      recipes: [SOUP],
      list: [],
      sessionOf: () => SESSION,
      ...options,
    }).map(({ recipe, ingredients }) => [
      recipe.id,
      ...ingredients.map(({ id, amount }) => `${id} ${amount.value}`),
    ]);

  it('leaves out what is usually at home', () => {
    expect(amounts([meal(1)])).toEqual([['soup', 'onion 1', 'rice 100']]);
  });

  it('adds up the same recipe on two days, for as many people as chosen', () => {
    const sessionOf = () => ({ ...SESSION, servings: 3, have: ['onion'] });
    expect(amounts([meal(1), meal(2)])).toEqual([['soup', 'onion 2', 'rice 200']]);
    expect(amounts([meal(1), meal(2)], { sessionOf })).toEqual([
      ['soup', 'rice 300', 'olive-oil 6'],
    ]);
  });

  it('includes an earlier day as far as it is still to buy', () => {
    const plan = [meal(1, true), meal(2)];
    const list = [onList('onion'), onList('rice', true)];
    expect(amounts([meal(2)], { plan, list })).toEqual([['soup', 'onion 2', 'rice 100']]);
    // Even when the plan was loaded after this meal was marked.
    expect(amounts([meal(2)], { plan: [meal(1, true), meal(2, true)], list })).toEqual([
      ['soup', 'onion 2', 'rice 100'],
    ]);
  });

  it('skips recipes that the app no longer has, or that need nothing', () => {
    expect(amounts([meal(1, false, 'gone')])).toEqual([]);
    const sessionOf = () => ({ ...SESSION, have: ['onion', 'rice', 'olive-oil'] });
    expect(amounts([meal(1)], { sessionOf })).toEqual([]);
  });
});
