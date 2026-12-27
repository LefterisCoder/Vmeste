import { inject, Service } from '@angular/core';
import { Backend } from '../../../core/backend/backend';
import { LiveUpdates } from '../../../core/backend/live-updates';
import { LocalDate } from '../../../core/dates/local-date';
import { newId } from '../../../core/ids/new-id';
import { SavedData } from '../../../core/offline/saved-data';
import { Task, TaskDetails, TaskPerson } from './task';
import type { TasksRepository } from './tasks-repository';

@Service()
export class SupabaseTasksRepository implements TasksRepository {
  readonly #backend = inject(Backend);
  readonly #saved = inject(SavedData);
  readonly #live = inject(LiveUpdates);

  async load(): Promise<readonly Task[]> {
    const { data } = await this.#backend.client
      .from('tasks')
      .select('id, title, person, day, remindAt:remind_at, repeatHourly:repeat_hourly, done')
      .order('created_at')
      .order('id')
      .overrideTypes<{ person: TaskPerson; day: LocalDate | null }[]>()
      .throwOnError();
    // The database adds the seconds.
    const tasks = data.map((task) => ({ ...task, remindAt: task.remindAt?.slice(0, 5) ?? null }));
    this.#saved.write('tasks', tasks);
    return tasks;
  }

  saved(): readonly Task[] | undefined {
    return this.#saved.read('tasks');
  }

  async add(task: TaskDetails): Promise<void> {
    await this.#backend.client
      .from('tasks')
      .insert({ id: newId(), ...toRow(task) })
      .throwOnError();
    this.#live.changed('tasks');
  }

  async update(id: string, task: TaskDetails): Promise<void> {
    const { data } = await this.#backend.client
      .from('tasks')
      .update(toRow(task))
      .eq('id', id)
      .select('id')
      .throwOnError();
    if (data.length === 0) {
      throw new Error('This task no longer exists');
    }
    this.#live.changed('tasks');
  }

  async setDone(id: string, done: boolean): Promise<void> {
    await this.#backend.client.from('tasks').update({ done }).eq('id', id).throwOnError();
    this.#live.changed('tasks');
  }

  async remove(ids: readonly string[]): Promise<void> {
    await this.#backend.client.from('tasks').delete().in('id', ids).throwOnError();
    this.#live.changed('tasks');
  }

  onChange(listener: () => void): () => void {
    return this.#live.listen('tasks', listener);
  }
}

function toRow({ title, person, day, remindAt, repeatHourly }: TaskDetails) {
  return { title, person, day, remind_at: remindAt, repeat_hourly: repeatHourly };
}
