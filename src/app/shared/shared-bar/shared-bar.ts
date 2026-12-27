import { Component, computed, input } from '@angular/core';

/** How far we are together, with the part of each person. Put the numbers next to it as text. */
@Component({
  selector: 'app-shared-bar',
  host: { 'aria-hidden': 'true' },
  template: `
    <span class="person-mark" data-person="a" [style.width.%]="widths().a"></span>
    <span class="person-mark" data-person="b" [style.width.%]="widths().b"></span>
  `,
  styles: `
    :host {
      display: flex;
      overflow: hidden;
      height: 0.75rem;
      border-radius: var(--radius-pill);
      background: var(--color-surface);
    }

    span {
      transition: width 0.4s ease-out;
    }

    @media (prefers-reduced-motion: reduce) {
      span {
        transition: none;
      }
    }
  `,
})
export class SharedBar {
  readonly a = input.required<number>();
  readonly b = input.required<number>();
  readonly goal = input.required<number>();

  protected readonly widths = computed(() => {
    // Beyond the goal the bar stays full, still split between us.
    const full = Math.max(this.goal(), this.a() + this.b());
    return { a: (this.a() / full) * 100, b: (this.b() / full) * 100 };
  });
}
