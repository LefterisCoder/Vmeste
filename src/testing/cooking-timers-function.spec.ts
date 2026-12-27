import {
  type EndedTimer,
  notificationFor,
  topicFor,
} from '../../supabase/functions/cooking-timers/timer-text';

const TIMER: EndedTimer = {
  endpoint: 'https://web.push.apple.com/phone',
  p256dh: 'p',
  auth: 'a',
  language: 'en',
  recipe_id: 'moussaka',
  step: 3,
  dish: 'Moussaka',
  ends_at: '2026-12-27T18:00:00.123456+00:00',
};

describe('cooking-timers function', () => {
  it('says what is ready and opens the recipe', () => {
    expect(notificationFor(TIMER).notification).toMatchObject({
      title: 'Moussaka: time’s up',
      body: 'Step 4',
      data: { onActionClick: { default: { url: '/food/moussaka/cook' } } },
    });
    expect(notificationFor({ ...TIMER, language: 'el', dish: 'Μουσακάς' }).notification.title).toBe(
      'Μουσακάς: τέλος χρόνου',
    );
  });

  it('never replaces the message of another timer', () => {
    const longName = { ...TIMER, recipe_id: 'a'.repeat(60) };
    const topics = [
      TIMER,
      { ...TIMER, step: 2 },
      { ...TIMER, ends_at: '2026-12-27T18:05:00+00:00' },
      longName,
    ].map(topicFor);
    expect(new Set(topics).size).toBe(4);
    // What push services accept.
    topics.forEach((topic) => expect(topic).toMatch(/^[\w-]{1,32}$/));
  });
});
