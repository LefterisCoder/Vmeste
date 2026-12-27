import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PageDriver } from '../../../../testing/page-driver';
import { I18n } from '../../../core/i18n/i18n';
import { provideI18n } from '../../../core/i18n/provide-i18n';
import { SUPERMARKET_REPOSITORY } from '../../supermarket/data/supermarket-repository';
import { RecipePage } from './recipe-page';
import { Toasts } from '../../../shared/toast/toasts';

describe('RecipePage', () => {
  const addForRecipe = vi.fn();

  beforeEach(async () => {
    localStorage.clear();
    addForRecipe.mockReset().mockResolvedValue(undefined);
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideI18n(),
        { provide: SUPERMARKET_REPOSITORY, useValue: { addForRecipe } },
      ],
    });
    await TestBed.inject(I18n).use('en');
  });

  const open = async (recipeId: string) => {
    const page = await PageDriver.open(RecipePage, { recipeId });
    await vi.waitFor(() => expect(page.text).not.toContain('Loading'));
    return page;
  };

  it('scales the amounts', async () => {
    const page = await open('spetzofai');
    expect(page.text).toContain('55 minutes, one pan');
    expect(page.text).toContain('Village sausage 300 g');
    expect(page.text).toContain('Garlic 2 cloves');

    await page.click(page.button('Fewer people'));
    expect(page.text).toContain('Village sausage 150 g');
    expect(page.text).toContain('Onion ½');
    expect(page.text).toContain('Garlic 1 clove ');
    expect(page.button('Fewer people').disabled).toBe(true);
  });

  it('adds only what is missing, with the amounts on screen', async () => {
    const page = await open('spetzofai');
    await page.click(page.input('Onion'));
    await page.click(page.button('More people'));
    await page.click(page.button('Add 4 to supermarket'));

    const [recipe, ingredients] = addForRecipe.mock.calls[0];
    expect(recipe.recipeId).toBe('spetzofai');
    expect(ingredients.map(({ id }: { id: string }) => id)).toEqual([
      'sausage',
      'peppers',
      'tomatoes',
      'red-wine',
    ]);
    expect(ingredients[0].amount).toEqual({ value: 450, unit: 'gram' });
    expect(page.text).toContain('4 added to supermarket');
    expect(TestBed.inject(Toasts).current()?.message).toBe('4 added to supermarket');

    await page.click(page.button('More people'));
    expect(page.text).toContain('Add 4 to supermarket');
  });

  it('says so when adding fails', async () => {
    addForRecipe.mockRejectedValue(new Error('full'));
    const page = await open('spetzofai');
    await page.click(page.button('Add 5 to supermarket'));
    expect(page.text).toContain('That didn’t save.');
    expect(page.text).toContain('Add 5 to supermarket');
  });

  it('remembers a like', async () => {
    const page = await open('fasolada');
    const like = page.button('I like this');
    expect(like.getAttribute('aria-pressed')).toBe('false');
    await page.click(like);
    expect(like.getAttribute('aria-pressed')).toBe('true');
  });

  it('explains an unknown recipe', async () => {
    expect((await open('pizza')).text).toContain('This recipe isn’t here.');
  });
});
