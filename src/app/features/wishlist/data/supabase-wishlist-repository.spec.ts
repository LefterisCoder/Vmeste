import { TestBed } from '@angular/core/testing';
import { BackendRequest, fakeBackend } from '../../../../testing/fake-backend';
import { Backend } from '../../../core/backend/backend';
import { SupabaseWishlistRepository } from './supabase-wishlist-repository';

describe('SupabaseWishlistRepository', () => {
  afterEach(() => vi.unstubAllGlobals());

  const setup = async (answer: (request: BackendRequest) => { body?: unknown }) => {
    const { provider, requests } = fakeBackend(answer);
    TestBed.configureTestingModule({ providers: [provider] });
    await TestBed.inject(Backend).connect();
    return { repository: TestBed.inject(SupabaseWishlistRepository), requests };
  };

  it('sends only what was edited', async () => {
    const { repository, requests } = await setup(() => ({ body: [{ id: 'x' }] }));
    const listener = vi.fn();
    repository.onChange(listener);

    await repository.update('x', { priceCents: null });
    await repository.update('x', { name: 'Lamp' });
    expect(requests.map(({ body }) => body)).toEqual([{ price_cents: null }, { name: 'Lamp' }]);
    expect(requests[0].path).toBe('wishes?id=eq.x&select=id');
    expect(listener).toHaveBeenCalledTimes(2);
  });

  it('fails when the wish is gone', async () => {
    const { repository } = await setup(() => ({ body: [] }));
    await expect(repository.update('x', { name: 'Lamp' })).rejects.toThrow('no longer exists');
  });

  it('leaves who added it to the database', async () => {
    const { repository, requests } = await setup(() => ({}));
    await repository.add({ name: 'Lamp', priceCents: 35_00, note: '', owner: 'b', surprise: true });
    expect(requests[0].body).toEqual({
      id: expect.stringMatching(/^[\da-f-]{36}$/) as string,
      name: 'Lamp',
      price_cents: 35_00,
      note: '',
      owner: 'b',
      surprise: true,
    });
  });
});
