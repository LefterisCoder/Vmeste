import { pickLanguage } from './language';

describe('pickLanguage', () => {
  it('prefers the saved choice', () => {
    expect(pickLanguage('ru', ['el-GR'])).toBe('ru');
  });

  it('ignores a saved value it does not know', () => {
    expect(pickLanguage('de', ['el-GR'])).toBe('el');
  });

  it('takes the first phone language the app supports', () => {
    expect(pickLanguage(null, ['uk-UA', 'ru-UA', 'en'])).toBe('ru');
  });

  it('falls back to English', () => {
    expect(pickLanguage(null, ['de-DE'])).toBe('en');
  });
});
