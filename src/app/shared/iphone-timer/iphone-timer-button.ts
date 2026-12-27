import { Component, computed, inject, input, output, signal } from '@angular/core';
import { I18n } from '../../core/i18n/i18n';
import { Haptic } from '../haptics/haptic';
import { IphoneTimerSheet } from './iphone-timer-sheet';
import { IphoneTimerShortcut } from './iphone-timer-shortcut';

/** Starts a timer in the Clock app of an iPhone. Explains first what that needs. */
@Component({
  selector: 'app-iphone-timer-button',
  imports: [Haptic, IphoneTimerSheet],
  template: `
    @if (shortcut.added()) {
      <!-- Without appHaptic: that passes the tap on, and iOS may not leave the app for that. -->
      <a class="button" [href]="link()" (click)="started.emit()">
        {{ i18n.translate('iphoneTimer.title') }}
      </a>
    } @else {
      <button type="button" appHaptic class="button" (click)="explaining.set(true)">
        {{ i18n.translate('iphoneTimer.title') }}
      </button>
    }
    @if (explaining()) {
      <app-iphone-timer-sheet (closed)="explaining.set(false)" />
    }
  `,
  styles: `
    .button {
      display: grid;
      place-items: center;
      width: 100%;
      text-align: center;
      text-decoration: none;
    }
  `,
})
export class IphoneTimerButton {
  protected readonly shortcut = inject(IphoneTimerShortcut);
  protected readonly i18n = inject(I18n);

  readonly milliseconds = input.required<number>();
  readonly started = output();

  protected readonly explaining = signal(false);
  protected readonly link = computed(() => this.shortcut.link(this.milliseconds()));
}
