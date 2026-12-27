import { Component } from '@angular/core';

/** Our logo and name, above every signed-in screen. */
@Component({
  selector: 'app-brand-bar',
  template: `
    <p lang="ru-Latn">
      <img src="favicon.svg" alt="" width="28" height="28" />
      Vmeste
    </p>
  `,
  styles: `
    :host {
      position: sticky;
      z-index: 2;
      top: env(safe-area-inset-top);
      flex-shrink: 0;
      background: var(--color-surface);
    }

    p {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      height: var(--brand-bar-height);
      padding-inline: var(--space-page);
      font-size: 1.0625rem;
      font-weight: 600;
    }

    /* Landscape: the screen itself needs the height more. */
    @media (max-height: 480px) {
      :host {
        position: static;
      }
    }
  `,
})
export class BrandBar {}
