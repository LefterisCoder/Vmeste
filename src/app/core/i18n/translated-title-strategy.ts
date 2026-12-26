import { effect, inject, Service, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { Account } from '../account/account';
import { I18n } from './i18n';
import type { TranslationKey } from './translations/en';

/** Lets the compiler check that a route title is a known translation key. */
export const titleKey = (key: TranslationKey): TranslationKey => key;

/** Route titles are translation keys, so the page title follows the language. */
@Service()
export class TranslatedTitleStrategy extends TitleStrategy {
  readonly #title = inject(Title);
  readonly #i18n = inject(I18n);
  readonly #account = inject(Account);
  readonly #key = signal<TranslationKey | undefined>(undefined);

  constructor() {
    super();
    effect(() => {
      const signedOut = this.#account.status() === 'signedOut';
      const key = signedOut ? 'account.title' : this.#key();
      this.#title.setTitle(key ? `${this.#i18n.translate(key)} · Vmeste` : 'Vmeste');
    });
  }

  override updateTitle(snapshot: RouterStateSnapshot): void {
    this.#key.set(this.buildTitle(snapshot) as TranslationKey | undefined);
  }
}
