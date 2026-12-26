import { Component, computed, inject, input } from '@angular/core';
import { People, PersonId } from '../../core/people/people';

/** One dot, or two overlapping ones, in the colours of the people it stands for. */
@Component({
  selector: 'app-person-mark',
  host: { role: 'img', '[attr.aria-label]': 'label() ?? names()' },
  template: `
    @for (person of people(); track person) {
      <span class="person-mark" [attr.data-person]="person"></span>
    }
  `,
  styles: `
    :host {
      display: inline-flex;
      flex-shrink: 0;
    }

    span {
      width: var(--mark-size, 0.75rem);
      height: var(--mark-size, 0.75rem);
      border-radius: 50%;
    }

    span + span {
      margin-left: calc(var(--mark-size, 0.75rem) * -0.45);
    }
  `,
})
export class PersonMark {
  readonly #people = inject(People);
  readonly people = input.required<readonly PersonId[]>();
  /** Replaces the names as the accessible label. */
  readonly label = input<string>();
  protected readonly names = computed(() =>
    this.people()
      .map((id) => this.#people.nameOf(id))
      .join(', '),
  );
}
