export async function callDatabase<T>(name: string, parameters: object): Promise<T> {
  const response = await callRest(`rpc/${name}`, {
    method: 'POST',
    body: JSON.stringify(parameters),
  });
  const body = await response.text();
  return (body ? JSON.parse(body) : null) as T;
}

/** Whether the schedule in the database asks, and nobody else. */
export async function isSchedule(request: Request): Promise<boolean> {
  const secret = request.headers.get('X-Schedule-Secret') ?? '';
  return secret !== '' && (await callDatabase<boolean>('is_matches_schedule', { secret }));
}

/** The secret key skips the security rules. Supabase provides it, and it never leaves the server. */
export async function callRest(path: string, init: RequestInit): Promise<Response> {
  const keys = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') ?? '{}') as { default?: string };
  const response = await fetch(`${Deno.env.get('SUPABASE_URL')}/rest/v1/${path}`, {
    ...init,
    headers: { apikey: keys.default ?? '', 'Content-Type': 'application/json' },
  });
  if (!response.ok) {
    throw new Error(`${path.split('?')[0]} answered ${response.status}: ${await response.text()}`);
  }
  return response;
}
