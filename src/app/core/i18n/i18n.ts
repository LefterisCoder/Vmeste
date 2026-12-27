import { DOCUMENT } from '@angular/common';
import { computed, inject, Service, signal } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { firstValueFrom } from 'rxjs';
import { Amount, MeasureUnit } from '../amounts/amount';
import { LocalDate } from '../dates/local-date';
import { Language, LOCALES, LocalizedText, pickLanguage } from './language';
import type { PluralKey, TranslationKey } from './translations/en';

const STORAGE_KEY = 'vmeste.language';
const FRACTIONS: Readonly<Record<number, string>> = { 0.25: '¼', 0.5: '½', 0.75: '¾' };

/**
 * Translations and number, date and time formats for the active language.
 * Every method reads the language signal, so templates update when it changes.
 */
@Service()
export class I18n {
  readonly #transloco = inject(TranslocoService);
  readonly #document = inject(DOCUMENT);
  readonly #language = signal<Language>('en');
  #latestRequest = 0;

  readonly language = this.#language.asReadonly();

  readonly #formats = computed(() => {
    const locale = LOCALES[this.language()];
    return {
      number: new Intl.NumberFormat(locale),
      plural: new Intl.PluralRules(locale),
      wholeEuros: new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: 'EUR',
        maximumFractionDigits: 0,
      }),
      editableEuros: new Intl.NumberFormat(locale, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
        useGrouping: false,
      }),
      euros: new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR' }),
      dayAndMonth: new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long' }),
      dayRange: new Intl.DateTimeFormat(locale, {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
      }),
      monthAndYear: new Intl.DateTimeFormat(locale, {
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
      }),
      weekdayShort: new Intl.DateTimeFormat(locale, { weekday: 'short', timeZone: 'UTC' }),
      weekdayLong: new Intl.DateTimeFormat(locale, { weekday: 'long', timeZone: 'UTC' }),
      time: new Intl.DateTimeFormat(locale, {
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23',
      }),
    };
  });

  /** Loads the starting language. Falls back to English if its file cannot be loaded. */
  async initialize(): Promise<void> {
    const language = pickLanguage(
      this.#readSaved(),
      this.#document.defaultView?.navigator.languages ?? [],
    );
    try {
      await this.#activate(language);
    } catch {
      await this.#activate('en');
    }
  }

  /** Switches the language and remembers it on this device. Rejects if it cannot be loaded. */
  async use(language: Language): Promise<void> {
    if (await this.#activate(language)) {
      this.#save(language);
    }
  }

  translate(key: TranslationKey, params: Readonly<Record<string, string>> = {}): string {
    return this.#transloco.translate(key, params, this.language());
  }

  /** Text in the active language. Plain text was typed by a person and stays as it is. */
  pick(text: string | LocalizedText): string {
    return typeof text === 'string' ? text : text[this.language()];
  }

  number(value: number): string {
    return this.#formats().number.format(value);
  }

  /** A number with a unit, such as "300 g", "300 γρ." or "300 г". */
  measure(
    value: number,
    unit: MeasureUnit | 'hour' | 'minute',
    unitDisplay: 'short' | 'long' = 'short',
  ): string {
    return (
      new Intl.NumberFormat(LOCALES[this.language()], {
        style: 'unit',
        unit,
        unitDisplay,
      })
        .format(value)
        // Browsers write millilitres as "mL" in Greek, which nobody does.
        .replace('mL', 'ml')
    );
  }

  /** The text for a count, such as "1 clove" or "2 cloves". */
  plural(key: PluralKey, count: number, params: Readonly<Record<string, string>> = {}): string {
    const category = this.#formats().plural.select(count);
    // None of our languages use "zero" or "two".
    const form = category === 'zero' || category === 'two' ? 'other' : category;
    return this.translate(`${key}.${form}`, params);
  }

  /** An amount of food, such as "300 g", "1½" or "2 cloves". */
  amount({ value, unit }: Amount): string {
    switch (unit) {
      case null:
        return this.#withFraction(value);
      case 'clove':
        return this.plural('amount.clove', value, { count: this.#withFraction(value) });
      case 'tablespoon':
        return this.translate('amount.tablespoon', { count: this.#withFraction(value) });
      case 'teaspoon':
        return this.translate('amount.teaspoon', { count: this.#withFraction(value) });
      default:
        return this.measure(value, unit);
    }
  }

  /** Minutes in words, such as "55 minutes" or "1 hour 30 minutes". */
  duration(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const rest = minutes % 60;
    return [
      hours > 0 ? this.measure(hours, 'hour', 'long') : '',
      rest > 0 || hours === 0 ? this.measure(rest, 'minute', 'long') : '',
    ]
      .filter(Boolean)
      .join(' ');
  }

  /** A price as someone would type it: 120, or 19,99 in Greek and Russian. */
  editableEuros(cents: number): string {
    return cents % 100 === 0
      ? String(cents / 100)
      : this.#formats().editableEuros.format(cents / 100);
  }

  /** Shows cents only when there are any: €120, €19.99. */
  euros(cents: number): string {
    const { euros, wholeEuros } = this.#formats();
    return (cents % 100 === 0 ? wholeEuros : euros).format(cents / 100);
  }

  dayAndMonth(isoDateTime: string): string {
    return this.#formats().dayAndMonth.format(new Date(isoDateTime));
  }

  /** Such as "1–8 May 2027", or one day without an end. */
  dayRange(start: LocalDate, end: LocalDate | null): string {
    return this.#formats().dayRange.formatRange(new Date(start), new Date(end ?? start));
  }

  /** For a month such as "2026-12". */
  monthAndYear(isoMonth: string): string {
    return this.#formats().monthAndYear.format(new Date(isoMonth));
  }

  time(isoDateTime: string): string {
    return this.#formats().time.format(new Date(isoDateTime));
  }

  weekdayShort(date: LocalDate): string {
    return capitalize(this.#formats().weekdayShort.format(new Date(date)));
  }

  weekdayLong(date: LocalDate): string {
    return capitalize(this.#formats().weekdayLong.format(new Date(date)));
  }

  /** Halves and quarters the way recipes write them: ½, 1¼. */
  #withFraction(value: number): string {
    const whole = Math.floor(value);
    const fraction = FRACTIONS[value - whole];
    return fraction ? `${whole > 0 ? this.number(whole) : ''}${fraction}` : this.number(value);
  }

  /** Returns false when a newer request replaced this one while it was loading. */
  async #activate(language: Language): Promise<boolean> {
    const request = ++this.#latestRequest;
    await firstValueFrom(this.#transloco.load(language));
    if (request !== this.#latestRequest) {
      return false;
    }
    this.#transloco.setActiveLang(language);
    this.#document.documentElement.lang = language;
    this.#language.set(language);
    return true;
  }

  // Storage can be blocked, for example in private browsing. The app then works without saving.
  #readSaved(): string | null {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  }

  #save(language: Language): void {
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // The language still changes for this visit.
    }
  }
}

function capitalize(text: string): string {
  return text.charAt(0).toLocaleUpperCase() + text.slice(1);
}
