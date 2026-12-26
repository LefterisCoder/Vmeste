import { inject, InjectionToken } from '@angular/core';
import { Backend } from '../../../core/backend/backend';
import { LocalDate } from '../../../core/dates/local-date';
import { MockWeekPlanRepository } from './mock-week-plan-repository';
import { PlannedMeal } from './planned-meal';
import { SupabaseWeekPlanRepository } from './supabase-week-plan-repository';

/** One recipe per day, shared by both phones. Changing it needs a connection. */
export interface WeekPlanRepository {
  /** The meals from today on, in order. */
  load(): Promise<readonly PlannedMeal[]>;
  /** What this phone kept from the last load. It may start before today. */
  saved(): readonly PlannedMeal[] | undefined;
  /** Plans a recipe for a day, in place of what was there. */
  choose(date: LocalDate, recipeId: string): Promise<void>;
  clear(date: LocalDate): Promise<void>;
  /**
   * Marks the ingredients of these days as added, and returns the meals that were not marked yet.
   * When both people press at once, each meal is returned to only one of them.
   */
  markAdded(dates: readonly LocalDate[]): Promise<readonly PlannedMeal[]>;
  /** Calls `listener` after any change, from either phone. Returns a function that stops it. */
  onChange(listener: () => void): () => void;
}

/** Sample data without a backend. */
export const WEEK_PLAN_REPOSITORY = new InjectionToken<WeekPlanRepository>('WeekPlanRepository', {
  factory: () =>
    inject(Backend).enabled ? inject(SupabaseWeekPlanRepository) : inject(MockWeekPlanRepository),
});
