import { Service, signal } from '@angular/core';

/** Long enough to read a name, short enough not to be in the way. */
const TOAST_MS = 3000;

export interface Toast {
  readonly message: string;
}

/** Short confirmations. `ToastBar` shows them above every signed-in screen. */
@Service()
export class Toasts {
  readonly #current = signal<Toast | null>(null);
  readonly current = this.#current.asReadonly();
  #timer: ReturnType<typeof setTimeout> | undefined;

  /** Replaces the last one, so that adding many things quickly never makes a queue. */
  show(message: string): void {
    clearTimeout(this.#timer);
    this.#current.set({ message });
    this.#timer = setTimeout(() => this.#current.set(null), TOAST_MS);
  }
}
