type Language = 'el' | 'en' | 'ru';

/** Typed text is a plain string. Text from a recipe or our product list has every language. */
type ItemName = string | Readonly<Record<Language, string>>;

/** A row of the database function `claim_new_items`. */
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
  Record<Language, { title: (name: string) => string; more: (count: number) => string }>
> = {
  el: { title: (name) => `Νέα στη λίστα από: ${name}`, more: (count) => `και άλλα ${count}` },
  en: { title: (name) => `${name} added to the list`, more: (count) => `and ${count} more` },
  ru: { title: (name) => `Новое в списке от: ${name}`, more: (count) => `и ещё ${count}` },
};

/** The message in the shape that the service worker of Angular shows. */
export function notificationFor({ language, added_by, names, item_ids }: NewItems) {
  const { title, more } = TEXTS[language];
  // Two recipes can both need onions.
  const all = [...new Set(names.map((name) => (typeof name === 'string' ? name : name[language])))];
  // "and 1 more" would take the place of a name.
  const shown = all.length > MOST_NAMES + 1 ? all.slice(0, MOST_NAMES) : all;
  const rest = all.length - shown.length;
  return {
    notification: {
      title: title(added_by),
      body: shown.join(', ') + (rest > 0 ? ` ${more(rest)}` : ''),
      icon: '/icons/icon-192.png',
      lang: language,
      tag: `shopping-${item_ids[0]}`,
      data: {
        onActionClick: {
          default: { operation: 'navigateLastFocusedOrOpen', url: '/supermarket' },
        },
      },
    },
  };
}
