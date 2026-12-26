import { TestBed } from '@angular/core/testing';
import { BackendRequest, fakeBackend } from '../../../../testing/fake-backend';
import { Backend } from '../../../core/backend/backend';
import { LocalDate } from '../../../core/dates/local-date';
import { SupabaseDinnerVotesRepository } from './supabase-dinner-votes-repository';

const MONDAY = '2026-12-28' as LocalDate;
const TUESDAY = '2026-12-29' as LocalDate;

describe('SupabaseDinnerVotesRepository', () => {
  afterEach(() => vi.unstubAllGlobals());

  const setup = async (answer: (request: BackendRequest) => { body?: unknown }) => {
    localStorage.clear();
    const { provider, requests } = fakeBackend(answer);
    TestBed.configureTestingModule({ providers: [provider] });
    await TestBed.inject(Backend).connect();
    return { repository: TestBed.inject(SupabaseDinnerVotesRepository), requests };
  };

  it('keeps the votes of a day, and never shows them on another', async () => {
    const votes = [{ date: MONDAY, person: 'b', recipeId: 'borscht', wanted: true }];
    const { repository, requests } = await setup(() => ({ body: votes }));
    expect(await repository.load(MONDAY)).toEqual(votes);
    expect(requests[0].path).toContain('date=eq.2026-12-28');
    expect(repository.saved(MONDAY)).toEqual(votes);
    expect(repository.saved(TUESDAY)).toBeUndefined();
  });

  it('leaves who votes to the database, and takes back only its own vote', async () => {
    const { repository, requests } = await setup(() => ({}));
    const listener = vi.fn();
    repository.onChange(listener);
    await repository.vote(MONDAY, 'borscht', true);
    await repository.takeBack(MONDAY, 'borscht');
    expect(requests).toMatchObject([
      { method: 'POST', path: 'dinner_votes?on_conflict=date,person,recipe_id' },
      {
        method: 'DELETE',
        path: 'dinner_votes?date=eq.2026-12-28&person=eq.a&recipe_id=eq.borscht',
      },
    ]);
    expect(requests[0].body).toEqual({ date: MONDAY, recipe_id: 'borscht', wanted: true });
    expect(listener).toHaveBeenCalledTimes(2);
  });
});
