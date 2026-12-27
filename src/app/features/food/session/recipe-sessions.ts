import { Service, signal } from '@angular/core';
import type { LocalizedText } from '../../../core/i18n/language';
import type { Ingredient } from '../data/recipe';
import { TimerState } from './timer-state';

/** What this phone remembers while someone prepares or cooks a recipe. */
export interface RecipeSession {
  readonly servings: number;
  /** The name of the recipe, for the alarm. Known once a timer was started. */
  readonly dish?: LocalizedText;
  /** Ids of the ingredients that are at home. Null until something is ticked. */
  readonly have: readonly string[] | null;
  /** The cooking step, counted from 0. Null when nobody is cooking. */
  readonly step: number | null;
  readonly timers: Readonly<Record<number, TimerState>>;
  readonly changedAt: number;
}

/** Whether an ingredient is at home: as ticked in the recipe, or else as usual. */
export function hasAtHome(
  { have }: RecipeSession,
  { id, usuallyAtHome }: Pick<Ingredient, 'id' | 'usuallyAtHome'>,
): boolean {
  return have?.includes(id) ?? usuallyAtHome;
}

const STORAGE_KEY = 'vmeste.recipes';
const FORGET_AFTER = 12 * 60 * 60 * 1000;
const NEW_SESSION: RecipeSession = {
  servings: 2,
  have: null,
  step: null,
  timers: {},
  changedAt: 0,
};

/**
 * Keeps ticks, the cooking step and timers when someone looks up an amount, switches apps or
 * iOS closes the app. Forgotten after half a day, when the ticks are no longer true.
 */
@Service()
export class RecipeSessions {
  readonly #sessions = signal(readSaved());
  readonly all = this.#sessions.asReadonly();

  get(recipeId: string): RecipeSession {
    return this.#sessions()[recipeId] ?? NEW_SESSION;
  }

  update(recipeId: string, changes: Partial<Omit<RecipeSession, 'changedAt'>>): void {
    this.#set({
      ...this.#sessions(),
      [recipeId]: { ...this.get(recipeId), ...changes, changedAt: Date.now() },
    });
  }

  finishCooking(recipeId: string): void {
    const { [recipeId]: finished, ...others } = this.#sessions();
    if (finished) {
      this.#set(others);
    }
  }

  #set(sessions: Readonly<Record<string, RecipeSession>>): void {
    this.#sessions.set(sessions);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
    } catch {
      // Storage can be blocked or full. The session then lasts until the app closes.
    }
  }
}

function readSaved(): Readonly<Record<string, RecipeSession>> {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');
    if (!isRecord(saved)) {
      return {};
    }
    return Object.fromEntries(
      Object.entries(saved).filter(
        (entry): entry is [string, RecipeSession] =>
          isSession(entry[1]) && Date.now() - entry[1].changedAt < FORGET_AFTER,
      ),
    );
  } catch {
    return {};
  }
}

function isSession(value: unknown): value is RecipeSession {
  return (
    isRecord(value) &&
    typeof value['servings'] === 'number' &&
    typeof value['changedAt'] === 'number' &&
    (value['step'] === null || typeof value['step'] === 'number') &&
    (value['have'] === null ||
      (Array.isArray(value['have']) && value['have'].every((id) => typeof id === 'string'))) &&
    (value['dish'] === undefined || isRecord(value['dish'])) &&
    isRecord(value['timers']) &&
    Object.values(value['timers']).every(isTimer)
  );
}

function isTimer(value: unknown): value is TimerState {
  return (
    isRecord(value) && (typeof value['endsAt'] === 'number' || typeof value['left'] === 'number')
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
