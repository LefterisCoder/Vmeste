import { Component, computed, inject, resource } from '@angular/core';
import { RouterLink } from '@angular/router';
import { STEP_GOAL_TOGETHER } from '../../core/config/goal';
import { addDays, LocalDate, weekOf } from '../../core/dates/local-date';
import { Today } from '../../core/dates/today';
import { I18n } from '../../core/i18n/i18n';
import { PersonId } from '../../core/people/people';
import { Icon } from '../../shared/icon/icon';
import { liveResource } from '../../shared/live-resource/live-resource';
import { LoadError } from '../../shared/load-error/load-error';
import { OfflineNotice } from '../../shared/offline-notice/offline-notice';
import { SharedBar } from '../../shared/shared-bar/shared-bar';
import { PlannedMeal } from '../food/data/planned-meal';
import { Recipe } from '../food/data/recipe';
import { RECIPES_REPOSITORY } from '../food/data/recipes-repository';
import { WEEK_PLAN_REPOSITORY } from '../food/data/week-plan-repository';
import { recipeCard } from '../food/recipe-card';
import { MATCHES_REPOSITORY } from '../matches/data/matches-repository';
import { matchDay, matchHours } from '../matches/match-hours';
import { DailySteps, effectiveSteps } from '../steps/data/daily-steps';
import { STEPS_REPOSITORY } from '../steps/data/steps-repository';
import { ShoppingItem } from '../supermarket/data/shopping-item';
import { SUPERMARKET_REPOSITORY } from '../supermarket/data/supermarket-repository';
import { Task } from '../tasks/data/task';
import { TASKS_REPOSITORY } from '../tasks/data/tasks-repository';
import { groupTasks } from '../tasks/group-tasks';
import { Trip } from '../trips/data/trip';
import { TRIPS_REPOSITORY } from '../trips/data/trips-repository';
import { isPast, sortTrips, tripProgress, untilTrip } from '../trips/trip-progress';
import { estimatePrices, totalPrice } from '../supermarket/estimate-prices';
import { groupByAisle } from '../supermarket/group-by-aisle';
import { pictureForText } from '../../shared/picture/picture-for-text';
import { WALK_ROUTES } from '../steps/data/walk-routes';
import { routeOfTheDay } from '../steps/logic/route-of-the-day';
import { nextStop, routeProgress } from '../steps/logic/route-progress';
import { RouteMap } from '../steps/route-map/route-map';
import { Picture } from '../../shared/picture/picture';

/** How many tasks and things to buy are named. */
const NAMED_ITEMS = 3;

/** What matters today, from all the other screens. Each part opens its own screen. */
@Component({
  selector: 'app-today-page',
  imports: [Picture, Icon, LoadError, OfflineNotice, RouteMap, RouterLink, SharedBar],
  templateUrl: './today-page.html',
  styleUrl: './today-page.scss',
})
export class TodayPage {
  readonly #plan = inject(WEEK_PLAN_REPOSITORY);
  readonly #recipesRepository = inject(RECIPES_REPOSITORY);
  readonly #supermarket = inject(SUPERMARKET_REPOSITORY);
  readonly #tasksRepository = inject(TASKS_REPOSITORY);
  readonly #tripsRepository = inject(TRIPS_REPOSITORY);
  readonly #stepsRepository = inject(STEPS_REPOSITORY);
  readonly #matchesRepository = inject(MATCHES_REPOSITORY);
  readonly #today = inject(Today).date;
  protected readonly i18n = inject(I18n);

