type Language = 'el' | 'en' | 'ru';

/** A row of the database function `claim_cooking_timer`. */
export interface EndedTimer {
  readonly endpoint: string;
  readonly p256dh: string;
  readonly auth: string;
  readonly language: Language;
  readonly recipe_id: string;
  /** Counted from 0. */
  readonly step: number;
  readonly dish: string;
  readonly ends_at: string;
}

const TEXTS: Readonly<Record<Language, { readonly timeUp: string; readonly step: string }>> = {
  el: { timeUp: 'τέλος χρόνου', step: 'Βήμα' },
  en: { timeUp: 'time’s up', step: 'Step' },
  ru: { timeUp: 'время вышло', step: 'Шаг' },
};

/** Different for every timer, also when the same one starts again. */
export function topicFor({ recipe_id, step, ends_at }: EndedTimer): string {
  return `${Date.parse(ends_at).toString(36)}-${step}-${recipe_id}`.slice(0, 32);
}

/** The message in the shape that the service worker of Angular shows. */
export function notificationFor(timer: EndedTimer) {
  const { timeUp, step } = TEXTS[timer.language];
  return {
    notification: {
      title: `${timer.dish}: ${timeUp}`,
      body: `${step} ${timer.step + 1}`,
      icon: '/icons/icon-192.png',
      lang: timer.language,
      tag: topicFor(timer),
      data: {
        onActionClick: {
          default: { operation: 'navigateLastFocusedOrOpen', url: `/food/${timer.recipe_id}/cook` },
        },
      },
    },
  };
}
