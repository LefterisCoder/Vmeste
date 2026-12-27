import { TestBed } from '@angular/core/testing';
import { PageDriver } from '../../../../testing/page-driver';
import { I18n } from '../../../core/i18n/i18n';
import { provideI18n } from '../../../core/i18n/provide-i18n';
import { Reminders } from '../../../core/push/reminders';
import { ListAlertsSetting } from './list-alerts-setting';

describe('ListAlertsSetting', () => {
  const alerts = async () => ({ shopping: true, wishlist: false, tasks: true });

  const setup = async (reminders: Partial<Reminders>) => {
    TestBed.configureTestingModule({
      providers: [provideI18n(), { provide: Reminders, useValue: reminders }],
    });
    await TestBed.inject(I18n).use('en');
    const page = await PageDriver.open(ListAlertsSetting);
    const [shopping, wishlist] = page.element.querySelectorAll('input');
    return { page, shopping, wishlist };
  };

  it('shows what is saved and changes one list', async () => {
    const setAlerts = vi.fn(async () => undefined);
    const { page, shopping, wishlist } = await setup({ alerts, setAlerts });
    expect([shopping.checked, wishlist.checked]).toEqual([true, false]);
    expect(page.text).toContain('everything Olena adds');
    shopping.click();
    await page.settle();
    expect(setAlerts).toHaveBeenCalledWith({ shopping: false });
    wishlist.click();
    await page.settle();
    expect(setAlerts).toHaveBeenLastCalledWith({ wishlist: true });
    expect([shopping.checked, wishlist.checked, wishlist.disabled]).toEqual([false, true, false]);
  });

  it('goes back when that did not work', async () => {
    const setAlerts = vi.fn().mockRejectedValue(new Error('offline'));
    const { page, shopping, wishlist } = await setup({ alerts, setAlerts });
    wishlist.click();
    await page.settle();
    expect([shopping.checked, wishlist.checked]).toEqual([true, false]);
    expect(page.text).toContain('That didn’t work.');
  });

  it('cannot be changed while it is not known', async () => {
    const { page, shopping } = await setup({ alerts: () => Promise.reject(new Error('offline')) });
    expect(shopping.disabled).toBe(true);
    expect(page.text).toContain('That didn’t work.');
  });
});
