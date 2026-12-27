import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PageDriver } from '../../../testing/page-driver';
import { addDays, LocalDate, toLocalDate } from '../../core/dates/local-date';
import { I18n } from '../../core/i18n/i18n';
import { provideI18n } from '../../core/i18n/provide-i18n';
import { PlannedMeal } from '../food/data/planned-meal';
import { WEEK_PLAN_REPOSITORY } from '../food/data/week-plan-repository';
import { Match } from '../matches/data/match';
import { MATCHES_REPOSITORY } from '../matches/data/matches-repository';
import { DailySteps } from '../steps/data/daily-steps';
import { STEPS_REPOSITORY } from '../steps/data/steps-repository';
import { SAMPLE_SHOPPING_ITEMS } from '../supermarket/data/sample-shopping-items';
import { ShoppingItem } from '../supermarket/data/shopping-item';
import { SUPERMARKET_REPOSITORY } from '../supermarket/data/supermarket-repository';
import { Task } from '../tasks/data/task';
import { TASKS_REPOSITORY } from '../tasks/data/tasks-repository';
import { Trip } from '../trips/data/trip';
import { TRIPS_REPOSITORY } from '../trips/data/trips-repository';
import { TodayPage } from './today-page';

describe('TodayPage', () => {
  const today = toLocalDate(new Date());
  let meals: readonly PlannedMeal[];
  let items: readonly ShoppingItem[];
  let tasks: readonly Task[];
  let entries: readonly DailySteps[];
  let matches: readonly Match[];
  let trips: readonly Trip[];
  let loadItems: () => Promise<readonly ShoppingItem[]>;

  const onChange = () => () => undefined;
  const saved = () => undefined;
  const matchOn = (date: LocalDate): Match => ({
    id: date,
    kickoff: new Date(`${date}T19:30`).toISOString(),
    timeKnown: true,
    opponent: 'Everton',
    home: true,
    competition: 'Premier League',
    checkedAt: new Date().toISOString(),
  });
  const walked = (person: 'a' | 'b', steps: number, date = today): DailySteps => ({
    person,
    date,
    automatic: steps,
    corrected: null,
    updatedAt: new Date().toISOString(),
  });
  const task = (title: string, day: LocalDate | null, done = false): Task => ({
    id: title,
    title,
    person: 'both',
    day,
    remindAt: null,
    repeatHourly: false,
    done,
  });
  const link = (page: PageDriver, path: string) =>
    page.element.querySelector<HTMLElement>(`a[href="${path}"]`);

  beforeEach(async () => {
    localStorage.clear();
    meals = [{ date: today, recipeId: 'borscht', added: false }];
    items = SAMPLE_SHOPPING_ITEMS;
    tasks = [];
    entries = [walked('a', 6000), walked('b', 4000)];
    matches = [];
    trips = [];
    loadItems = async () => items;
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideI18n(),
        { provide: WEEK_PLAN_REPOSITORY, useValue: { load: async () => meals, saved, onChange } },
        { provide: SUPERMARKET_REPOSITORY, useValue: { load: () => loadItems(), saved, onChange } },
        {
          provide: STEPS_REPOSITORY,
          useValue: { loadRange: async () => entries, savedRange: saved, onChange },
        },
        { provide: TASKS_REPOSITORY, useValue: { load: async () => tasks, saved, onChange } },
        { provide: TRIPS_REPOSITORY, useValue: { load: async () => trips, saved, onChange } },
        { provide: MATCHES_REPOSITORY, useValue: { load: async () => matches, saved } },
      ],
    });
    await TestBed.inject(I18n).use('en');
  });

  const open = async () => {
    const page = await PageDriver.open(TodayPage);
    await vi.waitFor(() => expect(page.text).toContain('Dinner'));
    return page;
  };

  it('shows dinner, the shopping list and the steps, and opens their screens', async () => {
    const page = await open();
    expect(link(page, '/food/borscht')?.textContent).toContain('Borscht');
    expect(page.text).toContain('6 left · Total ≈ €15');
    expect(page.text).toContain('Horn peppers, Onion, Lemons and 3 more');
    expect(link(page, '/supermarket')).not.toBeNull();
    expect(page.text).toContain('10,000 of 20,000 steps together');
    expect(link(page, '/steps')).not.toBeNull();
    const widths = [...page.element.querySelectorAll<HTMLElement>('.steps app-shared-bar span')];
    expect(widths.map(({ style }) => style.width)).toEqual(['30%', '20%']);
    expect(link(page, '/matches')).toBeNull();
  });

  it('says so when nothing is planned, bought or walked', async () => {
    // Tomorrow's dinner and yesterday's steps are not today's.
    meals = [{ date: addDays(today, 1), recipeId: 'borscht', added: false }];
    entries = [walked('a', 6000, addDays(today, -1))];
    items = items.map((item) => ({ ...item, ticked: true }));
    const page = await open();
    expect(link(page, '/food/tonight')?.textContent).toContain('Nothing planned yet');
    expect(page.text).toContain('Nothing to buy');
    expect(page.text).toContain('0 of 20,000');
    expect(page.text).toContain('Next stop: ');
  });

  it('counts the tasks for today, or all when there are none', async () => {
    tasks = [task('Lamp', null), task('Plumber', addDays(today, -1)), task('Bins', today, true)];
    const page = await open();
    const card = () => link(page, '/today/tasks')?.textContent;
    expect(card()).toContain('1 for today');
    expect(card()).toContain('Plumber');
    expect(card()).not.toContain('Lamp');
  });

  it.each([
    [[], 'Nothing to do'],
    [[task('Lamp', null), task('Bins', today, true)], '1 to do'],
  ])('says what is open when nothing is for today', async (given, text) => {
    tasks = given;
    const page = await open();
    expect(link(page, '/today/tasks')?.textContent).toContain(text);
  });

  it('keeps the bar within its width beyond the goal', async () => {
    entries = [walked('a', 30_000), walked('b', 10_000)];
    const page = await open();
    const widths = [...page.element.querySelectorAll<HTMLElement>('.steps app-shared-bar span')];
    expect(widths.map(({ style }) => style.width)).toEqual(['75%', '25%']);
  });

  it('shows the next trip, or offers to plan one', async () => {
    const trip = (name: string, days: number): Trip => ({
      id: name,
      name,
      goalCents: 900_00,
      startsOn: addDays(today, days),
      endsOn: null,
      savings: [{ id: 's', person: 'a', cents: 90_00, createdAt: new Date().toISOString() }],
    });
    trips = [trip('Paris', -30), trip('Japan', 200), trip('Lviv', 100)];
    const card = (page: PageDriver) => link(page, '/today/trips')?.textContent;
    const page = await open();
    expect(card(page)).toContain('Lviv');
    expect(card(page)).toContain('In 100 days');
    expect(card(page)).toContain('€90 of €900');
    trips = [trip('Paris', -30)];
    expect(card(await open())).toContain('No trip planned');
  });

  it.each([
    [0, 'Today 19:30–21:30'],
    [1, 'Tomorrow 19:30–21:30'],
    [2, null],
  ])('tells about a match in %i days', async (days, text) => {
    matches = [matchOn(addDays(today, days))];
    const page = await open();
    await page.settle();
    if (text) {
      expect(link(page, '/matches')?.textContent).toContain('Arsenal – Everton');
      expect(page.text).toContain(text);
    } else {
      expect(link(page, '/matches')).toBeNull();
    }
  });

  it('shows the rest when a part fails, and tries only that again', async () => {
    loadItems = () => Promise.reject(new Error('No connection'));
    const page = await open();
    expect(page.text).toContain('We couldn’t load everything.');
    expect(page.text).toContain('Borscht');
    loadItems = async () => items;
    await page.click(page.button('Try again'));
    expect(page.text).toContain('6 left');
    expect(page.text).not.toContain('We couldn’t load everything.');
  });
});
