import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { I18n } from '../../../core/i18n/i18n';
import { People } from '../../../core/people/people';
import { Icon } from '../../../shared/icon/icon';
import { liveResource } from '../../../shared/live-resource/live-resource';
import { LoadError } from '../../../shared/load-error/load-error';
import { keepScreenAwake } from '../../../shared/wake-lock/keep-screen-awake';
import { Recipe } from '../data/recipe';
import { RECIPES_REPOSITORY } from '../data/recipes-repository';
import { RecipeSessions } from '../session/recipe-sessions';
import { formatClock, isRunning, timeLeft, toggleTimer } from '../session/timer-state';

@Component({
  selector: 'app-cook-page',
  imports: [Icon, LoadError, RouterLink],
  templateUrl: './cook-page.html',
  styleUrl: './cook-page.scss',
})
export class CookPage {
  readonly #repository = inject(RECIPES_REPOSITORY);
  readonly #sessions = inject(RecipeSessions);
  readonly #people = inject(People);
  readonly #router = inject(Router);
  protected readonly i18n = inject(I18n);

  /** From the address. */
  readonly recipeId = input.required<string>();

  protected readonly recipes = liveResource<readonly Recipe[], 'list'>({
    key: () => 'list',
    load: () => this.#repository.load(),
    saved: () => this.#repository.saved(),
    onChange: (listener) => this.#repository.onChange(listener),
  });
  protected readonly steps = computed(
    () => this.recipes.value()?.find(({ id }) => id === this.recipeId())?.steps,
  );
  readonly #session = computed(() => this.#sessions.get(this.recipeId()));
  protected readonly index = computed(() =>
    Math.min(this.#session().step ?? 0, (this.steps()?.length ?? 1) - 1),
  );
  protected readonly isLast = computed(() => this.index() + 1 === this.steps()?.length);

  protected readonly step = computed(() => {
    const step = this.steps()?.[this.index()];
    return (
      step && {
        text: this.i18n.pick(step.text),
        meanwhile: step.meanwhile && {
          person: step.meanwhile.person,
          title: this.i18n.translate('cook.meanwhile', {
            name: this.#people.nameOf(step.meanwhile.person),
          }),
          task: this.i18n.pick(step.meanwhile.task),
        },
      }
    );
  });

  readonly #now = signal(Date.now());
  readonly #duration = computed(() => (this.steps()?.[this.index()]?.minutes ?? 0) * 60_000);
  readonly #timer = computed(
    () => this.#session().timers[this.index()] ?? { left: this.#duration() },
  );
  readonly #running = computed(() => isRunning(this.#timer(), this.#now()));
  protected readonly timer = computed(() => {
    if (this.#duration() === 0) {
      return null;
    }
    const left = timeLeft(this.#timer(), this.#now());
    return {
      clock: formatClock(left),
      finished: left === 0,
      action: this.i18n.translate(
        left === 0 ? 'cook.again' : this.#running() ? 'cook.pause' : 'cook.start',
      ),
    };
  });

  constructor() {
    keepScreenAwake();
    effect((onCleanup) => {
      if (this.#running()) {
        const interval = setInterval(() => this.#now.set(Date.now()), 250);
        onCleanup(() => clearInterval(interval));
      }
    });
  }

  protected toggleTimer(): void {
    const now = Date.now();
    const timer = toggleTimer(this.#timer(), this.#duration(), now);
    this.#now.set(now);
    this.#sessions.update(this.recipeId(), {
      step: this.index(),
      timers: { ...this.#session().timers, [this.index()]: timer },
    });
  }

  protected goTo(index: number): void {
    this.#now.set(Date.now());
    this.#sessions.update(this.recipeId(), { step: index });
  }

  protected async finish(): Promise<void> {
    await this.#router.navigateByUrl('/food', { replaceUrl: true });
    this.#sessions.finishCooking(this.recipeId());
  }
}
