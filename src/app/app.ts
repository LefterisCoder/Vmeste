import { afterRenderEffect, Component, effect, inject, Injector } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  NavigationCancel,
  NavigationEnd,
  NavigationError,
  Router,
  RouterOutlet,
} from '@angular/router';
import { filter, map, take } from 'rxjs';
import { Account } from './core/account/account';
import { FaceId } from './core/account/face-id';
import { FaceIdOffer } from './core/account/face-id-offer';
import { SignInPage } from './core/account/sign-in-page';
import { I18n } from './core/i18n/i18n';
import { BrandBar } from './core/shell/brand-bar';
import { AppUpdates } from './core/pwa/app-updates';
import { Reminders } from './core/push/reminders';
import { Splash } from './core/pwa/splash';
import { UpdateNotice } from './core/pwa/update-notice';
import { TimerAlarm } from './features/food/timer-alarm/timer-alarm';
import { LoadError } from './shared/load-error/load-error';
import { ToastBar } from './shared/toast/toast-bar';

/** Opens the screens only for a signed-in person. The address stays, so links survive signing in. */
@Component({
  selector: 'app-root',
  imports: [
    BrandBar,
    FaceIdOffer,
    LoadError,
    RouterOutlet,
    SignInPage,
    TimerAlarm,
    ToastBar,
    UpdateNotice,
  ],
  template: `
    @switch (account.status()) {
      @case ('signedIn') {
        <app-brand-bar />
        <router-outlet />
        <app-toast-bar />
        @defer (on immediate) {
          <app-timer-alarm />
        }
        @if (faceId.offered()) {
          @defer (on immediate) {
            <app-face-id-offer />
          }
        }
      }
      @case ('signedOut') {
        @defer (on immediate) {
          <app-sign-in-page />
        }
      }
      @case ('unavailable') {
        <main>
          <app-load-error message="account.unavailable" (retry)="account.start()" />
        </main>
      }
      @case ('starting') {
        <p class="visually-hidden" role="status">{{ i18n.translate('account.starting') }}</p>
      }
    }
    @if (updates.ready()) {
      @defer (on immediate) {
        <app-update-notice />
      }
    }
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      max-width: var(--page-max-width);
      min-height: 100dvh;
      margin: 0 auto;
    }

    /* What scrolls doesn't show behind the clock of the phone. */
    :host::before {
      position: sticky;
      z-index: 2;
      top: 0;
      flex-shrink: 0;
      height: env(safe-area-inset-top);
      background: var(--color-surface);
      content: '';
    }

    main {
      padding: var(--space-page);
    }
  `,
})
export class App {
  protected readonly account = inject(Account);
  protected readonly faceId = inject(FaceId);
  protected readonly updates = inject(AppUpdates);
  protected readonly i18n = inject(I18n);

  /** The first screen has loaded, or could not be. */
  readonly #opened = toSignal(
    inject(Router).events.pipe(
      filter(
        (event) =>
          event instanceof NavigationEnd ||
          event instanceof NavigationError ||
          event instanceof NavigationCancel,
      ),
      take(1),
      map(() => true),
    ),
    { initialValue: false },
  );

  constructor() {
    const splash = inject(Splash);
    afterRenderEffect(() => {
      const status = this.account.status();
      if (status !== 'starting' && (status !== 'signedIn' || this.#opened())) {
        splash.hide();
      }
    });
    const injector = inject(Injector);
    const reminders = inject(Reminders);
    // Reminders are written on the server, so it has to know the language of this phone.
    effect(() => {
      if (this.account.required && this.account.status() === 'signedIn') {
        void reminders.refresh(this.i18n.language());
      }
    });
    // Shopping changes that still wait are sent whichever screen opens first.
    effect(async () => {
      if (this.account.required && this.account.status() === 'signedIn') {
        const { SUPERMARKET_REPOSITORY } =
          await import('./features/supermarket/data/supermarket-repository');
        injector.get(SUPERMARKET_REPOSITORY);
      }
    });
  }
}
