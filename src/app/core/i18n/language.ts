export const LANGUAGES = ['el', 'en', 'ru'] as const;

export type Language = (typeof LANGUAGES)[number];

export type LocalizedText = Readonly<Record<Language, string>>;

export const LANGUAGE_NAMES: LocalizedText = { el: 'Ελληνικά', en: 'English', ru: 'Русский' };

/** Regional formats. British English gives the 24-hour clock used in the design. */
export const LOCALES: LocalizedText = { el: 'el-GR', en: 'en-GB', ru: 'ru-RU' };

export function isLanguage(value: unknown): value is Language {
  return LANGUAGES.some((language) => language === value);
}

/** The saved choice, then the first phone language we support, then English. */
export function pickLanguage(saved: string | null, preferred: readonly string[]): Language {
  if (isLanguage(saved)) {
    return saved;
  }
  return preferred.map((tag) => tag.toLowerCase().split('-')[0]).find(isLanguage) ?? 'en';
}
