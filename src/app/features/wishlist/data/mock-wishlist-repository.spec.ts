import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { People, PersonId } from '../../../core/people/people';
import { MockWishlistRepository } from './mock-wishlist-repository';

describe('MockWishlistRepository', () => {
  const setup = () => {
    const currentPerson = signal<PersonId>('a');
    TestBed.configureTestingModule({
      providers: [{ provide: People, useValue: { currentPerson } }],
    });
    return { currentPerson, repository: TestBed.inject(MockWishlistRepository) };
  };
  const surprise = {
    name: 'Concert tickets',
    priceCents: 9000,
    note: '',
    link: null,
    picture: null,
    owner: 'both',
    surprise: true,
  } as const;

  it('never returns a surprise to the person it is hidden from', async () => {
    const { currentPerson, repository } = setup();
    await repository.add(surprise);
    expect((await repository.load()).map(({ name }) => name)).toContain('Concert tickets');

    currentPerson.set('b');
    const seenByB = await repository.load();
    expect(seenByB.map(({ name }) => name)).not.toContain('Concert tickets');
    expect(seenByB.every((wish) => !wish.surprise || wish.createdBy === 'b')).toBe(true);
  });

  it('puts new wishes first and marks them as bought', async () => {
    const { repository } = setup();
    await repository.add({ ...surprise, name: 'Tent', surprise: false });
    const [tent] = await repository.load();
    expect(tent).toMatchObject({ name: 'Tent', createdBy: 'a', bought: false });

    await repository.setBought(tent.id, true);
    expect((await repository.load())[0].bought).toBe(true);
  });

  it('changes only the given fields', async () => {
    const { repository } = setup();
    await repository.add(surprise);
    const [{ id }] = await repository.load();
    await repository.setBought(id, true);
    await repository.update(id, { priceCents: null });
    expect((await repository.load())[0]).toMatchObject({
      name: 'Concert tickets',
      priceCents: null,
      bought: true,
    });
  });

  it('deletes a wish, also twice, but cannot change it afterwards', async () => {
    const { repository } = setup();
    await repository.add(surprise);
    const [{ id }] = await repository.load();
    await repository.delete(id);
    await repository.delete(id);
    expect((await repository.load()).map((wish) => wish.id)).not.toContain(id);
    await expect(repository.update(id, { name: 'Back' })).rejects.toThrow();
  });
});
