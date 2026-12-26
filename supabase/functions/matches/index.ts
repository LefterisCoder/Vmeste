// Arsenal's matches:
//   GET   answers with the public key that a browser needs to turn reminders on.
//   POST  loads the matches and sends the reminders that are due. Only the schedule in the
//         database can do that. The rules are in `claim_reminders`, where they are tested.
import { FEED, readFeed } from './read-feed.ts';
import { notificationFor, type Reminder } from './reminder-text.ts';
import { createPushKeys, type PushKeys, pushRequest } from './web-push.ts';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers':
    'authorization, apikey, content-type, x-client-info, x-supabase-api-version',
  'Access-Control-Allow-Methods': 'GET',
  'Access-Control-Max-Age': '86400',
};

/** The push services want to know who sends. */
const SENDER = 'https://vmeste-pink.vercel.app';
const TIMEOUT_MS = 10_000;
const LONGEST_WAIT_SECONDS = 12 * 60 * 60;

Deno.serve(async (request) => {
  try {
    switch (request.method) {
      case 'OPTIONS':
        return new Response(null, { status: 204, headers: CORS });
      case 'GET':
        return answer(200, { publicKey: (await pushKeys()).publicKey });
      case 'POST': {
        const secret = request.headers.get('X-Schedule-Secret') ?? '';
        if (!secret || !(await callDatabase<boolean>('is_matches_schedule', { secret }))) {
          return answer(403, { message: 'Only for the schedule' });
        }
        return answer(200, { matches: await updateMatches(), ...(await sendReminders()) });
      }
      default:
        return answer(405, { message: 'Use GET' });
    }
  } catch (error) {
    console.error(error);
    return answer(500, { message: 'Something went wrong' });
  }
});

/** When it fails, the reminders still go out for the matches that are known. */
async function updateMatches(): Promise<number | null> {
  try {
    const key = Deno.env.get('FOOTBALL_DATA_KEY');
    if (!key) {
      throw new Error('The secret FOOTBALL_DATA_KEY is missing');
    }
    const response = await fetch(FEED, {
      headers: { 'X-Auth-Token': key },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) {
      throw new Error(`The feed answered ${response.status}`);
    }
    return await callDatabase<number>('save_matches', { feed: readFeed(await response.json()) });
  } catch (error) {
    console.error('Could not update the matches:', error);
    return null;
  }
}

async function sendReminders(): Promise<{ sent: number; failed: number }> {
  const reminders = await callDatabase<readonly Reminder[]>('claim_reminders', {});
  if (reminders.length === 0) {
    return { sent: 0, failed: 0 };
  }
  const keys = await pushKeys();
  const results = await Promise.all(reminders.map((reminder) => send(reminder, keys)));
  const sent = results.filter(Boolean).length;
  return { sent, failed: results.length - sent };
}

async function send(reminder: Reminder, keys: PushKeys): Promise<boolean> {
  let status = 0;
  try {
    const untilKickoff = Math.ceil((Date.parse(reminder.kickoff) - Date.now()) / 1000);
    const request = await pushRequest(reminder, JSON.stringify(notificationFor(reminder)), {
      keys,
      subject: SENDER,
      seconds: Math.max(0, Math.min(untilKickoff, LONGEST_WAIT_SECONDS)),
      topic: `match-${reminder.match_id}`.slice(0, 32),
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
    await callRest(`push_subscriptions?endpoint=eq.${encodeURIComponent(reminder.endpoint)}`, {
      method: 'DELETE',
    });
  } else {
    console.error('A push service answered', status);
    const { match_id, endpoint, days_before, kickoff } = reminder;
    await callDatabase('return_reminder', { match_id, endpoint, days_before, kickoff });
  }
  return false;
}

/** Makes the keys the first time. They have to stay the same, or every phone must start again. */
async function pushKeys(): Promise<PushKeys> {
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

async function callDatabase<T>(name: string, parameters: object): Promise<T> {
  const response = await callRest(`rpc/${name}`, {
    method: 'POST',
    body: JSON.stringify(parameters),
  });
  const body = await response.text();
  return (body ? JSON.parse(body) : null) as T;
}

/** The secret key skips the security rules. Supabase provides it, and it never leaves the server. */
async function callRest(path: string, init: RequestInit): Promise<Response> {
  const keys = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') ?? '{}') as { default?: string };
  const response = await fetch(`${Deno.env.get('SUPABASE_URL')}/rest/v1/${path}`, {
    ...init,
    headers: { apikey: keys.default ?? '', 'Content-Type': 'application/json' },
  });
  if (!response.ok) {
    throw new Error(`${path.split('?')[0]} answered ${response.status}: ${await response.text()}`);
  }
  return response;
}

function answer(status: number, body: object): Response {
  return Response.json(body, { status, headers: CORS });
}
