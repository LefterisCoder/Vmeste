// Arsenal's matches:
//   GET   answers with the public key that a browser needs to turn reminders on.
//   POST  loads the matches and sends the reminders that are due. Only the schedule in the
//         database can do that. The rules are in `claim_reminders`, where they are tested.
import { callDatabase, isSchedule } from '../_shared/database.ts';
import { pushKeys, sendAll } from '../_shared/send-push.ts';
import { FEED, readFeed } from './read-feed.ts';
import { notificationFor, type Reminder } from './reminder-text.ts';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers':
    'authorization, apikey, content-type, x-client-info, x-supabase-api-version',
  'Access-Control-Allow-Methods': 'GET',
  'Access-Control-Max-Age': '86400',
};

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
        if (!(await isSchedule(request))) {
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
  return sendAll(
    reminders.map((reminder) => {
      const { match_id, endpoint, days_before, kickoff } = reminder;
      const untilKickoff = Math.ceil((Date.parse(kickoff) - Date.now()) / 1000);
      return {
        phone: reminder,
        notification: notificationFor(reminder),
        seconds: Math.max(0, Math.min(untilKickoff, LONGEST_WAIT_SECONDS)),
        topic: `match-${match_id}`.slice(0, 32),
        giveBack: () =>
          callDatabase('return_reminder', { match_id, endpoint, days_before, kickoff }),
      };
    }),
  );
}

function answer(status: number, body: object): Response {
  return Response.json(body, { status, headers: CORS });
}
