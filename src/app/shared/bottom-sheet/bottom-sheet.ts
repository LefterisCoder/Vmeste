import { afterNextRender, Component, ElementRef, inject, input, output } from '@angular/core';

/**
 * A modal sheet on the native dialog element, which traps focus, closes on Escape and
 * returns focus to the button that opened it. Render it with `@if` and remove it on `closed`.
 */
@Component({
  // The host has to be the native dialog itself, so this is an attribute on it.
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'dialog[appBottomSheet]',
  exportAs: 'appBottomSheet',
  host: {
    tabindex: '-1',
    '(close)': 'closed.emit()',
    '(click)': 'closeOnBackdrop($event)',
  },
  template: `<div class="content"><ng-content /></div>`,
  styleUrl: './bottom-sheet.scss',
})
export class BottomSheet {
  readonly #dialog = inject<ElementRef<HTMLDialogElement>>(ElementRef).nativeElement;
  /** Starts on the sheet itself instead of its first field, so the keyboard stays down. */
  readonly focusSheet = input(false);
  readonly closed = output();

  constructor() {
    afterNextRender(() => {
      this.#dialog.showModal();
      if (this.focusSheet()) {
        this.#dialog.focus();
      }
    });
  }

  close(): void {
    this.#dialog.close();
  }

  protected closeOnBackdrop(event: Event): void {
    // The content fills the dialog box, so a click on the dialog itself is on the backdrop.
    if (event.target === this.#dialog) {
      this.close();
    }
  }
}
