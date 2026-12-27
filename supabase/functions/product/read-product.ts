// Finds the name, the price and the picture of a product in the page of a shop. Shops describe
// their products for search engines (JSON-LD) and for link previews (meta tags), so no shop needs
// its own rules.

import { readLink } from './safe-link.ts';

export interface Product {
  readonly name: string | null;
  /** Null when the page shows no price in euros. */
  readonly priceCents: number | null;
}

const MAX_NAME_LENGTH = 80;
const MAX_PRICE_CENTS = 1_000_000_00;

/** `visited` has the link and where it led to. The page itself comes last. */
export function readProduct(html: string, visited: readonly URL[]): Product {
  const link = visited[visited.length - 1];
  const described = findProduct(readJsonLd(html));
  const meta = readMeta(html);
  const price = meta.get('product:price:amount') ?? meta.get('og:price:amount');
  if (!described && !price && !isAboutProduct(html, link)) {
    return { name: nameFromLinks(visited), priceCents: null };
  }
  const offer = described && readOffer(described['offers']);
  const title =
    meta.get('og:title') ?? meta.get('twitter:title') ?? /<title[^>]*>([^<]*)/i.exec(html)?.[1];

  return {
    name:
      cleanName(described?.['name']) ??
      cleanName(title && withoutShop(decodeEntities(title), meta.get('og:site_name'), link)) ??
      nameFromLinks(visited),
    priceCents:
      offer ??
      inEuros(price, meta.get('product:price:currency') ?? meta.get('og:price:currency')) ??
      inEuros(meta.get('price'), meta.get('pricecurrency')),
  };
}

/** Where the picture of the product is. Null when the page is about something else. */
export function readPictureLink(html: string, link: URL): URL | null {
  const described = findProduct(readJsonLd(html));
  if (!described && !isAboutProduct(html, link)) {
    return null;
  }
  const meta = readMeta(html);
  const places = [
    ...[described?.['image']]
      .flat()
      .map((image) => (isObject(image) ? (image['contentUrl'] ?? image['url']) : image)),
    meta.get('og:image:secure_url'),
    meta.get('og:image'),
    meta.get('twitter:image'),
  ];
  for (const place of places) {
    const text = typeof place === 'string' && decodeEntities(place.trim());
    const picture = text && URL.canParse(text, link) && readLink(new URL(text, link).href);
    if (picture) {
      return picture;
    }
  }
  return null;
}

/** Some shops show their home page instead. It doesn't have the number that is in the link. */
function isAboutProduct(html: string, { pathname }: URL): boolean {
  const number = pathname.match(/\d{5,}/g)?.at(-1);
  return pathname !== '/' && (!number || html.includes(number));
}

/** Many links end in the name of the product, which helps when a shop doesn't let us read it. */
export function nameFromLinks(links: readonly URL[]): string | null {
  return (
    links
      .map(nameFromLink)
      .filter((name) => name !== null)
      .at(-1) ?? null
  );
}

function nameFromLink({ pathname }: URL): string | null {
  const words = safeDecode(pathname)
    .split('/')
    .map((part) =>
      part
        .replace(/\.\w{2,5}$/, '')
        .replace(/-p-\d+$/, '')
        .split(/[-_+\s]+/)
        .filter((word) => /\p{L}/u.test(word) || /^\d{1,4}$/.test(word)),
    )
    // Words like "25q1bx32" belong to a code.
    .filter((part) => part.filter((word) => /^\p{L}{2,}$/u.test(word)).length >= 2)
    .at(-1);
  const name = cleanName(words?.join(' '));
  return name && name[0].toUpperCase() + name.slice(1);
}

type Json = Readonly<Record<string, unknown>>;

