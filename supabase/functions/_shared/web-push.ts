// Web Push without a library: RFC 8291 (encryption) and RFC 8292 (proof of who sends).

export interface PushKeys {
  /** The public point, as browsers want it. Base64url, like the other keys here. */
  readonly publicKey: string;
  readonly privateKey: string;
}

export interface Subscription {
  readonly endpoint: string;
  readonly p256dh: string;
  readonly auth: string;
}

type Bytes = Uint8Array<ArrayBuffer>;

const CURVE = { name: 'ECDH', namedCurve: 'P-256' };
const SIGNATURE = { name: 'ECDSA', namedCurve: 'P-256' };
const RECORD_SIZE = 4096;
const TOKEN_SECONDS = 12 * 60 * 60;

export async function createPushKeys(): Promise<PushKeys> {
  const pair = await crypto.subtle.generateKey(SIGNATURE, true, ['sign', 'verify']);
  const publicKey = await crypto.subtle.exportKey('raw', pair.publicKey);
  const { d } = await crypto.subtle.exportKey('jwk', pair.privateKey);
  if (!d) {
    throw new Error('The new key has no private part');
  }
  return { publicKey: toBase64Url(new Uint8Array(publicKey)), privateKey: d };
}

/** The request that asks a push service to deliver a message. */
export async function pushRequest(
  subscription: Subscription,
  message: string,
  options: {
    readonly keys: PushKeys;
    /** Where the push service can find out about the sender. */
    readonly subject: string;
    /** How long the service keeps trying when the phone is off. */
    readonly seconds: number;
    /** A newer message with the same topic replaces one that was not delivered yet. */
    readonly topic: string;
  },
): Promise<Request> {
  const token = await senderToken(subscription.endpoint, options.keys, options.subject);
  return new Request(subscription.endpoint, {
    method: 'POST',
    headers: {
      Authorization: `vapid t=${token}, k=${options.keys.publicKey}`,
      'Content-Encoding': 'aes128gcm',
      'Content-Type': 'application/octet-stream',
      TTL: String(options.seconds),
      Topic: options.topic,
      Urgency: 'high',
    },
    body: await encrypt(message, subscription),
  });
}

/** `test` has the fixed values of the example in the standard. Leave it out otherwise. */
export async function encrypt(
  message: string,
  { p256dh, auth }: Pick<Subscription, 'p256dh' | 'auth'>,
  test?: { readonly keys: PushKeys; readonly salt: string },
): Promise<Bytes> {
  const phoneKey = fromBase64Url(p256dh);
  const pair = test
    ? { publicKey: test.keys.publicKey, privateKey: await importPrivate(test.keys, CURVE) }
    : await freshPair();
  const ownKey = fromBase64Url(pair.publicKey);
  const salt = test ? fromBase64Url(test.salt) : crypto.getRandomValues(new Uint8Array(16));

  const shared = await crypto.subtle.deriveBits(
    { name: 'ECDH', public: await crypto.subtle.importKey('raw', phoneKey, CURVE, false, []) },
    pair.privateKey,
    256,
  );
  const secret = await derive(
    new Uint8Array(shared),
    fromBase64Url(auth),
    join(text('WebPush: info\0'), phoneKey, ownKey),
    32,
  );
  const key = await derive(secret, salt, text('Content-Encoding: aes128gcm\0'), 16);
  const nonce = await derive(secret, salt, text('Content-Encoding: nonce\0'), 12);
  const sealed = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv: nonce },
    await crypto.subtle.importKey('raw', key, 'AES-GCM', false, ['encrypt']),
    // The 2 marks the last, and only, record.
    join(text(message), new Uint8Array([2])),
  );

  const size = new Uint8Array(4);
  new DataView(size.buffer).setUint32(0, RECORD_SIZE);
  return join(salt, size, new Uint8Array([ownKey.length]), ownKey, new Uint8Array(sealed));
}

async function freshPair(): Promise<{ publicKey: string; privateKey: CryptoKey }> {
  const pair = await crypto.subtle.generateKey(CURVE, true, ['deriveBits']);
  const publicKey = await crypto.subtle.exportKey('raw', pair.publicKey);
  return { publicKey: toBase64Url(new Uint8Array(publicKey)), privateKey: pair.privateKey };
}

async function senderToken(endpoint: string, keys: PushKeys, subject: string): Promise<string> {
  const claims = {
    aud: new URL(endpoint).origin,
    exp: Math.floor(Date.now() / 1000) + TOKEN_SECONDS,
    sub: subject,
  };
  const content = [{ typ: 'JWT', alg: 'ES256' }, claims]
    .map((part) => toBase64Url(text(JSON.stringify(part))))
    .join('.');
  const signature = await crypto.subtle.sign(
    { name: 'ECDSA', hash: 'SHA-256' },
    await importPrivate(keys, SIGNATURE),
    text(content),
  );
  return `${content}.${toBase64Url(new Uint8Array(signature))}`;
}

function importPrivate(
  { publicKey, privateKey }: PushKeys,
  algorithm: typeof CURVE,
): Promise<CryptoKey> {
  const point = fromBase64Url(publicKey);
  return crypto.subtle.importKey(
    'jwk',
    {
      kty: 'EC',
      crv: 'P-256',
      // The first byte only says that both coordinates follow.
      x: toBase64Url(point.slice(1, 33)),
      y: toBase64Url(point.slice(33)),
      d: privateKey,
    },
    algorithm,
    false,
    [algorithm.name === 'ECDH' ? 'deriveBits' : 'sign'],
  );
}

async function derive(secret: Bytes, salt: Bytes, info: Bytes, length: number): Promise<Bytes> {
  const key = await crypto.subtle.importKey('raw', secret, 'HKDF', false, ['deriveBits']);
  const algorithm = { name: 'HKDF', hash: 'SHA-256', salt, info };
  return new Uint8Array(await crypto.subtle.deriveBits(algorithm, key, length * 8));
}

function text(value: string): Bytes {
  return new Uint8Array(new TextEncoder().encode(value));
}

function join(...parts: readonly Bytes[]): Bytes {
  const joined = new Uint8Array(parts.reduce((length, part) => length + part.length, 0));
  let start = 0;
  for (const part of parts) {
    joined.set(part, start);
    start += part.length;
  }
  return joined;
}

export function toBase64Url(bytes: Bytes): string {
  return btoa(String.fromCharCode(...bytes))
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replace(/=+$/, '');
}

export function fromBase64Url(value: string): Bytes {
  const binary = atob(value.replaceAll('-', '+').replaceAll('_', '/'));
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}
