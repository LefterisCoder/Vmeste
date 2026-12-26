const MAX_LINK_LENGTH = 2000;

/**
 * Finds the link in what was typed or pasted, or returns null. Shops often share a sentence with
 * the link at its end, and people leave out "https://".
 */
export function parseLink(text: string): string | null {
  const found = /https?:\/\/\S+/i.exec(text)?.[0] ?? text.trim();
  const link = /^https?:\/\//i.test(found) ? found : `https://${found}`;
  if (/\s/.test(link) || link.length > MAX_LINK_LENGTH || !URL.canParse(link)) {
    return null;
  }
  const url = new URL(link);
  return /\.[a-z][a-z\d-]+$/.test(url.hostname) && url.href.length <= MAX_LINK_LENGTH
    ? url.href
    : null;
}

/** The name of the shop as people know it, such as "skroutz.gr". */
export function shopOf(link: string): string {
  return new URL(link).hostname.replace(/^(www|m)\./, '');
}
