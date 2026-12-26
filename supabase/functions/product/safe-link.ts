// Keeps the function from being used to look inside the network it runs in.

/** The link as a URL, or null if it is not an ordinary address on the public web. */
export function readLink(link: unknown): URL | null {
  if (typeof link !== 'string' || link.length > 2000 || !URL.canParse(link)) {
    return null;
  }
  const url = new URL(link);
  // `URL` also turns other spellings of an IP address, such as "0x7f.1", into the usual one.
  const isName = /\.[a-z][a-z\d-]*$/.test(url.hostname);
  const isInternal = /\.(local|localhost|internal|lan|home|arpa|test)$/.test(url.hostname);
  return /^https?:$/.test(url.protocol) &&
    !url.port &&
    !url.username &&
    !url.password &&
    isName &&
    !isInternal
    ? url
    : null;
}

const PRIVATE_IPV4 = [
  '0.0.0.0/8',
  '10.0.0.0/8',
  '100.64.0.0/10',
  '127.0.0.0/8',
  '169.254.0.0/16',
  '172.16.0.0/12',
  '192.0.0.0/24',
  '192.168.0.0/16',
  '198.18.0.0/15',
  '224.0.0.0/3',
].map((range) => {
  const [address, bits] = range.split('/');
  return { start: toNumber(address), size: 2 ** (32 - Number(bits)) };
});

/** Whether an IP address belongs to the public internet. */
export function isPublicAddress(address: string): boolean {
  if (/^\d+\.\d+\.\d+\.\d+$/.test(address)) {
    const number = toNumber(address);
    return !PRIVATE_IPV4.some(({ start, size }) => number >= start && number < start + size);
  }
  // Public IPv6 addresses start with 2 or 3. The rest includes wrapped IPv4 addresses.
  return /^[23][\da-f]{3}:/i.test(address) && !/^(2002|2001:0{0,4}):/i.test(address);
}

function toNumber(address: string): number {
  return address.split('.').reduce((number, part) => number * 256 + Number(part), 0);
}
