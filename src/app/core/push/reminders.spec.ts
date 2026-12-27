import { TestBed } from '@angular/core/testing';
import { SwPush } from '@angular/service-worker';
import { BehaviorSubject, NEVER } from 'rxjs';
import { BackendRequest, fakeBackend } from '../../../testing/fake-backend';
import { Backend } from '../backend/backend';
import { Reminders } from './reminders';

const ENDPOINT = 'https://web.push.apple.com/phone';
const SUBSCRIPTION = {
  endpoint: ENDPOINT,
  toJSON: () => ({ endpoint: ENDPOINT, keys: { p256dh: 'p', auth: 'a' } }),
} as unknown as PushSubscription;

describe('Reminders', () => {
  afterEach(() => vi.unstubAllGlobals());

  const setup = async (
    options: { subscribed?: boolean; permission?: NotificationPermission; saved?: boolean } = {},
  ) => {
    const { permission = 'granted' } = options;
    vi.stubGlobal('PushManager', class {});
    vi.stubGlobal('Notification', { permission, requestPermission: async () => permission });
    const { provider, requests } = fakeBackend(({ method, path }: BackendRequest) => {
      if (path.includes('/functions/')) {
        return { body: { publicKey: 'server-key' } };
      }
      return {
        body:
          method !== 'POST' && options.saved
            ? [{ endpoint: ENDPOINT, shopping: true, wishlist: false, tasks: true }]
            : [],
      };
    });
    const subscription = new BehaviorSubject(options.subscribed ? SUBSCRIPTION : null);
    const push = {
      isEnabled: true,
      subscription,
      requestSubscription: vi.fn(async () => SUBSCRIPTION),
      unsubscribe: vi.fn(async () => undefined),
    };
    TestBed.configureTestingModule({
      providers: [provider, { provide: SwPush, useValue: push }],
    });
    await TestBed.inject(Backend).connect();
    const saves = () => requests.filter(({ method }) => method === 'POST');
    return { reminders: TestBed.inject(Reminders), push, requests, saves };
  };

  it('tells the server where to send reminders, and how', async () => {
    const { reminders, push, saves } = await setup();
    expect(reminders.support()).toBe('ready');
    expect(await reminders.isOn()).toBe(false);
    expect(await reminders.turnOn('el')).toBe('on');
    expect(push.requestSubscription).toHaveBeenCalledWith({ serverPublicKey: 'server-key' });
    expect(saves()).toMatchObject([
      {
        path: 'push_subscriptions',
        body: {
          endpoint: ENDPOINT,
          p256dh: 'p',
          auth: 'a',
          language: 'el',
          time_zone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        },
      },
    ]);
  });

  it('says when notifications are blocked', async () => {
    const { reminders, push } = await setup({ permission: 'denied' });
    expect(await reminders.turnOn('el')).toBe('denied');
    expect(push.requestSubscription).not.toHaveBeenCalled();
  });

  it('tells the server how long a timer still takes', async () => {
    vi.spyOn(Date, 'now').mockReturnValue(1_000_000);
    const timer = { recipeId: 'moussaka', dish: 'Moussaka', step: 3, endsAt: 1_090_000 };
    const known = await setup({ subscribed: true, saved: true });
    await known.reminders.setTimers([timer]);
    expect(known.requests.at(-1)).toMatchObject({
      path: 'rpc/set_cooking_timers',
      body: {
        endpoint: ENDPOINT,
        timers: [{ recipe_id: 'moussaka', dish: 'Moussaka', step: 3, seconds: 90 }],
      },
    });
    vi.restoreAllMocks();
    TestBed.resetTestingModule();
    const unknown = await setup({ subscribed: true });
    await unknown.reminders.setTimers([timer]);
    expect(unknown.requests.some(({ path }) => path.includes('rpc'))).toBe(false);
  });

  it('is on only when the server knows the phone', async () => {
    expect(await (await setup({ subscribed: true, saved: true })).reminders.isOn()).toBe(true);
    TestBed.resetTestingModule();
    expect(await (await setup({ subscribed: true })).reminders.isOn()).toBe(false);
  });

  it('turns off in both places', async () => {
    const { reminders, push, requests } = await setup({ subscribed: true });
    await reminders.turnOff();
    expect(requests).toMatchObject([
      { method: 'DELETE', path: `push_subscriptions?endpoint=eq.${ENDPOINT}` },
    ]);
    expect(push.unsubscribe).toHaveBeenCalledOnce();
  });

  it('passes on a new language, but only for a phone with reminders', async () => {
    const on = await setup({ subscribed: true });
    await on.reminders.refresh('ru');
    expect(on.saves()).toMatchObject([{ body: { language: 'ru' } }]);
    TestBed.resetTestingModule();
    const off = await setup();
    await off.reminders.refresh('ru');
    expect(off.requests).toEqual([]);
  });

  it('turns the news about one list off by itself', async () => {
    const { reminders, requests } = await setup({ subscribed: true, saved: true });
    expect(await reminders.alerts()).toMatchObject({ shopping: true, wishlist: false });
    await reminders.setAlerts({ shopping: false });
    expect(requests.at(-1)).toMatchObject({ method: 'PATCH', body: { shopping: false } });
    TestBed.resetTestingModule();
    const unknown = await setup({ subscribed: true });
    await expect(unknown.reminders.setAlerts({ wishlist: true })).rejects.toThrow();
  });

  it('does not wait forever for a service worker that never starts', async () => {
    const { reminders, push } = await setup();
    Object.assign(push, { subscription: NEVER });
    vi.useFakeTimers();
    try {
      const off = expect(reminders.turnOff()).rejects.toThrow();
      const on = expect(reminders.turnOn('en')).resolves.toBe('failed');
      await vi.advanceTimersByTimeAsync(5000);
      await Promise.all([off, on]);
    } finally {
      vi.useRealTimers();
    }
  });
});
