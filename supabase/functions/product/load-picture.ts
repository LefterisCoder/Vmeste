import { openPublic, PageError, readBytes, type Resolve } from './load-page.ts';

const MAX_PICTURE_BYTES = 3_000_000;
const TIMEOUT_MS = 5_000;

/** Loads a picture of a shop as a data URL, because the app may not open other sites. */
export async function loadPicture(link: URL, resolve: Resolve): Promise<string> {
  const { response } = await openPublic(link, resolve, {
    accept: 'image/webp,image/jpeg,image/png;q=0.9,image/*;q=0.5',
    timeout: TIMEOUT_MS,
  });
  if (!response.ok) {
    await response.body?.cancel();
    throw new PageError(`the picture answered ${response.status}`);
  }
  const bytes = await readBytes(response, MAX_PICTURE_BYTES);
  if (bytes.length >= MAX_PICTURE_BYTES) {
    throw new PageError('the picture is too big');
  }
  const type = pictureType(bytes);
  if (!type) {
    throw new PageError('not a picture');
  }
  return `data:${type};base64,${toBase64(bytes)}`;
}

/** From the first bytes, because some shops send the wrong type. Never SVG, which can hold code. */
function pictureType(bytes: Uint8Array): string | null {
  const start = String.fromCharCode(...bytes.subarray(0, 12));
  if (start.startsWith('\xff\xd8\xff')) {
    return 'image/jpeg';
  }
  if (start.startsWith('\x89PNG')) {
    return 'image/png';
  }
  if (start.startsWith('GIF8')) {
    return 'image/gif';
  }
  if (start.startsWith('RIFF') && start.endsWith('WEBP')) {
    return 'image/webp';
  }
  return start.slice(4) === 'ftypavif' ? 'image/avif' : null;
}

function toBase64(bytes: Uint8Array): string {
  // In parts, because a function takes only so many arguments.
  const size = 0x8000;
  let text = '';
  for (let start = 0; start < bytes.length; start += size) {
    text += String.fromCharCode(...bytes.subarray(start, start + size));
  }
  return btoa(text);
}
