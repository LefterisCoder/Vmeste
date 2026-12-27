import { TestBed } from '@angular/core/testing';
import { PageDriver, stubDialog } from '../../../testing/page-driver';
import { I18n } from '../../core/i18n/i18n';
import { provideI18n } from '../../core/i18n/provide-i18n';
import { Installation } from '../../core/pwa/installation';
import { IphoneTimerButton } from './iphone-timer-button';

describe('IphoneTimerButton', () => {
  const open = async () => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [
        provideI18n(),
        { provide: Installation, useValue: { possible: false, appleTouchDevice: true } },
      ],
    });
    await TestBed.inject(I18n).use('en');
    return PageDriver.open(IphoneTimerButton, { milliseconds: 359_100 });
  };
  const link = (page: PageDriver) =>
    page.element.querySelector<HTMLAnchorElement>('a[href^="shortcuts:"]');

  beforeEach(() => {
    localStorage.clear();
    stubDialog();
  });

  it('explains the Shortcut first, and then runs it', async () => {
    const page = await open();
    expect(link(page)).toBeNull();
    await page.click(page.button('iPhone timer'));
    await page.click(page.button('Close'));
    expect(link(page)).toBeNull();

    await page.click(page.button('iPhone timer'));
    await page.click(page.button('I added it'));
    expect(page.element.querySelector('dialog')).toBeNull();
    expect(link(page)?.getAttribute('href')).toBe(
      'shortcuts://run-shortcut?name=Vmeste%20timer&input=text&text=360',
    );
    // Also after a restart.
    expect(link(await open())).not.toBeNull();
  });
});
