import type { LocalizedText } from '../../../core/i18n/language';
import type { RecipeSession } from '../session/recipe-sessions';

/** Longer ago than this, everyone knows, or nobody is cooking any more. */
const FORGET_AFTER = 60 * 60 * 1000;

export interface RunningTimer {
  readonly recipeId: string;
  readonly dish: LocalizedText | undefined;
  /** Counted from 0. */
  readonly step: number;
  readonly endsAt: number;
}

/** All timers that were started, and not paused or heard. The first one to end comes first. */
export function runningTimers(
  sessions: Readonly<Record<string, RecipeSession>>,
  now: number,
): readonly RunningTimer[] {
  return Object.entries(sessions)
    .flatMap(([recipeId, { dish, timers }]) =>
      Object.entries(timers).flatMap(([step, timer]) =>
        'endsAt' in timer && timer.endsAt > now - FORGET_AFTER
          ? [{ recipeId, dish, step: Number(step), endsAt: timer.endsAt }]
          : [],
      ),
    )
    .sort((a, b) => a.endsAt - b.endsAt);
}
