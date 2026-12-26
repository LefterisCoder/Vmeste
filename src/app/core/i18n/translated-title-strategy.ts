import { effect, inject, Service, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { I18n } from './i18n';
import type { TranslationKey } from './translations/en';

/** Lets the compiler check that a route title is a known translation key. */
export const titleKey = (key: TranslationKey): TranslationKey => key;

/** Route titles are translation keys, so the page title follows the language. */
@Service()
export class TranslatedTitleStrategy extends TitleStrategy {
  readonly #title = inject(Title);
  readonly #i18n = inject(I18n);
  readonly #key = signal<TranslationKey | undefined>(undefined);

  constructor() {
    super();
    effect(() => {
      const key = this.#key();
      this.#title.setTitle(key ? `${this.#i18n.translate(key)} · Vmeste` : 'Vmeste');
    });
  }

  override updateTitle(snapshot: RouterStateSnapshot): void {
    this.#key.set(this.buildTitle(snapshot) as TranslationKey | undefined);
  }
}
