import { Component, computed, inject, signal } from '@angular/core';
import { form, FormField, FormRoot, required } from '@angular/forms/signals';
import { I18n } from '../i18n/i18n';
import type { TranslationKey } from '../i18n/translations/en';
import { Account } from './account';

@Component({
  selector: 'app-sign-in-page',
  imports: [FormField, FormRoot],
  templateUrl: './sign-in-page.html',
  styleUrl: './sign-in-page.scss',
})
export class SignInPage {
  readonly #account = inject(Account);
  protected readonly i18n = inject(I18n);
  protected readonly error = signal<TranslationKey | null>(null);

  readonly #model = signal({ email: '', password: '' });
  protected readonly form = form(
    this.#model,
    (path) => {
      required(path.email);
      required(path.password);
    },
    {
      submission: {
        action: async (field) => {
          this.error.set(null);
          const { email, password } = field().value();
          const result = await this.#account.signIn(email.trim(), password);
          if (result !== 'signedIn') {
            this.error.set(`account.${result}`);
          }
          return undefined;
        },
        onInvalid: (field) => {
          this.error.set('account.missing');
          (field.email().invalid() ? field.email() : field.password()).focusBoundControl();
        },
      },
    },
  );
  protected readonly busy = computed(() => this.form().submitting());
}
