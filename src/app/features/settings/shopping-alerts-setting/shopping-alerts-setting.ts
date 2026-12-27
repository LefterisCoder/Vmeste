import { Component, computed, inject, linkedSignal, resource, signal } from '@angular/core';
import { I18n } from '../../../core/i18n/i18n';
import { People } from '../../../core/people/people';
import { Reminders } from '../../../core/push/reminders';

/** Whether this phone also hears about new items on the shopping list. Needs reminders to be on. */
@Component({
  selector: 'app-shopping-alerts-setting',
  template: `
    <label>
      <input
        type="checkbox"
        class="checkbox"
        [checked]="on()"
        [disabled]="on() === undefined || busy()"
        (change)="change($event.target)"
      />
      <span>
        {{ i18n.translate('settings.shoppingAlerts') }}
        <span class="note">
          {{ i18n.translate('settings.shoppingAlertsNote', { name: otherName() }) }}
        </span>
      </span>
    </label>
    <p class="field-error" role="alert">
      @if (failed() || saved.error()) {
        {{ i18n.translate('reminders.failed') }}
      }
    </p>
  `,
  styles: `
    label {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      min-height: 3.5rem;
      padding: 0.375rem 0;
      border-block: 1px solid var(--color-line);
      cursor: pointer;
    }

    input {
      flex-shrink: 0;
    }

    .note {
      display: block;
      color: var(--color-muted);
      font-size: 0.875rem;
      line-height: 1.4;
    }

    .field-error {
      padding-top: 0.5rem;
    }
  `,
})
export class ShoppingAlertsSetting {
  readonly #reminders = inject(Reminders);
  readonly #people = inject(People);
  protected readonly i18n = inject(I18n);
  protected readonly otherName = computed(() => this.#people.nameOf(this.#people.otherPerson()));
  protected readonly saved = resource({ loader: () => this.#reminders.hearsShopping() });
  /** Undefined until it is known. */
  protected readonly on = linkedSignal(() =>
    this.saved.hasValue() ? this.saved.value() : undefined,
  );
  protected readonly busy = signal(false);
  protected readonly failed = signal(false);

  protected async change(target: EventTarget | null): Promise<void> {
    const box = target as HTMLInputElement;
    const before = this.on();
    this.failed.set(false);
    this.busy.set(true);
    try {
      await this.#reminders.hearShopping(box.checked);
      this.on.set(box.checked);
    } catch {
      this.failed.set(true);
      // The browser already changed the box.
      box.checked = before === true;
    }
    this.busy.set(false);
  }
}
