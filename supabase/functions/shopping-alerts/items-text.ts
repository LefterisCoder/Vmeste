type Language = 'el' | 'en' | 'ru';

export type List = 'shopping' | 'wishlist';

/** Typed text is a plain string. Text from a recipe or our product list has every language. */
type ItemName = string | Readonly<Record<Language, string>>;

/** A row of the database functions `claim_new_items` and `claim_new_wishes`. */
export interface NewItems {
  readonly endpoint: string;
  readonly p256dh: string;
  readonly auth: string;
  readonly language: Language;
  /** The name of the person who added them. */
  readonly added_by: string;
  readonly names: readonly ItemName[];
  readonly item_ids: readonly string[];
  readonly added_at: string;
}

/** An iPhone shows about four lines. */
const MOST_NAMES = 6;

/** Without a verb in Greek and Russian, because it would have to know who is a man or a woman. */
const TEXTS: Readonly<
  Record<Language, Record<List, (name: string) => string> & { more: (count: number) => string }>
> = {
  el: {
    shopping: (name) => `Νέα στη λίστα από: ${name}`,
    wishlist: (name) => `Νέα στις επιθυμίες από: ${name}`,
    more: (count) => `και άλλα ${count}`,
  },
  en: {
    shopping: (name) => `${name} added to the list`,
    wishlist: (name) => `${name} added to the wishlist`,
    more: (count) => `and ${count} more`,
  },
  ru: {
    shopping: (name) => `Новое в списке от: ${name}`,
    wishlist: (name) => `Новое в желаниях от: ${name}`,
    more: (count) => `и ещё ${count}`,
  },
};

const PAGES: Readonly<Record<List, string>> = {
  shopping: '/supermarket',
  wishlist: '/wishlist',
};

/** The message in the shape that the service worker of Angular shows. */
export function notificationFor(list: List, { language, added_by, names, item_ids }: NewItems) {
  const texts = TEXTS[language];
  // Two recipes can both need onions.
  const all = [...new Set(names.map((name) => (typeof name === 'string' ? name : name[language])))];
  // "and 1 more" would take the place of a name.
  const shown = all.length > MOST_NAMES + 1 ? all.slice(0, MOST_NAMES) : all;
  const rest = all.length - shown.length;
  return {
    notification: {
      title: texts[list](added_by),
      body: shown.join(', ') + (rest > 0 ? ` ${texts.more(rest)}` : ''),
      icon: '/icons/icon-192.png',
      lang: language,
      tag: `${list}-${item_ids[0]}`,
      data: {
        onActionClick: {
          default: { operation: 'navigateLastFocusedOrOpen', url: PAGES[list] },
        },
      },
    },
  };
}
