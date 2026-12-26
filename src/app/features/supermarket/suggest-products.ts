import { Language, LANGUAGES, LocalizedText } from '../../core/i18n/language';
import { simplifyText } from '../../core/i18n/simplify-text';
import { INGREDIENTS } from '../food/data/ingredients';
import type { Aisle } from './data/shopping-item';

export interface Product {
  readonly id: string;
  readonly name: LocalizedText;
  readonly aisle: Aisle;
}

/** Everything that our recipes use. */
const PRODUCTS: readonly Product[] = Object.values(INGREDIENTS);
const MAX_SUGGESTIONS = 6;

/**
 * Products with a word that starts with what was typed, in any language. Names that start with
 * it themselves come first, and then the names in the language of this phone.
 */
export function suggestProducts(typed: string, language: Language): readonly Product[] {
  const wanted = simplifyText(typed);
  if (!wanted) {
    return [];
  }
  const rank = ({ name }: Product): number => {
    const own = simplifyText(name[language]);
    if (own.startsWith(wanted)) {
      return 0;
    }
    if (hasWord(own, wanted)) {
      return 1;
    }
    return LANGUAGES.some((other) => hasWord(simplifyText(name[other]), wanted)) ? 2 : 3;
  };
  return PRODUCTS.map((product) => ({ product, rank: rank(product) }))
    .filter((match) => match.rank < 3)
    .sort(
      (a, b) =>
        a.rank - b.rank ||
        a.product.name[language].localeCompare(b.product.name[language], language),
    )
    .slice(0, MAX_SUGGESTIONS)
    .map(({ product }) => product);
}

function hasWord(name: string, start: string): boolean {
  return ` ${name}`.includes(` ${start}`);
}
