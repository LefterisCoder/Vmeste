import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Account } from './core/account/account';
import { FaceId } from './core/account/face-id';
import { FaceIdOffer } from './core/account/face-id-offer';
import { SignInPage } from './core/account/sign-in-page';
import { I18n } from './core/i18n/i18n';
import { LoadError } from './shared/load-error/load-error';

/** Opens the screens only for a signed-in person. The address stays, so links survive signing in. */
@Component({
  selector: 'app-root',
  imports: [FaceIdOffer, LoadError, RouterOutlet, SignInPage],
  template: `
    @switch (account.status()) {
      @case ('signedIn') {
        <router-outlet />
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
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      max-width: var(--page-max-width);
      min-height: 100dvh;
      margin: 0 auto;
    }

    main {
      padding: calc(var(--space-page) + env(safe-area-inset-top)) var(--space-page);
    }
  `,
})
export class App {
  protected readonly account = inject(Account);
  protected readonly faceId = inject(FaceId);
  protected readonly i18n = inject(I18n);
}
