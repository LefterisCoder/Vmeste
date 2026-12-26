import { DOCUMENT } from '@angular/common';
import { inject, Service, signal } from '@angular/core';
import { Backend } from '../backend/backend';

/** `cancelled` also covers a prompt that timed out: browsers don't say which it was. */
export type FaceIdResult = 'on' | 'cancelled' | 'failed';

const DECLINED_KEY = 'vmeste.faceIdDeclined';

/**
 * Signing in with a passkey, which iPhones unlock with Face ID. The face never leaves the phone.
 * A passkey only works on the web address where it was made.
 */
@Service()
export class FaceId {
  readonly #backend = inject(Backend);
  readonly #window = inject(DOCUMENT).defaultView;
  readonly #offered = signal(false);
  #available: Promise<boolean> | undefined;

  /** Whether to ask "use Face ID next time?" now. */
  readonly offered = this.#offered.asReadonly();

  /** Whether this phone and the backend both support it. */
  async available(): Promise<boolean> {
    this.#available ??= this.#check();
    const available = await this.#available;
    if (!available) {
      // It may have failed for lack of a signal, so ask again next time.
      this.#available = undefined;
    }
    return available;
  }

  /** Whether the account has Face ID. Throws when that cannot be checked. */
  async isOn(): Promise<boolean> {
    return (await this.#passkeyIds()).length > 0;
  }

  async turnOn(): Promise<FaceIdResult> {
    try {
      const { error } = await this.#backend.client.auth.registerPasskey();
      if (!error || alreadyOnThisPhone(error)) {
        return 'on';
      }
      return wasCancelled(error) ? 'cancelled' : 'failed';
    } catch {
      return 'failed';
    }
  }

  /** The saved passkey stays in the iPhone's Passwords app, but no longer opens anything. */
  async turnOff(): Promise<void> {
    for (const passkeyId of await this.#passkeyIds()) {
      const { error } = await this.#backend.client.auth.passkey.delete({ passkeyId });
      if (error) {
        throw error;
      }
    }
  }

  /** Called after signing in with a password. Asks once per phone, and not when it is on. */
  async offer(): Promise<void> {
    try {
      const declined = this.#window?.localStorage.getItem(DECLINED_KEY) === 'yes';
      if (!declined && (await this.available()) && !(await this.isOn())) {
        this.#offered.set(true);
      }
    } catch {
      // Not worth a message: Settings has it too.
    }
  }

  /** Hides the question. `forGood` keeps it away on this phone. */
  closeOffer(forGood: boolean): void {
    this.#offered.set(false);
    if (forGood) {
      this.#window?.localStorage.setItem(DECLINED_KEY, 'yes');
    }
  }

  async #check(): Promise<boolean> {
    const credential = this.#window?.PublicKeyCredential;
    if (!this.#backend.enabled || !credential) {
      return false;
    }
    try {
      return (
        (await credential.isUserVerifyingPlatformAuthenticatorAvailable()) &&
        (await this.#backend.passkeysEnabled())
      );
    } catch {
      return false;
    }
  }

  async #passkeyIds(): Promise<readonly string[]> {
    const { data, error } = await this.#backend.client.auth.passkey.list();
    if (error) {
      throw error;
    }
    return data.map(({ id }) => id);
  }
}

/** The library passes the browser's own error on, by name. */
export function wasCancelled(error: Error): boolean {
  return error.name === 'NotAllowedError' || causeName(error) === 'NotAllowedError';
}

function alreadyOnThisPhone(error: Error): boolean {
  return error.name === 'InvalidStateError' || causeName(error) === 'InvalidStateError';
}

function causeName(error: Error): string | undefined {
  return error.cause instanceof Error ? error.cause.name : undefined;
}
