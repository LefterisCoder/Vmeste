export const MAX_PRICE_CENTS = 1_000_000_00;

/** Digits, optionally grouped in threes, then optional cents after a comma or a dot. */
const PRICE = /^(\d+|\d{1,3}(?:[.,\s]\d{3})+)(?:[.,](\d{1,2}))?$/;

/**
 * Reads a typed price in euros as whole cents, or null if it is not a price.
 * One or two digits after the last comma or dot are cents. Three are a group, so both
 * "1.200" and "1,200" mean one thousand two hundred.
 */
export function parsePrice(text: string): number | null {
  const match = PRICE.exec(text.replace('€', '').trim());
  if (!match) {
    return null;
  }
  const euros = Number(match[1].replace(/\D/g, ''));
  const cents = Number((match[2] ?? '').padEnd(2, '0'));
  const total = euros * 100 + cents;
  return total <= MAX_PRICE_CENTS ? total : null;
}
