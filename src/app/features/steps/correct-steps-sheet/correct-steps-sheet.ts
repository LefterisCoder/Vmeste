import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { form, FormField, FormRoot, validate } from '@angular/forms/signals';
import { LocalDate } from '../../../core/dates/local-date';
import { I18n } from '../../../core/i18n/i18n';
import { saveFailedMessage } from '../../../shared/connectivity/save-failed-message';
import { BottomSheet } from '../../../shared/bottom-sheet/bottom-sheet';
import { DailySteps, effectiveSteps } from '../data/daily-steps';
import { STEPS_REPOSITORY } from '../data/steps-repository';
import { MAX_STEPS, parseSteps } from '../logic/parse-steps';
import { Haptic } from '../../../shared/haptics/haptic';

@Component({
  selector: 'app-correct-steps-sheet',
  imports: [Haptic, BottomSheet, FormField, FormRoot],
  templateUrl: './correct-steps-sheet.html',
  styleUrl: './correct-steps-sheet.scss',
})
export class CorrectStepsSheet {
  readonly #repository = inject(STEPS_REPOSITORY);
  private readonly sheet = viewChild.required(BottomSheet);
  protected readonly i18n = inject(I18n);
  protected readonly saveFailedMessage = saveFailedMessage();

  readonly date = input.required<LocalDate>();
  readonly current = input<DailySteps | undefined>(undefined);
  readonly closed = output();

  /** What is in the field. Starts with the current number and ignores later updates while open. */
  readonly #model = linkedSignal({
    source: this.date,
    computation: () => ({ steps: String(untracked(() => effectiveSteps(this.current())) ?? '') }),
  });
  protected readonly failed = signal(false);
  protected readonly clearing = signal(false);

  protected readonly form = form(
    this.#model,
    (path) => {
      validate(path.steps, ({ value }) =>
        parseSteps(value()) === null ? { kind: 'wholeNumber' } : undefined,
      );
    },
    {
      submission: {
        action: async (field) => {
          const steps = parseSteps(field().value().steps);
          if (steps !== null) {
            await this.#run(() => this.#repository.correct(this.date(), steps));
          }
          return undefined;
        },
        onInvalid: (field) => field.steps().focusBoundControl(),
      },
    },
  );

  protected readonly busy = computed(() => this.form().submitting() || this.clearing());
  protected readonly corrected = computed(() => (this.current()?.corrected ?? null) !== null);

  protected readonly error = computed(() => {
    const field = this.form.steps();
    if (field.touched() && field.invalid()) {
      return this.i18n.translate('correct.invalid', { max: this.i18n.number(MAX_STEPS) });
    }
    return this.failed() ? this.saveFailedMessage() : null;
  });

  protected cancel(): void {
    this.sheet().close();
  }

  protected async useAutomatic(): Promise<void> {
    this.clearing.set(true);
    await this.#run(() => this.#repository.clearCorrection(this.date()));
    this.clearing.set(false);
  }

  /** Closes the sheet after a successful change and keeps it open, with a message, after a failure. */
  async #run(change: () => Promise<void>): Promise<void> {
    this.failed.set(false);
    try {
      await change();
      this.sheet().close();
    } catch {
      this.failed.set(true);
    }
  }
}
