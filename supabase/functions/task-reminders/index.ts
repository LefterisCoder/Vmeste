// Sends the reminders of tasks that are due. Only the schedule in the database can ask for that.
// The rules are in `claim_task_reminders`, where they are tested.
import { callDatabase, isSchedule } from '../_shared/database.ts';
import { sendAll } from '../_shared/send-push.ts';
import { notificationFor, type TaskReminder } from './task-text.ts';

/** Later than this, a reminder is more confusing than useful. */
const LONGEST_WAIT_SECONDS = 3 * 60 * 60;

Deno.serve(async (request) => {
  try {
    if (request.method !== 'POST' || !(await isSchedule(request))) {
      return Response.json({ message: 'Only for the schedule' }, { status: 403 });
    }
    const reminders = await callDatabase<readonly TaskReminder[]>('claim_task_reminders', {});
    const result = await sendAll(
      reminders.map((reminder) => ({
        phone: reminder,
        notification: notificationFor(reminder),
        seconds: LONGEST_WAIT_SECONDS,
        topic: reminder.task_id.replaceAll('-', ''),
        giveBack: () =>
          callDatabase('return_task_reminder', {
            task_id: reminder.task_id,
            endpoint: reminder.endpoint,
            due: reminder.due,
          }),
      })),
    );
    return Response.json(result);
  } catch (error) {
    console.error(error);
    return Response.json({ message: 'Something went wrong' }, { status: 500 });
  }
});
