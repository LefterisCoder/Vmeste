import { DOCUMENT } from '@angular/common';
import {
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { HapticButton } from '../haptics/haptic-button';
import { Haptics } from '../haptics/haptics';

/** Smaller movements are taps. */
const DRAG_START = 8;

interface Drag {
  readonly pointer: number;
  readonly x: number;
  readonly y: number;
  /** How far the row was open when the finger came down. */
  readonly from: number;
  /** Whether it is known to be a swipe, and not a tap or a scroll. */
  readonly swiping: boolean;
}

/**
 * A row that can be swiped to the left. A short swipe uncovers a remove button, and a long one
 * removes straight away. The button can also be reached with a keyboard or a screen reader.
 */
@Component({
  selector: 'app-swipe-to-remove',
  imports: [HapticButton],
  host: {
    '[class.uncovered]': 'open() || (distance() ?? 0) > 0',
    '[class.swiping]': 'distance() !== undefined',
    '[class.will-remove]': 'willRemove()',
    '(pointerdown)': 'start($event)',
    '(pointermove)': 'move($event)',
    '(pointerup)': 'end($event)',
    '(pointercancel)': 'cancel()',
  },
  template: `
    <div class="content" [style.transform]="transform()">
      <ng-content />
    </div>
    <app-haptic-button
      #button
      [label]="label()"
      (pressed)="removed.emit()"
      (focusin)="open.set(true)"
      (focusout)="open.set(false)"
    >
      <span class="text">{{ text() }}</span>
    </app-haptic-button>
  `,
  styleUrl: './swipe-to-remove.scss',
})
export class SwipeToRemove {
  readonly #host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  readonly #haptics = inject(Haptics);
  protected readonly button = viewChild.required('button', { read: ElementRef<HTMLElement> });

  /** What the button shows, such as "Remove". */
  readonly text = input.required<string>();
  /** What the button is called for a screen reader, with the name of the item. */
  readonly label = input.required<string>();
  readonly removed = output();

  protected readonly open = signal(false);
  /** How far the row is to the left while a finger moves it. */
  protected readonly distance = signal<number | undefined>(undefined);
  protected readonly willRemove = signal(false);
  protected readonly transform = computed(() => {
    const distance = this.distance();
    if (distance !== undefined) {
      return `translateX(${-distance}px)`;
    }
    return this.open() ? 'translateX(calc(-1 * var(--button-width)))' : null;
  });

  #drag: Drag | undefined;
  #ignoreClick = false;

  constructor() {
    // Before anything in the row sees the click: a swipe must not also tick or press something.
    this.#host.addEventListener('click', (event) => this.#filterClick(event), { capture: true });
    // Otherwise the browser sees a quick swipe as scrolling too, and takes the next tap, such as on
    // undo, as a way to stop that and not as a click.
    const claimSwipe = (event: TouchEvent) => {
      if (this.#drag?.swiping && event.cancelable) {
        event.preventDefault();
      }
    };
    this.#host.addEventListener('touchmove', claimSwipe, { passive: false });

    const document = inject(DOCUMENT);
    effect((onCleanup) => {
      if (!this.open()) {
        return;
      }
      const closeFromOutside = ({ target }: Event) => {
        if (!this.#host.contains(target as Node)) {
          this.open.set(false);
        }
      };
      document.addEventListener('pointerdown', closeFromOutside);
      onCleanup(() => document.removeEventListener('pointerdown', closeFromOutside));
    });
  }

  protected start({ isPrimary, button, pointerId, clientX, clientY }: PointerEvent): void {
    this.#ignoreClick = false;
    if (isPrimary && button === 0) {
      const from = this.open() ? this.#buttonWidth() : 0;
      this.#drag = { pointer: pointerId, x: clientX, y: clientY, from, swiping: false };
    }
  }

  protected move({ pointerId, clientX, clientY }: PointerEvent): void {
    const drag = this.#drag;
    if (drag?.pointer !== pointerId) {
      return;
    }
    const left = drag.x - clientX;
    if (!drag.swiping) {
      const down = Math.abs(clientY - drag.y);
      if (Math.max(Math.abs(left), down) < DRAG_START) {
        return;
      }
      if (down >= Math.abs(left)) {
        this.#drag = undefined;
        return;
      }
      this.#drag = { ...drag, swiping: true };
      this.#host.setPointerCapture(pointerId);
    }
    const distance = Math.max(0, drag.from + left);
    this.distance.set(distance);
    const willRemove = distance > Math.max(this.#host.offsetWidth / 2, this.#buttonWidth() * 1.5);
    if (willRemove !== this.willRemove()) {
      this.willRemove.set(willRemove);
      this.#haptics.pulse();
    }
  }

  protected end({ pointerId }: PointerEvent): void {
    if (this.#drag?.pointer !== pointerId) {
      return;
    }
    if (this.#drag.swiping) {
      this.#ignoreClick = true;
      const remove = this.willRemove();
      this.#settle();
      if (remove) {
        this.removed.emit();
      }
    }
    this.#drag = undefined;
  }

  /** The browser took over, for example to scroll. */
  protected cancel(): void {
    this.#drag = undefined;
    this.#settle();
  }

  /** Stays open when the button is at least half visible. */
  #settle(): void {
    const distance = this.distance();
    if (distance !== undefined) {
      this.open.set(distance > this.#buttonWidth() / 2);
    }
    this.distance.set(undefined);
    this.willRemove.set(false);
  }

  #filterClick(event: Event): void {
    const onButton = this.button().nativeElement.contains(event.target as Node);
    const closes = this.open() && !onButton;
    if (this.#ignoreClick || closes) {
      event.preventDefault();
      event.stopPropagation();
    }
    if (closes && !this.#ignoreClick) {
      this.open.set(false);
    }
    this.#ignoreClick = false;
  }

  #buttonWidth(): number {
    return this.button().nativeElement.offsetWidth;
  }
}
