import { Component, computed, inject, input, model } from '@angular/core';
import { LocalDate } from '../../../core/dates/local-date';
import { I18n } from '../../../core/i18n/i18n';

export interface ChartDay {
  readonly date: LocalDate;
  /** Full description for screen readers. */
  readonly label: string;
  readonly a: number | null;
  readonly b: number | null;
}

/** The top of the chart, relative to the goal. Taller days are cut off there. */
const TOP_OF_CHART = 1.2;

@Component({
  selector: 'app-week-chart',
  templateUrl: './week-chart.html',
  styleUrl: './week-chart.scss',
  host: { '[style.--goal-line]': 'goalLine' },
})
export class WeekChart {
  protected readonly i18n = inject(I18n);

  readonly days = input.required<readonly ChartDay[]>();
  readonly goal = input.required<number>();
  readonly selected = model.required<LocalDate>();

  protected readonly goalLine = 1 / TOP_OF_CHART;

  protected readonly columns = computed(() =>
    this.days().map((day) => ({
      ...day,
      weekday: this.i18n.weekdayShort(day.date),
      bars: [
        { person: 'a', height: this.#height(day.a) },
        { person: 'b', height: this.#height(day.b) },
      ],
    })),
  );

  #height(steps: number | null): number | null {
    return steps === null ? null : Math.min(100, (steps / (this.goal() * TOP_OF_CHART)) * 100);
  }
}
