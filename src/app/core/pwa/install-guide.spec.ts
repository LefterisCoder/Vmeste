import { TestBed } from '@angular/core/testing';
import { PageDriver } from '../../../testing/page-driver';
import { I18n } from '../i18n/i18n';
import { provideI18n } from '../i18n/provide-i18n';
import { InstallGuide } from './install-guide';

describe('InstallGuide', () => {
  afterEach(() => vi.unstubAllGlobals());

  const open = async (navigator: object) => {
    vi.stubGlobal('navigator', navigator);
    TestBed.configureTestingModule({ providers: [provideI18n()] });
    await TestBed.inject(I18n).use('en');
    return PageDriver.open(InstallGuide);
  };

  it('explains it in Safari on an iPhone', async () => {
    const page = await open({ standalone: false, maxTouchPoints: 5 });
    expect(page.text).toContain('Add Vmeste to your Home Screen');
  });

  it('is gone on the Home Screen and in other browsers', async () => {
    expect((await open({ standalone: true, maxTouchPoints: 5 })).text.trim()).toBe('');
    TestBed.resetTestingModule();
    expect((await open({ maxTouchPoints: 0 })).text.trim()).toBe('');
  });
});
