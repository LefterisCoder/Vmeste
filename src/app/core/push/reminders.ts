import { DOCUMENT } from '@angular/common';
import { inject, Service } from '@angular/core';
import { SwPush } from '@angular/service-worker';
import { firstValueFrom, timeout } from 'rxjs';
import { Backend } from '../backend/backend';
import type { Language } from '../i18n/language';
import { Installation } from '../pwa/installation';

export type RemindersSupport = 'ready' | 'needsInstall' | 'unsupported';
export type TurnOnResult = 'on' | 'denied' | 'failed';
export type AlertList = 'shopping' | 'wishlist' | 'tasks';
export type ListAlerts = Readonly<Record<AlertList, boolean>>;

/** A cooking timer that runs on this phone. */
export interface TimerNotice {
  readonly recipeId: string;
  /** The name of the recipe in the language of this phone. */
  readonly dish: string;
  /** Counted from 0. */
  readonly step: number;
  readonly endsAt: number;
}

const TIMEOUT_MS = 2000;

/** Whether this phone gets reminders. The server writes and sends them. */
@Service()
export class Reminders {
  // The service worker does not exist in unit tests that don't need it.
  readonly #push = inject(SwPush, { optional: true });
  readonly #backend = inject(Backend);
  readonly #installation = inject(Installation);
  readonly #window = inject(DOCUMENT).defaultView;
  #serverKey: Promise<string> | undefined;

  /** An iPhone allows notifications only for an app on the Home Screen. */
  support(): RemindersSupport {
    if (this.#installation.possible) {
      return 'needsInstall';
    }
    const works =
      this.#backend.enabled &&
      this.#push?.isEnabled === true &&
      this.#window !== null &&
      'Notification' in this.#window &&
      'PushManager' in this.#window;
    return works ? 'ready' : 'unsupported';
  }

  /** Whether the server knows this phone. Throws when that cannot be checked. */
  async isOn(): Promise<boolean> {
    // An iPhone only asks for permission right after a tap, so there is no time to load it then.
    this.#loadServerKey().catch(() => undefined);
    const subscription = await this.#subscription();
    if (!subscription || this.#window?.Notification.permission !== 'granted') {
      return false;
    }
    const { data } = await this.#backend.client
      .from('push_subscriptions')
      .select('endpoint')
      .eq('endpoint', subscription.endpoint)
      .throwOnError();
    return data.length > 0;
  }

  /** For each list, whether this phone hears what the other person adds. Throws like `isOn()`. */
  async alerts(): Promise<ListAlerts> {
    const subscription = await this.#subscription();
    const { data } = await this.#backend.client
      .from('push_subscriptions')
      .select('shopping, wishlist, tasks')
      .eq('endpoint', subscription?.endpoint ?? '')
      .throwOnError();
    return data[0] ?? { shopping: false, wishlist: false, tasks: false };
  }

  /** Throws when it did not work. */
  async setAlerts(change: Partial<ListAlerts>): Promise<void> {
    const subscription = await this.#subscription();
    const { data } = await this.#backend.client
      .from('push_subscriptions')
      .update(change)
      .eq('endpoint', subscription?.endpoint ?? '')
      .select('endpoint')
      .throwOnError();
    if (data.length === 0) {
      throw new Error('The server does not know this phone');
    }
  }

  /** Replaces the timers that this phone gets a message about. Throws when it did not work. */
  async setTimers(timers: readonly TimerNotice[]): Promise<void> {
    if (!this.#backend.enabled || !(await this.isOn())) {
      return;
    }
    const subscription = await this.#subscription();
    await this.#backend.client
      .rpc('set_cooking_timers', {
        endpoint: subscription?.endpoint ?? '',
        timers: timers.map(({ recipeId, dish, step, endsAt }) => ({
          recipe_id: recipeId,
          dish,
          step,
          // The clock of the phone can be wrong, so the server does not get a time.
          seconds: Math.max(0, (endsAt - Date.now()) / 1000),
        })),
      })
      .throwOnError();
  }

  /** Call it straight from a tap. */
  async turnOn(language: Language): Promise<TurnOnResult> {
    try {
      if (!this.#push || (await this.#window?.Notification.requestPermission()) !== 'granted') {
        return 'denied';
      }
      const serverPublicKey = await this.#loadServerKey();
      // Fails when there is no service worker, which the next line would wait for.
      await this.#subscription();
      const subscription = await this.#push.requestSubscription({ serverPublicKey });
      await this.#save(subscription, language);
      return 'on';
    } catch {
      return 'failed';
    }
  }

  /** Throws when it did not work. */
  async turnOff(): Promise<void> {
    const subscription = await this.#subscription();
    if (!subscription) {
      return;
    }
    await this.#backend.client
      .from('push_subscriptions')
      .delete()
      .eq('endpoint', subscription.endpoint)
      .throwOnError();
    await this.#push?.unsubscribe();
  }

  /** Tells the server about a new language or time zone, or a new address from the browser. */
  async refresh(language: Language): Promise<void> {
    try {
      const subscription = await this.#subscription();
      if (subscription) {
        await this.#save(subscription, language);
      }
    } catch {
      // No signal. The next start tries again.
    }
  }

  /** Throws when the service worker does not start. Angular would wait for it forever. */
  async #subscription(): Promise<PushSubscription | null> {
    return this.#push?.isEnabled
      ? firstValueFrom(this.#push.subscription.pipe(timeout(TIMEOUT_MS)))
      : null;
  }

  async #save(subscription: PushSubscription, language: Language): Promise<void> {
    const { endpoint, keys } = subscription.toJSON();
    await this.#backend.client
      .from('push_subscriptions')
      .upsert({
        endpoint: endpoint ?? '',
        p256dh: keys?.['p256dh'] ?? '',
        auth: keys?.['auth'] ?? '',
        language,
        time_zone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      })
      .throwOnError();
  }

  #loadServerKey(): Promise<string> {
    this.#serverKey ??= this.#fetchServerKey().catch((error: unknown) => {
      this.#serverKey = undefined;
      throw error;
    });
    return this.#serverKey;
  }

  async #fetchServerKey(): Promise<string> {
    const { data, error } = await this.#backend.client.functions.invoke<{ publicKey: string }>(
      'matches',
      { method: 'GET' },
    );
    if (error || !data) {
      throw new Error('The server has no key', { cause: error });
    }
    return data.publicKey;
  }
}
