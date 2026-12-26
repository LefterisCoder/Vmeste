import { TestBed } from '@angular/core/testing';
import { Backend } from '../backend/backend';
import { FaceId } from './face-id';

describe('FaceId', () => {
  const registerPasskey = vi.fn();
  const list = vi.fn();
  const remove = vi.fn();
  const passkeysEnabled = vi.fn();
  const hasFaceId = vi.fn();

  beforeEach(() => {
    localStorage.clear();
    vi.resetAllMocks();
    passkeysEnabled.mockResolvedValue(true);
    hasFaceId.mockResolvedValue(true);
    list.mockResolvedValue({ data: [], error: null });
    vi.stubGlobal('PublicKeyCredential', {
      isUserVerifyingPlatformAuthenticatorAvailable: hasFaceId,
    });
    const client = { auth: { registerPasskey, passkey: { list, delete: remove } } };
    TestBed.configureTestingModule({
      providers: [{ provide: Backend, useValue: { enabled: true, passkeysEnabled, client } }],
    });
  });

  afterEach(() => vi.unstubAllGlobals());

  const named = (name: string) => Object.assign(new Error(), { name });

  it('needs both the phone and the backend', async () => {
    const faceId = TestBed.inject(FaceId);
    hasFaceId.mockResolvedValueOnce(false);
    expect(await faceId.available()).toBe(false);
    passkeysEnabled.mockRejectedValueOnce(new Error('offline'));
    expect(await faceId.available()).toBe(false);
    expect(await faceId.available()).toBe(true);
  });

  it('tells a cancelled prompt apart from a failure', async () => {
    const faceId = TestBed.inject(FaceId);
    registerPasskey
      .mockResolvedValueOnce({ error: named('NotAllowedError') })
      .mockResolvedValueOnce({ error: new Error('down') })
      .mockRejectedValueOnce(new Error('offline'))
      .mockResolvedValueOnce({ error: named('InvalidStateError') })
      .mockResolvedValueOnce({ error: null });
    expect(await faceId.turnOn()).toBe('cancelled');
    expect(await faceId.turnOn()).toBe('failed');
    expect(await faceId.turnOn()).toBe('failed');
    expect(await faceId.turnOn(), 'already on this phone').toBe('on');
    expect(await faceId.turnOn()).toBe('on');
  });

  it('asks until it gets an answer', async () => {
    const faceId = TestBed.inject(FaceId);
    await faceId.offer();
    expect(faceId.offered()).toBe(true);
    faceId.closeOffer(false);
    expect(faceId.offered()).toBe(false);

    await faceId.offer();
    expect(faceId.offered()).toBe(true);
    faceId.closeOffer(true);
    await faceId.offer();
    expect(faceId.offered()).toBe(false);
  });

  it('does not ask when it is already on', async () => {
    list.mockResolvedValue({ data: [{ id: '1' }], error: null });
    const faceId = TestBed.inject(FaceId);
    await faceId.offer();
    expect(faceId.offered()).toBe(false);
  });

  it('turns off every passkey of the account, or says that it failed', async () => {
    list.mockResolvedValue({ data: [{ id: '1' }, { id: '2' }], error: null });
    remove.mockResolvedValue({ error: null });
    const faceId = TestBed.inject(FaceId);
    await faceId.turnOff();
    expect(remove.mock.calls).toEqual([[{ passkeyId: '1' }], [{ passkeyId: '2' }]]);

    remove.mockResolvedValue({ error: new Error('offline') });
    await expect(faceId.turnOff()).rejects.toThrow('offline');
  });
});
