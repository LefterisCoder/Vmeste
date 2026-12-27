import { LocalDate } from '../../../core/dates/local-date';
import { PersonId } from '../../../core/people/people';

export type TaskPerson = PersonId | 'both';

/** Something to do at home. */
export interface Task {
  readonly id: string;
  readonly title: string;
  /** Who does it, and so who is reminded. */
  readonly person: TaskPerson;
  readonly day: LocalDate | null;
  /** Such as "18:00", on `day`. Each phone reminds at that time where it is. */
  readonly remindAt: string | null;
  /** Reminds again every hour after `remindAt`, until it is done or `day` is over. */
  readonly repeatHourly: boolean;
  readonly done: boolean;
}

export type TaskDetails = Omit<Task, 'id' | 'done'>;
