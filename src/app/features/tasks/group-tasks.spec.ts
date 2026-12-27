import { TestBed } from '@angular/core/testing';
import { LocalDate } from '../../core/dates/local-date';
import { I18n } from '../../core/i18n/i18n';
import { provideI18n } from '../../core/i18n/provide-i18n';
import { Task } from './data/task';
import { groupTasks, isLate, whenToDo } from './group-tasks';

describe('tasks by day', () => {
  const today = '2026-12-30' as LocalDate;
  const task = (id: string, day: string | null, remindAt: string | null = null, done = false) =>
    ({ id, title: id, person: 'both', day, remindAt, done }) as Task;

  it('puts the most urgent first and leaves out empty groups', () => {
    const tasks = [
      task('some day', null),
      task('next year', '2027-01-02'),
      task('today', today),
      task('today at nine', today, '09:00'),
      task('forgotten', '2026-12-29'),
      task('done', '2026-12-29', null, true),
    ];
    const groups = groupTasks(tasks, today).map(({ id, tasks }) => [id, tasks.map((t) => t.id)]);
    expect(groups).toEqual([
      ['today', ['forgotten', 'today at nine', 'today']],
      ['later', ['next year']],
      ['anyDay', ['some day']],
      ['done', ['done']],
    ]);
    expect(groupTasks([], today)).toEqual([]);
  });

  it('knows what is late', () => {
    expect(isLate(task('x', '2026-12-29'), today)).toBe(true);
    expect(isLate(task('x', '2026-12-29', null, true), today)).toBe(false);
    expect(isLate(task('x', today), today)).toBe(false);
    expect(isLate(task('x', null), today)).toBe(false);
  });

  it('says when, in words', async () => {
    TestBed.configureTestingModule({ providers: [provideI18n()] });
    const i18n = TestBed.inject(I18n);
    await i18n.use('en');
    const when = (day: string | null, remindAt?: string) =>
      whenToDo(i18n, task('x', day, remindAt), today);
    expect(when(null)).toBeNull();
    expect(when(today, '18:00')).toBe('Today · 18:00');
    expect(when('2026-12-31')).toBe('Tomorrow');
    expect(when('2027-01-02')).toBe('Saturday, 2 January');
    expect(when('2027-01-20')).toBe('20 January');
    expect(when('2026-12-28')).toBe('28 December');
  });
});
