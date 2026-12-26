import { DOCUMENT } from '@angular/common';
import { DestroyRef, inject, Service, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { SwUpdate } from '@angular/service-worker';

/** Says when a new version of the app is ready. It never reloads the page by itself. */
@Service()
export class AppUpdates {
  readonly #updates = inject(SwUpdate);
  readonly #document = inject(DOCUMENT);
  readonly #ready = signal(false);
  readonly ready = this.#ready.asReadonly();

  constructor() {
    if (!this.#updates.isEnabled) {
      return;
    }
    this.#updates.versionUpdates.pipe(takeUntilDestroyed()).subscribe(({ type }) => {
      if (type === 'VERSION_READY') {
        this.#ready.set(true);
      }
    });
    // Part of the app is missing from the phone. Loading it again repairs that.
    this.#updates.unrecoverable.pipe(takeUntilDestroyed()).subscribe(() => this.#ready.set(true));
    // An app on the Home Screen can stay open for days, so also check when it comes back.
    const check = () => {
      if (this.#document.visibilityState === 'visible') {
        this.#updates.checkForUpdate().catch(() => undefined);
      }
    };
    this.#document.addEventListener('visibilitychange', check);
    inject(DestroyRef).onDestroy(() =>
      this.#document.removeEventListener('visibilitychange', check),
    );
  }

  /** Opens the new version. */
  apply(): void {
    this.#document.location.reload();
  }

  /** The new version also opens by itself the next time the app starts. */
  later(): void {
    this.#ready.set(false);
  }
}
