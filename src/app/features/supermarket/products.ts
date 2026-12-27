import { Language, LANGUAGES, LocalizedText } from '../../core/i18n/language';
import { simplifyText } from '../../core/i18n/simplify-text';
import { INGREDIENTS } from '../food/data/ingredients';
import { EVERYDAY_PRODUCTS } from './data/everyday-products';
import { Aisle, AISLES } from './data/shopping-item';

export interface Product {
  readonly name: LocalizedText;
  readonly aisle: Aisle;
}

const MAX_SUGGESTIONS = 6;

/** Everything that our recipes use, and what else people buy. */
export const PRODUCTS: readonly Product[] = [
  ...Object.values(INGREDIENTS).map(({ name, aisle }) => ({ name, aisle })),
  ...AISLES.flatMap((aisle) =>
    (EVERYDAY_PRODUCTS[aisle] ?? []).map(([el, en, ru]) => ({ name: { el, en, ru }, aisle })),
  ),
];

/** Prepared once, so that searching stays quick while typing. */
const SEARCHABLE = PRODUCTS.map((product) => ({
  product,
  names: {
    el: simplifyText(product.name.el),
    en: simplifyText(product.name.en),
    ru: simplifyText(product.name.ru),
  },
}));

/**
 * Products with a word that starts with what was typed, in any language. Names that start with
 * it themselves come first, and then the names in the language of this phone.
 */
export function suggestProducts(typed: string, language: Language): readonly Product[] {
  const wanted = simplifyText(typed);
  if (!wanted) {
    return [];
  }
  const rank = (names: LocalizedText): number => {
    if (names[language].startsWith(wanted)) {
      return 0;
    }
    if (hasWord(names[language], wanted)) {
      return 1;
    }
    return LANGUAGES.some((other) => hasWord(names[other], wanted)) ? 2 : 3;
  };
  return SEARCHABLE.map(({ product, names }) => ({ product, rank: rank(names) }))
    .filter((match) => match.rank < 3)
    .sort(
      (a, b) =>
        a.rank - b.rank ||
        a.product.name[language].localeCompare(b.product.name[language], language),
    )
    .slice(0, MAX_SUGGESTIONS)
    .map(({ product }) => product);
}

/** The product whose whole name was typed, in any language. */
export function findProduct(typed: string): Product | undefined {
  const wanted = simplifyText(typed);
  return SEARCHABLE.find(({ names }) => LANGUAGES.some((language) => names[language] === wanted))
    ?.product;
}

/** For "lemons" or "two lemons": the product with the longest name that is in the text. */
export function findSimilarProduct(typed: string): Product | undefined {
  const words = ` ${simplifyText(typed)} `;
  const contains = (name: string) => {
    const start = words.indexOf(` ${name}`);
    const rest = start < 0 ? undefined : words.slice(start + name.length + 1).split(' ')[0];
    // An ending of two letters is another form of the word. "Gin" is not "ginger".
    return rest === '' || (rest !== undefined && rest.length <= 2 && name.length >= 4);
  };
  const lengthIn = (names: LocalizedText) =>
    Math.max(
      ...LANGUAGES.map((language) => (contains(names[language]) ? names[language].length : 0)),
    );
  return SEARCHABLE.map(({ product, names }) => ({ product, length: lengthIn(names) }))
    .filter(({ length }) => length > 0)
    .sort((a, b) => b.length - a.length)[0]?.product;
}

function hasWord(name: string, start: string): boolean {
  return ` ${name}`.includes(` ${start}`);
}
