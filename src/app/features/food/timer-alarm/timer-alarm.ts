import { DOCUMENT } from '@angular/common';
import {
  afterRenderEffect,
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { I18n } from '../../../core/i18n/i18n';
import type { TimerNotice } from '../../../core/push/reminders';
import { Haptic } from '../../../shared/haptics/haptic';
import { keepScreenAwake } from '../../../shared/wake-lock/keep-screen-awake';
import { RecipeSessions } from '../session/recipe-sessions';
import { AlarmSound } from './alarm-sound';
import { type RunningTimer, runningTimers } from './running-timers';
import { TimerNotices } from './timer-notices';

/** When someone comes back later than this, they saw the message and need no noise. */
const RING_WITHIN = 60_000;

/**
 * Rings when a cooking timer is over, whichever screen is open. While nobody looks at the app it
 * leaves that to a message from the server, and shows what ended as soon as someone does.
 */
@Component({
  selector: 'app-timer-alarm',
  imports: [Haptic],
  template: `
    @if (ended().length > 0) {
      <dialog #dialog role="alertdialog" aria-labelledby="time-up" (cancel)="stop()">
        <h2 id="time-up">{{ i18n.translate('cook.timeUp') }}</h2>
        <ul>
          @for (timer of ended(); track timer.recipeId + timer.step) {
            <li>
              @if (timer.dish; as dish) {
                <strong>{{ i18n.pick(dish) }}</strong>
              }
              {{ i18n.translate('alarm.step', { step: i18n.number(timer.step + 1) }) }}
            </li>
          }
        </ul>
        <button type="button" appHaptic class="button button--strong" (click)="stop()">
          {{ i18n.translate('alarm.stop') }}
        </button>
        <button type="button" appHaptic class="button" (click)="showStep()">
          {{ i18n.translate('alarm.showStep') }}
        </button>
      </dialog>
    }
  `,
  styleUrl: './timer-alarm.scss',
  host: {
    '(document:click)': 'unlockSound()',
    '(document:visibilitychange)': 'check()',
  },
})
export class TimerAlarm {
  readonly #sessions = inject(RecipeSessions);
  readonly #sound = inject(AlarmSound);
  readonly #notices = inject(TimerNotices);
  readonly #router = inject(Router);
  readonly #document = inject(DOCUMENT);
  protected readonly i18n = inject(I18n);
  private readonly dialog = viewChild<ElementRef<HTMLDialogElement>>('dialog');

  /** The last moment when someone could see the app. */
  readonly #seenAt = signal(this.#document.visibilityState === 'visible' ? Date.now() : 0);
  readonly #timers = computed(() => runningTimers(this.#sessions.all(), this.#seenAt()));
  protected readonly ended = computed(() =>
    this.#timers().filter(({ endsAt }) => endsAt <= this.#seenAt()),
  );
  readonly #waiting = computed(() =>
    this.#timers().filter(({ endsAt }) => endsAt > this.#seenAt()),
  );
  readonly #messages = computed<readonly TimerNotice[]>(
    () =>
      this.#waiting().map(({ recipeId, dish, step, endsAt }) => ({
        recipeId,
        dish: dish ? this.i18n.pick(dish) : 'Vmeste',
        step,
        endsAt,
      })),
    { equal: (a, b) => JSON.stringify(a) === JSON.stringify(b) },
  );

  readonly #isWaiting = computed(() => this.#waiting().length > 0);

  constructor() {
    // A phone that locks itself cannot ring.
    keepScreenAwake(this.#isWaiting);
    effect((onCleanup) => {
      const next = this.#waiting().at(0);
      if (next) {
        const timeout = setTimeout(() => this.check(), Math.max(0, next.endsAt - Date.now()));
        onCleanup(() => clearTimeout(timeout));
      }
    });
    effect(() => this.#notices.set(this.#messages()));
    effect((onCleanup) => {
      if (this.ended().some(({ endsAt }) => this.#seenAt() - endsAt < RING_WITHIN)) {
        this.#sound.start();
        onCleanup(() => this.#sound.stop());
      }
    });
    afterRenderEffect(() => {
      const dialog = this.dialog()?.nativeElement;
      if (dialog && !dialog.open) {
        dialog.showModal();
      }
    });
  }

  protected check(): void {
    if (this.#document.visibilityState === 'visible') {
      this.#seenAt.set(Date.now());
    }
  }

  /** Any tap will do, also the one that starts the timer. */
  protected unlockSound(): void {
    if (this.#timers().length > 0) {
      this.#sound.unlock();
    }
  }

  protected stop(): void {
    this.ended().forEach((timer) => this.#markHeard(timer));
  }

  protected showStep(): void {
    const { recipeId, step } = this.ended()[0];
    this.stop();
    this.#sessions.update(recipeId, { step });
    void this.#router.navigate(['/food', recipeId, 'cook']);
  }

  /** The step still says that time is up, and can start again. */
  #markHeard({ recipeId, step }: RunningTimer): void {
    const { timers } = this.#sessions.get(recipeId);
    this.#sessions.update(recipeId, { timers: { ...timers, [step]: { left: 0 } } });
  }
}