  readonly #meals = liveResource<readonly PlannedMeal[], LocalDate>({
    key: () => this.#today(),
    load: () => this.#plan.load(),
    saved: () => this.#plan.saved(),
    onChange: (listener) => this.#plan.onChange(listener),
  });
  readonly #recipes = liveResource<readonly Recipe[], 'list'>({
    key: () => 'list',
    load: () => this.#recipesRepository.load(),
    saved: () => this.#recipesRepository.saved(),
    onChange: (listener) => this.#recipesRepository.onChange(listener),
  });
  readonly #items = liveResource<readonly ShoppingItem[], 'list'>({
    key: () => 'list',
    load: () => this.#supermarket.load(),
    saved: () => this.#supermarket.saved(),
    onChange: (listener) => this.#supermarket.onChange(listener),
  });
  readonly #tasks = liveResource<readonly Task[], 'list'>({
    key: () => 'list',
    load: () => this.#tasksRepository.load(),
    saved: () => this.#tasksRepository.saved(),
    onChange: (listener) => this.#tasksRepository.onChange(listener),
  });
  readonly #trips = liveResource<readonly Trip[], 'list'>({
    key: () => 'list',
    load: () => this.#tripsRepository.load(),
    saved: () => this.#tripsRepository.saved(),
    onChange: (listener) => this.#tripsRepository.onChange(listener),
  });
  /** The whole week, because that is what the phone keeps for when there is no signal. */
  readonly #entries = liveResource<readonly DailySteps[], LocalDate>({
    key: () => weekOf(this.#today())[0],
    load: (monday) => this.#stepsRepository.loadRange(monday, addDays(monday, 6)),
    saved: (monday) => this.#stepsRepository.savedRange(monday),
    onChange: (listener) => this.#stepsRepository.onChange(listener),
  });
  readonly #matches = resource({
    params: () => this.#today(),
    loader: () => this.#matchesRepository.load(),
  });

  protected readonly date = computed(() => {
    const date = this.#today();
    // Noon on this phone, so that the format shows the same day.
    return `${this.i18n.weekdayLong(date)}, ${this.i18n.dayAndMonth(`${date}T12:00`)}`;
  });

  /** A match today or tomorrow. Without an answer it is left out: Settings shows the error. */
  protected readonly match = computed(() => {
    const matches =
      (this.#matches.hasValue() ? this.#matches.value() : this.#matchesRepository.saved()) ?? [];
    const match = matches.find(
      (other) => matchDay(other) >= this.#today() && matchDay(other) <= addDays(this.#today(), 1),
    );
    return (
      match && {
        day: this.i18n.translate(matchDay(match) === this.#today() ? 'day.today' : 'day.tomorrow'),
        hours: matchHours(this.i18n, match),
        teams: match.home ? `Arsenal – ${match.opponent}` : `${match.opponent} – Arsenal`,
      }
    );
  });

  /** Undefined while loading. `recipe` is missing when nothing is planned. */
  protected readonly dinner = computed(() => {
    const meals = this.#meals.value();
    const recipes = this.#recipes.value();
    if (!meals || !recipes) {
      return undefined;
    }
    const planned = meals.find(({ date }) => date === this.#today());
    const recipe = recipes.find(({ id }) => id === planned?.recipeId);
    return { recipe: recipe && recipeCard(this.i18n, recipe) };
  });

  protected readonly shopping = computed(() => {
    const items = this.#items.value();
    if (!items) {
      return undefined;
    }
    const inOrder = groupByAisle(items).flatMap((group) => group.items);
    const toBuy = inOrder.filter(({ ticked }) => !ticked);
    const cents = totalPrice(estimatePrices(inOrder));
    const count = this.i18n.number(toBuy.length);
    return {
      isEmpty: toBuy.length === 0,
      summary:
        cents === null
          ? this.i18n.translate('supermarket.left', { count })
          : this.i18n.translate('supermarket.leftWithPrice', {
              count,
              price: this.i18n.euros(cents),
            }),
      names: this.#firstNames(toBuy.map(({ name }) => this.i18n.pick(name))),
    };
  });

  /** Counts what is for today. When that is nothing, everything that is open. */
  protected readonly tasks = computed(() => {
    const tasks = this.#tasks.value();
    if (!tasks) {
      return undefined;
    }
    const open = groupTasks(tasks, this.#today()).filter(({ id }) => id !== 'done');
    const forToday = open.find(({ id }) => id === 'today')?.tasks ?? [];
    const shown = forToday.length > 0 ? forToday : open.flatMap((group) => group.tasks);
    return {
      isEmpty: shown.length === 0,
      summary: this.i18n.translate(forToday.length > 0 ? 'today.tasksToday' : 'today.tasksOpen', {
        count: this.i18n.number(shown.length),
      }),
      names: this.#firstNames(shown.map(({ title }) => title)),
    };
  });

  protected readonly route = computed(() => routeOfTheDay(this.#today(), WALK_ROUTES));
  protected readonly steps = computed(() => {
    const entries = this.#entries.value();
    if (!entries) {
      return undefined;
    }
    const stepsOf = (id: PersonId) =>
      effectiveSteps(entries.find(({ person, date }) => person === id && date === this.#today())) ??
      0;
    const [a, b] = [stepsOf('a'), stepsOf('b')];
    const stop = nextStop(this.route().stops, a + b, STEP_GOAL_TOGETHER);
    return {
      a,
      b,
      progress: routeProgress(a, b, STEP_GOAL_TOGETHER),
      goalNumber: STEP_GOAL_TOGETHER,
      total: this.i18n.number(a + b),
      goal: this.i18n.number(STEP_GOAL_TOGETHER),
      next: stop?.label
        ? this.i18n.translate('steps.nextStop', { stop: this.i18n.pick(stop.label.name) })
        : this.i18n.translate('steps.finished'),
    };
  });

  /** The next trip. `next` is missing when there is none. */
  protected readonly trip = computed(() => {
    const trips = this.#trips.value();
    if (!trips) {
      return undefined;
    }
    const next = sortTrips(trips, this.#today()).find((trip) => !isPast(trip, this.#today()));
    const progress = next && tripProgress(next, this.#today());
    return {
      next: next &&
        progress && {
          id: next.id,
          name: next.name,
          picture: pictureForText(next.name) ?? ('luggage' as const),
          when: untilTrip(this.i18n, next, this.#today()),
          progress,
          goalCents: next.goalCents,
          saved: this.i18n.translate('trips.savedOf', {
            saved: this.i18n.euros(progress.saved),
            goal: this.i18n.euros(next.goalCents),
          }),
        },
    };
  });

  readonly #loaded = [
    this.#meals,
    this.#recipes,
    this.#tasks,
    this.#items,
    this.#entries,
    this.#trips,
  ];
  /** Whether a part is missing, so not when only its last update failed. */
  protected readonly failed = computed(() =>
    this.#loaded.some((part) => part.failed() && part.value() === undefined),
  );

  /** Such as "Milk, Bread, Rice and 2 more". */
  #firstNames(names: readonly string[]): string {
    const more = names.length - NAMED_ITEMS;
    const first = names.slice(0, NAMED_ITEMS).join(', ');
    return more > 0
      ? `${first} ${this.i18n.translate('today.more', { count: this.i18n.number(more) })}`
      : first;
  }

  protected retry(): void {
    this.#loaded.filter((part) => part.failed()).forEach((part) => part.retry());
  }
}
