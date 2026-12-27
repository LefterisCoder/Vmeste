import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PageDriver, stubDialog } from '../../../testing/page-driver';
import { addDays, toLocalDate } from '../../core/dates/local-date';
import { I18n } from '../../core/i18n/i18n';
import { provideI18n } from '../../core/i18n/provide-i18n';
import { Task, TaskDetails } from './data/task';
import { TASKS_REPOSITORY } from './data/tasks-repository';
import { TasksPage } from './tasks-page';
import { Toasts } from '../../shared/toast/toasts';

describe('TasksPage', () => {
  const today = toLocalDate(new Date());
  const add = vi.fn<(task: TaskDetails) => Promise<void>>();
  const update = vi.fn<(id: string, task: TaskDetails) => Promise<void>>();
  const setDone = vi.fn<(id: string, done: boolean) => Promise<void>>();
  const removed = vi.fn<(ids: readonly string[]) => Promise<void>>();
  let tasks: readonly Task[];
  let page: PageDriver;

  const open = async (list: readonly Task[]) => {
    tasks = list;
    page = await PageDriver.open(TasksPage);
    await vi.waitFor(() => expect(page.element.querySelector('.skeleton')).toBeNull());
  };
  const save = async () => {
    page.element.querySelector('form')?.dispatchEvent(new Event('submit'));
    await page.settle();
  };
  const task = (title: string, details: Partial<Task> = {}): Task => ({
    id: title,
    title,
    person: 'both',
    day: null,
    remindAt: null,
    repeatHourly: false,
    done: false,
    ...details,
  });

  beforeEach(async () => {
    stubDialog();
    localStorage.clear();
    for (const change of [add, update, setDone, removed]) {
      change.mockReset().mockResolvedValue();
    }
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideI18n(),
        {
          provide: TASKS_REPOSITORY,
          useValue: {
            load: async () => tasks,
            saved: () => undefined,
            onChange: () => () => undefined,
            add,
            update,
            setDone,
            remove: removed,
          },
        },
      ],
    });
    await TestBed.inject(I18n).use('en');
  });

  it('shows what to do, for whom and when', async () => {
    await open([task('Plants', { done: true }), task('Rent', { day: addDays(today, -40) })]);
    expect(page.text).toMatch(/Today Rent Late: .+ Done Plants/);
    expect(page.element.querySelector('app-person-mark')?.children).toHaveLength(2);
  });

  it('adds a task for tomorrow with a reminder', async () => {
    await open([]);
    expect(page.text).toContain('Nothing to do');
    await page.click(page.button('Add a task'));
    await page.type('What needs doing?', '  Bins ');
    await page.click(page.input('Tomorrow'));
    await page.type('Remind at', '07:30');
    await save();
    expect(add).toHaveBeenCalledExactlyOnceWith({
      title: 'Bins',
      person: 'both',
      day: addDays(today, 1),
      remindAt: '07:30',
      repeatHourly: false,
    });
    expect(page.element.querySelector('dialog')).toBeNull();
    expect(TestBed.inject(Toasts).current()?.message).toBe('Added: Bins');
  });

  it('asks for what is missing, and for a time that is still to come', async () => {
    await open([]);
    await page.click(page.button('Add a task'));
    await page.click(page.input('Another day'));
    await save();
    expect(page.text).toContain('Write what needs doing.');
    expect(page.text).toContain('Choose a day.');
    await page.type('What needs doing?', 'Bins');
    await page.type('Day', addDays(today, -1));
    await page.type('Remind at', '09:00');
    await save();
    expect(page.text).toContain('This time has already passed.');
    expect(add).not.toHaveBeenCalled();
  });

  it('keeps an old reminder when something else changes, and drops it without a day', async () => {
    const old = task('Rent', { day: addDays(today, -1), remindAt: '09:00', person: 'a' });
    await open([old]);
    await page.click(page.button('Edit Rent'));
    await page.type('What needs doing?', 'Pay rent');
    await save();
    const { day, remindAt, person } = old;
    expect(update).toHaveBeenLastCalledWith('Rent', {
      title: 'Pay rent',
      day,
      remindAt,
      repeatHourly: false,
      person,
    });
    await page.click(page.button('Edit Rent'));
    await page.click(page.input('Any day'));
    await save();
    expect(update).toHaveBeenLastCalledWith('Rent', {
      title: 'Rent',
      day: null,
      remindAt: null,
      repeatHourly: false,
      person,
    });
  });

  it('reminds every hour, only with a day and a time', async () => {
    await open([task('Rent')]);
    await page.click(page.button('Edit Rent'));
    expect(page.text).not.toContain('Remind every hour');
    await page.click(page.input('Tomorrow'));
    await page.click(page.input('Remind every hour'));
    await save();
    expect(page.text).toContain('Choose the time of the first reminder.');
    expect(update).not.toHaveBeenCalled();
    await page.type('Remind at', '09:00');
    await save();
    const day = addDays(today, 1);
    expect(update.mock.lastCall?.[1]).toMatchObject({ day, remindAt: '09:00', repeatHourly: true });

    await open([task('Rent', { day, remindAt: '09:00', repeatHourly: true })]);
    expect(page.text).toContain('Tomorrow · from 09:00, hourly');
    await page.click(page.button('Edit Rent'));
    expect(page.input('Remind every hour').checked).toBe(true);
    await page.click(page.input('Any day'));
    await save();
    expect(update.mock.lastCall?.[1]).toMatchObject({ remindAt: null, repeatHourly: false });
  });

  it('keeps the sheet open when saving fails', async () => {
    add.mockRejectedValue(new Error('No connection'));
    await open([]);
    await page.click(page.button('Add a task'));
    await page.type('What needs doing?', 'Bins');
    await save();
    expect(page.text).toContain('That didn’t save.');
    expect(page.input('What needs doing?').value).toBe('Bins');
  });

  it('ticks, and takes the tick back when that fails', async () => {
    await open([task('Rent')]);
    setDone.mockRejectedValue(new Error('No connection'));
    await page.click(page.input('Rent: done'));
    expect(setDone).toHaveBeenCalledWith('Rent', true);
    expect(page.input('Rent: done').checked).toBe(false);
    expect(page.text).toContain('That didn’t save.');
  });

  it('removes from the sheet or all that is done, and can undo', async () => {
    await open([task('Rent'), task('Plants', { done: true }), task('Bins', { done: true })]);
    await page.click(page.button('Remove everything done'));
    expect(page.text).not.toContain('Plants');
    await page.click(page.button('Undo'));
    expect(page.text).toContain('Plants');
    await page.click(page.button('Edit Rent'));
    const remove = page.element.querySelector<HTMLElement>('dialog .remove');
    await page.click(remove as HTMLElement);
    expect(page.text).toContain('Rent removed');
    page.fixture.destroy();
    expect(removed).toHaveBeenCalledExactlyOnceWith(['Rent']);
  });

  it('offers reminders only when an open task wants one', async () => {
    await open([task('Rent'), task('Plants', { day: today, remindAt: '09:00', done: true })]);
    expect(page.element.querySelector('app-reminders-setting')).toBeNull();
    page.fixture.destroy();
    await open([task('Rent', { day: today, remindAt: '09:00' })]);
    expect(page.element.querySelector('app-reminders-setting')).not.toBeNull();
  });
});
