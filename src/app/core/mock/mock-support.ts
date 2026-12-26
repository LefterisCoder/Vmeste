/** The change listeners of a mock repository. */
export class Listeners {
  readonly #listeners = new Set<() => void>();

  add(listener: () => void): () => void {
    this.#listeners.add(listener);
    return () => this.#listeners.delete(listener);
  }

  notify(): void {
    this.#listeners.forEach((listener) => listener());
  }
}

/** Makes the first load of a mock take a moment, like a real one. */
export function mockLatency(milliseconds = 200): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}
