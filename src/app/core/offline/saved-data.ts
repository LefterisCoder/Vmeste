import { Service } from '@angular/core';

/** Raise the number when the shape of anything saved changes. Older data is then ignored. */
const PREFIX = 'vmeste.saved.1.';
const OWNER = 'owner';

/**
 * What this phone keeps to work without a signal: the last lists it loaded and the changes that
 * still have to be sent. It belongs to one account and is deleted when that person signs out.
 */
@Service()
export class SavedData {
  /** For what the phone refuses to store, because storage is full or blocked. */
  readonly #unsaved = new Map<string, unknown>();

  /** The type is what the same version of the app wrote under this key. */
  read<T>(key: string): T | undefined {
    if (this.#unsaved.has(key)) {
      return this.#unsaved.get(key) as T;
    }
    try {
      const text = localStorage.getItem(PREFIX + key);
      return text === null ? undefined : (JSON.parse(text) as T);
    } catch {
      return undefined;
    }
  }

  write(key: string, value: unknown): void {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
      this.#unsaved.delete(key);
    } catch {
      this.#unsaved.set(key, value);
    }
  }

  delete(key: string): void {
    this.#unsaved.delete(key);
    try {
      localStorage.removeItem(PREFIX + key);
    } catch {
      // Blocked storage holds nothing.
    }
  }

  /** Deletes what another account left on this phone. */
  openFor(userId: string): void {
    if (this.read(OWNER) !== userId) {
      this.clear();
      this.write(OWNER, userId);
    }
  }

  clear(): void {
    this.#unsaved.clear();
    try {
      Object.keys(localStorage)
        .filter((key) => key.startsWith(PREFIX))
        .forEach((key) => localStorage.removeItem(key));
    } catch {
      // Blocked storage holds nothing.
    }
  }
}
