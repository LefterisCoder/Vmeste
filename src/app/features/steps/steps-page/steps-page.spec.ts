import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { LocalDate } from '../../../core/dates/local-date';
import { Today } from '../../../core/dates/today';
import { I18n } from '../../../core/i18n/i18n';
import { provideI18n } from '../../../core/i18n/provide-i18n';
import { Connectivity } from '../../../shared/connectivity/connectivity';
import { DailySteps } from '../data/daily-steps';
import { STEPS_REPOSITORY, StepsRepository } from '../data/steps-repository';
import { StepsPage } from './steps-page';

const SATURDAY = '2026-12-26' as LocalDate;
const FRIDAY = '2026-12-25' as LocalDate;

const entry = (
  person: 'a' | 'b',
  date: LocalDate,
  automatic: number,
  corrected: number | null = null,
): DailySteps => ({ person, date, automatic, corrected, updatedAt: '2026-12-26T19:00:00Z' });

class FakeStepsRepository implements StepsRepository {
  entries: DailySteps[] = [
    entry('a', FRIDAY, 9900),
    entry('b', FRIDAY, 10_100),
    entry('a', SATURDAY, 6800),
    entry('b', SATURDAY, 4400),
  ];
  notify: () => void = () => undefined;
  readonly loadRange = vi.fn(async (): Promise<readonly DailySteps[]> => this.entries);
  readonly savedRange = vi.fn((): readonly DailySteps[] | undefined => undefined);
  readonly correct = vi.fn(async () => undefined);
  readonly clearCorrection = vi.fn(async () => undefined);

  onChange(listener: () => void): () => void {
    this.notify = listener;
    return () => undefined;
  }
}

