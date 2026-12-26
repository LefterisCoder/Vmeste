import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TabBar } from './tab-bar';

/** The four tabs and Settings. Screens outside it, such as cooking, use the full height. */
@Component({
  selector: 'app-tab-layout',
  imports: [RouterOutlet, TabBar],
  template: `
    <main><router-outlet /></main>
    <app-tab-bar />
  `,
  styles: `
    :host,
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
export class TabLayout {}