function readJsonLd(html: string): readonly unknown[] {
  const scripts = html.matchAll(
    /<script[^>]*type\s*=\s*["']?application\/ld\+json[^>]*>([\s\S]*?)<\/script/gi,
  );
  return [...scripts].flatMap(([, text]) => {
    try {
      return [JSON.parse(text) as unknown];
    } catch {
      return [];
    }
  });
}

/** Looks through lists and nested descriptions for the first product. */
function findProduct(value: unknown, depth = 0): Json | null {
  if (depth > 6) {
    return null;
  }
  if (Array.isArray(value)) {
    for (const entry of value) {
      const found = findProduct(entry, depth + 1);
      if (found) {
        return found;
      }
    }
    return null;
  }
  if (!isObject(value)) {
    return null;
  }
  const types = [value['@type']].flat();
  if (types.some((type) => /(^|\/)Product(Group)?$/.test(String(type)))) {
    return value['offers'] ? value : { ...findProduct(value['hasVariant'], depth + 1), ...value };
  }
  return findProduct(value['@graph'] ?? value['mainEntity'], depth + 1);
}

function readOffer(offers: unknown): number | null {
  for (const offer of [offers].flat().filter(isObject)) {
    const detail = [offer['priceSpecification']].flat().find(isObject);
    const cents =
      inEuros(
        offer['price'] ?? offer['lowPrice'],
        offer['priceCurrency'] ?? detail?.['priceCurrency'],
      ) ??
      inEuros(detail?.['price'], detail?.['priceCurrency']) ??
      (offer['offers'] ? readOffer(offer['offers']) : null);
    if (cents !== null) {
      return cents;
    }
  }
  return null;
}

/** The meta tags of a page, and the prices that some shops mark in the text itself. */
function readMeta(html: string): ReadonlyMap<string, string> {
  const found = new Map<string, string>();
  for (const [tag] of html.matchAll(/<\w+\s[^>]*\b(?:property|name|itemprop)\s*=[^>]*>/gi)) {
    const name = /\b(?:property|name|itemprop)\s*=\s*["']?([\w:.]+)/i.exec(tag)?.[1].toLowerCase();
    const content = /\bcontent\s*=\s*(?:"([^"]*)"|'([^']*)')/i.exec(tag);
    const text = (content?.[1] ?? content?.[2])?.trim();
    if (name && text && !found.has(name)) {
      found.set(name, decodeEntities(text));
    }
  }
  return found;
}

function inEuros(price: unknown, currency: unknown): number | null {
  if (!/^(EUR|€)$/i.test(String(currency ?? '').trim())) {
    return null;
  }
  const euros = typeof price === 'number' ? price : readNumber(String(price ?? ''));
  const cents = Math.round(euros * 100);
  return cents > 0 && cents <= MAX_PRICE_CENTS ? cents : null;
}

/** Reads "1299.00", "1.299,00" and "1299.0000". Three digits after the only separator are thousands. */
function readNumber(text: string): number {
  const digits = text.replace(/[^\d.,]/g, '');
  const last = Math.max(digits.lastIndexOf('.'), digits.lastIndexOf(','));
  const isGroup = digits.length - last === 4 && digits.search(/[.,]/) === last;
  return last < 0 || isGroup
    ? Number(digits.replace(/\D/g, '') || NaN)
    : Number(`${digits.slice(0, last).replace(/\D/g, '')}.${digits.slice(last + 1)}`);
}

/** "Air fryer | Shop" and "Air fryer - Shop" become "Air fryer". */
function withoutShop(title: string, shop: string | undefined, { hostname }: URL): string {
  const names = [shop, hostname, hostname.replace(/^www\./, ''), hostname.split('.').at(-2)];
  const parts = title.split(/\s+[|–—-]\s+/);
  const last = parts.at(-1)?.trim().toLowerCase();
  if (parts.length > 1 && names.some((name) => name?.toLowerCase() === last)) {
    return title.slice(0, title.lastIndexOf(parts[parts.length - 1])).replace(/\s+[|–—-]\s+$/, '');
  }
  return title.split(' | ')[0];
}

function cleanName(value: unknown): string | null {
  if (typeof value !== 'string') {
    return null;
  }
  const name = decodeEntities(value)
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (name.length <= MAX_NAME_LENGTH) {
    return name || null;
  }
  return name.slice(0, MAX_NAME_LENGTH).replace(/\s+\S*$/, '');
}

const ENTITIES: Readonly<Record<string, string>> = {
  amp: '&',
  apos: "'",
  euro: '€',
  gt: '>',
  lt: '<',
  nbsp: ' ',
  quot: '"',
};

function decodeEntities(text: string): string {
  return text.replace(/&(?:#(\d{1,7})|#x([\da-f]{1,6})|(\w+));/gi, (entity, decimal, hex, name) => {
    if (name) {
      return ENTITIES[(name as string).toLowerCase()] ?? entity;
    }
    const code = decimal ? Number(decimal) : parseInt(hex as string, 16);
    return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : '';
  });
}

function safeDecode(text: string): string {
  try {
    return decodeURIComponent(text);
  } catch {
    return text;
  }
}

function isObject(value: unknown): value is Json {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
