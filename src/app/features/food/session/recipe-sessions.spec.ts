import { TestBed } from '@angular/core/testing';
import { RecipeSessions } from './recipe-sessions';

describe('RecipeSessions', () => {
  beforeEach(() => localStorage.clear());

  /** A new service, like after iOS closed the app. */
  const reopen = () => {
    TestBed.resetTestingModule();
    return TestBed.inject(RecipeSessions);
  };

  it('keeps the step and timers when the app is opened again', () => {
    reopen().update('spetzofai', { step: 2, timers: { 2: { endsAt: 123 } } });
    expect(reopen().get('spetzofai')).toMatchObject({
      servings: 2,
      step: 2,
      timers: { 2: { endsAt: 123 } },
    });
    expect(reopen().get('fasolada').step).toBeNull();
  });

  it('forgets a finished recipe', () => {
    const sessions = reopen();
    sessions.update('spetzofai', { step: 5 });
    sessions.finishCooking('spetzofai');
    expect(reopen().get('spetzofai').step).toBeNull();
  });

  it('forgets old sessions and ignores broken data', () => {
    const old = { servings: 4, have: null, step: 1, timers: {}, changedAt: 0 };
    localStorage.setItem('vmeste.recipes', JSON.stringify({ old, broken: { servings: 'x' } }));
    expect(reopen().get('old').servings).toBe(2);
    expect(reopen().get('broken').servings).toBe(2);
    localStorage.setItem('vmeste.recipes', '{nonsense');
    expect(reopen().get('old').servings).toBe(2);
  });
});
