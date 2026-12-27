import { Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { I18n } from '../../../core/i18n/i18n';
import { Icon } from '../../../shared/icon/icon';
import { liveResource } from '../../../shared/live-resource/live-resource';
import { LoadError } from '../../../shared/load-error/load-error';
import { keepScreenAwake } from '../../../shared/wake-lock/keep-screen-awake';
import { Recipe } from '../data/recipe';
import { RECIPES_REPOSITORY } from '../data/recipes-repository';
import { CookingView } from '../session/cooking-view';
import { RecipeSessions } from '../session/recipe-sessions';
import { StepTimer } from './step-timer';
import { Haptic } from '../../../shared/haptics/haptic';

/** From this many characters a step gets smaller letters, so that it fits above the buttons. */
const LONG_TEXT = 110;

@Component({
  selector: 'app-cook-page',
  imports: [Haptic, Icon, LoadError, RouterLink, StepTimer],
  templateUrl: './cook-page.html',
  styleUrl: './cook-page.scss',
})
export class CookPage {
  readonly #repository = inject(RECIPES_REPOSITORY);
  readonly #sessions = inject(RecipeSessions);
  readonly #router = inject(Router);
  protected readonly i18n = inject(I18n);
  protected readonly view = inject(CookingView);

  protected readonly longText = LONG_TEXT;

  /** From the address. */
  readonly recipeId = input.required<string>();

  protected readonly recipes = liveResource<readonly Recipe[], 'list'>({
    key: () => 'list',
    load: () => this.#repository.load(),
    saved: () => this.#repository.saved(),
    onChange: (listener) => this.#repository.onChange(listener),
  });
  protected readonly recipe = computed(() =>
    this.recipes.value()?.find(({ id }) => id === this.recipeId()),
  );
  protected readonly steps = computed(() => this.recipe()?.steps);
  protected readonly index = computed(() =>
    Math.min(this.#sessions.get(this.recipeId()).step ?? 0, (this.steps()?.length ?? 1) - 1),
  );
  protected readonly isLast = computed(() => this.index() + 1 === this.steps()?.length);

  constructor() {
    keepScreenAwake();
  }

  protected goTo(index: number): void {
    this.#sessions.update(this.recipeId(), { step: index });
  }

  protected async finish(): Promise<void> {
    await this.#router.navigateByUrl('/food', { replaceUrl: true });
    this.#sessions.finishCooking(this.recipeId());
  }
}
