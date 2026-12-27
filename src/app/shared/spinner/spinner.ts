import { Component } from '@angular/core';

/** Something is going on. Decorative, so say in a text next to it what it is. */
@Component({
  selector: 'app-spinner',
  template: '',
  host: { 'aria-hidden': 'true' },
  styles: `
    :host {
      display: block;
      width: 1.25rem;
      height: 1.25rem;
      border: 2px solid var(--color-line);
      border-top-color: var(--color-accent);
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
      to {
        transform: rotate(1turn);
      }
    }
  `,
})
export class Spinner {}
