import { Component, computed, input } from '@angular/core';

const ICON_PATHS = {
  today:
    'M12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8zM12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4',
  steps:
    'M5 13V8a3 3 0 0 1 6 0c0 2-1 3-1 5zM5 16h5v1a2.5 2.5 0 0 1-5 0zM14 16v-5a3 3 0 0 1 6 0c0 2-1 3-1 5zM14 19h5a2.5 2.5 0 0 1-5 0z',
  food: 'M3 11h18a9 9 0 0 1-5 8H8a9 9 0 0 1-5-8zM9 7c-1-1.5 1-2 0-4M14 7c-1-1.5 1-2 0-4',
  supermarket: 'M3 10h18l-2 10H5zM7 10l4-7M17 10l-4-7M10 14v3M14 14v3',
  wishlist: 'M3 4h8l10 10-7 7L3 11zM7.5 8h.01',
  settings:
    'M4 7h9M19 7h1M4 17h1M11 17h9M18.6 7a2.6 2.6 0 1 1-5.2 0a2.6 2.6 0 1 1 5.2 0M10.6 17a2.6 2.6 0 1 1-5.2 0a2.6 2.6 0 1 1 5.2 0',
  add: 'M12 5v14M5 12h14',
  less: 'M5 12h14',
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
      width: 1.625rem;
      height: 1.625rem;
    }

    svg {
      display: block;
      width: 100%;
      height: 100%;
      fill: var(--icon-fill, none);
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
  `,
})
export class Icon {
  readonly name = input.required<IconName>();
  protected readonly path = computed(() => ICON_PATHS[this.name()]);
}
