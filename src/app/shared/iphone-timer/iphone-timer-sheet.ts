import { Component, inject, output, viewChild } from '@angular/core';
import { TIMER_SHORTCUT_LINK } from '../../core/config/timer-shortcut';
import { I18n } from '../../core/i18n/i18n';
import { BottomSheet } from '../bottom-sheet/bottom-sheet';
import { Haptic } from '../haptics/haptic';
import { IphoneTimerShortcut } from './iphone-timer-shortcut';

/** Explains how to add the Shortcut that starts a timer in the Clock app. */
@Component({
  selector: 'app-iphone-timer-sheet',
  imports: [BottomSheet, Haptic],
  template: `
    <dialog
      appBottomSheet
      [focusSheet]="true"
      aria-labelledby="iphone-timer-title"
      (closed)="closed.emit()"
    >
      <h2 id="iphone-timer-title">{{ i18n.translate('iphoneTimer.title') }}</h2>
      <p>{{ i18n.translate('iphoneTimer.about') }}</p>
      <p>{{ i18n.translate('iphoneTimer.add') }}</p>
      <a appHaptic class="button" [href]="shortcutLink" target="_blank" rel="noopener">
        {{ i18n.translate('setUp.getShortcut') }}
      </a>
      <p>{{ i18n.translate('iphoneTimer.then') }}</p>
      <button type="button" appHaptic class="button button--strong" (click)="confirm()">
        {{ i18n.translate('iphoneTimer.added') }}
      </button>
      <button type="button" appHaptic class="button" (click)="sheet().close()">
        {{ i18n.translate('common.close') }}
      </button>
    </dialog>
  `,
  styles: `
    h2 {
      font-size: 1.25rem;
      font-weight: 600;
      line-height: 1.25;
    }

    p {
      margin: 0.75rem 0 0;
      line-height: 1.5;
    }

    .button {
      display: grid;
      place-items: center;
      width: 100%;
      margin-top: 0.75rem;
      text-align: center;
      text-decoration: none;
    }
  `,
})
export class IphoneTimerSheet {
  readonly #shortcut = inject(IphoneTimerShortcut);
  protected readonly i18n = inject(I18n);
  protected readonly sheet = viewChild.required(BottomSheet);
  protected readonly shortcutLink = TIMER_SHORTCUT_LINK;
  readonly closed = output();

  protected confirm(): void {
    this.#shortcut.confirmAdded();
    this.sheet().close();
  }
}
