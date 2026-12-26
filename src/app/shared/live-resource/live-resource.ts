import {
  computed,
  DestroyRef,
  inject,
  linkedSignal,
  resource,
  Signal,
  signal,
} from '@angular/core';

export interface LiveResource<T> {
  /** The last loaded value for the current key. It stays while newer data loads or fails. */
  readonly value: Signal<T | undefined>;
  /** Whether the latest load failed. */
  readonly failed: Signal<boolean>;
  retry(): void;
}

export interface LiveResourceOptions<T, K extends string> {
  /** What to load. A new key drops the old value. */
  readonly key: () => K;
  readonly load: (key: K) => Promise<T>;
  /** Reports changes from either phone and returns a function that stops it. */
  readonly onChange: (listener: () => void) => () => void;
}

/** Data that loads again whenever its repository changes. Call it in an injection context. */
export function liveResource<T, K extends string>({
  key,
  load,
  onChange,
}: LiveResourceOptions<T, K>): LiveResource<T> {
  const currentKey = computed(key);
  const changes = signal(0);
  inject(DestroyRef).onDestroy(onChange(() => changes.update((count) => count + 1)));

  const loaded = resource({
    params: () => ({ key: currentKey(), changes: changes() }),
    loader: ({ params }) => load(params.key),
  });

  const value = linkedSignal<{ key: K; loaded: T | undefined }, T | undefined>({
    source: () => ({
      key: currentKey(),
      loaded: loaded.hasValue() ? loaded.value() : undefined,
    }),
    computation: (source, previous) =>
      source.loaded ?? (previous?.source.key === source.key ? previous.value : undefined),
  });

  return {
    value: value.asReadonly(),
    failed: computed(() => loaded.error() !== undefined),
    retry: () => loaded.reload(),
  };
}
