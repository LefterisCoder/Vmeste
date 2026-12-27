import { Component, inject, signal, viewChild } from '@angular/core';
import { BottomSheet } from '../../shared/bottom-sheet/bottom-sheet';
import { I18n } from '../i18n/i18n';
import type { TranslationKey } from '../i18n/translations/en';
import { FaceId } from './face-id';
import { Haptic } from '../../shared/haptics/haptic';

/** Asks once, after signing in with a password. */
@Component({
  selector: 'app-face-id-offer',
  imports: [Haptic, BottomSheet],
  template: `
    <dialog
      appBottomSheet
      [focusSheet]="true"
      aria-labelledby="face-id-title"
      aria-describedby="face-id-text"
      (closed)="faceId.closeOffer(answered())"
    >
      <h2 id="face-id-title">{{ i18n.translate('faceId.offerTitle') }}</h2>
      <p id="face-id-text">{{ i18n.translate('faceId.offerText') }}</p>
      <p class="field-error" role="alert">
        @if (error(); as key) {
          {{ i18n.translate(key) }}
        }
      </p>
      <div class="actions">
        <button
          type="button"
          appHaptic
          class="button button--strong"
          [disabled]="busy()"
          (click)="turnOn()"
        >
          {{ i18n.translate('faceId.turnOn') }}
        </button>
        <button
          type="button"
          appHaptic
          class="button button--text"
          [disabled]="busy()"
          (click)="decline()"
        >
          {{ i18n.translate('faceId.notNow') }}
        </button>
      </div>
    </dialog>
  `,
  styles: `
    h2 {
      font-size: 1.25rem;
      font-weight: 600;
      line-height: 1.25;
    }

    p {
      margin: 0.75rem 0 0;
      line-height: 1.5;
    }

    .actions {
      display: grid;
      gap: 0.5rem;
      margin-top: 1.25rem;
    }
  `,
})
export class FaceIdOffer {
  private readonly sheet = viewChild.required(BottomSheet);
  protected readonly faceId = inject(FaceId);
  protected readonly i18n = inject(I18n);
  protected readonly busy = signal(false);
  protected readonly error = signal<TranslationKey | null>(null);
  /** Closing the sheet with a swipe or Escape is no answer, so it may ask again. */
  protected readonly answered = signal(false);

  protected async turnOn(): Promise<void> {
    this.error.set(null);
    this.busy.set(true);
    const result = await this.faceId.turnOn();
    this.busy.set(false);
    if (result === 'on') {
      this.sheet().close();
    } else {
      this.error.set(`faceId.${result}`);
    }
  }

  protected decline(): void {
    this.answered.set(true);
    this.sheet().close();
  }
}
