import { Component, computed, inject, input } from '@angular/core';
import { People, PersonId } from '../../core/people/people';

/** One dot, or two next to each other, in the colours of the people it stands for. */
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
      gap: 0.1875rem;
      flex-shrink: 0;
    }

    span {
      width: 0.5625rem;
      height: 0.5625rem;
      border-radius: 50%;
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
