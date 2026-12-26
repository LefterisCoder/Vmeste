import { Wish, WishOwner } from './data/wish';

export type WishFilter = 'all' | WishOwner;

export function filterWishes(wishes: readonly Wish[], filter: WishFilter): readonly Wish[] {
  return filter === 'all' ? wishes : wishes.filter(({ owner }) => owner === filter);
}

/** What is still to buy, in cents. Bought wishes and those without a price don't count. */
export function centsToBuy(wishes: readonly Wish[]): number {
  return wishes.reduce((sum, wish) => sum + (wish.bought ? 0 : (wish.priceCents ?? 0)), 0);
}
