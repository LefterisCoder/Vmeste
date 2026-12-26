import { inject, InjectionToken, Service } from '@angular/core';
import type { SupabaseClient } from '@supabase/supabase-js';
import { environment } from '../../../environments/environment';
import { Connectivity } from '../../shared/connectivity/connectivity';
import type { Database } from './database.types';

export type BackendClient = SupabaseClient<Database>;

export const BACKEND_SETTINGS = new InjectionToken('BackendSettings', {
  factory: () => environment.supabase,
});

const TIMEOUT_MS = 15_000;

/** The connection to Supabase. Only `Account`, `LiveUpdates` and the repositories use it. */
@Service()
export class Backend {
  readonly #settings = inject(BACKEND_SETTINGS);
  readonly #online = inject(Connectivity).online;
  #client: BackendClient | undefined;

  /** False when the app runs on sample data. */
  readonly enabled = this.#settings !== null;

  /** Loads the library only when there is a backend, so the sample version stays small. */
  async connect(): Promise<BackendClient> {
    if (!this.#client) {
      if (!this.#settings) {
        throw new Error('The app runs on sample data');
      }
      const { createClient } = await import('@supabase/supabase-js');
      this.#client ??= createClient<Database>(this.#settings.url, this.#settings.publishableKey, {
        auth: { detectSessionInUrl: false },
        global: { fetch: fetchWithTimeout },
      });
    }
    return this.#client;
  }

  /** Whether passkeys are switched on in the Supabase dashboard. */
  async passkeysEnabled(): Promise<boolean> {
    if (!this.#settings) {
      return false;
    }
    const { url, publishableKey } = this.#settings;
    const response = await fetchWithTimeout(`${url}/auth/v1/settings`, {
      headers: { apikey: publishableKey },
    });
    const settings = (await response.json()) as { readonly passkeys_enabled?: boolean };
    return settings.passkeys_enabled === true;
  }

  /**
   * Available on every screen, because those open only after signing in. Throws while offline:
   * the library would keep trying for up to half a minute before it gives up.
   */
  get client(): BackendClient {
    if (!this.#online()) {
      throw new Error('No connection');
    }
    if (!this.#client) {
      throw new Error('Not connected yet');
    }
    return this.#client;
  }
}

/** With one bar of signal a request can hang for minutes. Failing lets the person try again. */
const fetchWithTimeout: typeof fetch = (input, init) =>
  fetch(input, { ...init, signal: init?.signal ?? AbortSignal.timeout(TIMEOUT_MS) });
