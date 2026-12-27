import { Component, computed, inject, input, output, signal, viewChild } from '@angular/core';
import { STEPS_SHORTCUT_LINK } from '../../../core/config/steps-shortcut';
import { I18n } from '../../../core/i18n/i18n';
import type { TranslationKey } from '../../../core/i18n/translations/en';
import { BottomSheet } from '../../../shared/bottom-sheet/bottom-sheet';
import { STEPS_CONNECTION_REPOSITORY } from '../data/steps-connection';
import { Haptic } from '../../../shared/haptics/haptic';

/** Explains how to make this person's iPhone send its steps, and says when it works. */
@Component({
  selector: 'app-set-up-sheet',
  imports: [Haptic, BottomSheet],
  templateUrl: './set-up-sheet.html',
  styleUrl: './set-up-sheet.scss',
})
export class SetUpSheet {
  readonly #repository = inject(STEPS_CONNECTION_REPOSITORY);
  private readonly sheet = viewChild.required(BottomSheet);
  protected readonly i18n = inject(I18n);
  protected readonly shortcutLink = STEPS_SHORTCUT_LINK;

  /** When this person's iPhone last sent steps. Keep it up to date while the sheet is open. */
  readonly lastSentAt = input.required<string | null>();
  readonly closed = output();

  protected readonly code = signal<string | null>(null);
  protected readonly creating = signal(false);
  protected readonly error = signal<TranslationKey | null>(null);
  protected readonly copyMessage = signal<TranslationKey | null>(null);
  readonly #sentBefore = signal<string | null>(null);
  /** Steps that arrived after making the code can only have come with that code. */
  protected readonly works = computed(
    () => this.code() !== null && this.lastSentAt() !== this.#sentBefore(),
  );

  protected async createCode(): Promise<void> {
    this.error.set(null);
    this.copyMessage.set(null);
    this.creating.set(true);
    try {
      const code = await this.#repository.createCode();
      this.#sentBefore.set(this.lastSentAt());
      this.code.set(code);
    } catch {
      this.error.set('setUp.codeFailed');
    }
    this.creating.set(false);
  }

  protected async copy(code: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(code);
      this.copyMessage.set('setUp.copied');
    } catch {
      // Browsers only allow it over HTTPS.
      this.copyMessage.set('setUp.copyFailed');
    }
  }

  protected close(): void {
    this.sheet().close();
  }
}
