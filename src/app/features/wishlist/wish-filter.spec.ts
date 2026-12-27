import { Wish } from './data/wish';
import { centsToBuy, filterWishes } from './wish-filter';

const wish = (changes: Partial<Wish>): Wish => ({
  id: 'id',
  name: 'Name',
  note: '',
  link: null,
  picture: null,
  priceCents: 1000,
  owner: 'both',
  surprise: false,
  createdBy: 'a',
  bought: false,
  ...changes,
});

describe('wishes', () => {
  it('filters by who they are for', () => {
    const wishes = [wish({ owner: 'a' }), wish({ owner: 'b' }), wish({ owner: 'both' })];
    expect(filterWishes(wishes, 'all')).toHaveLength(3);
    expect(filterWishes(wishes, 'a')).toEqual([wishes[0]]);
    expect(filterWishes(wishes, 'both')).toEqual([wishes[2]]);
  });

  it('adds up what is still to buy, exact to the cent', () => {
    expect(
      centsToBuy([
        wish({ priceCents: 10 }),
        wish({ priceCents: 20 }),
        wish({ priceCents: 5000, bought: true }),
        wish({ priceCents: null }),
      ]),
    ).toBe(30);
  });
});
