import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PageDriver } from '../../../../testing/page-driver';
import { I18n } from '../../../core/i18n/i18n';
import { provideI18n } from '../../../core/i18n/provide-i18n';
import { Recipe } from '../data/recipe';
import { RECIPES_REPOSITORY } from '../data/recipes-repository';
import { SAMPLE_RECIPES } from '../data/sample-recipes';
import { FoodPage } from './food-page';

describe('FoodPage', () => {
  const load = vi.fn<() => Promise<readonly Recipe[]>>();

  beforeEach(async () => {
    load.mockReset().mockResolvedValue(SAMPLE_RECIPES);
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideI18n(),
        {
          provide: RECIPES_REPOSITORY,
          useValue: { load, saved: () => undefined, onChange: () => () => undefined },
        },
      ],
    });
    await TestBed.inject(I18n).use('en');
  });

  it('shows every dish with its time', async () => {
    const page = await PageDriver.open(FoodPage);
    expect(page.element.querySelectorAll('li')).toHaveLength(SAMPLE_RECIPES.length);
    expect(page.text).toContain('Spetzofai 55 min');
    expect(page.text).toContain('Fasolada 1 h 30 min');
  });

  it('searches and filters', async () => {
    const page = await PageDriver.open(FoodPage);
    await page.click(page.button('Quick'));
    expect(page.text).toContain('Greek salad');
    expect(page.text).not.toContain('Spetzofai');
    await page.type('Search food', 'soup');
    expect(page.text).toContain('Nothing here by that name yet.');
    await page.click(page.button('All'));
    expect(page.text).toContain('Avgolemono soup');
    await page.click(page.button('Ukrainian'));
    await page.type('Search food', '');
    expect(page.text).toContain('Borscht');
    expect(page.text).not.toContain('Avgolemono soup');
  });

  it('can try again when loading fails', async () => {
    load.mockRejectedValueOnce(new Error('offline'));
    const page = await PageDriver.open(FoodPage);
    expect(page.text).toContain('We couldn’t load the recipes.');
    await page.click(page.button('Try again'));
    expect(page.text).toContain('Spetzofai');
  });
});
