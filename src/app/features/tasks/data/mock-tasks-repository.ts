import { inject, Service } from '@angular/core';
import { addDays } from '../../../core/dates/local-date';
import { Today } from '../../../core/dates/today';
import { newId } from '../../../core/ids/new-id';
import { Listeners } from '../../../core/listeners/listeners';
import { mockLatency } from '../../../core/mock/mock-support';
import { Task, TaskDetails } from './task';
import type { TasksRepository } from './tasks-repository';

/** Keeps the tasks in memory. Changes are lost when the page is reloaded. */
@Service()
export class MockTasksRepository implements TasksRepository {
  readonly #listeners = new Listeners();
  readonly #ready = mockLatency();
  readonly #today = inject(Today).date();
  #tasks: readonly Task[] = [
    this.#sample('Pay the electricity', {
      day: this.#today,
      remindAt: '18:00',
      repeatHourly: true,
    }),
    this.#sample('Call the plumber', { person: 'a', day: addDays(this.#today, -1) }),
    this.#sample('Take out the recycling', { person: 'b', day: addDays(this.#today, 1) }),
    this.#sample('Fix the lamp in the hall', {}),
    this.#sample('Water the plants', { done: true }),
  ];

  async load(): Promise<readonly Task[]> {
    await this.#ready;
    return this.#tasks;
  }

  /** Nothing is kept in the sample version. */
  saved(): undefined {
    return undefined;
  }

  async add(task: TaskDetails): Promise<void> {
    this.#set([...this.#tasks, { ...task, id: newId(), done: false }]);
  }

  async update(id: string, details: TaskDetails): Promise<void> {
    if (!this.#tasks.some((task) => task.id === id)) {
      throw new Error('This task no longer exists');
    }
    this.#set(this.#tasks.map((task) => (task.id === id ? { ...task, ...details } : task)));
  }

  async setDone(id: string, done: boolean): Promise<void> {
    this.#set(this.#tasks.map((task) => (task.id === id ? { ...task, done } : task)));
  }

  async remove(ids: readonly string[]): Promise<void> {
    this.#set(this.#tasks.filter(({ id }) => !ids.includes(id)));
  }

  onChange(listener: () => void): () => void {
    return this.#listeners.add(listener);
  }

  #sample(title: string, details: Partial<Task>): Task {
    return {
      id: newId(),
      title,
      person: 'both',
      day: null,
      remindAt: null,
      repeatHourly: false,
      done: false,
      ...details,
    };
  }

  #set(tasks: readonly Task[]): void {
    this.#tasks = tasks;
    this.#listeners.notify();
  }
}
