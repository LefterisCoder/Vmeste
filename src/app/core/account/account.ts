import { DOCUMENT } from '@angular/common';
import { inject, Service, signal } from '@angular/core';
import { Backend, BackendClient } from '../backend/backend';
import { LiveUpdates } from '../backend/live-updates';
import { SavedData } from '../offline/saved-data';
import { Reminders } from '../push/reminders';
import { People, PersonId, Profile } from '../people/people';
import { FaceId, wasCancelled } from './face-id';

export type AccountStatus = 'starting' | 'signedOut' | 'signedIn' | 'unavailable';

export type SignInResult =
  'signedIn' | 'wrongDetails' | 'faceIdCancelled' | 'faceIdUnknown' | 'notAMember' | 'failed';

/** Saved on the phone, so that the app opens without a signal. */
interface Membership {
  readonly person: PersonId;
  readonly profiles: readonly Profile[];
}

const MEMBERSHIP = 'membership';

/** Who is using this phone. No screen opens before this is known. */
@Service()
export class Account {
  readonly #backend = inject(Backend);
  readonly #live = inject(LiveUpdates);
  readonly #people = inject(People);
  readonly #faceId = inject(FaceId);
  readonly #saved = inject(SavedData);
  readonly #reminders = inject(Reminders);
  readonly #window = inject(DOCUMENT).defaultView;
  readonly #status = signal<AccountStatus>('starting');

  #signingOut = false;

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
      const membership = this.#saved.read<Membership>(MEMBERSHIP);
      if (membership) {
        // Opens straight away, also without a signal. The check follows behind the screens.
        this.#enter(client, membership);
        void this.#check(client);
        return;
      }
      const { data, error } = await client.auth.getSession();
      if (data.session) {
        const result = await this.#open(client, data.session.user.id);
        if (result !== 'signedIn') {
          this.#status.set('signedOut');
        }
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

  /**
   * Also deletes everything this phone saved, including changes that were not sent yet.
   * Throws when it did not work, for example without a signal.
   */
  async signOut(): Promise<void> {
    const { client } = this.#backend;
    // While the account may still remove this phone. The server also notices it by itself.
    await this.#reminders.turnOff().catch(() => undefined);
    this.#signingOut = true;
    const { error } = await client.auth.signOut({ scope: 'local' });
    if (error) {
      this.#signingOut = false;
      throw error;
    }
  }

  async #open(client: BackendClient, userId: string): Promise<SignInResult> {
    const membership = await this.#load(client, userId);
    if (!membership) {
      return 'notAMember';
    }
    this.#saved.openFor(userId);
    this.#saved.write(MEMBERSHIP, membership);
    this.#enter(client, membership);
    return 'signedIn';
  }

  /** Loads who is who. Signs out an account without a profile. */
  async #load(client: BackendClient, userId: string): Promise<Membership | undefined> {
    const { data: rows } = await client
      .from('profiles')
      .select('user_id, person, display_name')
      .order('person')
      .overrideTypes<{ person: PersonId }[]>()
      .throwOnError();
    const me = rows.find((row) => row.user_id === userId);
    if (!me) {
      await client.auth.signOut({ scope: 'local' });
      return undefined;
    }
    return {
      person: me.person,
      profiles: rows.map(({ person, display_name }) => ({ id: person, displayName: display_name })),
    };
  }

  #enter(client: BackendClient, { person, profiles }: Membership): void {
    this.#people.use(profiles, person);
    this.#live.start(client, person);
    client.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_OUT') {
        this.#leave();
      }
    });
    this.#status.set('signedIn');
  }

  /** Whether the account that was opened from the phone is still signed in and still a member. */
  async #check(client: BackendClient): Promise<void> {
    try {
      const { data, error } = await client.auth.getSession();
      if (data.session) {
        const membership = await this.#load(client, data.session.user.id);
        if (membership) {
          this.#saved.write(MEMBERSHIP, membership);
          this.#people.use(membership.profiles, membership.person);
        }
      } else if (!error || !isTemporary(error)) {
        this.#leave();
      }
    } catch {
      // No signal. The next start checks again, and the database checks every request anyway.
    }
  }

  #leave(): void {
    if (this.#signingOut) {
      this.#saved.clear();
    } else {
      // The session ended by itself. Changes that wait are kept until the same person signs in.
      this.#saved.delete(MEMBERSHIP);
    }
    // A fresh start is the surest way to leave nothing of this person in memory.
    this.#window?.location.reload();
  }
}

/** Supabase answers "verification failed" for a passkey that was removed from the account. */
function isUnknownPasskey(code: string | undefined): boolean {
  return code === 'webauthn_credential_not_found' || code === 'webauthn_verification_failed';
}

function isTemporary(error: { readonly status?: number }): boolean {
  return !error.status || error.status >= 500;
}
