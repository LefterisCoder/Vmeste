import {
  computed,
  DestroyRef,
  inject,
  linkedSignal,
  resource,
  Signal,
  signal,
} from '@angular/core';

import { Connectivity } from '../connectivity/connectivity';

export interface LiveResource<T> {
  /** The last loaded value for the current key. It stays while newer data loads or fails. */
  readonly value: Signal<T | undefined>;
  /** Whether the latest load failed. Not while offline with something to show: `OfflineNotice` says that. */
  readonly failed: Signal<boolean>;
  retry(): void;
}

export interface LiveResourceOptions<T, K extends string> {
  /** What to load. A new key drops the old value. */
  readonly key: () => K;
  readonly load: (key: K) => Promise<T>;
  /** What the phone kept. Shown until the load is done, and when it fails. */
  readonly saved: (key: K) => T | undefined;
  /** Reports changes from either phone and returns a function that stops it. */
  readonly onChange: (listener: () => void) => () => void;
}

/** Data that loads again whenever its repository changes. Call it in an injection context. */
export function liveResource<T, K extends string>({
  key,
  load,
  saved,
  onChange,
}: LiveResourceOptions<T, K>): LiveResource<T> {
  const currentKey = computed(key);
  const { online } = inject(Connectivity);
  const changes = signal(0);
  inject(DestroyRef).onDestroy(onChange(() => changes.update((count) => count + 1)));

  const loaded = resource({
    params: () => ({ key: currentKey(), changes: changes() }),
    loader: ({ params }) => load(params.key),
  });

  const value = linkedSignal<{ key: K; changes: number; loaded: T | undefined }, T | undefined>({
    source: () => ({
      key: currentKey(),
      // A change made on this phone is saved before it is sent, so look again.
      changes: changes(),
      loaded: loaded.hasValue() ? loaded.value() : undefined,
    }),
    computation: (source, previous) =>
      source.loaded ??
      saved(source.key) ??
      (previous?.source.key === source.key ? previous.value : undefined),
  });

  return {
    value: value.asReadonly(),
    failed: computed(() => loaded.error() !== undefined && (online() || value() === undefined)),
    retry: () => loaded.reload(),
  };
}
