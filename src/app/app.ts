import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `<router-outlet />`,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      max-width: var(--page-max-width);
      min-height: 100dvh;
      margin: 0 auto;
    }
  `,
})
export class App {}
