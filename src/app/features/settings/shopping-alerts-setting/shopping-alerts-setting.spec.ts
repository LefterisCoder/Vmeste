import { TestBed } from '@angular/core/testing';
import { PageDriver } from '../../../../testing/page-driver';
import { I18n } from '../../../core/i18n/i18n';
import { provideI18n } from '../../../core/i18n/provide-i18n';
import { Reminders } from '../../../core/push/reminders';
import { ShoppingAlertsSetting } from './shopping-alerts-setting';

describe('ShoppingAlertsSetting', () => {
  const setup = async (reminders: Partial<Reminders>) => {
    TestBed.configureTestingModule({
      providers: [provideI18n(), { provide: Reminders, useValue: reminders }],
    });
    await TestBed.inject(I18n).use('en');
    const page = await PageDriver.open(ShoppingAlertsSetting);
    return { page, box: page.element.querySelector('input')! };
  };

  it('shows what is saved and changes it', async () => {
    const hearShopping = vi.fn(async () => undefined);
    const { page, box } = await setup({ hearsShopping: async () => true, hearShopping });
    expect(box.checked).toBe(true);
    expect(page.text).toContain('everything Olena adds');
    box.click();
    await page.settle();
    expect(hearShopping).toHaveBeenCalledWith(false);
    expect([box.checked, box.disabled]).toEqual([false, false]);
  });

  it('goes back when that did not work', async () => {
    const hearShopping = vi.fn().mockRejectedValue(new Error('offline'));
    const { page, box } = await setup({ hearsShopping: async () => true, hearShopping });
    box.click();
    await page.settle();
    expect(box.checked).toBe(true);
    expect(page.text).toContain('That didn’t work.');
  });

  it('cannot be changed while it is not known', async () => {
    const { page, box } = await setup({
      hearsShopping: () => Promise.reject(new Error('offline')),
    });
    expect(box.disabled).toBe(true);
    expect(page.text).toContain('That didn’t work.');
  });
});
