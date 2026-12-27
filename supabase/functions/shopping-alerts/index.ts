// Tells people what the other one added to the shopping list, the wishlist or the to-do list. Only
// the database can ask for that. The rules are in `claim_new_items`, `claim_new_wishes` and
// `claim_new_tasks`, where they are tested.
import { callDatabase, isSchedule } from '../_shared/database.ts';
import { type Push, sendAll } from '../_shared/send-push.ts';
import { type List, type NewItems, notificationFor } from './items-text.ts';

/** Later than this, the shopping may be done. */
const LONGEST_WAIT_SECONDS = 3 * 60 * 60;

const FUNCTIONS: Readonly<Record<List, { claim: string; giveBack: string }>> = {
  shopping: { claim: 'claim_new_items', giveBack: 'return_new_items' },
  wishlist: { claim: 'claim_new_wishes', giveBack: 'return_new_wishes' },
  tasks: { claim: 'claim_new_tasks', giveBack: 'return_new_tasks' },
};

Deno.serve(async (request) => {
  try {
    if (request.method !== 'POST' || !(await isSchedule(request))) {
      return Response.json({ message: 'Only for the schedule' }, { status: 403 });
    }
    // One after the other: when a list fails, the ones before it are already on their way.
    const shopping = await sendAll(await pushesFor('shopping'));
    const wishlist = await sendAll(await pushesFor('wishlist'));
    const tasks = await sendAll(await pushesFor('tasks'));
    return Response.json({ shopping, wishlist, tasks });
  } catch (error) {
    console.error(error);
    return Response.json({ message: 'Something went wrong' }, { status: 500 });
  }
});

async function pushesFor(list: List): Promise<readonly Push[]> {
  const { claim, giveBack } = FUNCTIONS[list];
  const messages = await callDatabase<readonly NewItems[]>(claim, {});
  return messages.map((message) => ({
    phone: message,
    notification: notificationFor(list, message),
    seconds: LONGEST_WAIT_SECONDS,
    // A topic of its own, so that a phone that was off gets every message.
    topic: message.item_ids[0].replaceAll('-', ''),
    giveBack: () =>
      callDatabase(giveBack, {
        endpoint: message.endpoint,
        item_ids: message.item_ids,
        added_at: message.added_at,
      }),
  }));
}
