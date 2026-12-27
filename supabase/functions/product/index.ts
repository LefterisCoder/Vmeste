// Reads the name, the price and the picture of a product from the link of a shop:
//   POST, signed in as one of the two people, { "link": "https://…" }
// A web app cannot open the pages of other sites itself.
import { callDatabase } from '../_shared/database.ts';
import { loadPage, PageError } from './load-page.ts';
import { loadPicture } from './load-picture.ts';
import { loadThroughDatabase } from './load-through-database.ts';
import { nameFromLinks, type Product, readPictureLink, readProduct } from './read-product.ts';
import { readLink } from './safe-link.ts';

/** Safe for any site, because a browser never adds the session of the app by itself. */
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers':
    'authorization, apikey, content-type, x-client-info, x-supabase-api-version',
  'Access-Control-Allow-Methods': 'POST',
  'Access-Control-Max-Age': '86400',
};

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS });
  }
  if (request.method !== 'POST') {
    return answer(405, { message: 'Use POST' });
  }
  if (!(await isOneOfUs(request))) {
    return answer(403, { message: 'Only for the people who use Vmeste' });
  }
  const link = readLink(await readBody(request));
  if (!link) {
    return answer(400, { message: 'Send { "link": "https://…" }' });
  }
  return answer(200, await findProduct(link));
});

async function findProduct(link: URL): Promise<Product & { picture: string | null }> {
  const page =
    (await attempt(link, () => loadPage(link, resolve))) ??
    (await attempt(link, () => loadThroughDatabase(link, callDatabase)));
  if (!page) {
    return { name: nameFromLinks([link]), priceCents: null, picture: null };
  }
  const pictureLink = readPictureLink(page.html, page.visited[page.visited.length - 1]);
  return {
    ...readProduct(page.html, page.visited),
    picture: pictureLink && (await attempt(pictureLink, () => loadPicture(pictureLink, resolve))),
  };
}

async function attempt<T>({ hostname }: URL, load: () => Promise<T | null>): Promise<T | null> {
  try {
    return await load();
  } catch (error) {
    // Only the shop and the reason, because it may be a surprise. Other messages have the link.
    const reason = error instanceof PageError ? error.message : (error as Error).name;
    console.warn(`Could not read a page of ${hostname}:`, reason);
    return null;
  }
}

/** Asks the database as the caller. Its rules show profiles only to the two people. */
async function isOneOfUs(request: Request): Promise<boolean> {
  const authorization = request.headers.get('Authorization');
  const apikey = request.headers.get('apikey');
  if (!authorization || !apikey) {
    return false;
  }
  const response = await fetch(
    `${Deno.env.get('SUPABASE_URL')}/rest/v1/profiles?select=person&limit=1`,
    { headers: { Authorization: authorization, apikey } },
  );
  return response.ok && ((await response.json()) as unknown[]).length === 1;
}

async function readBody(request: Request): Promise<unknown> {
  try {
    return ((await request.json()) as { link?: unknown } | null)?.link;
  } catch {
    return null;
  }
}

async function resolve(hostname: string): Promise<readonly string[]> {
  const answers = await Promise.allSettled([
    Deno.resolveDns(hostname, 'A'),
    Deno.resolveDns(hostname, 'AAAA'),
  ]);
  return answers.flatMap((found) => (found.status === 'fulfilled' ? found.value : []));
}

function answer(status: number, body: object): Response {
  return Response.json(body, { status, headers: CORS });
}
