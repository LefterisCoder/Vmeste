import { scaleAmount } from '../scale-amount';
import { RECIPES } from './recipes';

describe('RECIPES', () => {
  it('has an id of its own for every recipe', () => {
    expect(new Set(RECIPES.map(({ id }) => id)).size).toBe(RECIPES.length);
  });

  it.each(RECIPES)('$id is complete', (recipe) => {
    const texts = [
      recipe.name,
      recipe.note,
      ...recipe.ingredients.map(({ name }) => name),
      ...recipe.steps.map(({ text }) => text),
      ...recipe.steps.flatMap(({ meanwhile }) => (meanwhile ? [meanwhile.task] : [])),
    ];
    for (const { el, en, ru } of texts) {
      expect(el).toMatch(/^[\p{Script=Greek}\P{L}]+$/u);
      expect(en).toMatch(/^[\p{Script=Latin}\P{L}]+$/u);
      expect(ru).toMatch(/^[\p{Script=Cyrillic}\P{L}]+$/u);
    }
    for (const { perPerson } of recipe.ingredients) {
      expect(scaleAmount(perPerson, 1)).toEqual(perPerson);
      expect(perPerson.value).toBeGreaterThan(0);
    }
    const ids = recipe.ingredients.map(({ id }) => id);
    expect(new Set(ids).size).toBe(ids.length);
    const timed = recipe.steps.reduce((total, { minutes }) => total + (minutes ?? 0), 0);
    expect(timed).toBeLessThanOrEqual(recipe.minutes);
  });
});
