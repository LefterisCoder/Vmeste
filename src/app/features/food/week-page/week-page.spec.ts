import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PageDriver, stubDialog } from '../../../../testing/page-driver';
import { addDays, LocalDate, toLocalDate } from '../../../core/dates/local-date';
import { I18n } from '../../../core/i18n/i18n';
import { provideI18n } from '../../../core/i18n/provide-i18n';
import { MATCHES_REPOSITORY } from '../../matches/data/matches-repository';
import { SUPERMARKET_REPOSITORY } from '../../supermarket/data/supermarket-repository';
import { PlannedMeal } from '../data/planned-meal';
import { RECIPES_REPOSITORY } from '../data/recipes-repository';
import { SAMPLE_RECIPES } from '../data/sample-recipes';
import { WEEK_PLAN_REPOSITORY } from '../data/week-plan-repository';
import { WeekPage } from './week-page';
import { Toasts } from '../../../shared/toast/toasts';

describe('WeekPage', () => {
  const today = toLocalDate(new Date());
  const tomorrow = addDays(today, 1);
  let meals: readonly PlannedMeal[];
  let changed: () => void;
  const plan = {
    load: vi.fn(async () => meals),
    saved: () => undefined,
    choose: vi.fn<(date: LocalDate, recipeId: string) => Promise<void>>(),
    clear: vi.fn<(date: LocalDate) => Promise<void>>(),
    markAdded: vi.fn<(dates: readonly LocalDate[]) => Promise<readonly PlannedMeal[]>>(),
    onChange: (listener: () => void) => {
      changed = listener;
      return () => undefined;
    },
  };
  const addForRecipe = vi.fn(async () => undefined);

  beforeEach(async () => {
    stubDialog();
    localStorage.clear();
    meals = [
      { date: today, recipeId: 'spetzofai', added: true },
      { date: tomorrow, recipeId: 'borscht', added: false },
    ];
    plan.choose.mockReset().mockResolvedValue();
    plan.clear.mockReset().mockResolvedValue();
    plan.markAdded.mockReset();
    addForRecipe.mockClear();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideI18n(),
        { provide: WEEK_PLAN_REPOSITORY, useValue: plan },
        {
          provide: RECIPES_REPOSITORY,
          useValue: {
            load: async () => SAMPLE_RECIPES,
            saved: () => undefined,
            onChange: () => () => undefined,
          },
        },
        {
          provide: MATCHES_REPOSITORY,
          useValue: {
            load: async () => [{ kickoff: `${addDays(today, 5)}T21:00:00`, timeKnown: true }],
            saved: () => undefined,
          },
        },
        { provide: SUPERMARKET_REPOSITORY, useValue: { load: async () => [], addForRecipe } },
      ],
    });
    await TestBed.inject(I18n).use('en');
  });

  it('shows seven days, starting today', async () => {
    const page = await PageDriver.open(WeekPage);
    const days = [...page.element.querySelectorAll('.day')].map((day) => day.textContent.trim());
    expect(days).toHaveLength(7);
    expect(days[0]).toBe('Today');
    expect(new Set(days).size).toBe(7);
    expect(page.text).toContain('Today Spetzofai 55 min · 730 kcal Ingredients added');
    expect(page.text).toContain('Borscht');
    expect(page.text).toContain('Add ingredients for 1 day');
    expect(days[5]).toMatch(/day\s+Arsenal 21:00–23:00$/);
  });

  it('plans a recipe that is searched for', async () => {
    const page = await PageDriver.open(WeekPage);
    await page.click(page.button('Choose a recipe'));
    await page.type('Search food', 'fasol');
    await page.click(page.button('Fasolada'));
    expect(plan.choose).toHaveBeenCalledExactlyOnceWith(addDays(today, 2), 'fasolada');
    expect(page.element.querySelector('dialog')).toBeNull();
  });

  it('changes and clears a day, and says when that fails', async () => {
    plan.clear.mockRejectedValueOnce(new Error('offline'));
    const page = await PageDriver.open(WeekPage);
    await page.click(page.button('Change Today'));
    await page.click(page.button('Nothing planned'));
    expect(page.element.querySelector('dialog')?.textContent).toContain('That didn’t save.');
    await page.click(page.button('Nothing planned'));
    expect(plan.clear).toHaveBeenLastCalledWith(today);
    expect(page.element.querySelector('dialog')).toBeNull();
  });

  it('adds the ingredients of what was not added yet', async () => {
    plan.markAdded.mockImplementation(async (dates) => {
      const marked = meals.filter(({ date }) => dates.includes(date));
      meals = meals.map((meal) => ({ ...meal, added: true }));
      changed();
      return marked;
    });
    const page = await PageDriver.open(WeekPage);
    await page.click(page.button('Add ingredients for 1 day'));
    expect(plan.markAdded).toHaveBeenCalledExactlyOnceWith([tomorrow]);
    expect(addForRecipe).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ recipeId: 'borscht' }),
      expect.arrayContaining([expect.objectContaining({ id: 'beef' })]),
    );
    expect(page.button('All ingredients added').disabled).toBe(true);
    expect(TestBed.inject(Toasts).current()?.message).toBe('Ingredients added');
  });

  it('adds nothing when the other phone was first, or without a connection', async () => {
    const page = await PageDriver.open(WeekPage);
    plan.markAdded.mockResolvedValueOnce([]);
    await page.click(page.button('Add ingredients'));
    plan.markAdded.mockRejectedValueOnce(new Error('offline'));
    await page.click(page.button('Add ingredients'));
    expect(page.text).toContain('That didn’t save.');
    expect(addForRecipe).not.toHaveBeenCalled();
    expect(TestBed.inject(Toasts).current()).toBeNull();
  });
});
