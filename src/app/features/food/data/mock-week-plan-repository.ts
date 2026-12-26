import { inject, Service } from '@angular/core';
import { addDays, LocalDate } from '../../../core/dates/local-date';
import { Today } from '../../../core/dates/today';
import { Listeners } from '../../../core/listeners/listeners';
import { mockLatency } from '../../../core/mock/mock-support';
import { PlannedMeal } from './planned-meal';
import type { WeekPlanRepository } from './week-plan-repository';

/** Keeps the plan in memory. Changes are lost when the page is reloaded. */
@Service()
export class MockWeekPlanRepository implements WeekPlanRepository {
  readonly #today = inject(Today).date;
  readonly #listeners = new Listeners();
  readonly #ready = mockLatency();
  #meals: readonly PlannedMeal[] = [
    // The sample supermarket list has its ingredients.
    { date: this.#today(), recipeId: 'spetzofai', added: true },
    { date: addDays(this.#today(), 1), recipeId: 'borscht', added: false },
    { date: addDays(this.#today(), 3), recipeId: 'greek-salad', added: false },
  ];

  async load(): Promise<readonly PlannedMeal[]> {
    await this.#ready;
    return this.#meals;
  }

  /** Nothing is kept in the sample version. */
  saved(): undefined {
    return undefined;
  }

  async choose(date: LocalDate, recipeId: string): Promise<void> {
    this.#set([...this.#without(date), { date, recipeId, added: false }]);
  }

  async clear(date: LocalDate): Promise<void> {
    this.#set(this.#without(date));
  }

  async markAdded(dates: readonly LocalDate[]): Promise<readonly PlannedMeal[]> {
    const marked = this.#meals.filter(({ date, added }) => !added && dates.includes(date));
    this.#set(this.#meals.map((meal) => (marked.includes(meal) ? { ...meal, added: true } : meal)));
    return marked;
  }

  onChange(listener: () => void): () => void {
    return this.#listeners.add(listener);
  }

  #without(date: LocalDate): readonly PlannedMeal[] {
    return this.#meals.filter((meal) => meal.date !== date);
  }

  #set(meals: readonly PlannedMeal[]): void {
    this.#meals = meals;
    this.#listeners.notify();
  }
}
