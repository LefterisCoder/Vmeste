import { Component, computed, inject, linkedSignal, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LocalDate } from '../../../core/dates/local-date';
import { Today } from '../../../core/dates/today';
import { I18n } from '../../../core/i18n/i18n';
import { People } from '../../../core/people/people';
import { saveFailedMessage } from '../../../shared/connectivity/save-failed-message';
import { HapticButton } from '../../../shared/haptics/haptic-button';
import { Icon } from '../../../shared/icon/icon';
import { liveResource } from '../../../shared/live-resource/live-resource';
import { LoadError } from '../../../shared/load-error/load-error';
import { OfflineNotice } from '../../../shared/offline-notice/offline-notice';
import { SwipeCard } from '../../../shared/swipe-card/swipe-card';
import { DinnerVote } from '../data/dinner-vote';
import { DINNER_VOTES_REPOSITORY } from '../data/dinner-votes-repository';
import { PlannedMeal } from '../data/planned-meal';
import { RecipeDetails } from '../data/recipe';
import { RECIPES } from '../data/recipes';
import { WEEK_PLAN_REPOSITORY } from '../data/week-plan-repository';
import { dinnerDeck, dinnerMatches } from '../dinner-deck';
import { recipeCard } from '../recipe-card';
import { Picture } from '../../../shared/picture/picture';
import { Haptic } from '../../../shared/haptics/haptic';

const DINNERS = RECIPES.filter(({ sweet }) => !sweet);
/** How many ingredients give an idea of the dish. */
const INGREDIENTS_ON_CARD = 4;

/** Both people swipe through the same dishes. What both want tonight is a match. */
@Component({
  selector: 'app-tonight-page',
  imports: [Haptic, Picture, HapticButton, Icon, LoadError, OfflineNotice, RouterLink, SwipeCard],
  templateUrl: './tonight-page.html',
  styleUrl: './tonight-page.scss',
})
export class TonightPage {
  readonly #repository = inject(DINNER_VOTES_REPOSITORY);
  readonly #plan = inject(WEEK_PLAN_REPOSITORY);
  readonly #person = inject(People).currentPerson;
  readonly #today = inject(Today).date;
  protected readonly i18n = inject(I18n);

