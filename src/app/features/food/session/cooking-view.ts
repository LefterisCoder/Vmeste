import { Service, signal } from '@angular/core';

export type CookingViewName = 'oneByOne' | 'allSteps';

const STORAGE_KEY = 'vmeste.cookingView';

/** How this phone shows the steps of a recipe. The last choice counts for the next recipe too. */
@Service()
export class CookingView {
  readonly #current = signal<CookingViewName>(readSaved());
  readonly current = this.#current.asReadonly();

  use(view: CookingViewName): void {
    this.#current.set(view);
    try {
      localStorage.setItem(STORAGE_KEY, view);
    } catch {
      // Storage can be blocked. The choice then lasts until the app closes.
    }
  }
}

function readSaved(): CookingViewName {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'allSteps' ? 'allSteps' : 'oneByOne';
  } catch {
    return 'oneByOne';
  }
}
