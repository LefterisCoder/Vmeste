import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { PageDriver } from '../../../../testing/page-driver';
import { I18n } from '../../../core/i18n/i18n';
import { provideI18n } from '../../../core/i18n/provide-i18n';
import { RecipeSessions } from '../session/recipe-sessions';
import { CookPage } from './cook-page';

describe('CookPage', () => {
  beforeEach(async () => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideI18n()] });
    await TestBed.inject(I18n).use('en');
  });
  afterEach(() => vi.restoreAllMocks());

  const open = async () => {
    const page = await PageDriver.open(CookPage, { recipeId: 'spetzofai' });
    await vi.waitFor(() => expect(page.text).toContain('Step'));
    return page;
  };

  it('walks through the steps', async () => {
    const page = await open();
    expect(page.text).toContain('Step 1 of 6');
    // Written for one cook: nothing is left to the other person.
    expect(page.text).toContain('Cut the peppers into wide strips.');
    expect(page.text).not.toContain('Olena');
    expect(page.button('Back').disabled).toBe(true);
    expect(page.text).not.toContain('Start timer');

    await page.click(page.button('Next step'));
    expect(page.text).toContain('Step 2 of 6');
    expect(page.text).toContain('6:00');
    await page.click(page.button('Back'));
    expect(page.text).toContain('Step 1 of 6');
  });

  it('keeps a timer going while looking at another step or the recipe', async () => {
    const now = vi.spyOn(Date, 'now').mockReturnValue(1_000_000);
    const page = await open();
    await page.click(page.button('Next step'));
    await page.click(page.button('Start timer'));
    expect(page.text).toContain('Pause');

    await page.click(page.button('Next step'));
    now.mockReturnValue(1_000_000 + 60_000);
    page.fixture.destroy();

    const again = await open();
    expect(again.text).toContain('Step 3 of 6');
    await again.click(again.button('Back'));
    expect(again.text).toContain('5:00');

    now.mockReturnValue(1_000_000 + 7 * 60_000);
    await vi.waitFor(() => expect(again.text).toContain('Time’s up'));
    expect(again.text).toContain('Start again');
  });

  it('forgets the progress when finished', async () => {
    TestBed.inject(RecipeSessions).update('spetzofai', { step: 5 });
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    const page = await open();
    await page.click(page.button('Finish'));
    expect(navigate).toHaveBeenCalledWith('/food', { replaceUrl: true });
    expect(TestBed.inject(RecipeSessions).get('spetzofai').step).toBeNull();
  });

  it('shows all steps on one page, each with its own timer, and remembers that', async () => {
    const page = await open();
    await page.click(page.button('All steps'));
    expect(page.text).toContain('Cut the sausage into thick coins.');
    expect(page.text).toContain('Taste, add salt if it needs it, and serve.');
    expect(page.text).toContain('6:00');
    expect(page.text).toContain('25:00');
    expect(page.text).not.toContain('Next step');

    await page.click(page.button('Start timer'));
    expect(page.text).toContain('Pause');
    page.fixture.destroy();

    const again = await PageDriver.open(CookPage, { recipeId: 'spetzofai' });
    await vi.waitFor(() => expect(again.text).toContain('Pause'));
    // One by one continues at the step whose timer was started.
    await again.click(again.button('Step by step'));
    expect(again.text).toContain('Step 2 of 6');
    expect(again.text).toContain('Pause');
  });
});
