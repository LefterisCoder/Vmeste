import { TestBed } from '@angular/core/testing';
import { BackendRequest, fakeBackend } from '../../../../testing/fake-backend';
import { Backend } from '../../../core/backend/backend';
import { LocalDate } from '../../../core/dates/local-date';
import { SupabaseTasksRepository } from './supabase-tasks-repository';
import { TaskDetails } from './task';

describe('SupabaseTasksRepository', () => {
  const details: TaskDetails = {
    title: 'Pay the rent',
    person: 'a',
    day: '2026-12-30' as LocalDate,
    remindAt: '18:00',
    repeatHourly: true,
  };

  beforeEach(() => localStorage.clear());
  afterEach(() => vi.unstubAllGlobals());

  const setup = async (answer: (request: BackendRequest) => { body?: unknown }) => {
    const { provider, requests } = fakeBackend(answer);
    TestBed.configureTestingModule({ providers: [provider] });
    await TestBed.inject(Backend).connect();
    return { repository: TestBed.inject(SupabaseTasksRepository), requests };
  };

  it('loads times without seconds and keeps the list on the phone', async () => {
    const { repository } = await setup(() => ({
      body: [{ id: 'x', done: false, ...details, remindAt: '18:00:00' }],
    }));
    const tasks = await repository.load();
    expect(tasks).toEqual([{ id: 'x', done: false, ...details }]);
    expect(repository.saved()).toEqual(tasks);
  });

  it('sends a task and tells the pages', async () => {
    const { repository, requests } = await setup(() => ({ body: [{ id: 'x' }] }));
    const listener = vi.fn();
    repository.onChange(listener);
    await repository.add(details);
    await repository.update('x', { ...details, day: null, remindAt: null });
    expect(requests[0].body).toEqual({
      id: expect.any(String),
      title: 'Pay the rent',
      person: 'a',
      day: '2026-12-30',
      remind_at: '18:00',
      repeat_hourly: true,
    });
    expect(requests[1].body).toMatchObject({ day: null, remind_at: null });
    expect(listener).toHaveBeenCalledTimes(2);
  });

  it('fails when the task is gone', async () => {
    const { repository } = await setup(() => ({ body: [] }));
    await expect(repository.update('x', details)).rejects.toThrow('no longer exists');
  });
});
