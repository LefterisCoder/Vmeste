import { TestBed } from '@angular/core/testing';
import { BackendRequest, fakeBackend } from '../../../../testing/fake-backend';
import { Backend } from '../../../core/backend/backend';
import { LocalDate } from '../../../core/dates/local-date';
import { SupabaseTripsRepository } from './supabase-trips-repository';
import { TripDetails } from './trip';

describe('SupabaseTripsRepository', () => {
  const details: TripDetails = {
    name: 'Lviv',
    goalCents: 900_00,
    startsOn: '2027-05-01' as LocalDate,
    endsOn: null,
  };

  beforeEach(() => localStorage.clear());
  afterEach(() => vi.unstubAllGlobals());

  const setup = async (answer: (request: BackendRequest) => { body?: unknown }) => {
    const { provider, requests } = fakeBackend(answer);
    TestBed.configureTestingModule({ providers: [provider] });
    await TestBed.inject(Backend).connect();
    return { repository: TestBed.inject(SupabaseTripsRepository), requests };
  };

  it('keeps the trips on the phone', async () => {
    const { repository } = await setup(() => ({ body: [{ id: 'x', ...details, savings: [] }] }));
    const trips = await repository.load();
    expect(trips).toEqual([{ id: 'x', ...details, savings: [] }]);
    expect(repository.saved()).toEqual(trips);
  });

  it('sends trips and savings, and tells the pages', async () => {
    const { repository, requests } = await setup(() => ({ body: [{ id: 'x' }] }));
    const listener = vi.fn();
    const stop = repository.onChange(listener);
    await repository.add(details);
    await repository.update('x', details);
    // The database fills in the person.
    await repository.putAside('x', 20_00);
    await repository.removeSavings(['s']);
    const row = { name: 'Lviv', goal_cents: 900_00, starts_on: '2027-05-01', ends_on: null };
    expect(requests[0].body).toEqual({ id: expect.any(String), ...row });
    expect(requests[1].body).toEqual(row);
    expect(requests[2].body).toEqual({ id: expect.any(String), trip_id: 'x', cents: 20_00 });
    expect(listener).toHaveBeenCalledTimes(4);
    stop();
    await repository.delete('x');
    expect(listener).toHaveBeenCalledTimes(4);
  });

  it('fails when the trip is gone', async () => {
    const { repository } = await setup(() => ({ body: [] }));
    await expect(repository.update('x', details)).rejects.toThrow('no longer exists');
  });
});
