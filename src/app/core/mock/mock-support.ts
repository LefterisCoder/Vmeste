/** Makes the first load of a mock take a moment, like a real one. */
export function mockLatency(milliseconds = 200): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}
