import { TestBed } from '@angular/core/testing';
import { LocalDate } from '../dates/local-date';
import { I18n } from './i18n';
import { provideI18n } from './provide-i18n';
import { TranslationLoader } from './translation-loader';
import { el } from './translations/el';
import { en } from './translations/en';
import { ru } from './translations/ru';

describe('I18n', () => {
  let i18n: I18n;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideI18n()] });
    i18n = TestBed.inject(I18n);
  });

  it('translates, formats and marks the document in the chosen language', async () => {
    await i18n.use('el');

    expect(i18n.translate('steps.ofGoal', { goal: i18n.number(20_000) })).toBe(
      'από 20.000 βήματα μαζί',
    );
    expect(i18n.weekdayShort('2026-12-26' as LocalDate)).toBe('Σάβ');
    expect(i18n.time(new Date(2026, 11, 26, 21, 0).toISOString())).toBe('21:00');
    expect(document.documentElement.lang).toBe('el');
  });

  it('remembers the choice on this device', async () => {
    await i18n.use('ru');
    expect(localStorage.getItem('vmeste.language')).toBe('ru');
    expect(i18n.weekdayLong('2026-12-26' as LocalDate)).toBe('Суббота');
  });

  it('keeps the last choice when two languages are picked quickly', async () => {
    await Promise.all([i18n.use('el'), i18n.use('ru')]);
    expect(i18n.language()).toBe('ru');
    expect(localStorage.getItem('vmeste.language')).toBe('ru');
  });

  it('keeps the current language when the new one cannot be loaded', async () => {
    await i18n.use('en');
    const load = vi
      .spyOn(TranslationLoader.prototype, 'getTranslation')
      .mockRejectedValue(new Error('offline'));

    await expect(i18n.use('el')).rejects.toThrow();
    expect(i18n.language()).toBe('en');
    load.mockRestore();
  });

  it('writes amounts the way recipes do', async () => {
    const texts = () => [
      i18n.amount({ value: 0.5, unit: null }),
      i18n.amount({ value: 1.25, unit: null }),
      i18n.amount({ value: 1, unit: 'clove' }),
      i18n.amount({ value: 5, unit: 'clove' }),
      i18n.amount({ value: 1.5, unit: 'tablespoon' }),
      i18n.amount({ value: 100, unit: 'milliliter' }),
      i18n.duration(90),
    ];
    await i18n.use('en');
    expect(texts()).toEqual([
      '½',
      '1¼',
      '1 clove',
      '5 cloves',
      '1½ tbsp',
      '100 ml',
      '1 hour 30 minutes',
    ]);
    await i18n.use('el');
    expect(texts()).toEqual([
      '½',
      '1¼',
      '1 σκελίδα',
      '5 σκελίδες',
      '1½ κ.σ.',
      '100 ml',
      '1 ώρα 30 λεπτά',
    ]);
    await i18n.use('ru');
    expect(texts().map((text) => text.replaceAll('\u00a0', ' '))).toEqual([
      '½',
      '1¼',
      '1 зубчик',
      '5 зубчиков',
      '1½ ст. л.',
      '100 мл',
      '1 час 30 минут',
    ]);
  });

  it.each([
    ['el', el],
    ['ru', ru],
  ])('has the same placeholders in %s as in English', (_, translations) => {
    const placeholders = (text: string) => (text.match(/{{\s*\w+\s*}}/g) ?? []).sort();
    for (const [key, text] of Object.entries(en)) {
      expect(placeholders(translations[key as keyof typeof en]), key).toEqual(placeholders(text));
    }
  });
});
