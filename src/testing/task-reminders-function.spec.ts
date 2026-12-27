import {
  notificationFor,
  type TaskReminder,
  topicFor,
} from '../../supabase/functions/task-reminders/task-text';

/** The part of the Edge Function `task-reminders` that runs anywhere. */
describe('the task-reminders function', () => {
  const reminder: TaskReminder = {
    endpoint: 'https://web.push.apple.com/x',
    p256dh: '',
    auth: '',
    language: 'en',
    time_zone: 'Europe/Athens',
    task_id: '5c5b2f3e-0000-4000-8000-000000000001',
    title: 'Pay the rent',
    person: 'both',
    due: '2026-12-27T16:00:00+00:00',
  };

  it('writes in the language and the time zone of the phone', () => {
    const { notification } = notificationFor(reminder);
    expect(notification).toMatchObject({
      title: 'Pay the rent',
      body: '18:00 · For both of you',
      data: { onActionClick: { default: { url: '/today/tasks' } } },
    });
    const bodyOf = (changes: Partial<TaskReminder>) =>
      notificationFor({ ...reminder, ...changes }).notification.body;
    expect(bodyOf({ language: 'el', person: 'a' })).toBe('18:00 · Για σένα');
    expect(bodyOf({ language: 'ru', time_zone: 'Europe/London' })).toBe('16:00 · Для вас двоих');
  });

  it('gives every reminder a label of its own', () => {
    const topics = [
      topicFor(reminder),
      topicFor({ ...reminder, due: '2026-12-28T16:00:00+00:00' }),
      topicFor({ ...reminder, task_id: '6c5b2f3e-0000-4000-8000-000000000001' }),
    ];
    expect(new Set(topics).size).toBe(3);
    topics.forEach((topic) => expect(topic).toMatch(/^[\w-]{1,32}$/));
    expect(notificationFor(reminder).notification.tag).toBe(topics[0]);
  });
});
