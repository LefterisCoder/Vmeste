import { Component, inject, input, signal } from '@angular/core';
import { form, FormField, FormRoot, validate } from '@angular/forms/signals';
import { I18n } from '../../../core/i18n/i18n';
import { saveFailedMessage } from '../../../shared/connectivity/save-failed-message';
import { parsePrice } from '../../../shared/money/parse-price';
import { TRIPS_REPOSITORY } from '../data/trips-repository';
import { Haptic } from '../../../shared/haptics/haptic';
import { Toasts } from '../../../shared/toast/toasts';

/** Common amounts, in cents. */
const QUICK_AMOUNTS = [10_00, 20_00, 50_00];

/** Notes that the signed-in person put something aside for a trip. */
@Component({
  selector: 'app-put-aside',
  imports: [Haptic, FormField, FormRoot],
  templateUrl: './put-aside.html',
  styleUrl: './put-aside.scss',
})
export class PutAside {
  readonly #repository = inject(TRIPS_REPOSITORY);
  readonly #toasts = inject(Toasts);
  protected readonly i18n = inject(I18n);
  protected readonly quickAmounts = QUICK_AMOUNTS;
  protected readonly saveFailed = signal(false);
  protected readonly saveFailedMessage = saveFailedMessage();

  readonly tripId = input.required<string>();

  readonly #model = signal({ amount: '' });
  protected readonly form = form(
    this.#model,
    (path) =>
      validate(path.amount, ({ value }) => (parsePrice(value()) ? undefined : { kind: 'amount' })),
    {
      submission: {
        action: async (field) => {
          const cents = parsePrice(field().value().amount);
          this.saveFailed.set(false);
          try {
            await this.#repository.putAside(this.tripId(), cents ?? 0);
            field().reset({ amount: '' });
            const amount = this.i18n.euros(cents ?? 0);
            this.#toasts.show(this.i18n.translate('trips.putAsideDone', { amount }));
          } catch {
            this.saveFailed.set(true);
          }
          return undefined;
        },
        onInvalid: (field) => field.amount().focusBoundControl(),
      },
    },
  );

  protected fillIn(cents: number): void {
    this.form.amount().value.set(this.i18n.editableEuros(cents));
  }
}
