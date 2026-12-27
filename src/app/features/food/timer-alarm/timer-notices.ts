import { inject, Service } from '@angular/core';
import { Reminders, type TimerNotice } from '../../../core/push/reminders';

const STORAGE_KEY = 'vmeste.timersSent';
const RETRY_MS = 15_000;

/** Tells the server which timers run, so that it can send a message when the app is closed. */
@Service()
export class TimerNotices {
  readonly #reminders = inject(Reminders);
  #wanted: readonly TimerNotice[] = [];
  #sending = false;
  #retry: ReturnType<typeof setTimeout> | undefined;

  /** Always all of them. Sends only the last ones when it is called again in the meantime. */
  set(timers: readonly TimerNotice[]): void {
    this.#wanted = timers;
    void this.#send();
  }

  async #send(): Promise<void> {
    clearTimeout(this.#retry);
    // Most of the time nobody cooks, and then the server has nothing to forget either.
    if (this.#sending || (this.#wanted.length === 0 && !wasSent())) {
      return;
    }
    this.#sending = true;
    const timers = this.#wanted;
    try {
      // Before it is sent, because an answer can get lost.
      rememberSent(true);
      await this.#reminders.setTimers(timers);
      rememberSent(timers.length > 0);
    } catch {
      this.#retry = setTimeout(() => void this.#send(), RETRY_MS);
    }
    this.#sending = false;
    if (timers !== this.#wanted) {
      void this.#send();
    }
  }
}

function wasSent(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) !== null;
  } catch {
    return true;
  }
}

function rememberSent(sent: boolean): void {
  try {
    if (sent) {
      localStorage.setItem(STORAGE_KEY, 'true');
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Storage can be blocked. Then it asks the server once more than needed.
  }
}
