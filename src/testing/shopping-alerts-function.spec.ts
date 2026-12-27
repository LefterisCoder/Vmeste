import {
  type List,
  type NewItems,
  notificationFor,
} from '../../supabase/functions/shopping-alerts/items-text';

/** The part of the Edge Function `shopping-alerts` that runs anywhere. */
describe('the shopping-alerts function', () => {
  const milk = { el: 'Γάλα', en: 'Milk', ru: 'Молоко' };
  const message: NewItems = {
    endpoint: 'https://web.push.apple.com/x',
    p256dh: '',
    auth: '',
    language: 'en',
    added_by: 'Ada',
    names: [milk, 'Cat food'],
    item_ids: ['5c5b2f3e-0000-4000-8000-000000000001', '5c5b2f3e-0000-4000-8000-000000000002'],
    added_at: '2026-12-27T16:00:00+00:00',
  };
  const textOf = (changes: Partial<NewItems>, list: List = 'shopping') => {
    const { title, body } = notificationFor(list, { ...message, ...changes }).notification;
    return `${title} | ${body}`;
  };
  const pageOf = (list: List) =>
    notificationFor(list, message).notification.data.onActionClick.default.url;

  it('writes in the language of the phone and opens the list', () => {
    expect(textOf({})).toBe('Ada added to the list | Milk, Cat food');
    expect(textOf({ language: 'el' })).toBe('Νέα στη λίστα από: Ada | Γάλα, Cat food');
    expect(textOf({ language: 'ru' })).toBe('Новое в списке от: Ada | Молоко, Cat food');
    expect(pageOf('shopping')).toBe('/supermarket');
  });

  it('does the same for the wishlist', () => {
    const wish = { names: ['Tent'] };
    expect(textOf(wish, 'wishlist')).toBe('Ada added to the wishlist | Tent');
    expect(textOf({ ...wish, language: 'el' }, 'wishlist')).toBe(
      'Νέα στις επιθυμίες από: Ada | Tent',
    );
    expect(textOf({ ...wish, language: 'ru' }, 'wishlist')).toBe('Новое в желаниях от: Ada | Tent');
    expect(pageOf('wishlist')).toBe('/wishlist');
  });

  it('does the same for the to-do list', () => {
    const task = { names: ['Pay the rent'] };
    expect(textOf(task, 'tasks')).toBe('Ada added to the to-do list | Pay the rent');
    expect(textOf({ ...task, language: 'el' }, 'tasks')).toBe(
      'Νέα στις δουλειές από: Ada | Pay the rent',
    );
    expect(textOf({ ...task, language: 'ru' }, 'tasks')).toBe(
      'Новое в делах от: Ada | Pay the rent',
    );
    expect(pageOf('tasks')).toBe('/today/tasks');
  });

  it('names a product once and does not become too long', () => {
    expect(textOf({ names: [milk, milk] })).toBe('Ada added to the list | Milk');
    const letters = (count: number) => [...'ABCDEFGHIJ'].slice(0, count);
    expect(textOf({ names: letters(7) })).toBe('Ada added to the list | A, B, C, D, E, F, G');
    expect(textOf({ names: letters(9) })).toBe(
      'Ada added to the list | A, B, C, D, E, F and 3 more',
    );
  });
});
