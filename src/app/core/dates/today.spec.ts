import { TestBed } from '@angular/core/testing';
import { Today } from './today';

describe('Today', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('moves to the next day at midnight while the app is open', () => {
    vi.setSystemTime(new Date(2026, 11, 26, 23, 59, 30));
    const today = TestBed.inject(Today);
    expect(today.date()).toBe('2026-12-26');

    vi.advanceTimersByTime(31_000);
    expect(today.date()).toBe('2026-12-27');
  });

  it('catches up when the app is opened again after a pause', () => {
    vi.setSystemTime(new Date(2026, 11, 26, 12, 0));
    const today = TestBed.inject(Today);

    vi.setSystemTime(new Date(2026, 11, 28, 9, 0));
    document.dispatchEvent(new Event('visibilitychange'));
    expect(today.date()).toBe('2026-12-28');
  });
});
