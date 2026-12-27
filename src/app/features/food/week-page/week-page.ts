import { Component, computed, inject, resource, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { addDays, LocalDate } from '../../../core/dates/local-date';
import { Today } from '../../../core/dates/today';
import { I18n } from '../../../core/i18n/i18n';
import { saveFailedMessage } from '../../../shared/connectivity/save-failed-message';
import { Icon } from '../../../shared/icon/icon';
import { liveResource } from '../../../shared/live-resource/live-resource';
import { LoadError } from '../../../shared/load-error/load-error';
import { OfflineNotice } from '../../../shared/offline-notice/offline-notice';
import { MATCHES_REPOSITORY } from '../../matches/data/matches-repository';
import { matchDay, matchHours } from '../../matches/match-hours';
import { SUPERMARKET_REPOSITORY } from '../../supermarket/data/supermarket-repository';
import { PlannedMeal } from '../data/planned-meal';
import { Recipe } from '../data/recipe';
import { RECIPES_REPOSITORY } from '../data/recipes-repository';
import { WEEK_PLAN_REPOSITORY } from '../data/week-plan-repository';
import { recipeCard } from '../recipe-card';
import { RecipePicker } from '../recipe-picker/recipe-picker';
import { RecipeSessions } from '../session/recipe-sessions';
import { ingredientsFor } from '../week-ingredients';
import { Picture } from '../../../shared/picture/picture';
import { Haptic } from '../../../shared/haptics/haptic';
import { Toasts } from '../../../shared/toast/toasts';

const DAYS = 7;

/** What we eat today and the six days after, with all ingredients in one go. */
@Component({
  selector: 'app-week-page',
  imports: [Haptic, Picture, Icon, LoadError, OfflineNotice, RecipePicker, RouterLink],
  templateUrl: './week-page.html',
  styleUrl: './week-page.scss',
})
export class WeekPage {
  readonly #plan = inject(WEEK_PLAN_REPOSITORY);
  readonly #recipes = inject(RECIPES_REPOSITORY);
  readonly #supermarket = inject(SUPERMARKET_REPOSITORY);
  readonly #matchesRepository = inject(MATCHES_REPOSITORY);
  readonly #sessions = inject(RecipeSessions);
  readonly #today = inject(Today).date;
  readonly #toasts = inject(Toasts);
  protected readonly i18n = inject(I18n);

  protected readonly meals = liveResource<readonly PlannedMeal[], LocalDate>({
    key: () => this.#today(),
    load: () => this.#plan.load(),
    saved: () => this.#plan.saved(),
    onChange: (listener) => this.#plan.onChange(listener),
  });
  protected readonly recipes = liveResource<readonly Recipe[], 'list'>({
    key: () => 'list',
    load: () => this.#recipes.load(),
    saved: () => this.#recipes.saved(),
    onChange: (listener) => this.#recipes.onChange(listener),
  });
  readonly #matches = resource({ loader: () => this.#matchesRepository.load() });
  readonly #knownMatches = computed(
    () =>
      (this.#matches.hasValue() ? this.#matches.value() : this.#matchesRepository.saved()) ?? [],
  );

  protected readonly days = computed(() =>
    Array.from({ length: DAYS }, (_, index) => {
      const date = addDays(this.#today(), index);
      const meal = this.meals.value()?.find((planned) => planned.date === date);
      const recipe = this.recipes.value()?.find(({ id }) => id === meal?.recipeId);
      return {
        date,
        name: index === 0 ? this.i18n.translate('week.today') : this.i18n.weekdayLong(date),
        recipe: recipe && recipeCard(this.i18n, recipe),
        added: meal?.added ?? false,
        match: this.#matchOn(date),
      };
    }),
  );
  protected readonly toAdd = computed(() =>
    this.days().filter(({ recipe, added }) => recipe && !added),
  );
  protected readonly addLabel = computed(() => {
    const count = this.toAdd().length;
    return count > 0
      ? this.i18n.plural('week.add', count, { count: this.i18n.number(count) })
      : this.i18n.translate('week.allAdded');
  });
  protected readonly anyPlanned = computed(() => this.days().some(({ recipe }) => recipe));

  readonly #choosingFor = signal<LocalDate | undefined>(undefined);
  protected readonly choosing = computed(() =>
    this.days().find(({ date }) => date === this.#choosingFor()),
  );
  protected readonly saving = signal(false);
  /** Whether the last change failed, in the sheet or on the page. */
  protected readonly failed = signal(false);
  protected readonly failedMessage = saveFailedMessage();

  /** When we are busy on that day, such as "Arsenal 21:00–23:00". */
  #matchOn(date: LocalDate): string | undefined {
    const match = this.#knownMatches().find((other) => matchDay(other) === date);
    return match && this.i18n.translate('matches.inWeek', { hours: matchHours(this.i18n, match) });
  }

  protected open(date: LocalDate): void {
    this.failed.set(false);
    this.#choosingFor.set(date);
  }

  protected close(): void {
    this.failed.set(false);
    this.#choosingFor.set(undefined);
  }

  protected async choose(date: LocalDate, recipeId: string): Promise<void> {
    if (await this.#save(() => this.#plan.choose(date, recipeId))) {
      this.close();
    }
  }

  protected async clear(date: LocalDate): Promise<void> {
    if (await this.#save(() => this.#plan.clear(date))) {
      this.close();
    }
  }

  protected async addIngredients(): Promise<void> {
    await this.#save(async () => {
      const [plan, list] = await Promise.all([this.#plan.load(), this.#supermarket.load()]);
      // Only what this phone marked, because the other one may be adding at the same time.
      const meals = await this.#plan.markAdded(this.toAdd().map(({ date }) => date));
      const recipesToBuy = ingredientsFor(meals, {
        plan,
        recipes: this.recipes.value() ?? [],
        list,
        sessionOf: (id) => this.#sessions.get(id),
      });
      for (const { recipe, ingredients } of recipesToBuy) {
        await this.#supermarket.addForRecipe(
          { recipeId: recipe.id, name: recipe.name },
          ingredients,
        );
      }
      if (recipesToBuy.length > 0) {
        this.#toasts.show(this.i18n.translate('week.added'));
      }
    });
  }

  async #save(change: () => Promise<void>): Promise<boolean> {
    if (this.saving()) {
      return false;
    }
    this.failed.set(false);
    this.saving.set(true);
    try {
      await change();
      return true;
    } catch {
      this.failed.set(true);
      return false;
    } finally {
      this.saving.set(false);
    }
  }
}
