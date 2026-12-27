import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Account } from '../../core/account/account';
import { Today } from '../../core/dates/today';
import { I18n } from '../../core/i18n/i18n';
import { Language, LANGUAGE_NAMES, LANGUAGES } from '../../core/i18n/language';
import { People } from '../../core/people/people';
import { Icon } from '../../shared/icon/icon';
import { IphoneTimerSheet } from '../../shared/iphone-timer/iphone-timer-sheet';
import { IphoneTimerShortcut } from '../../shared/iphone-timer/iphone-timer-shortcut';
import { liveResource } from '../../shared/live-resource/live-resource';
import { LoadError } from '../../shared/load-error/load-error';
import { OfflineNotice } from '../../shared/offline-notice/offline-notice';
import { PersonMark } from '../../shared/person-mark/person-mark';
import { RemindersSetting } from '../../shared/reminders-setting/reminders-setting';
import { SUPERMARKET_REPOSITORY } from '../supermarket/data/supermarket-repository';
import { FaceIdSetting } from './face-id-setting/face-id-setting';
import { STEPS_CONNECTION_REPOSITORY, StepsConnection } from './data/steps-connection';
import { lastSent } from './last-sent';
import { SetUpSheet } from './set-up-sheet/set-up-sheet';
import { ListAlertsSetting } from './list-alerts-setting/list-alerts-setting';
import { Haptic } from '../../shared/haptics/haptic';

@Component({
  selector: 'app-settings-page',
  imports: [
    Haptic,
    FaceIdSetting,
    Icon,
    IphoneTimerSheet,
    LoadError,
    OfflineNotice,
    PersonMark,
    RouterLink,
    SetUpSheet,
    RemindersSetting,
    ListAlertsSetting,
  ],
  templateUrl: './settings-page.html',
  styleUrl: './settings-page.scss',
})
export class SettingsPage {
  readonly #repository = inject(STEPS_CONNECTION_REPOSITORY);
  readonly #supermarket = inject(SUPERMARKET_REPOSITORY);
  readonly #people = inject(People);
  readonly #today = inject(Today).date;
  protected readonly i18n = inject(I18n);
  protected readonly languages = LANGUAGES.map((id) => ({ id, name: LANGUAGE_NAMES[id] }));
  protected readonly failed = signal(false);
  protected readonly settingUp = signal(false);
  protected readonly addingTimer = signal(false);
  protected readonly iphoneTimer = inject(IphoneTimerShortcut);
  protected readonly account = inject(Account);
  protected readonly signingOut = signal(false);
  protected readonly signOutFailed = signal(false);
  /** Shopping changes that signing out would lose. Shown as a question before it happens. */
  protected readonly unsent = signal<string | null>(null);
  protected readonly myName = computed(() => this.#people.nameOf(this.#people.currentPerson()));

  protected readonly connections = liveResource<readonly StepsConnection[], 'status'>({
    key: () => 'status',
    load: () => this.#repository.load(),
    saved: () => this.#repository.saved(),
    onChange: (listener) => this.#repository.onChange(listener),
  });
  protected readonly statuses = computed(() =>
    this.connections.value()?.map(({ person, lastSentAt }) => ({
      person,
      mark: [person],
      name: this.#people.nameOf(person),
      status: this.#describe(lastSentAt),
    })),
  );
  protected readonly myLastSentAt = computed(
    () =>
      this.connections.value()?.find(({ person }) => person === this.#people.currentPerson())
        ?.lastSentAt ?? null,
  );

  protected async choose(language: Language, radio: HTMLInputElement): Promise<void> {
    this.failed.set(false);
    try {
      await this.i18n.use(language);
    } catch {
      this.failed.set(true);
      // The browser already moved the selection, so put it back on the active language.
      radio.checked = false;
      const active = radio.form?.elements.namedItem(`language-${this.i18n.language()}`);
      if (active instanceof HTMLInputElement) {
        active.checked = true;
      }
    }
  }

  protected async askToSignOut(): Promise<void> {
    const count = this.#supermarket.waiting();
    if (count === 0) {
      await this.signOut();
      return;
    }
    this.unsent.set(this.i18n.plural('account.unsent', count, { count: this.i18n.number(count) }));
  }

  protected async signOut(): Promise<void> {
    this.unsent.set(null);
    this.signOutFailed.set(false);
    this.signingOut.set(true);
    try {
      await this.account.signOut();
    } catch {
      this.signOutFailed.set(true);
      this.signingOut.set(false);
    }
  }

  #describe(lastSentAt: string | null): string {
    const sent = lastSent(lastSentAt, this.#today());
    switch (sent.kind) {
      case 'never':
        return this.i18n.translate('settings.notConnected');
      case 'today':
        return this.i18n.translate('settings.sentToday', { time: this.i18n.time(sent.at) });
      case 'yesterday':
        return this.i18n.translate('settings.sentYesterday', { time: this.i18n.time(sent.at) });
      case 'earlier':
        return this.i18n.translate('settings.sentOn', {
          date: this.i18n.dayAndMonth(sent.at),
          time: this.i18n.time(sent.at),
        });
    }
  }
}
