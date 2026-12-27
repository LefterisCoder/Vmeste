import {
  Component,
  computed,
  ElementRef,
  inject,
  resource,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Today } from '../../core/dates/today';
import { I18n } from '../../core/i18n/i18n';
import type { TranslationKey } from '../../core/i18n/translations/en';
import { People } from '../../core/people/people';
import { Reminders } from '../../core/push/reminders';
import { saveFailedMessage } from '../../shared/connectivity/save-failed-message';
import { Icon } from '../../shared/icon/icon';
import { liveResource } from '../../shared/live-resource/live-resource';
import { LoadError } from '../../shared/load-error/load-error';
import { OfflineNotice } from '../../shared/offline-notice/offline-notice';
import { PersonMark } from '../../shared/person-mark/person-mark';
import { RemindersSetting } from '../../shared/reminders-setting/reminders-setting';
import { SwipeToRemove } from '../../shared/swipe-to-remove/swipe-to-remove';
import { UndoBar } from '../../shared/undo/undo-bar';
import { undoableRemoval } from '../../shared/undo/undoable-removal';
import { Task } from './data/task';
import { TASKS_REPOSITORY } from './data/tasks-repository';
import { groupTasks, isLate, TaskGroupId, whenToDo } from './group-tasks';
import { TaskSheet } from './task-sheet/task-sheet';
import { pictureForText } from '../../shared/picture/picture-for-text';
import { Picture } from '../../shared/picture/picture';
import { Haptic } from '../../shared/haptics/haptic';

const GROUP_NAMES: Readonly<Record<TaskGroupId, TranslationKey>> = {
  today: 'day.today',
  later: 'tasks.later',
  anyDay: 'tasks.anyDay',
  done: 'tasks.done',
};

/** What has to be done at home, by one of us or by both. */
@Component({
  selector: 'app-tasks-page',
  imports: [
    Haptic,
    Picture,
    Icon,
    LoadError,
    OfflineNotice,
    PersonMark,
    RemindersSetting,
    RouterLink,
    SwipeToRemove,
    TaskSheet,
    UndoBar,
  ],
  templateUrl: './tasks-page.html',
  styleUrl: './tasks-page.scss',
})
export class TasksPage {
  readonly #repository = inject(TASKS_REPOSITORY);
  readonly #people = inject(People);
  readonly #today = inject(Today).date;
  readonly #reminders = inject(Reminders);
  private readonly addButton = viewChild.required<unknown, ElementRef<HTMLButtonElement>>(
    'addButton',
    { read: ElementRef },
  );
  protected readonly i18n = inject(I18n);

  protected readonly tasks = liveResource<readonly Task[], 'list'>({
    key: () => 'list',
    load: () => this.#repository.load(),
    saved: () => this.#repository.saved(),
    onChange: (listener) => this.#repository.onChange(listener),
  });
  protected readonly adding = signal(false);
  /** The task as it was when its sheet opened, so a reload doesn't reset what is being typed. */
  protected readonly editing = signal<Task | null>(null);
  protected readonly saveFailed = signal(false);
  protected readonly saveFailedMessage = saveFailedMessage();
  protected readonly removal = undoableRemoval({
    remove: (ids) => this.#repository.remove(ids),
    failed: () => this.saveFailed.set(true),
  });

  readonly #shown = computed(() =>
    (this.tasks.value() ?? []).filter(({ id }) => !this.removal.hidden().has(id)),
  );
  protected readonly groups = computed(() =>
    groupTasks(this.#shown(), this.#today()).map(({ id, tasks }) => ({
      id,
      name: this.i18n.translate(GROUP_NAMES[id]),
      tasks: tasks.map((task) => {
        const late = isLate(task, this.#today());
        const when = whenToDo(this.i18n, task, this.#today());
        return {
          task,
          late,
          picture: pictureForText(task.title) ?? ('memo' as const),
          when: late && when ? this.i18n.translate('tasks.late', { when }) : when,
          people: task.person === 'both' ? (['a', 'b'] as const) : [task.person],
        };
      }),
    })),
  );
  protected readonly doneIds = computed(() =>
    this.#shown()
      .filter(({ done }) => done)
      .map(({ id }) => id),
  );

  /** Checked once, so that the setting stays when it is turned on here. */
  readonly #reminding = resource({
    loader: async () => this.#reminders.support() === 'ready' && (await this.#reminders.isOn()),
  });
  /** Whether a task would like to remind this person, but this phone stays silent. */
  protected readonly offersReminders = computed(
    () =>
      this.#reminding.hasValue() &&
      !this.#reminding.value() &&
      this.#shown().some(
        ({ done, remindAt, person }) =>
          !done && remindAt && (person === 'both' || person === this.#people.currentPerson()),
      ),
  );

  protected async tick(id: string, checkbox: HTMLInputElement): Promise<void> {
    const done = checkbox.checked;
    this.saveFailed.set(false);
    try {
      await this.#repository.setDone(id, done);
    } catch {
      this.saveFailed.set(true);
      checkbox.checked = !done;
    }
  }

  protected remove({ id, title }: Task): void {
    this.saveFailed.set(false);
    this.removal.start([id], this.i18n.translate('common.removed', { name: title }));
  }

  protected removeDone(): void {
    this.saveFailed.set(false);
    this.removal.start(this.doneIds(), this.i18n.translate('tasks.doneRemoved'));
  }

  /** The row that opened the sheet is gone, so focus needs another place. */
  protected removeEdited(task: Task): void {
    this.remove(task);
    this.addButton().nativeElement.focus();
  }
}
