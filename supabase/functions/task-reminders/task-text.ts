type Language = 'el' | 'en' | 'ru';

/** A row of the database function `claim_task_reminders`. */
export interface TaskReminder {
  readonly endpoint: string;
  readonly p256dh: string;
  readonly auth: string;
  readonly language: Language;
  readonly time_zone: string;
  readonly task_id: string;
  readonly title: string;
  readonly person: 'a' | 'b' | 'both';
  readonly due: string;
}

const LOCALES: Readonly<Record<Language, string>> = { el: 'el-GR', en: 'en-GB', ru: 'ru-RU' };

const FOR_WHOM: Readonly<Record<Language, { readonly you: string; readonly both: string }>> = {
  el: { you: 'Για σένα', both: 'Και για τους δύο' },
  en: { you: 'For you', both: 'For both of you' },
  ru: { you: 'Для тебя', both: 'Для вас двоих' },
};

/** Different for every reminder, also when the same task gets another time. */
export function topicFor({ task_id, due }: TaskReminder): string {
  const minute = Math.floor(Date.parse(due) / 60_000).toString(36);
  return `${minute}-${task_id.replaceAll('-', '')}`.slice(0, 32);
}

/** The message in the shape that the service worker of Angular shows. */
export function notificationFor(reminder: TaskReminder) {
  const { language, title, person, due, time_zone } = reminder;
  const time = new Intl.DateTimeFormat(LOCALES[language], {
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
    timeZone: time_zone,
  }).format(new Date(due));
  return {
    notification: {
      title,
      body: `${time} · ${FOR_WHOM[language][person === 'both' ? 'both' : 'you']}`,
      icon: '/icons/icon-192.png',
      lang: language,
      tag: topicFor(reminder),
      data: {
        onActionClick: {
          default: { operation: 'navigateLastFocusedOrOpen', url: '/today/tasks' },
        },
      },
    },
  };
}
