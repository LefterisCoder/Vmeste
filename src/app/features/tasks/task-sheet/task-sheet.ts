import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { form, FormField, FormRoot, maxLength, validate } from '@angular/forms/signals';
import { addDays, LocalDate } from '../../../core/dates/local-date';
import { Today } from '../../../core/dates/today';
import { I18n } from '../../../core/i18n/i18n';
import { People } from '../../../core/people/people';
import { BottomSheet } from '../../../shared/bottom-sheet/bottom-sheet';
import { saveFailedMessage } from '../../../shared/connectivity/save-failed-message';
import { Task, TaskDetails, TaskPerson } from '../data/task';
import { TASKS_REPOSITORY } from '../data/tasks-repository';
import { Haptic } from '../../../shared/haptics/haptic';
import { Toasts } from '../../../shared/toast/toasts';

type DayChoice = 'none' | 'today' | 'tomorrow' | 'other';

interface TaskForm {
  readonly title: string;
  readonly person: TaskPerson;
  readonly choice: DayChoice;
  /** Only for the choice "other". */
  readonly day: string;
  readonly remindAt: string;
  readonly repeatHourly: boolean;
}

const MAX_TITLE_LENGTH = 120;

/** Adds a task, or edits the one it is given. */
@Component({
  selector: 'app-task-sheet',
  imports: [Haptic, BottomSheet, FormField, FormRoot],
  templateUrl: './task-sheet.html',
  styleUrl: './task-sheet.scss',
})
export class TaskSheet {
  readonly #repository = inject(TASKS_REPOSITORY);
  readonly #people = inject(People);
  readonly #today = inject(Today).date;
  private readonly sheet = viewChild.required(BottomSheet);
  readonly #toasts = inject(Toasts);
  protected readonly i18n = inject(I18n);
  protected readonly saveFailedMessage = saveFailedMessage();

  /** The task to edit. Without one, the sheet adds a new task. */
  readonly task = input<Task>();
  readonly removed = output();
  readonly closed = output();

  protected readonly saveFailed = signal(false);
  protected readonly heading = computed(() => {
    const task = this.task();
    return task
      ? this.i18n.translate('tasks.edit', { task: task.title })
      : this.i18n.translate('tasks.add');
  });

  readonly #model = linkedSignal<TaskForm>(() => {
    const {
      title = '',
      person = 'both',
      day = null,
      remindAt = null,
      repeatHourly = false,
    } = this.task() ?? {};
    const choice = this.#choiceOf(day);
    return {
      title,
      person,
      choice,
      day: choice === 'other' ? (day ?? '') : '',
      remindAt: remindAt ?? '',
      repeatHourly,
    };
  });
  protected readonly form = form(
    this.#model,
    (path) => {
      validate(path.title, ({ value }) => (value().trim() ? undefined : { kind: 'required' }));
      maxLength(path.title, MAX_TITLE_LENGTH);
      validate(path.day, ({ value, valueOf }) =>
        valueOf(path.choice) === 'other' && !value() ? { kind: 'required' } : undefined,
      );
      // Nobody can be reminded in the past. An old reminder may stay as it was.
      validate(path.remindAt, () => {
        const { day, remindAt } = this.#details(this.#model());
        if (day && !remindAt && this.#model().repeatHourly) {
          return { kind: 'required' };
        }
        const task = this.task();
        const same = task?.day === day && task.remindAt === remindAt;
        return day && remindAt && !same && Date.parse(`${day}T${remindAt}`) <= Date.now()
          ? { kind: 'past' }
          : undefined;
      });
    },
    {
      submission: {
        action: async (field) => {
          await this.#save(this.#details(field().value()));
          return undefined;
        },
        onInvalid: (field) =>
          [field.title(), field.day(), field.remindAt()]
            .find((control) => control.invalid())
            ?.focusBoundControl(),
      },
    },
  );

  protected readonly persons = computed(() => [
    { id: 'both' as const, name: this.i18n.translate('wishlist.bothOfYou') },
    ...this.#people.profiles().map(({ id, displayName }) => ({ id, name: displayName })),
  ]);
  protected readonly choices = computed(() => [
    { id: 'none' as const, name: this.i18n.translate('tasks.anyDay') },
    { id: 'today' as const, name: this.i18n.translate('day.today') },
    { id: 'tomorrow' as const, name: this.i18n.translate('day.tomorrow') },
    { id: 'other' as const, name: this.i18n.translate('tasks.otherDay') },
  ]);

  protected cancel(): void {
    this.sheet().close();
  }

  protected remove(): void {
    this.sheet().close();
    this.removed.emit();
  }

  async #save(details: TaskDetails): Promise<void> {
    const task = this.task();
    this.saveFailed.set(false);
    try {
      await (task ? this.#repository.update(task.id, details) : this.#repository.add(details));
    } catch {
      this.saveFailed.set(true);
      return;
    }
    this.sheet().close();
    if (!task) {
      this.#toasts.show(this.i18n.translate('common.added', { name: details.title }));
    }
  }

  #details({ title, person, choice, day, remindAt, repeatHourly }: TaskForm): TaskDetails {
    const days: Readonly<Record<DayChoice, LocalDate | null>> = {
      none: null,
      today: this.#today(),
      tomorrow: addDays(this.#today(), 1),
      other: day ? (day as LocalDate) : null,
    };
    const chosen = days[choice];
    // Some browsers add seconds.
    const time = chosen && remindAt ? remindAt.slice(0, 5) : null;
    return {
      title: title.trim(),
      person,
      day: chosen,
      remindAt: time,
      repeatHourly: time !== null && repeatHourly,
    };
  }

  #choiceOf(day: LocalDate | null): DayChoice {
    switch (day) {
      case null:
        return 'none';
      case this.#today():
        return 'today';
      case addDays(this.#today(), 1):
        return 'tomorrow';
      default:
        return 'other';
    }
  }
}
