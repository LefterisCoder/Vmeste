import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PageDriver, stubAnimate } from '../../../../testing/page-driver';
import { LocalDate, toLocalDate } from '../../../core/dates/local-date';
import { I18n } from '../../../core/i18n/i18n';
import { provideI18n } from '../../../core/i18n/provide-i18n';
import { PersonId } from '../../../core/people/people';
import { DinnerVote } from '../data/dinner-vote';
import { DINNER_VOTES_REPOSITORY } from '../data/dinner-votes-repository';
import { PlannedMeal } from '../data/planned-meal';
import { RECIPES } from '../data/recipes';
import { WEEK_PLAN_REPOSITORY } from '../data/week-plan-repository';
import { TonightPage } from './tonight-page';

describe('TonightPage', () => {
  const today = toLocalDate(new Date());
  let votes: readonly DinnerVote[];
  let meals: readonly PlannedMeal[];
  let votesChanged: () => void;
  let mealsChanged: () => void;
  const vote = vi.fn<(date: LocalDate, recipeId: string, wanted: boolean) => Promise<void>>();
  const takeBack = vi.fn<(date: LocalDate, recipeId: string) => Promise<void>>();
  const choose = vi.fn(async (date: LocalDate, recipeId: string) => {
    meals = [{ date, recipeId, added: false }];
    mealsChanged();
  });
  const by = (person: PersonId, recipeId: string, wanted = true): DinnerVote => ({
    date: today,
    person,
    recipeId,
    wanted,
  });

  beforeEach(async () => {
    stubAnimate();
    votes = [by('b', 'borscht')];
    meals = [];
    vote.mockReset().mockResolvedValue();
    takeBack.mockReset().mockResolvedValue();
    choose.mockClear();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideI18n(),
        {
          provide: DINNER_VOTES_REPOSITORY,
          useValue: {
            load: async () => votes,
            saved: () => undefined,
            vote,
            takeBack,
            onChange: (listener: () => void) => {
              votesChanged = listener;
              return () => undefined;
            },
          },
        },
        {
          provide: WEEK_PLAN_REPOSITORY,
          useValue: {
            load: async () => meals,
            saved: () => undefined,
            choose,
            onChange: (listener: () => void) => {
              mealsChanged = listener;
              return () => undefined;
            },
          },
        },
      ],
    });
    await TestBed.inject(I18n).use('en');
  });

  const dish = (page: PageDriver) => page.element.querySelector('.card h2')?.textContent;

  it('finds a match and puts it in the week plan', async () => {
    const page = await PageDriver.open(TonightPage);
    expect(dish(page)).toBe('Borscht');
    expect(page.text).toContain('Swipe right for yes');
    await page.click(page.button('Yes please'));
    expect(vote).toHaveBeenCalledExactlyOnceWith(today, 'borscht', true);
    expect(page.text).toContain('You both want Borscht!');
    expect(dish(page)).not.toBe('Borscht');
    await page.click(page.button('Eat Borscht tonight'));
    expect(choose).toHaveBeenCalledWith(today, 'borscht');
    expect(page.text).toContain('Tonight’s dinner');
    expect(page.text).toContain('Add the ingredients in Our week');
  });

  it('goes back through the votes of this visit', async () => {
    const page = await PageDriver.open(TonightPage);
    expect(page.button('Back one').disabled).toBe(true);
    await page.click(page.button('Not tonight'));
    const second = dish(page);
    await page.click(page.button('Yes please'));
    await page.click(page.button('Back one'));
    expect(dish(page)).toBe(second);
    await page.click(page.button('Back one'));
    expect(dish(page)).toBe('Borscht');
    expect(takeBack).toHaveBeenLastCalledWith(today, 'borscht');
    expect(page.button('Back one').disabled).toBe(true);
  });

  it('keeps the card while the other person votes, and tells about a match from their phone', async () => {
    votes = [by('a', 'moussaka')];
    const page = await PageDriver.open(TonightPage);
    const shown = dish(page);
    expect(page.text).not.toContain('You both want');
    votes = [...votes, by('b', 'moussaka'), by('b', 'borscht')];
    votesChanged();
    await page.settle();
    expect(dish(page)).toBe(shown);
    expect(page.text).toContain('You both want Moussaka!');
  });

  it('does not announce matches from earlier', async () => {
    votes = [by('a', 'moussaka'), by('b', 'moussaka')];
    const page = await PageDriver.open(TonightPage);
    expect(page.text).toContain('Eat this tonight');
    expect(page.text).not.toContain('Moussaka!');
  });

  it('brings a card back when the vote was not saved', async () => {
    vote.mockRejectedValueOnce(new Error('offline'));
    const page = await PageDriver.open(TonightPage);
    await page.click(page.button('Yes please'));
    expect(page.text).toContain('That didn’t save.');
    expect(dish(page)).toBe('Borscht');
    expect(page.text).not.toContain('You both want Borscht');
    await page.click(page.button('Yes please'));
    expect(page.text).toContain('You both want Borscht!');
    expect(page.text).not.toContain('That didn’t save.');
  });

  it('says when there is nothing left', async () => {
    votes = RECIPES.map(({ id }) => by('a', id, false));
    const page = await PageDriver.open(TonightPage);
    expect(page.text).toContain('That was everything for today.');
  });

  it('shows what is in a dish', async () => {
    const page = await PageDriver.open(TonightPage);
    const ingredients = page.element.querySelector('.ingredients')?.textContent.split(' · ');
    expect(ingredients).toHaveLength(4);
    expect(ingredients).toContain('Beetroot');
  });

  it('never offers something sweet for dinner', async () => {
    votes = RECIPES.filter(({ sweet }) => !sweet).map(({ id }) => by('a', id, false));
    const page = await PageDriver.open(TonightPage);
    expect(page.text).toContain('That was everything for today.');
  });
});
