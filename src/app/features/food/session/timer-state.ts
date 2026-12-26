/** Times are in milliseconds. A running timer stores its end, so it stays right in the background. */
export type TimerState = { readonly endsAt: number } | { readonly left: number };

export function isRunning(timer: TimerState, now: number): boolean {
  return 'endsAt' in timer && timer.endsAt > now;
}

export function timeLeft(timer: TimerState, now: number): number {
  return 'endsAt' in timer ? Math.max(0, timer.endsAt - now) : timer.left;
}

/** Starts or pauses. A finished timer starts again from the full duration. */
export function toggleTimer(timer: TimerState, duration: number, now: number): TimerState {
  const left = timeLeft(timer, now);
  return isRunning(timer, now) ? { left } : { endsAt: now + (left || duration) };
}

/** Minutes and seconds, such as 6:00. Rounds up, so it shows 0:00 only when time is up. */
export function formatClock(milliseconds: number): string {
  const seconds = Math.ceil(milliseconds / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}
