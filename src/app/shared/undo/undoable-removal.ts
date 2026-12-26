import { DOCUMENT } from '@angular/common';
import { computed, DestroyRef, inject, Signal, signal } from '@angular/core';

const UNDO_MS = 6000;

export interface UndoableRemoval {
  /** Leave these out of the page: removed, or about to be. */
  readonly hidden: Signal<ReadonlySet<string>>;
  /** What can still be undone, in words. */
  readonly message: Signal<string | null>;
  start(ids: readonly string[], message: string): void;
  undo(): void;
}

/**
 * Hides things straight away, but removes them only when nobody has pressed undo for a few
 * seconds. So nothing has to be put back together, and undoing also works without a signal.
 * Leaving the page or the app removes them at once. Call it in an injection context.
 */
export function undoableRemoval({
  remove,
  failed,
}: {
  readonly remove: (ids: readonly string[]) => Promise<void>;
  readonly failed: () => void;
}): UndoableRemoval {
  const document = inject(DOCUMENT);
  const hidden = signal<ReadonlySet<string>>(new Set());
  const pending = signal<{ ids: readonly string[]; message: string } | null>(null);
  let timer: ReturnType<typeof setTimeout> | undefined;

  const show = (ids: readonly string[]) =>
    hidden.update((all) => new Set([...all].filter((id) => !ids.includes(id))));

  const finish = async (): Promise<void> => {
    clearTimeout(timer);
    const ids = pending()?.ids;
    pending.set(null);
    if (!ids) {
      return;
    }
    try {
      await remove(ids);
    } catch {
      show(ids);
      failed();
    }
  };

  // iOS may stop an app in the background without another word.
  const onVisibilityChange = () => {
    if (document.visibilityState === 'hidden') {
      void finish();
    }
  };
  document.addEventListener('visibilitychange', onVisibilityChange);
  inject(DestroyRef).onDestroy(() => {
    document.removeEventListener('visibilitychange', onVisibilityChange);
    void finish();
  });

  return {
    hidden: hidden.asReadonly(),
    message: computed(() => pending()?.message ?? null),
    start: (ids, message) => {
      void finish();
      hidden.update((all) => new Set([...all, ...ids]));
      pending.set({ ids, message });
      timer = setTimeout(() => void finish(), UNDO_MS);
    },
    undo: () => {
      clearTimeout(timer);
      show(pending()?.ids ?? []);
      pending.set(null);
    },
  };
}