describe('StepsPage', () => {
  let repository: FakeStepsRepository;
  let fixture: ComponentFixture<StepsPage>;
  const today = signal(SATURDAY);
  const online = signal(true);

  const page = () => fixture.nativeElement as HTMLElement;
  const text = () => page().textContent.replace(/\s+/g, ' ');
  const button = (name: string) => {
    const found = [...page().querySelectorAll('button')].find((element) =>
      (element.getAttribute('aria-label') ?? element.textContent).includes(name),
    );
    if (!found) {
      throw new Error(`No button named "${name}"`);
    }
    return found;
  };
  const click = async (name: string) => {
    button(name).click();
    await fixture.whenStable();
  };
  const open = async () => {
    fixture = TestBed.createComponent(StepsPage);
    await fixture.whenStable();
  };
  const type = (value: string) => {
    const field = page().querySelector('input');
    if (!field) {
      throw new Error('The sheet is not open');
    }
    field.value = value;
    field.dispatchEvent(new Event('input'));
  };

  beforeEach(async () => {
    // jsdom has the dialog element, but not its methods.
    HTMLDialogElement.prototype.showModal = function () {
      this.open = true;
    };
    HTMLDialogElement.prototype.close = function () {
      this.open = false;
      this.dispatchEvent(new Event('close'));
    };

    repository = new FakeStepsRepository();
    today.set(SATURDAY);
    online.set(true);
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideI18n(),
        { provide: STEPS_REPOSITORY, useValue: repository },
        { provide: Today, useValue: { date: today } },
        { provide: Connectivity, useValue: { online } },
      ],
    });
    await TestBed.inject(I18n).use('en');
  });

  it('shows today’s total, next stop and both people', async () => {
    await open();
    expect(page().querySelector('h1')?.textContent).toMatch(/11,200\s*of 20,000 steps together/);
    expect(text()).toContain('Next stop: ');
    expect(text()).toContain('6,800 / 10,000');
    expect(text()).toContain('4,400 / 10,000');
    expect(repository.loadRange).toHaveBeenCalledWith('2026-12-21', '2026-12-27');
  });

  it('shows the steps and the route of the day that is picked', async () => {
    await open();
    const todaysRoute = page().querySelector('h2')?.textContent;

    await click('Friday');

    expect(button('Friday').getAttribute('aria-pressed')).toBe('true');
    expect(button('Today').getAttribute('aria-pressed')).toBe('false');
    expect(text()).toContain('20,000 of 20,000');
    expect(text()).toContain('Route finished');
    expect(text()).not.toContain('Updated');
    expect(page().querySelector('h2')?.textContent).not.toBe(todaysRoute);
  });

  it('describes each day for screen readers, also without data', async () => {
    await open();
    expect(button('Friday').getAttribute('aria-label')).toMatch(/^Friday, .+ 9,900, .+ 10,100$/);
    expect(button('Tomorrow').getAttribute('aria-label')).toMatch(/no steps yet.*no steps yet/);
  });

  it('follows the language', async () => {
    await open();
    await TestBed.inject(I18n).use('el');
    await fixture.whenStable();
    expect(text()).toContain('από 20.000 βήματα μαζί');
    expect(button('Αύριο')).toBeTruthy();
  });

  it('says when there are no steps this week', async () => {
    repository.entries = [];
    await open();
    expect(text()).toContain('No steps yet this week');
  });

  it('shows an error that can be retried', async () => {
    repository.loadRange.mockRejectedValueOnce(new Error('offline'));
    await open();
    expect(text()).toContain('We couldn’t load your steps.');

    await click('Try again');
    expect(text()).toContain('11,200');
  });

  it('keeps the last numbers when a later load fails', async () => {
    await open();
    repository.loadRange.mockRejectedValueOnce(new Error('offline'));
    repository.notify();
    await fixture.whenStable();
    expect(text()).toContain('11,200');
    expect(text()).toContain('We couldn’t get the latest steps.');
  });

  it('shows changes from the other phone', async () => {
    await open();
    repository.entries = [entry('a', SATURDAY, 6800), entry('b', SATURDAY, 5400)];
    repository.notify();
    await fixture.whenStable();
    expect(text()).toContain('12,200');
  });

  it('tells you when you are offline', async () => {
    online.set(false);
    await open();
    expect(text()).toContain('You’re offline.');
  });

  it('moves to the new day at midnight', async () => {
    await open();
    today.set('2026-12-27' as LocalDate);
    await fixture.whenStable();
    expect(button('Today').getAttribute('aria-pressed')).toBe('true');
    expect(text()).toContain('0 of 20,000');
  });

  describe('correcting today', () => {
    it('starts with the current number, saves and closes', async () => {
      await open();
      await click('Friday');
      await click('Correct today');
      expect(page().querySelector('input')?.value).toBe('6800');

      type('7.500');
      await click('Save steps');

      expect(repository.correct).toHaveBeenCalledWith(SATURDAY, 7500);
      expect(page().querySelector('dialog')).toBeNull();
      expect(button('Today').getAttribute('aria-pressed')).toBe('true');
    });

    it('explains an invalid number and does not save it', async () => {
      await open();
      await click('Correct today');
      type('6.8');
      await click('Save steps');

      expect(repository.correct).not.toHaveBeenCalled();
      expect(text()).toContain('Enter a whole number from 0 to 99,999.');
      expect(page().querySelector('input')?.getAttribute('aria-invalid')).toBe('true');
    });

    it('stays open with a message when saving fails', async () => {
      repository.correct.mockRejectedValueOnce(new Error('offline'));
      await open();
      await click('Correct today');
      await click('Save steps');

      expect(page().querySelector('dialog')).not.toBeNull();
      expect(text()).toContain('That didn’t save.');
    });

    it('offers the automatic number only while a correction is in place', async () => {
      await open();
      await click('Correct today');
      expect(text()).not.toContain('Use automatic steps again');
      await click('Cancel');

      repository.entries = [entry('a', SATURDAY, 6800, 7500)];
      repository.notify();
      await fixture.whenStable();
      await click('Correct today');
      await click('Use automatic steps again');

      expect(repository.clearCorrection).toHaveBeenCalledWith(SATURDAY);
      expect(page().querySelector('dialog')).toBeNull();
    });
  });
});
