import { Component, computed, inject, resource, signal } from '@angular/core';
import { form, FormField, FormRoot, required } from '@angular/forms/signals';
import { InstallGuide } from '../pwa/install-guide';
import { I18n } from '../i18n/i18n';
import type { TranslationKey } from '../i18n/translations/en';
import { Account, SignInResult } from './account';
import { FaceId } from './face-id';
import { Haptic } from '../../shared/haptics/haptic';

@Component({
  selector: 'app-sign-in-page',
  imports: [Haptic, FormField, FormRoot, InstallGuide],
  templateUrl: './sign-in-page.html',
  styleUrl: './sign-in-page.scss',
})
export class SignInPage {
  readonly #account = inject(Account);
  readonly #faceId = inject(FaceId);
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
          this.#explain(await this.#account.signIn(email.trim(), password));
          return undefined;
        },
        onInvalid: (field) => {
          this.error.set('account.missing');
          (field.email().invalid() ? field.email() : field.password()).focusBoundControl();
        },
      },
    },
  );
  readonly #usingFaceId = signal(false);
  protected readonly busy = computed(() => this.form().submitting() || this.#usingFaceId());
  readonly #available = resource({ loader: () => this.#faceId.available() });
  protected readonly faceIdAvailable = computed(
    () => this.#available.hasValue() && this.#available.value(),
  );

  protected async useFaceId(): Promise<void> {
    this.error.set(null);
    this.#usingFaceId.set(true);
    this.#explain(await this.#account.signInWithFaceId());
    this.#usingFaceId.set(false);
  }

  #explain(result: SignInResult): void {
    if (result !== 'signedIn') {
      this.error.set(`account.${result}`);
    }
  }
}
