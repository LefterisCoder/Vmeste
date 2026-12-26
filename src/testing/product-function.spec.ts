import { nameFromLink, readProduct } from '../../supabase/functions/product/read-product';
import { isPublicAddress, readLink } from '../../supabase/functions/product/safe-link';

/** The parts of the Edge Function `product` that run anywhere. */
describe('the product function', () => {
  const LINK = new URL('https://www.shop.gr/p/12345/red-desk-lamp.html');
  const read = (html: string) => readProduct(html, LINK);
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
      read(`<title>\n Lamp &#8211; red | Shop</title>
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
    const name = (link: string) => nameFromLink(new URL(link));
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
