import { DOCUMENT } from '@angular/common';
import { inject, Service, signal } from '@angular/core';
import { Backend, BackendClient } from '../backend/backend';
import { LiveUpdates } from '../backend/live-updates';
import { People, PersonId } from '../people/people';
import { FaceId, wasCancelled } from './face-id';

export type AccountStatus = 'starting' | 'signedOut' | 'signedIn' | 'unavailable';

export type SignInResult =
  'signedIn' | 'wrongDetails' | 'faceIdCancelled' | 'faceIdUnknown' | 'notAMember' | 'failed';

/** Who is using this phone. No screen opens before this is known. */
@Service()
export class Account {
  readonly #backend = inject(Backend);
  readonly #live = inject(LiveUpdates);
  readonly #people = inject(People);
  readonly #faceId = inject(FaceId);
  readonly #window = inject(DOCUMENT).defaultView;
  readonly #status = signal<AccountStatus>('starting');

  readonly status = this.#status.asReadonly();
  /** False for the sample version, which needs no account. */
  readonly required = this.#backend.enabled;

  constructor() {
    void this.start();
  }

  /** Continues the session saved on this phone. Call it again after `unavailable`. */
  async start(): Promise<void> {
    if (!this.required) {
      this.#status.set('signedIn');
      return;
    }
    this.#status.set('starting');
    try {
      const client = await this.#backend.connect();
      const { data, error } = await client.auth.getSession();
      if (data.session) {
        const member = await this.#enter(client, data.session.user.id);
        this.#status.set(member ? 'signedIn' : 'signedOut');
      } else {
        // Without a signal an expired session cannot be renewed, but it is not over.
        this.#status.set(error && isTemporary(error) ? 'unavailable' : 'signedOut');
      }
    } catch {
      this.#status.set('unavailable');
    }
  }

  async signIn(email: string, password: string): Promise<SignInResult> {
    try {
      const client = await this.#backend.connect();
      const { data, error } = await client.auth.signInWithPassword({ email, password });
      if (error) {
        return error.code === 'invalid_credentials' ? 'wrongDetails' : 'failed';
      }
      const result = await this.#open(client, data.user.id);
      if (result === 'signedIn') {
        void this.#faceId.offer();
      }
      return result;
    } catch {
      return 'failed';
    }
  }

  /** The passkey says which account it is for, so there is nothing to type. */
  async signInWithFaceId(): Promise<SignInResult> {
    try {
      const client = await this.#backend.connect();
      const { data, error } = await client.auth.signInWithPasskey();
      if (error) {
        if (wasCancelled(error)) {
          return 'faceIdCancelled';
        }
        return isUnknownPasskey(error.code) ? 'faceIdUnknown' : 'failed';
      }
      return data.user ? await this.#open(client, data.user.id) : 'failed';
    } catch {
      return 'failed';
    }
  }

  /** Throws when it did not work, for example without a signal. */
  async signOut(): Promise<void> {
    const { error } = await this.#backend.client.auth.signOut({ scope: 'local' });
    if (error) {
      throw error;
    }
  }

  async #open(client: BackendClient, userId: string): Promise<SignInResult> {
    if (!(await this.#enter(client, userId))) {
      return 'notAMember';
    }
    this.#status.set('signedIn');
    return 'signedIn';
  }

  /** Loads the names and starts the live updates. False for an account without a profile. */
  async #enter(client: BackendClient, userId: string): Promise<boolean> {
    const { data: rows } = await client
      .from('profiles')
      .select('user_id, person, display_name')
      .order('person')
      .overrideTypes<{ person: PersonId }[]>()
      .throwOnError();
    const me = rows.find((row) => row.user_id === userId);
    if (!me) {
      await client.auth.signOut({ scope: 'local' });
      return false;
    }
    this.#people.use(
      rows.map(({ person, display_name }) => ({ id: person, displayName: display_name })),
      me.person,
    );
    this.#live.start(me.person);
    client.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_OUT') {
        // A fresh start is the surest way to leave nothing of this person in memory.
        this.#window?.location.reload();
      }
    });
    return true;
  }
}

/** Supabase answers "verification failed" for a passkey that was removed from the account. */
function isUnknownPasskey(code: string | undefined): boolean {
  return code === 'webauthn_credential_not_found' || code === 'webauthn_verification_failed';
}

function isTemporary(error: { readonly status?: number }): boolean {
  return !error.status || error.status >= 500;
}
