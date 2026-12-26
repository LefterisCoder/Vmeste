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
});
