import { Component, computed, inject, resource, signal } from '@angular/core';
import { FaceId } from '../../../core/account/face-id';
import { I18n } from '../../../core/i18n/i18n';
import type { TranslationKey } from '../../../core/i18n/translations/en';
import { Haptic } from '../../../shared/haptics/haptic';

/** Turns signing in with Face ID on or off. Shows nothing where it isn't supported. */
@Component({
  selector: 'app-face-id-setting',
  imports: [Haptic],
  template: `
    @if (on() !== undefined) {
      <h2 class="section-title">{{ i18n.translate('faceId.title') }}</h2>
      <p id="face-id-state" role="status">
        {{ i18n.translate(on() ? 'faceId.isOn' : 'faceId.isOff') }}
      </p>
      <button
        type="button"
        appHaptic
        class="button"
        aria-describedby="face-id-state"
        [disabled]="busy()"
        (click)="change()"
      >
        {{ i18n.translate(on() ? 'faceId.turnOff' : 'faceId.turnOn') }}
      </button>
      <p class="field-error" role="alert">
        @if (error(); as key) {
          {{ i18n.translate(key) }}
        }
      </p>
    }
  `,
  styles: `
    :host {
      display: grid;
      gap: 0.75rem;

      &:empty {
        display: none;
      }
    }

    .section-title {
      font-size: 1.125rem;
      font-weight: 600;
      line-height: 1.25;
    }

    p {
      margin: 0;
      line-height: 1.4;
    }
  `,
})
export class FaceIdSetting {
  readonly #faceId = inject(FaceId);
  protected readonly i18n = inject(I18n);
  protected readonly busy = signal(false);
  protected readonly error = signal<TranslationKey | null>(null);

  readonly #state = resource({
    loader: async () => ((await this.#faceId.available()) ? this.#faceId.isOn() : undefined),
  });
  /** Undefined while loading and where Face ID isn't available. */
  protected readonly on = computed(() =>
    this.#state.hasValue() ? this.#state.value() : undefined,
  );

  protected async change(): Promise<void> {
    this.error.set(null);
    this.busy.set(true);
    if (this.on()) {
      try {
        await this.#faceId.turnOff();
        this.#state.set(false);
      } catch {
        this.error.set('faceId.failed');
      }
    } else {
      const result = await this.#faceId.turnOn();
      if (result === 'on') {
        this.#state.set(true);
      } else {
        this.error.set(`faceId.${result}`);
      }
    }
    this.busy.set(false);
  }
}
