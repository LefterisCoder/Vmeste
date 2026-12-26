import { inject, Service } from '@angular/core';
import { Backend } from '../../../core/backend/backend';
import { LiveUpdates } from '../../../core/backend/live-updates';
import { LocalDate } from '../../../core/dates/local-date';
import { Today } from '../../../core/dates/today';
import { SavedData } from '../../../core/offline/saved-data';
import { PlannedMeal } from './planned-meal';
import type { WeekPlanRepository } from './week-plan-repository';

const COLUMNS = 'date, recipeId:recipe_id, added';

@Service()
export class SupabaseWeekPlanRepository implements WeekPlanRepository {
  readonly #backend = inject(Backend);
  readonly #saved = inject(SavedData);
  readonly #live = inject(LiveUpdates);
  readonly #today = inject(Today).date;

  async load(): Promise<readonly PlannedMeal[]> {
    const { data } = await this.#backend.client
      .from('planned_meals')
      .select(COLUMNS)
      .gte('date', this.#today())
      .order('date')
      .overrideTypes<{ date: LocalDate }[]>()
      .throwOnError();
    this.#saved.write('planned-meals', data);
    return data;
  }

  saved(): readonly PlannedMeal[] | undefined {
    return this.#saved.read('planned-meals');
  }

  async choose(date: LocalDate, recipeId: string): Promise<void> {
    await this.#backend.client
      .from('planned_meals')
      .upsert({ date, recipe_id: recipeId, added: false })
      .throwOnError();
    this.#live.changed('planned_meals');
  }

  async clear(date: LocalDate): Promise<void> {
    await this.#backend.client.from('planned_meals').delete().eq('date', date).throwOnError();
    this.#live.changed('planned_meals');
  }

  async markAdded(dates: readonly LocalDate[]): Promise<readonly PlannedMeal[]> {
    const { data } = await this.#backend.client
      .from('planned_meals')
      .update({ added: true })
      .in('date', dates)
      .eq('added', false)
      .select(COLUMNS)
      .overrideTypes<{ date: LocalDate }[]>()
      .throwOnError();
    this.#live.changed('planned_meals');
    return data;
  }

  onChange(listener: () => void): () => void {
    return this.#live.listen('planned_meals', listener);
  }
}
