import { parseLink, shopOf } from './parse-link';

describe('parseLink', () => {
  it('finds the link in what was typed or pasted', () => {
    expect(parseLink(' https://shop.gr/lamp?id=1 ')).toBe('https://shop.gr/lamp?id=1');
    expect(parseLink('shop.gr/lamp')).toBe('https://shop.gr/lamp');
    expect(parseLink('Look at this lamp! https://shop.gr/lamp')).toBe('https://shop.gr/lamp');
  });

  it('refuses everything else', () => {
    for (const text of ['', 'lamp', 'a red lamp', 'https://', 'javascript:alert(1)', '10.50']) {
      expect(parseLink(text), text).toBeNull();
    }
    expect(parseLink(`https://shop.gr/${'x'.repeat(2000)}`)).toBeNull();
  });
});

it('names the shop', () => {
  expect(shopOf('https://www.skroutz.gr/s/1/lamp.html')).toBe('skroutz.gr');
  expect(shopOf('https://m.shop.gr/')).toBe('shop.gr');
});
