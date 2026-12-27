export type Language = 'el' | 'en' | 'ru';

/** A row of the database function `claim_reminders`. */
export interface Reminder {
  readonly endpoint: string;
  readonly p256dh: string;
  readonly auth: string;
  readonly language: Language;
  readonly time_zone: string;
  readonly match_id: string;
  readonly days_before: 0 | 1 | 2;
  readonly kickoff: string;
  readonly time_known: boolean;
  readonly opponent: string;
  readonly home: boolean;
  readonly competition: string;
  /** Whether an earlier reminder had another time. */
  readonly moved: boolean;
}

/** From kick-off, with the break and the added time. The app shows the same hours. */
const MATCH_MINUTES = 120;

const LOCALES: Readonly<Record<Language, string>> = { el: 'el-GR', en: 'en-GB', ru: 'ru-RU' };

const TEXTS: Readonly<
  Record<
    Language,
    {
      readonly when: readonly [today: string, tomorrow: string, inTwoDays: string];
      readonly moved: string;
      readonly timeUnknown: string;
    }
  >
> = {
  el: {
    when: ['Η Άρσεναλ παίζει σήμερα', 'Η Άρσεναλ παίζει αύριο', 'Η Άρσεναλ παίζει σε 2 μέρες'],
    moved: 'Νέα ώρα',
    timeUnknown: 'η ώρα δεν είναι ακόμα γνωστή',
  },
  en: {
    when: ['Arsenal play today', 'Arsenal play tomorrow', 'Arsenal play in 2 days'],
    moved: 'New time',
    timeUnknown: 'time not known yet',
  },
  ru: {
    when: ['«Арсенал» играет сегодня', '«Арсенал» играет завтра', '«Арсенал» играет через 2 дня'],
    moved: 'Новое время',
    timeUnknown: 'время пока неизвестно',
  },
};

/** Different for every reminder, also when a match moves. */
export function topicFor({ match_id, days_before, kickoff }: Reminder): string {
  const minute = Math.floor(Date.parse(kickoff) / 60_000).toString(36);
  return `match-${days_before}-${minute}-${match_id}`.slice(0, 32);
}

/** The message in the shape that the service worker of Angular shows. */
export function notificationFor(reminder: Reminder): object {
  const texts = TEXTS[reminder.language];
  const when = texts.when[reminder.days_before];
  const teams = reminder.home ? `Arsenal – ${reminder.opponent}` : `${reminder.opponent} – Arsenal`;
  return {
    notification: {
      title: reminder.moved ? `${texts.moved}: ${when}` : when,
      body: `${hours(reminder, texts.timeUnknown)}\n${teams}, ${reminder.competition}`,
      icon: '/icons/icon-192.png',
      lang: reminder.language,
      tag: topicFor(reminder),
      data: {
        onActionClick: {
          default: { operation: 'navigateLastFocusedOrOpen', url: '/matches' },
        },
      },
    },
  };
}

/** Such as "Sunday 27 December, 21:00–23:00", in the time zone of the phone. */
function hours(reminder: Reminder, timeUnknown: string): string {
  const locale = LOCALES[reminder.language];
  const timeZone = reminder.time_zone;
  const start = new Date(reminder.kickoff);
  const end = new Date(start.getTime() + MATCH_MINUTES * 60_000);
  const day = new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone,
  }).format(start);
  const time = new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
    timeZone,
  });
  const range = reminder.time_known ? `${time.format(start)}–${time.format(end)}` : timeUnknown;
  return `${day.charAt(0).toUpperCase()}${day.slice(1)}, ${range}`;
}
