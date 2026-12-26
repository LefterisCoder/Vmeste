import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TabBar } from './core/shell/tab-bar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TabBar],
  template: `
    <main><router-outlet /></main>
    <app-tab-bar />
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
      display: flex;
      flex: 1;
      flex-direction: column;
    }

    app-tab-bar {
      position: sticky;
      bottom: 0;
      z-index: 1;
    }
  `,
})
export class App {}
