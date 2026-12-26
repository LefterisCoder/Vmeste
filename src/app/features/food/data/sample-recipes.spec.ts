import { SAMPLE_RECIPES } from './sample-recipes';

describe('SAMPLE_RECIPES', () => {
  it.each(SAMPLE_RECIPES)('$id is complete', (recipe) => {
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
    const ids = recipe.ingredients.map(({ id }) => id);
    expect(new Set(ids).size).toBe(ids.length);
    const timed = recipe.steps.reduce((total, { minutes }) => total + (minutes ?? 0), 0);
    expect(timed).toBeLessThanOrEqual(recipe.minutes);
  });
});
