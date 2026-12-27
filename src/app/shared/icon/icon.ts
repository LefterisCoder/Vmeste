import { Component, computed, input } from '@angular/core';

const ICON_PATHS = {
  today:
    'M12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8zM12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4',
  steps:
    'M4 18c3-1 2-5 6-6s4-5 9-7M2.5 18a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0M18.5 4.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0',
  food: 'M7 3v7a2 2 0 0 0 4 0V3M9 12v9M17 3c-2 1-3 4-3 7 0 2 1 3 3 3zM17 13v8',
  supermarket: 'M6 8h12l1 12H5zM9 8a3 3 0 0 1 6 0',
  wishlist: 'M6 4h12v16l-6-4-6 4z',
  settings:
    'M4 8h9M19 8h1M4 16h1M11 16h9M18.6 8a2.6 2.6 0 1 1-5.2 0a2.6 2.6 0 1 1 5.2 0M10.6 16a2.6 2.6 0 1 1-5.2 0a2.6 2.6 0 1 1 5.2 0',
  add: 'M12 5v14M5 12h14',
  less: 'M5 12h14',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  back: 'M15 5l-7 7 7 7',
  close: 'M6 6l12 12M18 6L6 18',
  share: 'M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2',
  waiting: 'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18zM12 7v5l3 2',
  heart: 'M12 20S4 15 4 9a4 4 0 0 1 8-1.5A4 4 0 0 1 20 9c0 6-8 11-8 11z',
} as const;

export type IconName = keyof typeof ICON_PATHS;

/** A decorative icon. The link or button around it carries the accessible name. */
@Component({
  selector: 'app-icon',
  host: { 'aria-hidden': 'true' },
  template: `
    <svg viewBox="0 0 24 24">
      <path [attr.d]="path()" />
    </svg>
  `,
  styles: `
    :host {
      display: block;
      width: 1.5rem;
      height: 1.5rem;
    }

    svg {
      display: block;
      width: 100%;
      height: 100%;
      fill: var(--icon-fill, none);
      stroke: currentColor;
      stroke-width: var(--icon-stroke, 1.6);
      stroke-linecap: round;
      stroke-linejoin: round;
    }
  `,
})
export class Icon {
  readonly name = input.required<IconName>();
  protected readonly path = computed(() => ICON_PATHS[this.name()]);
}
