// Tells people what the other one added to the shopping list. Only the schedule in the database
// can ask for that. The rules are in `claim_new_items`, where they are tested.
import { callDatabase, isSchedule } from '../_shared/database.ts';
import { sendAll } from '../_shared/send-push.ts';
import { type NewItems, notificationFor } from './items-text.ts';

/** Later than this, the shopping may be done. */
const LONGEST_WAIT_SECONDS = 3 * 60 * 60;

Deno.serve(async (request) => {
  try {
    if (request.method !== 'POST' || !(await isSchedule(request))) {
      return Response.json({ message: 'Only for the schedule' }, { status: 403 });
    }
    const messages = await callDatabase<readonly NewItems[]>('claim_new_items', {});
    const result = await sendAll(
      messages.map((message) => ({
        phone: message,
        notification: notificationFor(message),
        seconds: LONGEST_WAIT_SECONDS,
        // A topic of its own, so that a phone that was off gets every message.
        topic: message.item_ids[0].replaceAll('-', ''),
        giveBack: () =>
          callDatabase('return_new_items', {
            endpoint: message.endpoint,
            item_ids: message.item_ids,
            added_at: message.added_at,
          }),
      })),
    );
    return Response.json(result);
  } catch (error) {
    console.error(error);
    return Response.json({ message: 'Something went wrong' }, { status: 500 });
  }
});
