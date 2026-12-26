import { TestBed } from '@angular/core/testing';
import { MockSupermarketRepository } from './mock-supermarket-repository';

describe('MockSupermarketRepository', () => {
  it('adds, ticks and removes only the named items, and reports each change', async () => {
    const repository = TestBed.inject(MockSupermarketRepository);
    const changed = vi.fn();
    repository.onChange(changed);
    const before = await repository.load();

    await repository.add('Milk');
    const milk = (await repository.load()).at(-1);
    expect(milk).toMatchObject({ name: 'Milk', aisle: null, addedBy: 'a', ticked: false });

    await repository.setTicked(milk?.id ?? '', true);
    expect((await repository.load()).at(-1)?.ticked).toBe(true);

    await repository.remove([milk?.id ?? '']);
    // Items that were already ticked stay, because they were not named.
    expect(await repository.load()).toEqual(before);
    expect(changed).toHaveBeenCalledTimes(3);
  });

  it('updates what is still to buy for a recipe instead of adding it twice', async () => {
    const repository = TestBed.inject(MockSupermarketRepository);
    const recipe = { recipeId: 'spetzofai', name: { el: 'Σ', en: 'Spetzofai', ru: 'С' } };
    const ingredient = (id: string, value: number) => ({
      id,
      name: { el: id, en: id, ru: id },
      amount: { value, unit: null },
      aisle: 'vegetables' as const,
    });
    await repository.setTicked('onion', true);
    const before = (await repository.load()).length;
    await repository.addForRecipe(recipe, [
      ingredient('peppers', 6),
      ingredient('onion', 2),
      ingredient('red-wine', 1),
    ]);

    const items = await repository.load();
    // The peppers are updated. The onion in the basket stays, so another one is added.
    expect(items).toHaveLength(before + 2);
    expect(items.find(({ id }) => id === 'peppers')?.amount?.value).toBe(6);
    expect(items.filter((item) => item.recipe?.ingredientId === 'onion')).toHaveLength(2);
    // Lemons were added by hand, so a recipe never changes them.
    expect(items.find(({ id }) => id === 'lemons')?.amount?.value).toBe(3);
  });
});
