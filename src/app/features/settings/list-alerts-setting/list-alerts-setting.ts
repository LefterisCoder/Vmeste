import { Component, computed, inject, linkedSignal, resource, signal } from '@angular/core';
import { I18n } from '../../../core/i18n/i18n';
import { People } from '../../../core/people/people';
import { type AlertList, type ListAlerts, Reminders } from '../../../core/push/reminders';

const LISTS = [
  { id: 'shopping', label: 'settings.shoppingAlerts', note: 'settings.shoppingAlertsNote' },
  { id: 'wishlist', label: 'settings.wishlistAlerts', note: 'settings.wishlistAlertsNote' },
  { id: 'tasks', label: 'settings.taskAlerts', note: 'settings.taskAlertsNote' },
] as const;

/** For each list, whether this phone hears what the other person adds. Needs reminders to be on. */
@Component({
  selector: 'app-list-alerts-setting',
  template: `
    @for (list of lists; track list.id) {
      <label>
        <input
          type="checkbox"
          class="checkbox"
          [checked]="alerts()?.[list.id]"
          [disabled]="!alerts() || busy()"
          (change)="change(list.id, $event.target)"
        />
        <span>
          {{ i18n.translate(list.label) }}
          <span class="note">{{ i18n.translate(list.note, { name: otherName() }) }}</span>
        </span>
      </label>
    }
    <p class="field-error" role="alert">
      @if (failed() || saved.error()) {
        {{ i18n.translate('reminders.failed') }}
      }
    </p>
  `,
  styles: `
    :host {
      display: block;
      border-bottom: 1px solid var(--color-line);
    }

    label {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      min-height: 3.5rem;
      padding: 0.375rem 0;
      border-top: 1px solid var(--color-line);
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
      padding-block: 0 0.75rem;
    }
  `,
})
export class ListAlertsSetting {
  readonly #reminders = inject(Reminders);
  readonly #people = inject(People);
  protected readonly i18n = inject(I18n);
  protected readonly lists = LISTS;
  protected readonly otherName = computed(() => this.#people.nameOf(this.#people.otherPerson()));
  protected readonly saved = resource({ loader: () => this.#reminders.alerts() });
  /** Undefined until it is known. */
  protected readonly alerts = linkedSignal<ListAlerts | undefined>(() =>
    this.saved.hasValue() ? this.saved.value() : undefined,
  );
  protected readonly busy = signal(false);
  protected readonly failed = signal(false);

  protected async change(list: AlertList, target: EventTarget | null): Promise<void> {
    const box = target as HTMLInputElement;
    const wanted = box.checked;
    this.failed.set(false);
    this.busy.set(true);
    try {
      await this.#reminders.setAlerts({ [list]: wanted });
      this.alerts.update((alerts) => alerts && { ...alerts, [list]: wanted });
    } catch {
      this.failed.set(true);
      // The browser already changed the box.
      box.checked = !wanted;
    }
    this.busy.set(false);
  }
}
