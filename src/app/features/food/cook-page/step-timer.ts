import { Component, computed, effect, inject, input, signal } from '@angular/core';
import type { LocalizedText } from '../../../core/i18n/language';
import { I18n } from '../../../core/i18n/i18n';
import { RecipeSessions } from '../session/recipe-sessions';
import { formatClock, isRunning, timeLeft, toggleTimer } from '../session/timer-state';
import { Haptic } from '../../../shared/haptics/haptic';
import { IphoneTimerButton } from '../../../shared/iphone-timer/iphone-timer-button';
import { IphoneTimerShortcut } from '../../../shared/iphone-timer/iphone-timer-shortcut';

/** The timer of one cooking step. It keeps running while other steps are on the screen. */
@Component({
  selector: 'app-step-timer',
  imports: [Haptic, IphoneTimerButton],
  template: `
    <div>
      <p class="time-up" role="alert">
        @if (left() === 0) {
          {{ i18n.translate('cook.timeUp') }}
        }
      </p>
      <span class="clock" role="timer">{{ clock() }}</span>
    </div>
    <button type="button" appHaptic class="button" (click)="toggle()">{{ action() }}</button>
    @if (iphoneTimer.supported) {
      <app-iphone-timer-button [milliseconds]="left() || duration()" (started)="start()" />
    }
  `,
  styleUrl: './step-timer.scss',
})
export class StepTimer {
  readonly #sessions = inject(RecipeSessions);
  protected readonly iphoneTimer = inject(IphoneTimerShortcut);
  protected readonly i18n = inject(I18n);

  readonly recipeId = input.required<string>();
  /** The name of the recipe, which the alarm shows. */
  readonly dish = input.required<LocalizedText>();
  /** Which step, counted from 0. */
  readonly step = input.required<number>();
  readonly minutes = input.required<number>();

  readonly #now = signal(Date.now());
  protected readonly duration = computed(() => this.minutes() * 60_000);
  readonly #session = computed(() => this.#sessions.get(this.recipeId()));
  readonly #timer = computed(
    () => this.#session().timers[this.step()] ?? { left: this.duration() },
  );
  readonly #running = computed(() => isRunning(this.#timer(), this.#now()));
  protected readonly left = computed(() => timeLeft(this.#timer(), this.#now()));
  protected readonly clock = computed(() => formatClock(this.left()));
  protected readonly action = computed(() =>
    this.i18n.translate(
      this.left() === 0 ? 'cook.again' : this.#running() ? 'cook.pause' : 'cook.start',
    ),
  );

  constructor() {
    effect((onCleanup) => {
      if (this.#running()) {
        const tick = () => this.#now.set(Date.now());
        // At once, because time has passed when another step's timer comes on the screen.
        tick();
        const interval = setInterval(tick, 250);
        onCleanup(() => clearInterval(interval));
      }
    });
  }

  /** The clock on this screen goes along with the one of the iPhone. */
  protected start(): void {
    if (!this.#running()) {
      this.toggle();
    }
  }

  protected toggle(): void {
    const now = Date.now();
    const timer = toggleTimer(this.#timer(), this.duration(), now);
    this.#now.set(now);
    this.#sessions.update(this.recipeId(), {
      dish: this.dish(),
      step: this.step(),
      timers: { ...this.#session().timers, [this.step()]: timer },
    });
  }
}
