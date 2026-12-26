import { TestBed } from '@angular/core/testing';
import { Today } from '../../../core/dates/today';
import { effectiveSteps } from './daily-steps';
import { MockStepsRepository } from './mock-steps-repository';

describe('MockStepsRepository', () => {
  it('keeps the automatic number behind a correction and gives it back when cleared', async () => {
    const repository = TestBed.inject(MockStepsRepository);
    const today = TestBed.inject(Today).date();
    const mine = async () =>
      (await repository.loadRange(today, today)).find(({ person }) => person === 'a');
    const changed = vi.fn();
    const stop = repository.onChange(changed);

    await repository.correct(today, 7500);
    expect(await mine()).toMatchObject({ automatic: 6800, corrected: 7500 });
    expect(effectiveSteps(await mine())).toBe(7500);

    await repository.clearCorrection(today);
    expect(effectiveSteps(await mine())).toBe(6800);
    expect(changed).toHaveBeenCalledTimes(2);

    stop();
    await repository.correct(today, 1);
    expect(changed).toHaveBeenCalledTimes(2);
  });

  it('treats a correction to zero as a real number', () => {
    const entry = { person: 'a', automatic: 500, corrected: 0, updatedAt: null } as const;
    expect(effectiveSteps({ ...entry, date: TestBed.inject(Today).date() })).toBe(0);
    expect(effectiveSteps(undefined)).toBeNull();
  });
});
