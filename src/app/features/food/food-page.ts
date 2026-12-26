import { Component } from '@angular/core';
import { PlaceholderPage } from '../../shared/placeholder-page/placeholder-page';

@Component({
  selector: 'app-food-page',
  imports: [PlaceholderPage],
  template: `<app-placeholder-page titleKey="nav.food" />`,
  styles: `
    :host {
      --page-tint: var(--color-food);
    }
  `,
})
export class FoodPage {}
