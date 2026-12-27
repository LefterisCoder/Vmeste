import { isPublicAddress, readLink } from './safe-link.ts';

const MAX_REDIRECTS = 5;
const MAX_PAGE_BYTES = 3_000_000;
const TIMEOUT_MS = 9_000;

export interface Page {
  readonly html: string;
  /** The link and where it led to. The page itself comes last. */
  readonly visited: readonly URL[];
}

/** Why a page could not be read. The message never says which page, only what went wrong. */
export class PageError extends Error {}

export type Resolve = (hostname: string) => Promise<readonly string[]>;

/** Opens a page on the public web. Throws a `PageError` when the shop doesn't let us. */
export async function loadPage(link: URL, resolve: Resolve): Promise<Page> {
  const { response, visited } = await openPublic(link, resolve, {
    accept: 'text/html,application/xhtml+xml',
    timeout: TIMEOUT_MS,
  });
  const type = response.headers.get('Content-Type') ?? '';
  if (!response.ok || !/html/i.test(type)) {
    await response.body?.cancel();
    throw new PageError(`answered ${response.status} ${type.split(';')[0]}`);
  }
  // The start of a very long page is enough, because the description of a product comes early.
  return { html: decode(await readBytes(response, MAX_PAGE_BYTES), type), visited };
}

/** Follows redirects, but only to addresses on the public web. */
export async function openPublic(
  link: URL,
  resolve: Resolve,
  { accept, timeout }: { readonly accept: string; readonly timeout: number },
): Promise<{ response: Response; visited: readonly URL[] }> {
  const signal = AbortSignal.timeout(timeout);
  const visited = [link];
  for (let redirects = 0; redirects <= MAX_REDIRECTS; redirects++) {
    const url = visited[redirects];
    // Checked again after every redirect, because any page can point inside.
    const addresses = await resolve(url.hostname);
    if (addresses.length === 0 || !addresses.every(isPublicAddress)) {
      throw new PageError('no public address');
    }
    const response = await fetch(url, {
      redirect: 'manual',
      signal,
      headers: {
        Accept: accept,
        'Accept-Language': 'el,en;q=0.8',
        'User-Agent': 'Mozilla/5.0 (compatible; LinkPreview/1.0)',
      },
    });
    const location = response.headers.get('Location');
    if (response.status < 300 || response.status >= 400 || !location) {
      return { response, visited };
    }
    await response.body?.cancel();
    const next = URL.canParse(location, url) && readLink(new URL(location, url).href);
    if (!next) {
      throw new PageError('a redirect that is not an ordinary link');
    }
    visited.push(next);
  }
  throw new PageError('too many redirects');
}

/** Stops soon after `max` bytes. */
export async function readBytes(response: Response, max: number): Promise<Uint8Array> {
  const chunks: Uint8Array[] = [];
  let length = 0;
  for await (const chunk of response.body ?? []) {
    chunks.push(chunk);
    length += chunk.length;
    if (length >= max) {
      break;
    }
  }
  const bytes = new Uint8Array(length);
  let position = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, position);
    position += chunk.length;
  }
  return bytes;
}

/** Some Greek shops still use an older alphabet than UTF-8. */
function decode(bytes: Uint8Array, contentType: string): string {
  const start = new TextDecoder('latin1').decode(bytes.subarray(0, 2048));
  const charset = /charset\s*=\s*["']?([\w-]+)/i.exec(`${contentType} ${start}`)?.[1] ?? 'utf-8';
  try {
    return new TextDecoder(charset).decode(bytes);
  } catch {
    return new TextDecoder().decode(bytes);
  }
}
