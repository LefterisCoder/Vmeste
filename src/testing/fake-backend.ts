import { Provider } from '@angular/core';
import { BACKEND_SETTINGS } from '../app/core/backend/backend';

export interface BackendRequest {
  readonly method: string;
  /** Path and query, without the start that every address shares. */
  readonly path: string;
  readonly body: unknown;
}

type Answer = (request: BackendRequest) => { readonly status?: number; readonly body?: unknown };

/** Runs the real Supabase library, but answers its requests here. Undo it with `vi.unstubAllGlobals()`. */
export function fakeBackend(answer: Answer): { provider: Provider; requests: BackendRequest[] } {
  const requests: BackendRequest[] = [];
  vi.stubGlobal('fetch', async (input: string | URL, init?: RequestInit) => {
    const url = new URL(input);
    const request: BackendRequest = {
      method: init?.method ?? 'GET',
      path: decodeURIComponent(url.pathname + url.search).replace(/^\/(rest|auth)\/v1\//, ''),
      body: typeof init?.body === 'string' ? JSON.parse(init.body) : undefined,
    };
    requests.push(request);
    const { status = 200, body = [] } = answer(request);
    return new Response(status === 204 ? null : JSON.stringify(body), {
      status,
      headers: { 'Content-Type': 'application/json', 'X-Supabase-Api-Version': '2024-01-01' },
    });
  });
  return {
    provider: {
      provide: BACKEND_SETTINGS,
      useValue: { url: 'https://vmeste.test', publishableKey: 'sb_publishable_test' },
    },
    requests,
  };
}
