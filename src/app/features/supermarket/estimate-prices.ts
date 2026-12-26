import type { Amount } from '../../core/amounts/amount';
import { quantityOf } from '../food/calories';
import {
  PACKS_IN_GRAMS,
  PACKS_IN_MILLILITERS,
  PACKS_IN_PIECES,
  PRICES_PER_KILO,
} from './data/price-table';
import type { ShoppingItem } from './data/shopping-item';
import { findProduct } from './products';

export interface PriceEstimate {
  /** Zero when what is bought for an item above is enough. */
  readonly cents: number;
  /** How much is bought for that, when the list doesn't say so itself. */
  readonly bought: { readonly packs: number; readonly size: Amount } | null;
}

interface Offer {
  readonly cents: number;
  readonly size: Amount;
  /** Sold loose, so exactly what is needed can be bought. */
  readonly loose: boolean;
  /** What an amount comes to, in the unit of `size`. */
  readonly measure: (amount: Amount) => number;
}

/**
 * What each item will cost, by id, without the items we have no price for. Packs are only sold
 * whole, and two recipes can use the same one: it counts for the first item. So the prices of all
 * items add up to what is paid.
 */
export function estimatePrices(
  items: readonly Pick<ShoppingItem, 'id' | 'name' | 'amount' | 'recipe'>[],
): ReadonlyMap<string, PriceEstimate> {
  const estimates = new Map<string, PriceEstimate>();
  /** How much of each product the items so far need, in packs. */
  const needed = new Map<string, number>();
  for (const { id, name, amount, recipe } of items) {
    const product = typeof name === 'string' ? findProduct(name)?.name.en : name.en;
    const offer = product === undefined ? undefined : offerOf(product);
    if (product === undefined || !offer) {
      continue;
    }
    const before = needed.get(product) ?? 0;
    const after = before + packsNeeded(offer, amount, recipe !== null);
    needed.set(product, after);
    const packs = offer.loose ? after - before : wholePacks(after) - wholePacks(before);
    estimates.set(id, {
      cents: toTenCents(packs * offer.cents),
      bought:
        packs === 0 || isOnePiece(offer.size) || saysHowMuch(amount, recipe !== null, offer, packs)
          ? null
          : offer.loose
            ? { packs: 1, size: { ...offer.size, value: offer.size.value * packs } }
            : { packs, size: offer.size },
    });
  }
  return estimates;
}

/** Without a recipe, a number means that many of what people usually buy. */
function packsNeeded(offer: Offer, amount: Amount | null, forRecipe: boolean): number {
  if (!amount) {
    return 1;
  }
  if (!forRecipe && amount.unit === null) {
    return amount.value;
  }
  const packs = offer.measure(amount) / offer.size.value;
  // A pinch of something that we can't measure still needs a pack, which has enough for others.
  return Number.isFinite(packs) ? packs : 0.01;
}

/** Whether the amount on the list is exactly what is bought. */
function saysHowMuch(
  amount: Amount | null,
  forRecipe: boolean,
  offer: Offer,
  packs: number,
): boolean {
  if (!amount || (amount.unit === null && !forRecipe)) {
    return false;
  }
  return offer.loose || offer.measure(amount) === packs * offer.size.value;
}

/** Forgives the tiny errors of adding fractions. */
function wholePacks(packs: number): number {
  return Math.ceil(packs - 1e-6);
}

function toTenCents(cents: number): number {
  return cents === 0 ? 0 : Math.max(10, Math.round(cents / 10) * 10);
}

function isOnePiece({ value, unit }: Amount): boolean {
  return unit === null && value === 1;
}

function offerOf(product: string): Offer | undefined {
  const loose = PRICES_PER_KILO[product];
  if (loose) {
    const [euros, usualGrams, gramsPerPiece = NaN] = loose;
    return {
      cents: (euros * 100 * usualGrams) / 1000,
      size: { value: usualGrams, unit: 'gram' },
      loose: true,
      measure: (amount) =>
        amount.unit === null ? amount.value * gramsPerPiece : quantityOf(product, amount, 'gram'),
    };
  }
  const inGrams = PACKS_IN_GRAMS[product];
  if (inGrams) {
    return packOf(inGrams, 'gram', (amount) => quantityOf(product, amount, 'gram'));
  }
  const inMilliliters = PACKS_IN_MILLILITERS[product];
  if (inMilliliters) {
    return packOf(inMilliliters, 'milliliter', (amount) =>
      quantityOf(product, amount, 'milliliter'),
    );
  }
  const inPieces = PACKS_IN_PIECES[product];
  return inPieces && packOf(inPieces, null, ({ value, unit }) => (unit === null ? value : NaN));
}

function packOf(
  [euros, size]: readonly [number, number],
  unit: Amount['unit'],
  measure: Offer['measure'],
): Offer {
  return { cents: euros * 100, size: { value: size, unit }, loose: false, measure };
}

/** Cents for the whole list, in whole euros because more would make an estimate look exact. */
export function totalPrice(prices: ReadonlyMap<string, PriceEstimate>): number | null {
  if (prices.size === 0) {
    return null;
  }
  const cents = [...prices.values()].reduce((sum, price) => sum + price.cents, 0);
  return Math.max(100, Math.round(cents / 100) * 100);
}
