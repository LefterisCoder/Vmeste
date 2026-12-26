import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18n } from '../../core/i18n/i18n';
import { provideI18n } from '../../core/i18n/provide-i18n';
import { PageDriver, stubDialog } from '../../../testing/page-driver';
import { STEPS_CONNECTION_REPOSITORY } from './data/steps-connection';
import { SettingsPage } from './settings-page';

describe('SettingsPage', () => {
  const setup = async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideI18n()] });
    await TestBed.inject(I18n).use('en');
    const fixture = TestBed.createComponent(SettingsPage);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const radio = (id: string) => page.querySelector<HTMLInputElement>(`#language-${id}`);
    const settle = async () => {
      await new Promise((resolve) => setTimeout(resolve));
      await fixture.whenStable();
    };
    return { page, radio, settle };
  };

  it('switches the language straight away', async () => {
    const { page, radio, settle } = await setup();
    expect(radio('en')?.checked).toBe(true);

    radio('ru')?.click();
    await vi.waitFor(() => expect(TestBed.inject(I18n).language()).toBe('ru'));
    await settle();
    expect(page.querySelector('h1')?.textContent).toBe('Настройки');
  });

  it('returns to the active language when the new one cannot be loaded', async () => {
    const { page, radio, settle } = await setup();
    vi.spyOn(TestBed.inject(I18n), 'use').mockRejectedValue(new Error('offline'));

    radio('el')?.click();
    await settle();
    expect(radio('en')?.checked).toBe(true);
    expect(page.textContent).toContain('That language didn’t load.');
  });

  it('shows which iPhones send steps, also when that takes two tries', async () => {
    stubDialog();
    const load = vi
      .fn()
      .mockRejectedValueOnce(new Error('offline'))
      .mockResolvedValue([
        { person: 'a', lastSentAt: new Date().toISOString() },
        { person: 'b', lastSentAt: null },
      ]);
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideI18n(),
        {
          provide: STEPS_CONNECTION_REPOSITORY,
          useValue: { load, onChange: () => () => undefined },
        },
      ],
    });
    await TestBed.inject(I18n).use('en');
    const page = await PageDriver.open(SettingsPage);
    expect(page.text).toContain('We couldn’t check the iPhones.');

    await page.click(page.button('Try again'));
    expect(page.text).toMatch(/Nikos Last sent today at \d\d:\d\d/);
    expect(page.text).toContain('Olena Not connected yet');

    await page.click(page.button('Set up on this iPhone'));
    expect(page.text).toContain('Your iPhone sends its steps to Vmeste');
    await page.click(page.button('Close'));
    expect(page.element.querySelector('dialog')).toBeNull();
  });
});