  protected readonly votes = liveResource<readonly DinnerVote[], LocalDate>({
    key: () => this.#today(),
    load: (date) => this.#repository.load(date),
    saved: (date) => this.#repository.saved(date),
    onChange: (listener) => this.#repository.onChange(listener),
  });
  readonly #meals = liveResource<readonly PlannedMeal[], LocalDate>({
    key: () => this.#today(),
    load: () => this.#plan.load(),
    saved: () => this.#plan.saved(),
    onChange: (listener) => this.#plan.onChange(listener),
  });

  /** The votes of this visit by recipe, ahead of the server. Null was taken back. */
  readonly #ownVotes = linkedSignal<LocalDate, ReadonlyMap<string, boolean | null>>({
    source: this.#today,
    computation: () => new Map(),
  });
  readonly #allVotes = computed<readonly DinnerVote[]>(() => {
    const date = this.#today();
    const person = this.#person();
    const own = this.#ownVotes();
    return [
      ...(this.votes.value() ?? []).filter(
        (vote) => vote.person !== person || !own.has(vote.recipeId),
      ),
      ...[...own].flatMap(([recipeId, wanted]) =>
        wanted === null ? [] : [{ date, person, recipeId, wanted }],
      ),
    ];
  });

  /** Stays the same while the other person votes, so that a card never changes under a finger. */
  readonly #current = linkedSignal<
    { date: LocalDate; deck: readonly RecipeDetails[]; votes: readonly DinnerVote[] },
    RecipeDetails | undefined
  >({
    source: () => ({
      date: this.#today(),
      votes: this.#allVotes(),
      deck: dinnerDeck(DINNERS, this.#allVotes(), this.#person(), this.#today()),
    }),
    computation: ({ date, deck, votes }, previous) => {
      const shown = previous?.source.date === date ? previous.value : undefined;
      const voted = votes.some(
        ({ person, recipeId }) => person === this.#person() && recipeId === shown?.id,
      );
      return shown && !voted ? shown : deck[0];
    },
  });
  /** A list of at most one, so that every recipe gets a new card. */
  protected readonly cards = computed(() => {
    const recipe = this.votes.value() && this.#current();
    return recipe
      ? [
          {
            ...recipeCard(this.i18n, recipe),
            note: this.i18n.pick(recipe.note),
            ingredients: recipe.ingredients
              .filter(({ usuallyAtHome }) => !usuallyAtHome)
              .slice(0, INGREDIENTS_ON_CARD)
              .map(({ name }) => this.i18n.pick(name))
              .join(' · '),
          },
        ]
      : [];
  });

  protected readonly swipeCard = viewChild(SwipeCard);

  readonly #plannedId = computed(
    () => this.#meals.value()?.find(({ date }) => date === this.#today())?.recipeId,
  );
  protected readonly matches = computed(() =>
    dinnerMatches(RECIPES, this.#allVotes()).map((recipe) => ({
      ...recipeCard(this.i18n, recipe),
      planned: recipe.id === this.#plannedId(),
    })),
  );
  protected readonly anyPlanned = computed(() => this.matches().some(({ planned }) => planned));

  /** The latest match that was not there before, on either phone. */
  readonly #newMatch = linkedSignal<readonly string[] | undefined, string | undefined>({
    source: () => this.votes.value() && dinnerMatches(RECIPES, this.#allVotes()).map((r) => r.id),
    computation: (ids, previous) => {
      const before = previous?.source;
      if (!ids || !before) {
        return undefined;
      }
      const kept = previous.value && ids.includes(previous.value) ? previous.value : undefined;
      return ids.find((id) => !before.includes(id)) ?? kept;
    },
  });
  protected readonly announcement = computed(() => {
    // Read before there is any match, because it compares with what was there earlier.
    const newMatch = this.#newMatch();
    const recipe = this.matches().find(({ id }) => id === newMatch)?.name;
    return recipe && this.i18n.translate('dinner.match', { recipe });
  });

  /** The recipes voted on during this visit, to go back through. */
  readonly #history = linkedSignal<LocalDate, readonly string[]>({
    source: this.#today,
    computation: () => [],
  });
  protected readonly canGoBack = computed(() => this.#history().length > 0);
  protected readonly failed = signal(false);
  protected readonly failedMessage = saveFailedMessage();
  #saving: Promise<void> = Promise.resolve();

  protected vote(recipeId: string, wanted: boolean): void {
    const date = this.#today();
    this.#history.update((ids) => [...ids, recipeId]);
    this.#save(date, recipeId, wanted, () => this.#repository.vote(date, recipeId, wanted));
  }

  protected goBack(): void {
    const recipeId = this.#history().at(-1);
    if (recipeId === undefined) {
      return;
    }
    const date = this.#today();
    this.#history.update((ids) => ids.slice(0, -1));
    this.#save(date, recipeId, null, () => this.#repository.takeBack(date, recipeId));
    this.#show(recipeId);
  }

  protected async eat(recipeId: string): Promise<void> {
    this.failed.set(false);
    try {
      await this.#plan.choose(this.#today(), recipeId);
    } catch {
      this.failed.set(true);
    }
  }

  /** Shows a vote at once and sends it after the earlier ones, so that the last one counts. */
  #save(
    date: LocalDate,
    recipeId: string,
    wanted: boolean | null,
    send: () => Promise<void>,
  ): void {
    this.failed.set(false);
    const before = this.#ownVotes().get(recipeId);
    this.#setOwn(recipeId, wanted);
    this.#saving = this.#saving.then(send).catch(() => {
      this.failed.set(true);
      // Unless it was changed again, or a new day started.
      if (date === this.#today() && this.#ownVotes().get(recipeId) === wanted) {
        this.#setOwn(recipeId, before);
        this.#history.update((ids) => ids.filter((id) => id !== recipeId));
        if (wanted !== null) {
          this.#show(recipeId);
        }
      }
    });
  }

  #setOwn(recipeId: string, wanted: boolean | null | undefined): void {
    this.#ownVotes.update((votes) => {
      const changed = new Map(votes);
      if (wanted === undefined) {
        changed.delete(recipeId);
      } else {
        changed.set(recipeId, wanted);
      }
      return changed;
    });
  }

  #show(recipeId: string): void {
    this.#current.set(RECIPES.find(({ id }) => id === recipeId));
  }
}
