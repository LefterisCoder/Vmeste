import { inject, InjectionToken } from '@angular/core';
import { Backend } from '../../../core/backend/backend';
import { LocalDate } from '../../../core/dates/local-date';
import { DailySteps } from './daily-steps';
import { MockStepsRepository } from './mock-steps-repository';
import { SupabaseStepsRepository } from './supabase-steps-repository';

export interface StepsRepository {
  /** Both people's steps from `from` to `to`, both days included. */
  loadRange(from: LocalDate, to: LocalDate): Promise<readonly DailySteps[]>;
  /** What this phone kept from the last load, to show straight away and without a signal. */
  savedRange(from: LocalDate): readonly DailySteps[] | undefined;
  /** Sets a correction for the signed-in person. Automatic updates must not overwrite it. */
  correct(date: LocalDate, steps: number): Promise<void>;
  /** Removes the correction, so the automatic number shows again. */
  clearCorrection(date: LocalDate): Promise<void>;
  /** Calls `listener` after any change, from either phone. Returns a function that stops it. */
  onChange(listener: () => void): () => void;
}

/** Sample data without a backend. */
export const STEPS_REPOSITORY = new InjectionToken<StepsRepository>('StepsRepository', {
  factory: () =>
    inject(Backend).enabled ? inject(SupabaseStepsRepository) : inject(MockStepsRepository),
});
