import { loadPicture } from '../../supabase/functions/product/load-picture';
import { PageError } from '../../supabase/functions/product/load-page';
import { loadThroughDatabase } from '../../supabase/functions/product/load-through-database';
import {
  nameFromLinks,
  readPictureLink,
  readProduct,
} from '../../supabase/functions/product/read-product';
import { isPublicAddress, readLink } from '../../supabase/functions/product/safe-link';

/** The parts of the Edge Function `product` that run anywhere. */
describe('the product function', () => {
  const LINK = new URL('https://www.shop.gr/p/12345/red-desk-lamp.html');
  const read = (html: string) => readProduct(html, [LINK]);
  const jsonLd = (value: unknown) =>
    read(`<script type="application/ld+json">${JSON.stringify(value)}</script>`);

  it('reads the description for search engines', () => {
    const offers = { '@type': 'Offer', price: '1299.00', priceCurrency: 'EUR' };
    const lamp = { '@type': 'Product', name: 'Lamp &amp; shade', offers };
    const expected = { name: 'Lamp & shade', priceCents: 1299_00 };
    expect(jsonLd(lamp)).toEqual(expected);
    expect(jsonLd({ '@graph': [{ '@type': 'WebPage' }, lamp] })).toEqual(expected);
    expect(jsonLd([{ ...lamp, '@type': ['Product', 'Thing'], offers: [offers] }])).toEqual(
      expected,
    );
    expect(
      jsonLd({ ...lamp, offers: { lowPrice: 1299, priceCurrency: 'EUR', offerCount: 3 } }),
    ).toEqual(expected);
    expect(
      jsonLd({
        ...lamp,
        offers: { priceSpecification: [{ price: 1299, priceCurrency: 'EUR' }] },
      }),
    ).toEqual(expected);
    expect(
      jsonLd({
        '@type': 'ProductGroup',
        name: 'Lamp & shade',
        hasVariant: [{ '@type': 'Product', name: 'Lamp, red', offers }],
      }),
    ).toEqual(expected);
  });

  it('reads the tags for link previews', () => {
    expect(
      read(`<title>x</title><meta property="og:site_name" content="Shop"/>
        <meta content='Φωτιστικό "Ήλιος" - Shop' property='og:title'>
        <meta property="product:price:amount" content="35,90">
        <meta property="product:price:currency" content="EUR">`),
    ).toEqual({ name: 'Φωτιστικό "Ήλιος"', priceCents: 35_90 });
    expect(
      read(`<link rel="canonical" href="/p/12345/"><title>\n Lamp &#8211; red | Shop</title>
        <span itemprop="price" content="1.299,50">1.299,50 €</span>
        <meta itemprop="priceCurrency" content="EUR">`),
    ).toEqual({ name: 'Lamp – red', priceCents: 1299_50 });
  });

  it('understands how shops write a price', () => {
    const price = (text: string | number, priceCurrency = 'EUR') =>
      jsonLd({ '@type': 'Product', offers: { price: text, priceCurrency } }).priceCents;
    expect(price('19.9')).toBe(19_90);
    expect(price('249.0000')).toBe(249_00);
    expect(price('1.299')).toBe(1299_00);
    expect(price('1,299.00')).toBe(1299_00);
    expect(price('1.299,00 €')).toBe(1299_00);
    expect(price(12.345)).toBe(12_35);
    expect(price('Call us')).toBeNull();
    expect(price('')).toBeNull();
    expect(price(0)).toBeNull();
    expect(price('20', 'USD')).toBeNull();
  });

  it('falls back to the words in the link', () => {
    expect(read('<title></title><script type="application/ld+json">{broken</script>')).toEqual({
      name: 'Red desk lamp',
      priceCents: null,
    });
    const name = (link: string) => nameFromLinks([new URL(link)]);
    expect(name('https://shop.gr/s/3141/Philips-Airfryer-XL-2000W.html')).toBe(
      'Philips Airfryer XL 2000W',
    );
    expect(
      name(
        'https://shop.gr/%CF%86%CF%89%CF%84%CE%B9%CF%83%CF%84%CE%B9%CE%BA%CF%8C-%CE%BA%CF%8C%CE%BA%CE%BA%CE%B9%CE%BD%CE%BF',
      ),
    ).toBe('Φωτιστικό κόκκινο');
    expect(name('https://shop.gr/item/8812')).toBeNull();
    expect(name('https://shop.gr/')).toBeNull();
  });

  it('does not take the home page of a shop for the product', () => {
    const home = '<title>The best shop</title><meta itemprop="price" content="5">';
    const links = [
      'https://sh.op/i0mm1cwztj5op',
      'https://a1b2.example.com/25l4ri4o_25q1bx32?to=lamp',
      'https://www.shop.com/en/brand/red-desk-lamp--2-pieces-p-936906924?seller=61',
    ].map((link) => new URL(link));
    const expected = { name: 'Red desk lamp 2 pieces', priceCents: null };
    expect(readProduct(home, links)).toEqual(expected);
    expect(readProduct(home, [...links, new URL('https://www.shop.com/')])).toEqual(expected);
    expect(readProduct(home, links.slice(0, 2)).name).toBe('The best shop');
    expect(readProduct(`${home}<b>936906924</b>`, links).name).toBe('The best shop');
  });

  it('finds the picture', () => {
    const find = (html: string, link = LINK) => readPictureLink(html, link)?.href ?? null;
    const product = (image: unknown) =>
      find(`<meta property="og:image" content="/logo.png">
        <script type="application/ld+json">${JSON.stringify({ '@type': 'Product', image })}</script>`);
    const lamp = 'https://cdn.shop.gr/lamp.jpg';
    expect(product(lamp)).toBe(lamp);
    expect(product([lamp, 'https://cdn.shop.gr/2.jpg'])).toBe(lamp);
    expect(product({ '@type': 'ImageObject', url: lamp })).toBe(lamp);
    expect(product('//cdn.shop.gr/lamp.jpg')).toBe(lamp);
    expect(product(undefined)).toBe('https://www.shop.gr/logo.png');
    expect(product('http://127.0.0.1/lamp.jpg')).toBe('https://www.shop.gr/logo.png');
    const tag = '<meta property="og:image" content="https://cdn.shop.gr/lamp.jpg?a=1&amp;b=2">';
    expect(find(`${tag} 12345`)).toBe(`${lamp}?a=1&b=2`);
    // The home page of the shop.
    expect(find(tag)).toBeNull();
    expect(find('12345')).toBeNull();
  });

  describe('with a picture', () => {
    const PICTURE = new URL('https://cdn.shop.gr/lamp.jpg');
    const resolve = async () => ['93.184.216.34'];
    const load = (body: BodyInit, init?: ResponseInit) => {
      vi.stubGlobal('fetch', async () => new Response(body, init));
      return loadPicture(PICTURE, resolve);
    };
    afterEach(() => vi.unstubAllGlobals());

    it('goes by what it is, not by what the shop calls it', async () => {
      const headers = { 'Content-Type': 'text/html' };
      expect(await load(new Uint8Array([0xff, 0xd8, 0xff, 0xe0]), { headers })).toBe(
        'data:image/jpeg;base64,/9j/4A==',
      );
      expect(await load('RIFF1234WEBPVP8 ')).toMatch(/^data:image\/webp;base64,/);
      const long = await load(`GIF89a${'x'.repeat(100_000)}`);
      expect(atob(long.split(',')[1])).toHaveLength(100_006);
    });

    it('refuses anything else', async () => {
      await expect(load('<svg onload="alert(1)">')).rejects.toThrow('not a picture');
      await expect(load('', { status: 403 })).rejects.toThrow('answered 403');
      await expect(load(`GIF89a${'x'.repeat(3_000_000)}`)).rejects.toThrow('too big');
      await expect(
        load('', { status: 302, headers: { Location: 'http://127.0.0.1/' } }),
      ).rejects.toThrow('not an ordinary link');
      await expect(loadPicture(PICTURE, async () => ['10.0.0.1'])).rejects.toThrow(
        'no public address',
      );
    });
  });

  describe('through the database', () => {
    const load = (...answers: readonly unknown[]) => {
      const call = vi.fn();
      answers.forEach((answer) => call.mockResolvedValueOnce(answer));
      call.mockResolvedValue(null);
      const page = loadThroughDatabase(LINK, call);
      // Handled below, but the clock moves first.
      page.catch(() => undefined);
      return { call, page };
    };
    beforeEach(() => vi.useFakeTimers());
    afterEach(() => vi.useRealTimers());

    it('waits for the page', async () => {
      const { call, page } = load(7, null, { status: 200, html: '<p>' });
      await vi.runAllTimersAsync();
      expect(await page).toEqual({ html: '<p>', visited: [LINK] });
      expect(call.mock.calls).toEqual([
        ['open_shop_page', { link: LINK.href }],
        ['take_shop_page', { request: 7 }],
        ['take_shop_page', { request: 7 }],
      ]);
    });

    it('gives up on other shops, refusals and silence', async () => {
      expect(await load(null).page).toBeNull();
      const refused = load(7, { status: 403, html: '' }).page;
      const silent = load(7).page;
      await vi.runAllTimersAsync();
      await expect(refused).rejects.toThrow(new PageError('the database got 403'));
      await expect(silent).rejects.toThrow(new PageError('the database got no answer'));
    });
  });

  it('keeps names short', () => {
    const { name } = jsonLd({ '@type': 'Product', name: 'Very good lamp '.repeat(20) });
    expect(name).toMatch(/^Very good lamp .* \w+$/);
    expect(name?.length).toBeLessThanOrEqual(80);
  });

  it('opens only ordinary public addresses', () => {
    expect(readLink('https://shop.gr/lamp')?.hostname).toBe('shop.gr');
    for (const link of [
      'http://127.0.0.1/',
      'http://0x7f.1/',
      'http://2130706433/',
      'http://[::1]/',
      'http://localhost/',
      'http://kong:8000/',
      'http://metadata.google.internal/',
      'https://shop.gr:8443/',
      'https://user:secret@shop.gr/',
      'file:///etc/passwd',
      'ftp://shop.gr/',
      'shop.gr',
      '',
      null,
      {},
    ]) {
      expect(readLink(link), String(link)).toBeNull();
    }
  });

  it('knows private addresses', () => {
    for (const address of ['93.184.216.34', '172.32.0.1', '2a00:1450:4001::1']) {
      expect(isPublicAddress(address), address).toBe(true);
    }
    for (const address of [
      '10.1.2.3',
      '100.64.0.1',
      '127.0.0.1',
      '169.254.169.254',
      '172.17.0.2',
      '192.168.1.1',
      '0.0.0.0',
      '255.255.255.255',
      '::1',
      '::ffff:10.0.0.1',
      'fd00::1',
      'fe80::1',
      '2002:a00:1::',
    ]) {
      expect(isPublicAddress(address), address).toBe(false);
    }
  });
});
