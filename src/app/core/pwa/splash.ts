import { DOCUMENT, inject, Service } from '@angular/core';

/** The opening screen, which is part of `index.html` so that it shows before Angular starts. */
@Service()
export class Splash {
  readonly #document = inject(DOCUMENT);

  /** Fades it out and removes it. Does nothing when it is already gone. */
  hide(): void {
    const splash = this.#document.getElementById('splash');
    if (!splash || splash.classList.contains('leaving')) {
      return;
    }
    splash.classList.add('leaving');
    // `transitionend` never comes when the phone asks for less motion or the page is hidden.
    setTimeout(() => splash.remove(), 250);
  }
}
