import { addDays, LocalDate } from '../../core/dates/local-date';
import { I18n } from '../../core/i18n/i18n';
import { Task } from './data/task';

export type TaskGroupId = 'today' | 'later' | 'anyDay' | 'done';

export interface TaskGroup {
  readonly id: TaskGroupId;
  readonly tasks: readonly Task[];
}

/** The most urgent first. What was forgotten on an earlier day belongs to today. */
export function groupTasks(tasks: readonly Task[], today: LocalDate): readonly TaskGroup[] {
  const open = tasks.filter(({ done }) => !done).sort(byMoment);
  const groups: readonly TaskGroup[] = [
    { id: 'today', tasks: open.filter(({ day }) => day !== null && day <= today) },
    { id: 'later', tasks: open.filter(({ day }) => day !== null && day > today) },
    { id: 'anyDay', tasks: open.filter(({ day }) => day === null) },
    { id: 'done', tasks: tasks.filter(({ done }) => done) },
  ];
  return groups.filter((group) => group.tasks.length > 0);
}

export function isLate({ day, done }: Task, today: LocalDate): boolean {
  return !done && day !== null && day < today;
}

/** When to do it, such as "Tomorrow · 18:00", or null when any day is fine. */
export function whenToDo(
  i18n: I18n,
  { day, remindAt, repeatHourly }: Task,
  today: LocalDate,
): string | null {
  const time =
    remindAt && repeatHourly ? i18n.translate('tasks.hourlyFrom', { time: remindAt }) : remindAt;
  return day && [dayName(i18n, day, today), time].filter(Boolean).join(' · ');
}

function dayName(i18n: I18n, day: LocalDate, today: LocalDate): string {
  if (day === today) {
    return i18n.translate('day.today');
  }
  if (day === addDays(today, 1)) {
    return i18n.translate('day.tomorrow');
  }
  const date = i18n.dayAndMonth(`${day}T12:00`);
  return day > today && day < addDays(today, 7) ? `${i18n.weekdayLong(day)}, ${date}` : date;
}

/** Without a time comes after the ones with a time on that day. */
function byMoment(first: Task, second: Task): number {
  // Not in the order of a language, which puts signs before digits.
  return moment(first) < moment(second) ? -1 : moment(first) > moment(second) ? 1 : 0;
}

function moment({ day, remindAt }: Task): string {
  return `${day ?? '~'} ${remindAt ?? '~'}`;
}
