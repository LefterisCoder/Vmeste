import { TestBed } from '@angular/core/testing';
import { Reminders, type TimerNotice } from '../../../core/push/reminders';
import { TimerNotices } from './timer-notices';

const TIMER: TimerNotice = { recipeId: 'moussaka', dish: 'Moussaka', step: 3, endsAt: 1 };

describe('TimerNotices', () => {
  const setTimers = vi.fn<Reminders['setTimers']>();
  const open = () => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [{ provide: Reminders, useValue: { setTimers } }],
    });
    return TestBed.inject(TimerNotices);
  };
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
    setTimers.mockReset().mockResolvedValue();
  });
  afterEach(() => vi.useRealTimers());

  it('tries again until it worked', async () => {
    setTimers.mockRejectedValueOnce(new Error('No signal'));
    open().set([TIMER]);
    await vi.advanceTimersByTimeAsync(14_000);
    expect(setTimers).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(60_000);
    expect(setTimers).toHaveBeenCalledTimes(2);
  });

  it('sends one after the other, and only the last of several', async () => {
    const answers: (() => void)[] = [];
    setTimers.mockImplementation(() => new Promise((resolve) => answers.push(resolve)));
    const notices = open();
    notices.set([TIMER]);
    notices.set([]);
    notices.set([{ ...TIMER, endsAt: 2 }]);
    await vi.advanceTimersByTimeAsync(0);
    expect(setTimers).toHaveBeenCalledTimes(1);
    answers[0]();
    await vi.advanceTimersByTimeAsync(0);
    expect(setTimers).toHaveBeenCalledTimes(2);
    expect(setTimers).toHaveBeenLastCalledWith([{ ...TIMER, endsAt: 2 }]);
  });

  it('takes a timer back after the app was closed too', async () => {
    open().set([TIMER]);
    await vi.advanceTimersByTimeAsync(0);
    open().set([]);
    await vi.advanceTimersByTimeAsync(0);
    expect(setTimers).toHaveBeenLastCalledWith([]);
    open().set([]);
    await vi.advanceTimersByTimeAsync(0);
    expect(setTimers).toHaveBeenCalledTimes(2);
  });
});
