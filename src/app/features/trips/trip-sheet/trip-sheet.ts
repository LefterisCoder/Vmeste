import {
  afterNextRender,
  Component,
  computed,
  ElementRef,
  inject,
  Injector,
  input,
  linkedSignal,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { form, FormField, FormRoot, maxLength, validate } from '@angular/forms/signals';
import { LocalDate } from '../../../core/dates/local-date';
import { I18n } from '../../../core/i18n/i18n';
import { BottomSheet } from '../../../shared/bottom-sheet/bottom-sheet';
import { saveFailedMessage } from '../../../shared/connectivity/save-failed-message';
import { parsePrice } from '../../../shared/money/parse-price';
import { Trip, TripDetails } from '../data/trip';
import { TRIPS_REPOSITORY } from '../data/trips-repository';
import { Haptic } from '../../../shared/haptics/haptic';
import { Toasts } from '../../../shared/toast/toasts';

interface TripForm {
  readonly name: string;
  readonly goal: string;
  readonly startsOn: string;
  readonly endsOn: string;
}

const MAX_NAME_LENGTH = 80;

/** Adds a trip, or edits and deletes the one it is given. */
@Component({
  selector: 'app-trip-sheet',
  imports: [Haptic, BottomSheet, FormField, FormRoot],
  templateUrl: './trip-sheet.html',
  styleUrl: './trip-sheet.scss',
})
export class TripSheet {
  readonly #repository = inject(TRIPS_REPOSITORY);
  readonly #injector = inject(Injector);
  private readonly sheet = viewChild.required(BottomSheet);
  private readonly keepButton = viewChild<unknown, ElementRef<HTMLButtonElement>>('keepButton', {
    read: ElementRef,
  });
  private readonly deleteButton = viewChild<unknown, ElementRef<HTMLButtonElement>>(
    'deleteButton',
    { read: ElementRef },
  );
  readonly #toasts = inject(Toasts);
  protected readonly i18n = inject(I18n);
  protected readonly saveFailedMessage = saveFailedMessage();

  /** The trip to edit. Without one, the sheet adds a new trip. */
  readonly trip = input<Trip>();
  readonly deleted = output();
  readonly closed = output();

  protected readonly saveFailed = signal(false);
  protected readonly confirmingDelete = signal(false);
  protected readonly deleting = signal(false);
  protected readonly heading = computed(() =>
    this.i18n.translate(this.trip() ? 'trips.edit' : 'trips.add'),
  );

  readonly #model = linkedSignal<TripForm>(() => {
    const trip = this.trip();
    return {
      name: trip?.name ?? '',
      goal: trip ? this.i18n.editableEuros(trip.goalCents) : '',
      startsOn: trip?.startsOn ?? '',
      endsOn: trip?.endsOn ?? '',
    };
  });
  protected readonly form = form(
    this.#model,
    (path) => {
      validate(path.name, ({ value }) => (value().trim() ? undefined : { kind: 'required' }));
      maxLength(path.name, MAX_NAME_LENGTH);
      validate(path.goal, ({ value }) => (parsePrice(value()) ? undefined : { kind: 'amount' }));
      // Both are YYYY-MM-DD, so their order as text is the order in time.
      validate(path.endsOn, ({ value, valueOf }) =>
        value() && value() < valueOf(path.startsOn) ? { kind: 'order' } : undefined,
      );
    },
    {
      submission: {
        action: async (field) => {
          await this.#save(field().value());
          return undefined;
        },
        onInvalid: (field) =>
          [field.name(), field.goal(), field.endsOn()]
            .find((control) => control.invalid())
            ?.focusBoundControl(),
      },
    },
  );

  protected cancel(): void {
    this.sheet().close();
  }

  protected askToDelete(): void {
    this.saveFailed.set(false);
    this.confirmingDelete.set(true);
    this.#focusAfterRender(() => this.keepButton());
  }

  protected keep(): void {
    this.saveFailed.set(false);
    this.confirmingDelete.set(false);
    this.#focusAfterRender(() => this.deleteButton());
  }

  protected async delete({ id }: Trip): Promise<void> {
    this.saveFailed.set(false);
    this.deleting.set(true);
    try {
      await this.#repository.delete(id);
    } catch {
      this.saveFailed.set(true);
      return;
    } finally {
      this.deleting.set(false);
    }
    this.sheet().close();
    this.deleted.emit();
  }

  async #save(value: TripForm): Promise<void> {
    const trip = this.trip();
    const details = toDetails(value);
    this.saveFailed.set(false);
    try {
      await (trip ? this.#repository.update(trip.id, details) : this.#repository.add(details));
    } catch {
      this.saveFailed.set(true);
      return;
    }
    this.sheet().close();
    if (!trip) {
      this.#toasts.show(this.i18n.translate('common.added', { name: details.name }));
    }
  }

  /** The button that had focus is gone when the sheet swaps its content. */
  #focusAfterRender(button: () => ElementRef<HTMLButtonElement> | undefined): void {
    afterNextRender(() => button()?.nativeElement.focus(), { injector: this.#injector });
  }
}

function toDetails({ name, goal, startsOn, endsOn }: TripForm): TripDetails {
  return {
    name: name.trim(),
    goalCents: parsePrice(goal) ?? 0,
    startsOn: startsOn ? (startsOn as LocalDate) : null,
    // The field for the end is hidden without a start.
    endsOn: startsOn && endsOn ? (endsOn as LocalDate) : null,
  };
}
