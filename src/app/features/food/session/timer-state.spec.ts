import { formatClock, isRunning, timeLeft, toggleTimer } from './timer-state';

describe('timer', () => {
  const minute = 60_000;

  it('starts, pauses, continues and starts again when finished', () => {
    const started = toggleTimer({ left: 6 * minute }, 6 * minute, 0);
    expect(isRunning(started, minute)).toBe(true);
    expect(timeLeft(started, minute)).toBe(5 * minute);

    const paused = toggleTimer(started, 6 * minute, minute);
    expect(timeLeft(paused, 100 * minute)).toBe(5 * minute);

    const continued = toggleTimer(paused, 6 * minute, 10 * minute);
    expect(timeLeft(continued, 12 * minute)).toBe(3 * minute);
    expect(timeLeft(continued, 99 * minute)).toBe(0);
    expect(isRunning(continued, 99 * minute)).toBe(false);

    const again = toggleTimer(continued, 6 * minute, 100 * minute);
    expect(timeLeft(again, 100 * minute)).toBe(6 * minute);
  });

  it('shows 0:00 only when time is up', () => {
    expect(formatClock(25 * minute)).toBe('25:00');
    expect(formatClock(61_001)).toBe('1:02');
    expect(formatClock(1)).toBe('0:01');
    expect(formatClock(0)).toBe('0:00');
  });
});
