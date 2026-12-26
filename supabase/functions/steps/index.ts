// Receives steps from the iOS Shortcut:
//   POST, Authorization: Bearer <code>, { "days": [{ "date": "2026-12-26", "steps": 6800 }] }
// The rules are in the database function `record_steps`, where they are tested.

const MAX_BODY_LENGTH = 10_000;

const ANSWERS: Readonly<Record<string, readonly [status: number, message: string]>> = {
  saved: [200, 'Steps saved'],
  unknownCode: [401, 'This code does not work. Make a new one in Vmeste, under Settings.'],
  badDays: [400, 'No usable steps. Send { "days": [{ "date": "2026-12-26", "steps": 6800 }] }'],
};

Deno.serve(async (request) => {
  if (request.method !== 'POST') {
    return answer(405, 'Use POST');
  }
  const code = /^Bearer\s+(\S{20,200})\s*$/i.exec(request.headers.get('Authorization') ?? '')?.[1];
  if (!code) {
    return answer(...ANSWERS['unknownCode']);
  }
  if (Number(request.headers.get('Content-Length')) > MAX_BODY_LENGTH) {
    return answer(413, 'Too long');
  }
  const body = await request.text();
  if (body.length > MAX_BODY_LENGTH) {
    return answer(413, 'Too long');
  }

  try {
    return answer(...(ANSWERS[await recordSteps(code, readDays(body))] ?? ANSWERS['badDays']));
  } catch (error) {
    console.error(error);
    return answer(500, 'Something went wrong. Try again later.');
  }
});

/** The secret key skips the security rules. Supabase provides it, and it never leaves the server. */
async function recordSteps(code: string, days: unknown): Promise<string> {
  const keys = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') ?? '{}') as { default?: string };
  const response = await fetch(`${Deno.env.get('SUPABASE_URL')}/rest/v1/rpc/record_steps`, {
    method: 'POST',
    headers: { apikey: keys.default ?? '', 'Content-Type': 'application/json' },
    body: JSON.stringify({ code, days }),
  });
  if (!response.ok) {
    throw new Error(`record_steps answered ${response.status}: ${await response.text()}`);
  }
  return (await response.json()) as string;
}

/** Reads the text itself, because Shortcuts does not always label it as JSON. */
function readDays(body: string): unknown {
  try {
    return (JSON.parse(body) as { days?: unknown } | null)?.days ?? null;
  } catch {
    return null;
  }
}

function answer(status: number, message: string): Response {
  return Response.json({ message }, { status });
}
