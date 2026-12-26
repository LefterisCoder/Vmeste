import {
  afterNextRender,
  Component,
  computed,
  ElementRef,
  inject,
  Injector,
  input,
  output,
  signal,
} from '@angular/core';
import { Haptics } from '../haptics/haptics';

/** Smaller movements are taps. */
const DRAG_START = 8;
/** The part of the width that a card has to move to count. */
const DECIDE_AT = 0.3;
const LEAVE_MILLISECONDS = 180;

/**
 * A card to swipe to the left for no, or to the right for yes. Always offer buttons that call
 * `leave()` too, for everyone who cannot swipe.
 */
@Component({
  selector: 'app-swipe-card',
  host: {
    '[class.swiping]': 'distance() !== 0',
    '[style.transform]': 'transform()',
    '(pointerdown)': 'start($event)',
    '(pointermove)': 'move($event)',
    '(pointerup)': 'end($event)',
    '(pointercancel)': 'reset()',
  },
  template: `
    <ng-content />
    @if (decision() !== undefined) {
      <p class="stamp" [class.yes]="decision()" aria-hidden="true">
        {{ decision() ? yes() : no() }}
      </p>
    }
  `,
  styleUrl: './swipe-card.scss',
})
export class SwipeCard {
  readonly #host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  readonly #injector = inject(Injector);
  readonly #haptics = inject(Haptics);

  /** What the card shows when letting go would mean yes, or no. */
  readonly yes = input.required<string>();
  readonly no = input.required<string>();
  /** The card is gone. True is yes. */
  readonly decided = output<boolean>();

  /** To the right, while a finger moves the card. */
  protected readonly distance = signal(0);
  protected readonly decision = signal<boolean | undefined>(undefined);
  protected readonly transform = computed(() => {
    const distance = this.distance();
    return distance === 0 ? null : transformFor(distance);
  });

  #drag: { pointer: number; x: number; y: number; swiping: boolean } | undefined;
  #leaving = false;

  constructor() {
    // Otherwise the browser sees a quick swipe as scrolling too, and swallows the next tap.
    const claimSwipe = (event: TouchEvent) => {
      if (this.#drag?.swiping && event.cancelable) {
        event.preventDefault();
      }
    };
    this.#host.addEventListener('touchmove', claimSwipe, { passive: false });
  }

  /** Moves the card away and then reports the decision. */
  async leave(yes: boolean): Promise<void> {
    if (this.#leaving) {
      return;
    }
    this.#leaving = true;
    this.#drag = undefined;
    this.decision.set(yes);
    const away = this.#host.offsetWidth * (yes ? 1.3 : -1.3);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animation = this.#host.animate(
      { transform: transformFor(away), opacity: 0 },
      { duration: still ? 0 : LEAVE_MILLISECONDS, easing: 'ease-in', fill: 'forwards' },
    );
    await animation.finished;
    this.decided.emit(yes);
    // Normally the card is replaced now. When it is still needed, it comes back.
    afterNextRender(
      () => {
        animation.cancel();
        this.#leaving = false;
        this.reset();
      },
      { injector: this.#injector },
    );
  }

  protected start({ isPrimary, button, pointerId, clientX, clientY }: PointerEvent): void {
    if (isPrimary && button === 0 && !this.#leaving) {
      this.#drag = { pointer: pointerId, x: clientX, y: clientY, swiping: false };
    }
  }

  protected move({ pointerId, clientX, clientY }: PointerEvent): void {
    const drag = this.#drag;
    if (drag?.pointer !== pointerId) {
      return;
    }
    const distance = clientX - drag.x;
    if (!drag.swiping) {
      const down = Math.abs(clientY - drag.y);
      if (Math.max(Math.abs(distance), down) < DRAG_START) {
        return;
      }
      if (down >= Math.abs(distance)) {
        this.#drag = undefined;
        return;
      }
      drag.swiping = true;
      this.#host.setPointerCapture(pointerId);
    }
    this.distance.set(distance);
    const far = Math.abs(distance) > this.#host.offsetWidth * DECIDE_AT;
    const decision = far ? distance > 0 : undefined;
    if (decision !== this.decision()) {
      this.decision.set(decision);
      this.#haptics.pulse();
    }
  }

  protected end({ pointerId }: PointerEvent): void {
    if (this.#drag?.pointer !== pointerId) {
      return;
    }
    const decision = this.decision();
    if (decision === undefined) {
      this.reset();
    } else {
      void this.leave(decision);
    }
  }

  /** Back to the middle. Also when the browser took over, for example to scroll. */
  protected reset(): void {
    if (!this.#leaving) {
      this.#drag = undefined;
      this.distance.set(0);
      this.decision.set(undefined);
    }
  }
}

/** Tilts a little, like a card held at its bottom. */
function transformFor(distance: number): string {
  return `translateX(${distance}px) rotate(${distance / 25}deg)`;
}
