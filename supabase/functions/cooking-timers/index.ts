// Tells a phone that a cooking timer is over. Only the database can ask for that. It asks up to a
// minute early, so this waits. The rules are in `claim_cooking_timer`, where they are tested.
import { callDatabase, isSchedule } from '../_shared/database.ts';
import { sendAll } from '../_shared/send-push.ts';
import { type EndedTimer, notificationFor, topicFor } from './timer-text.ts';

declare const EdgeRuntime: { waitUntil(work: Promise<unknown>): void };

interface UpcomingTimer {
  readonly endpoint: string;
  readonly recipe_id: string;
  readonly step: number;
  readonly ends_at: string;
  readonly seconds: number;
}

/** An open app rings by itself. In this time it says so, and then there is no message. */
const HEAD_START_SECONDS = 4;
/** Later than this, the food is ready or burnt. */
const LONGEST_WAIT_SECONDS = 15 * 60;

Deno.serve(async (request) => {
  try {
    if (request.method !== 'POST' || !(await isSchedule(request))) {
      return Response.json({ message: 'Only for the schedule' }, { status: 403 });
    }
    const timers = await callDatabase<readonly UpcomingTimer[]>('upcoming_cooking_timers', {});
    // Answers at once, so that the database can send its other requests.
    EdgeRuntime.waitUntil(Promise.all(timers.map(sendWhenOver)));
    return Response.json({ waiting: timers.length });
  } catch (error) {
    console.error(error);
    return Response.json({ message: 'Something went wrong' }, { status: 500 });
  }
});

async function sendWhenOver({ seconds, ...timer }: UpcomingTimer): Promise<void> {
  try {
    await new Promise((resolve) => setTimeout(resolve, (seconds + HEAD_START_SECONDS) * 1000));
    const ended = await callDatabase<readonly EndedTimer[]>('claim_cooking_timer', timer);
    await sendAll(
      ended.map((phone) => ({
        phone,
        notification: notificationFor(phone),
        seconds: LONGEST_WAIT_SECONDS,
        topic: topicFor(phone),
        giveBack: () => callDatabase('return_cooking_timer', { ...timer, dish: phone.dish }),
      })),
    );
  } catch (error) {
    // When it was not claimed yet, the next minute tries again.
    console.error('Could not send a timer:', error);
  }
}
