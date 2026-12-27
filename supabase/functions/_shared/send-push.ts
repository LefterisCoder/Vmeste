import { callDatabase, callRest } from './database.ts';
import { createPushKeys, type PushKeys, pushRequest, type Subscription } from './web-push.ts';

/** The push services want to know who sends. */
const SENDER = 'https://vmeste-pink.vercel.app';
const TIMEOUT_MS = 10_000;

export interface Push {
  readonly phone: Subscription;
  /** In the shape that the service worker of Angular shows. */
  readonly notification: object;
  /** How long the push service keeps trying when the phone is off. */
  readonly seconds: number;
  /**
   * At most 32 letters, digits, - and _. Never the same twice, and nor is the `tag`: an iPhone does
   * not announce a message that it takes for an update of an earlier one.
   */
  readonly topic: string;
  /** Called when it was not sent but can be tried again. */
  readonly giveBack: () => Promise<unknown>;
}

export async function sendAll(pushes: readonly Push[]): Promise<{ sent: number; failed: number }> {
  if (pushes.length === 0) {
    return { sent: 0, failed: 0 };
  }
  const keys = await pushKeys();
  const results = await Promise.all(pushes.map((push) => send(push, keys)));
  const sent = results.filter(Boolean).length;
  return { sent, failed: results.length - sent };
}

async function send(push: Push, keys: PushKeys): Promise<boolean> {
  let status = 0;
  try {
    const request = await pushRequest(push.phone, JSON.stringify(push.notification), {
      keys,
      subject: SENDER,
      seconds: push.seconds,
      topic: push.topic,
    });
    const response = await fetch(request, {
      // The address was checked when it was saved, so it must not lead anywhere else.
      redirect: 'error',
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    await response.body?.cancel();
    status = response.status;
    if (response.ok) {
      return true;
    }
  } catch (error) {
    console.error('Could not reach a push service:', error);
  }
  if (status === 404 || status === 410) {
    // Reminders were turned off on this phone, or the app was removed.
    await callRest(`push_subscriptions?endpoint=eq.${encodeURIComponent(push.phone.endpoint)}`, {
      method: 'DELETE',
    });
  } else {
    console.error('A push service answered', status);
    await push.giveBack();
  }
  return false;
}

/** Makes the keys the first time. They have to stay the same, or every phone must start again. */
export async function pushKeys(): Promise<PushKeys> {
  let [saved] = await callDatabase<readonly SavedKeys[]>('push_keys', {});
  if (!saved) {
    const { publicKey, privateKey } = await createPushKeys();
    [saved] = await callDatabase<readonly SavedKeys[]>('push_keys', {
      new_public_key: publicKey,
      new_private_key: privateKey,
    });
  }
  if (!saved) {
    throw new Error('The push keys were not saved');
  }
  return { publicKey: saved.public_key, privateKey: saved.private_key };
}

interface SavedKeys {
  readonly public_key: string;
  readonly private_key: string;
}
