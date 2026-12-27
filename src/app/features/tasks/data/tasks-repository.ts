import { inject, InjectionToken } from '@angular/core';
import { Backend } from '../../../core/backend/backend';
import { MockTasksRepository } from './mock-tasks-repository';
import { SupabaseTasksRepository } from './supabase-tasks-repository';
import { Task, TaskDetails } from './task';

/** One list for both phones. Changing it needs a connection. */
export interface TasksRepository {
  /** In the order they were added. */
  load(): Promise<readonly Task[]>;
  /** What this phone kept from the last load, to show straight away and without a signal. */
  saved(): readonly Task[] | undefined;
  add(task: TaskDetails): Promise<void>;
  /** Fails when the task no longer exists. */
  update(id: string, task: TaskDetails): Promise<void>;
  setDone(id: string, done: boolean): Promise<void>;
  /** Also succeeds when the other phone has already removed them. */
  remove(ids: readonly string[]): Promise<void>;
  /** Calls `listener` after any change, from either phone. Returns a function that stops it. */
  onChange(listener: () => void): () => void;
}

/** Sample data without a backend. */
export const TASKS_REPOSITORY = new InjectionToken<TasksRepository>('TasksRepository', {
  factory: () =>
    inject(Backend).enabled ? inject(SupabaseTasksRepository) : inject(MockTasksRepository),
});
