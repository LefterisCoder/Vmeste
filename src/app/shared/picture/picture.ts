import { Component, computed, input } from '@angular/core';
import { PictureName } from './picture-names';

/** A decorative picture: a drawn one, or the photo of a shop when there is one. The text next to it says what it is. */
@Component({
  selector: 'app-picture',
  template: `<img alt="" width="192" height="192" decoding="async" loading="lazy" [src]="src()" />`,
  host: { '[class.photo]': '!!photo()' },
  styles: `
    :host {
      display: block;
      flex-shrink: 0;
      width: var(--picture-size, 2rem);
      height: var(--picture-size, 2rem);
      /* Otherwise a finger drags the picture and not the row. */
      pointer-events: none;
    }

    img {
      display: block;
      width: 100%;
      height: 100%;
    }

    :host(.photo) img {
      border-radius: var(--radius-picture);
    }
  `,
})
export class Picture {
  readonly name = input.required<PictureName>();
  readonly photo = input<string | null>();
  protected readonly src = computed(() => this.photo() || `pictures/${this.name()}.webp`);
}
