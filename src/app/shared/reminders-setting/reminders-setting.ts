import { Component, computed, inject, input, resource, signal } from '@angular/core';
import { I18n } from '../../core/i18n/i18n';
import type { TranslationKey } from '../../core/i18n/translations/en';
import { Reminders } from '../../core/push/reminders';
import { Haptic } from '../haptics/haptic';

/** Turns all reminders on or off, for this phone only. */
@Component({
  selector: 'app-reminders-setting',
  imports: [Haptic],
  template: `
    <h2>{{ i18n.translate('reminders.title') }}</h2>
    <p>{{ i18n.translate(about()) }}</p>
    @switch (support) {
      @case ('needsInstall') {
        <p class="state">{{ i18n.translate('reminders.needsInstall') }}</p>
      }
      @case ('unsupported') {
        <p class="state">{{ i18n.translate('reminders.unsupported') }}</p>
      }
      @default {
        <p id="reminders-state" class="state" role="status">
          @if (on() !== undefined) {
            {{ i18n.translate(on() ? 'reminders.isOn' : 'reminders.isOff') }}
          }
        </p>
        <button
          type="button"
          appHaptic
          class="button"
          [class.button--strong]="!on()"
          aria-describedby="reminders-state"
          [disabled]="on() === undefined || busy()"
          (click)="change()"
        >
          {{ i18n.translate(on() ? 'reminders.turnOff' : 'reminders.turnOn') }}
        </button>
        <p class="field-error" role="alert">
          @if (error(); as key) {
            {{ i18n.translate(key) }}
          }
        </p>
      }
    }
  `,
  styles: `
    :host {
      display: grid;
      gap: 0.5rem;
    }

    h2 {
      font-size: 1.125rem;
      font-weight: 600;
      line-height: 1.25;
    }

    p {
      line-height: 1.45;
    }

    .state {
      font-weight: 600;
    }

    .field-error:empty {
      display: none;
    }
  `,
})
export class RemindersSetting {
  readonly #reminders = inject(Reminders);
  protected readonly i18n = inject(I18n);
  /** When this page reminds. */
  readonly about = input.required<TranslationKey>();
  protected readonly support = this.#reminders.support();
  protected readonly busy = signal(false);
  protected readonly error = signal<TranslationKey | null>(null);

  readonly #state = resource({
    loader: () => (this.support === 'ready' ? this.#reminders.isOn() : Promise.resolve(false)),
  });
  /** Undefined while loading. When it cannot be checked, turning on again does no harm. */
  protected readonly on = computed(() => {
    if (this.#state.error()) {
      return false;
    }
    return this.#state.hasValue() ? this.#state.value() : undefined;
  });

  protected async change(): Promise<void> {
    this.error.set(null);
    this.busy.set(true);
    if (this.on()) {
      try {
        await this.#reminders.turnOff();
        this.#state.set(false);
      } catch {
        this.error.set('reminders.failed');
      }
    } else {
      const result = await this.#reminders.turnOn(this.i18n.language());
      if (result === 'on') {
        this.#state.set(true);
      } else {
        this.error.set(`reminders.${result}`);
      }
    }
    this.busy.set(false);
  }
}
