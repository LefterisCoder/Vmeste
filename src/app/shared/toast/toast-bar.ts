import { Component, computed, inject } from '@angular/core';
import { Icon } from '../icon/icon';
import { Toasts } from './toasts';

/**
 * Shows the toasts in place of the logo bar. At the bottom, the keyboard would cover them and they would
 * share their place with the undo bar.
 */
@Component({
  selector: 'app-toast-bar',
  imports: [Icon],
  template: `
    @for (toast of toasts(); track toast) {
      <p animate.leave="leaving">
        <app-icon name="check" />
        <span>{{ toast.message }}</span>
      </p>
    }
  `,
  // Always there, because screen readers only announce what changes inside.
  host: { role: 'status' },
  styles: `
    :host {
      position: fixed;
      z-index: 3;
      top: calc(env(safe-area-inset-top) + 0.25rem);
      right: 0;
      left: 0;
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      /* A little wider than the page, or the logo looks out from behind the round corner. */
      width: calc(100% - var(--space-page));
      max-width: calc(var(--page-max-width) - var(--space-page));
      margin-inline: auto;
      /* Whatever is below can still be tapped. */
      pointer-events: none;
    }

    p {
      /* One on top of the other while the last one leaves. */
      grid-area: 1 / 1;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      min-width: 0;
      min-height: 2.5rem;
      padding: 0.5rem 1rem 0.5rem 0.75rem;
      border-radius: var(--radius-button);
      background: var(--color-ink);
      color: var(--color-surface);
      font-size: 0.9375rem;
      font-weight: 500;
      line-height: 1.35;
      animation: drop-in 0.2s ease-out;
    }

    app-icon {
      flex-shrink: 0;
      width: 1.25rem;
      height: 1.25rem;
    }

    span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .leaving {
      animation: fade-out 0.2s ease-in forwards;
    }

    @keyframes drop-in {
      from {
        opacity: 0;
        transform: translateY(-0.75rem);
      }
    }

    @keyframes fade-out {
      to {
        opacity: 0;
      }
    }
  `,
})
export class ToastBar {
  readonly #toasts = inject(Toasts);
  /** At most one. In a list, the same text twice is still a new toast. */
  protected readonly toasts = computed(() => {
    const toast = this.#toasts.current();
    return toast ? [toast] : [];
  });
}
