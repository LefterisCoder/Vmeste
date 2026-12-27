import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { STEP_GOAL_PER_PERSON, STEP_GOAL_TOGETHER } from '../../../core/config/goal';
import { addDays, LocalDate, weekOf } from '../../../core/dates/local-date';
import { Today } from '../../../core/dates/today';
import { I18n } from '../../../core/i18n/i18n';
import { People, PersonId } from '../../../core/people/people';
import { liveResource } from '../../../shared/live-resource/live-resource';
import { LoadError } from '../../../shared/load-error/load-error';
import { OfflineNotice } from '../../../shared/offline-notice/offline-notice';
import { CorrectStepsSheet } from '../correct-steps-sheet/correct-steps-sheet';
import { DailySteps, effectiveSteps } from '../data/daily-steps';
import { STEPS_REPOSITORY } from '../data/steps-repository';
import { COUNTRY_NAMES } from '../data/walk-route';
import { WALK_ROUTES } from '../data/walk-routes';
import { routeOfTheDay } from '../logic/route-of-the-day';
import { nextStop, routeProgress } from '../logic/route-progress';
import { RouteMap } from '../route-map/route-map';
import { ChartDay, WeekChart } from '../week-chart/week-chart';
import { Haptic } from '../../../shared/haptics/haptic';

@Component({
  selector: 'app-steps-page',
  imports: [Haptic, CorrectStepsSheet, LoadError, OfflineNotice, RouteMap, WeekChart],
  templateUrl: './steps-page.html',
  styleUrl: './steps-page.scss',
})
export class StepsPage {
  readonly #repository = inject(STEPS_REPOSITORY);
  readonly #people = inject(People);
  protected readonly i18n = inject(I18n);
  protected readonly today = inject(Today).date;

  protected readonly goal = STEP_GOAL_PER_PERSON;
  protected readonly goalTogether = STEP_GOAL_TOGETHER;

  readonly #week = computed(() => weekOf(this.today()));

  protected readonly entries = liveResource<readonly DailySteps[], LocalDate>({
    key: () => this.#week()[0],
    load: (monday) => this.#repository.loadRange(monday, addDays(monday, 6)),
    saved: (monday) => this.#repository.savedRange(monday),
    onChange: (listener) => this.#repository.onChange(listener),
  });
  protected readonly isEmpty = computed(() => this.entries.value()?.length === 0);

  /** Returns to today when the day changes. */
  protected readonly selected = linkedSignal(() => this.today());
  protected readonly correcting = signal(false);

  protected readonly route = computed(() => routeOfTheDay(this.selected(), WALK_ROUTES));
  protected readonly routeTitle = computed(() => {
    const { name, country } = this.route();
    return `${this.i18n.pick(name)}, ${this.i18n.pick(COUNTRY_NAMES[country])}`;
  });

  protected readonly people = computed(() =>
    this.#people.profiles().map(({ id, displayName }) => {
      const entry = this.#entry(id, this.selected());
      const steps = effectiveSteps(entry);
      return {
        id,
        displayName,
        steps,
        share: Math.min(100, ((steps ?? 0) / this.goal) * 100),
        updatedAt: entry?.updatedAt ?? null,
      };
    }),
  );
  protected readonly total = computed(() =>
    this.people().reduce((sum, { steps }) => sum + (steps ?? 0), 0),
  );
  protected readonly progress = computed(() => {
    const steps = (id: PersonId) => this.people().find((person) => person.id === id)?.steps ?? 0;
    return routeProgress(steps('a'), steps('b'), this.goalTogether);
  });

  protected readonly status = computed(() => {
    const stop = nextStop(this.route().stops, this.total(), this.goalTogether);
    return stop?.label
      ? this.i18n.translate('steps.nextStop', { stop: this.i18n.pick(stop.label.name) })
      : this.i18n.translate('steps.finished');
  });

  protected readonly dayName = computed(() => this.#dayName(this.selected()));

  /** When today's numbers last changed. Past days are final, so they show nothing. */
  protected readonly updated = computed(() => {
    const latest = this.people()
      .flatMap(({ updatedAt }) => updatedAt ?? [])
      .sort((first, second) => Date.parse(first) - Date.parse(second))
      .at(-1);
    return latest && this.selected() === this.today()
      ? this.i18n.translate('steps.updated', { time: this.i18n.time(latest) })
      : null;
  });

  protected readonly days = computed<readonly ChartDay[]>(() => {
    return this.#week().map((date) => {
      const a = effectiveSteps(this.#entry('a', date));
      const b = effectiveSteps(this.#entry('b', date));
      const label = this.i18n.translate('steps.dayLabel', {
        day: this.#dayName(date),
        nameA: this.#people.nameOf('a'),
        stepsA: this.#describe(a),
        nameB: this.#people.nameOf('b'),
        stepsB: this.#describe(b),
      });
      return { date, label, a, b };
    });
  });

  protected readonly myToday = computed(() =>
    this.#entry(this.#people.currentPerson(), this.today()),
  );

  protected correctToday(): void {
    this.selected.set(this.today());
    this.correcting.set(true);
  }

  #entry(person: PersonId, date: LocalDate): DailySteps | undefined {
    return this.entries.value()?.find((entry) => entry.person === person && entry.date === date);
  }

  #dayName(date: LocalDate): string {
    if (date === this.today()) {
      return this.i18n.translate('day.today');
    }
    if (date === addDays(this.today(), 1)) {
      return this.i18n.translate('day.tomorrow');
    }
    return this.i18n.weekdayLong(date);
  }

  #describe(steps: number | null): string {
    return steps === null ? this.i18n.translate('steps.noData') : this.i18n.number(steps);
  }
}
