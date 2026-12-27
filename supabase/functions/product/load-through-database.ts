import { type Page, PageError } from './load-page.ts';

const WAIT_MS = 250;
const MAX_WAITS = 36;

type CallDatabase = <T>(name: string, parameters: object) => Promise<T>;

/** Some shops answer the database, but not this function. `open_shop_page` knows which ones. */
export async function loadThroughDatabase(link: URL, call: CallDatabase): Promise<Page | null> {
  const request = await call<number | null>('open_shop_page', { link: link.href });
  if (request === null) {
    return null;
  }
  for (let waits = 0; waits < MAX_WAITS; waits++) {
    await new Promise((resolve) => setTimeout(resolve, WAIT_MS));
    const page = await call<{ status: number; html: string } | null>('take_shop_page', { request });
    if (page) {
      if (page.status !== 200) {
        throw new PageError(`the database got ${page.status}`);
      }
      return { html: page.html, visited: [link] };
    }
  }
  throw new PageError('the database got no answer');
}
