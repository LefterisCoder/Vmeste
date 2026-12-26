import { Component, computed, inject, input } from '@angular/core';
import { I18n } from '../../../core/i18n/i18n';
import { COUNTRY_NAMES, LabelPlacement, WalkRoute } from '../data/walk-route';
import { RouteProgress } from '../logic/route-progress';

interface LabelOffset {
  readonly x: number;
  readonly y: number;
  readonly anchor: 'start' | 'end';
}

const LABEL_OFFSETS: Readonly<Record<LabelPlacement, LabelOffset>> = {
  left: { x: -13, y: 4, anchor: 'end' },
  right: { x: 13, y: 4, anchor: 'start' },
  above: { x: 4, y: -14, anchor: 'start' },
  below: { x: -10, y: 22, anchor: 'start' },
};

@Component({
  selector: 'app-route-map',
  templateUrl: './route-map.html',
  styleUrl: './route-map.scss',
})
export class RouteMap {
  protected readonly i18n = inject(I18n);

  readonly route = input.required<WalkRoute>();
  readonly progress = input.required<RouteProgress>();

  protected readonly title = computed(() => {
    const { name, country } = this.route();
    return `${this.i18n.pick(name)}, ${this.i18n.pick(COUNTRY_NAMES[country])}`;
  });

  protected readonly image = computed(() => `maps/${this.route().id}.webp`);

  protected readonly line = computed(() =>
    this.route()
      .stops.map(({ x, y }) => `${x},${y}`)
      .join(' '),
  );

  // The lines have pathLength 100, so dash lengths are percentages of the route.
  // The last gap is longer than the route, which hides the rest of the line.
  protected readonly dashA = computed(() => `${this.progress().a * 100} 200`);
  protected readonly dashB = computed(() => {
    const { a, b } = this.progress();
    return `0 ${a * 100} ${b * 100} 200`;
  });

  protected readonly stops = computed(() =>
    this.route().stops.flatMap(({ x, y, label }) => {
      if (!label) {
        return [];
      }
      const offset = LABEL_OFFSETS[label.placement];
      return {
        x,
        y,
        name: this.i18n.pick(label.name),
        labelX: x + offset.x,
        labelY: y + offset.y,
        anchor: offset.anchor,
      };
    }),
  );
}
