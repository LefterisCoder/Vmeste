import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { PageDriver, stubDialog } from '../../../../testing/page-driver';
import { I18n } from '../../../core/i18n/i18n';
import { provideI18n } from '../../../core/i18n/provide-i18n';
import { Reminders } from '../../../core/push/reminders';
import { RecipeSessions } from '../session/recipe-sessions';
import { AlarmSound } from './alarm-sound';
import { TimerAlarm } from './timer-alarm';

const START = 1_000_000_000;
const DISH = { el: 'Μουσακάς', en: 'Moussaka', ru: 'Мусака' };

describe('TimerAlarm', () => {
  const sound = { unlock: vi.fn(), start: vi.fn(), stop: vi.fn() };
  const setTimers = vi.fn(async () => undefined);
  const now = { value: START };

  beforeEach(async () => {
    localStorage.clear();
    vi.clearAllMocks();
    stubDialog();
    now.value = START;
    vi.spyOn(Date, 'now').mockImplementation(() => now.value);
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideI18n(),
        { provide: AlarmSound, useValue: sound },
        { provide: Reminders, useValue: { setTimers } },
      ],
    });
    await TestBed.inject(I18n).use('en');
  });
  afterEach(() => {
    vi.restoreAllMocks();
    show('visible');
  });

  const show = (state: DocumentVisibilityState) => {
    Object.defineProperty(document, 'visibilityState', { value: state, configurable: true });
    document.dispatchEvent(new Event('visibilitychange'));
  };
  const start = (step: number, endsAt: number, recipeId = 'moussaka') => {
    const sessions = TestBed.inject(RecipeSessions);
    const { timers } = sessions.get(recipeId);
    sessions.update(recipeId, { dish: DISH, timers: { ...timers, [step]: { endsAt } } });
  };
  const open = () => PageDriver.open(TimerAlarm);

  it('rings on any screen when time is up, until it is stopped', async () => {
    const page = await open();
    expect(page.text.trim()).toBe('');
    start(3, START + 40);
    await page.settle();
    expect(sound.start).not.toHaveBeenCalled();

    now.value = START + 40;
    await vi.waitFor(() => expect(page.text).toContain('Time’s up'));
    expect(page.text).toContain('Moussaka Step 4');
    expect(page.element.querySelector('dialog')?.open).toBe(true);
    expect(sound.start).toHaveBeenCalledOnce();

    await page.click(page.button('Stop'));
    expect(page.text.trim()).toBe('');
    expect(sound.stop).toHaveBeenCalled();
    expect(TestBed.inject(RecipeSessions).get('moussaka').timers[3]).toEqual({ left: 0 });
  });

  it('shows all that ended, and opens the first step', async () => {
    start(3, START - 1000);
    start(1, START - 2000, 'borscht');
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    const page = await open();
    expect(page.element.querySelectorAll('li').length).toBe(2);
    await page.click(page.button('Show the step'));
    expect(navigate).toHaveBeenCalledWith(['/food', 'borscht', 'cook']);
    expect(TestBed.inject(RecipeSessions).get('borscht').step).toBe(1);
    expect(page.text.trim()).toBe('');
  });

  it('is silent while nobody looks, and leaves it to the server', async () => {
    const page = await open();
    start(3, START + 20);
    await page.settle();
    show('hidden');
    now.value = START + 5000;
    await new Promise((resolve) => setTimeout(resolve, 50));
    await page.settle();
    expect(sound.start).not.toHaveBeenCalled();
    expect(setTimers).toHaveBeenCalledOnce();

    show('visible');
    await page.settle();
    expect(sound.start).toHaveBeenCalledOnce();
    expect(setTimers).toHaveBeenLastCalledWith([]);
  });

  it('makes no noise long after the end, and forgets it after an hour', async () => {
    start(3, START - 5 * 60_000);
    const page = await open();
    expect(page.text).toContain('Time’s up');
    expect(sound.start).not.toHaveBeenCalled();
    page.fixture.destroy();
    now.value = START + 60 * 60_000;
    expect((await open()).text.trim()).toBe('');
  });

  it('tells the server what runs, and nothing when nobody cooks', async () => {
    const page = await open();
    expect(setTimers).not.toHaveBeenCalled();
    start(3, START + 60_000);
    await page.settle();
    expect(setTimers).toHaveBeenLastCalledWith([
      { recipeId: 'moussaka', dish: 'Moussaka', step: 3, endsAt: START + 60_000 },
    ]);
    // Another step on the screen is no news.
    TestBed.inject(RecipeSessions).update('moussaka', { step: 5 });
    await page.settle();
    expect(setTimers).toHaveBeenCalledOnce();
    TestBed.inject(RecipeSessions).finishCooking('moussaka');
    await page.settle();
    expect(setTimers).toHaveBeenLastCalledWith([]);
  });

  it('asks for sound with a tap, only while a timer runs', async () => {
    const page = await open();
    document.body.click();
    expect(sound.unlock).not.toHaveBeenCalled();
    start(3, START + 60_000);
    await page.settle();
    document.body.click();
    expect(sound.unlock).toHaveBeenCalledOnce();
  });
});
