import { TestBed } from '@angular/core/testing';
import { BackendRequest, fakeBackend } from '../../../../testing/fake-backend';
import { Backend } from '../../../core/backend/backend';
import { LocalDate, toLocalDate } from '../../../core/dates/local-date';
import { SupabaseWeekPlanRepository } from './supabase-week-plan-repository';

const MONDAY = '2026-12-28' as LocalDate;

describe('SupabaseWeekPlanRepository', () => {
  afterEach(() => vi.unstubAllGlobals());

  const setup = async (answer: (request: BackendRequest) => { body?: unknown }) => {
    localStorage.clear();
    const { provider, requests } = fakeBackend(answer);
    TestBed.configureTestingModule({ providers: [provider] });
    await TestBed.inject(Backend).connect();
    return { repository: TestBed.inject(SupabaseWeekPlanRepository), requests };
  };

  it('loads from today on, and keeps it for when there is no signal', async () => {
    const meals = [{ date: MONDAY, recipeId: 'borscht', added: false }];
    const { repository, requests } = await setup(() => ({ body: meals }));
    expect(repository.saved()).toBeUndefined();
    expect(await repository.load()).toEqual(meals);
    expect(requests[0].path).toContain(`date=gte.${toLocalDate(new Date())}`);
    expect(repository.saved()).toEqual(meals);
  });

  it('forgets that ingredients were added when the recipe changes', async () => {
    const { repository, requests } = await setup(() => ({}));
    const listener = vi.fn();
    repository.onChange(listener);
    await repository.choose(MONDAY, 'borscht');
    await repository.clear(MONDAY);
    expect(requests).toMatchObject([
      { method: 'POST', body: { date: MONDAY, recipe_id: 'borscht', added: false } },
      { method: 'DELETE', path: 'planned_meals?date=eq.2026-12-28' },
    ]);
    expect(listener).toHaveBeenCalledTimes(2);
  });

  it('marks only what nobody marked yet', async () => {
    const meals = [{ date: MONDAY, recipeId: 'borscht', added: true }];
    const { repository, requests } = await setup(() => ({ body: meals }));
    expect(await repository.markAdded([MONDAY])).toEqual(meals);
    expect(requests[0]).toMatchObject({ method: 'PATCH', body: { added: true } });
    expect(requests[0].path).toContain('date=in.(2026-12-28)&added=eq.false');
  });
});
