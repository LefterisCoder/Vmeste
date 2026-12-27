import { DOCUMENT } from '@angular/common';
import { effect, inject } from '@angular/core';

/**
 * Keeps the screen on while `wanted` says so and until the component is destroyed, where the
 * browser supports it. Browsers drop the lock when the app goes to the background, so it is asked
 * for again. Call it in an injection context.
 */
export function keepScreenAwake(wanted: () => boolean = () => true): void {
  const document = inject(DOCUMENT);
  const navigator = document.defaultView?.navigator;
  if (!navigator || !('wakeLock' in navigator)) {
    return;
  }

  effect((onCleanup) => {
    if (!wanted()) {
      return;
    }
    let ended = false;
    let lock: WakeLockSentinel | undefined;

    const request = async (): Promise<void> => {
      if (document.visibilityState !== 'visible') {
        return;
      }
      try {
        const granted = await navigator.wakeLock.request('screen');
        if (ended) {
          await granted.release();
        } else {
          lock = granted;
        }
      } catch {
        // Refused, for example in low power mode. Cooking works without it.
      }
    };
    const onVisibilityChange = () => void request();

    void request();
    document.addEventListener('visibilitychange', onVisibilityChange);
    onCleanup(() => {
      ended = true;
      document.removeEventListener('visibilitychange', onVisibilityChange);
      void lock?.release().catch(() => undefined);
    });
  });
}
