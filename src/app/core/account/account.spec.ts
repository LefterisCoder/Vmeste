import { TestBed } from '@angular/core/testing';
import { fakeBackend } from '../../../testing/fake-backend';
import { Backend, BackendClient } from '../backend/backend';
import { LiveUpdates } from '../backend/live-updates';
import { SavedData } from '../offline/saved-data';
import { People } from '../people/people';
import { Account } from './account';

const PROFILES = [
  { user_id: 'user-a', person: 'a', display_name: 'Ada' },
  { user_id: 'user-b', person: 'b', display_name: 'Ben' },
];

const session = (id: string) => ({
  access_token: `header.${btoa(JSON.stringify({ sub: id, exp: 4_000_000_000 }))}.signature`,
  refresh_token: 'refresh',
  token_type: 'bearer',
  expires_in: 3600,
  user: { id, aud: 'authenticated', app_metadata: {}, user_metadata: {}, created_at: '' },
});

describe('Account', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  const setup = async (
    options: { signInAs?: string; profiles?: 'fail'; keepStorage?: boolean } = {},
  ) => {
    if (!options.keepStorage) {
      localStorage.clear();
    }
    const { provider, requests } = fakeBackend(({ path }) => {
      if (path.startsWith('token')) {
        return options.signInAs
          ? { body: session(options.signInAs) }
          : { status: 400, body: { code: 'invalid_credentials', message: 'no' } };
      }
      if (path.startsWith('profiles')) {
        return options.profiles === 'fail'
          ? { status: 400, body: { message: 'down' } }
          : { body: options.signInAs === 'stranger' ? [] : PROFILES };
      }
      return { status: 204 };
    });
    const start = vi.fn();
    TestBed.configureTestingModule({
      providers: [provider, { provide: LiveUpdates, useValue: { start } }],
    });
    const account = TestBed.inject(Account);
    await vi.waitFor(() => expect(account.status()).not.toBe('starting'));
    return { account, people: TestBed.inject(People), start, requests };
  };

  it('needs no account for the sample version', async () => {
    const account = TestBed.inject(Account);
    expect(account.required).toBe(false);
    expect(account.status()).toBe('signedIn');
  });

  it('signs in and knows who is who', async () => {
    const { account, people, start } = await setup({ signInAs: 'user-b' });
    expect(account.status()).toBe('signedOut');

    expect(await account.signIn('ben@vmeste.test', 'secret')).toBe('signedIn');
    expect(account.status()).toBe('signedIn');
    expect(people.currentPerson()).toBe('b');
    expect(people.nameOf('a')).toBe('Ada');
    expect(start).toHaveBeenCalledExactlyOnceWith(expect.anything(), 'b');
  });

  it('tells wrong details apart from other failures', async () => {
    const { account } = await setup();
    expect(await account.signIn('ben@vmeste.test', 'wrong')).toBe('wrongDetails');
    expect(account.status()).toBe('signedOut');
  });

  it('tells apart why Face ID did not work', async () => {
    const { account } = await setup();
    const signInWithPasskey = vi.fn();
    vi.spyOn(TestBed.inject(Backend), 'connect').mockResolvedValue({
      auth: { signInWithPasskey },
    } as unknown as BackendClient);
    const answer = (error: object) => signInWithPasskey.mockResolvedValueOnce({ error });

    answer(Object.assign(new Error(), { name: 'NotAllowedError' }));
    expect(await account.signInWithFaceId()).toBe('faceIdCancelled');
    answer(Object.assign(new Error(), { code: 'webauthn_verification_failed' }));
    expect(await account.signInWithFaceId()).toBe('faceIdUnknown');
    answer(new Error('offline'));
    expect(await account.signInWithFaceId()).toBe('failed');
    expect(account.status()).toBe('signedOut');
  });

  it('stays closed for an account without a profile', async () => {
    const { account, start, requests } = await setup({ signInAs: 'stranger' });
    expect(await account.signIn('eve@vmeste.test', 'secret')).toBe('notAMember');
    expect(account.status()).toBe('signedOut');
    expect(start).not.toHaveBeenCalled();
    expect(requests.some(({ path }) => path.startsWith('logout'))).toBe(true);
  });

  it('opens again from the phone when nothing can be reached', async () => {
    const first = await setup({ signInAs: 'user-b' });
    await first.account.signIn('ben@vmeste.test', 'secret');
    TestBed.resetTestingModule();

    const { account, people, start } = await setup({ profiles: 'fail', keepStorage: true });
    expect(account.status()).toBe('signedIn');
    expect(people.currentPerson()).toBe('b');
    expect(people.nameOf('a')).toBe('Ada');
    expect(start).toHaveBeenCalledOnce();
  });

  it('deletes what the phone saved when signing out, but not when that fails', async () => {
    const { account } = await setup({ signInAs: 'user-b' });
    await account.signIn('ben@vmeste.test', 'secret');
    const saved = TestBed.inject(SavedData);
    saved.write('wishes', ['ring']);

    vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false);
    window.dispatchEvent(new Event('offline'));
    await expect(account.signOut()).rejects.toThrow();
    expect(saved.read('wishes')).toEqual(['ring']);

    vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(true);
    window.dispatchEvent(new Event('online'));
    await account.signOut();
    expect(saved.read('wishes')).toBeUndefined();
  });

  it('stays closed when the names cannot be loaded', async () => {
    const { account } = await setup({ signInAs: 'user-a', profiles: 'fail' });
    expect(await account.signIn('ada@vmeste.test', 'secret')).toBe('failed');
    expect(account.status()).toBe('signedOut');
  });
});
