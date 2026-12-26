import { Service } from '@angular/core';
import { Translation, TranslocoLoader } from '@jsverse/transloco';
import { isLanguage, Language } from './language';
import type { Translations } from './translations/en';

const LOADERS: Readonly<Record<Language, () => Promise<Translations>>> = {
  el: () => import('./translations/el').then((file) => file.el),
  en: () => import('./translations/en').then((file) => file.en),
  ru: () => import('./translations/ru').then((file) => file.ru),
};

/** Loads each language as its own build chunk, so the key names are checked at compile time. */
@Service()
export class TranslationLoader implements TranslocoLoader {
  getTranslation(lang: string): Promise<Translation> {
    return isLanguage(lang)
      ? LOADERS[lang]()
      : Promise.reject(new Error(`Unsupported language: ${lang}`));
  }
}
