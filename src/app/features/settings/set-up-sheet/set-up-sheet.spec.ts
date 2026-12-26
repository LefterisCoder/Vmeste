import { TestBed } from '@angular/core/testing';
import { I18n } from '../../../core/i18n/i18n';
import { provideI18n } from '../../../core/i18n/provide-i18n';
import { PageDriver, stubDialog } from '../../../../testing/page-driver';
import { STEPS_CONNECTION_REPOSITORY } from '../data/steps-connection';
import { SetUpSheet } from './set-up-sheet';

describe('SetUpSheet', () => {
  const createCode = vi.fn();
  const writeText = vi.fn();

  const open = async (lastSentAt: string | null) => {
    stubDialog();
    createCode.mockReset().mockResolvedValue('vmeste_new');
    writeText.mockReset().mockResolvedValue(undefined);
    vi.stubGlobal('navigator', { clipboard: { writeText } });
    TestBed.configureTestingModule({
      providers: [
        provideI18n(),
        { provide: STEPS_CONNECTION_REPOSITORY, useValue: { createCode } },
      ],
    });
    await TestBed.inject(I18n).use('en');
    return PageDriver.open(SetUpSheet, { lastSentAt });
  };

  afterEach(() => vi.unstubAllGlobals());

  it('makes a code, copies it and says when the first steps arrive', async () => {
    const page = await open(null);
    expect(page.text).not.toContain('Waiting for');

    await page.click(page.button('Create my code'));
    expect(page.text).toContain('vmeste_new');
    expect(page.text).toContain('Waiting for your steps');

    await page.click(page.button('Copy code'));
    expect(writeText).toHaveBeenCalledWith('vmeste_new');
    expect(page.text).toContain('Copied');

    page.fixture.componentRef.setInput('lastSentAt', '2026-12-26T19:00:00Z');
    await page.settle();
    expect(page.text).toContain('It works!');
  });

  it('warns before replacing a code that is in use', async () => {
    const page = await open('2026-12-25T19:00:00Z');
    expect(page.text).toContain('the old one stops working');

    await page.click(page.button('Replace my code'));
    expect(page.text).toContain('Waiting for your steps');
    expect(page.text).not.toContain('It works!');
  });

  it('says so when making or copying the code fails', async () => {
    const page = await open(null);
    createCode.mockRejectedValueOnce(new Error('offline'));
    await page.click(page.button('Create my code'));
    expect(page.text).toContain('We couldn’t make a code.');

    await page.click(page.button('Create my code'));
    writeText.mockRejectedValueOnce(new Error('not allowed'));
    await page.click(page.button('Copy code'));
    expect(page.text).toContain('Press and hold the code');
  });
});
