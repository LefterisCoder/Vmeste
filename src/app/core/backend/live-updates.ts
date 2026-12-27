import { DOCUMENT } from '@angular/common';
import { inject, Service } from '@angular/core';
import { Listeners } from '../listeners/listeners';
import type { PersonId } from '../people/people';
import type { BackendClient } from './backend';

const LISTS = [
  'daily_steps',
  'shopping_items',
  'wishes',
  'recipe_likes',
  'planned_meals',
  'dinner_votes',
  'tasks',
  'trips',
  'trip_savings',
] as const;

export type LiveList = (typeof LISTS)[number];

/**
 * Says when a list has to be loaded again. The database sends the name of a changed list on a
 * private channel per person, and nothing about what changed.
 */
@Service()
export class LiveUpdates {
  readonly #document = inject(DOCUMENT);
  readonly #listeners = new Map(LISTS.map((list) => [list as string, new Listeners()]));

  /** Returns a function that stops listening. */
  listen(list: LiveList, listener: () => void): () => void {
    return this.#listeners.get(list)?.add(listener) ?? (() => undefined);
  }

  /** Shows this phone's own change straight away, without waiting for the message. */
  changed(list: LiveList): void {
    this.#listeners.get(list)?.notify();
  }

  start(client: BackendClient, person: PersonId): void {
    client
      .channel(`person:${person}`, { config: { private: true } })
      .on('broadcast', { event: '*' }, ({ event }) => this.#listeners.get(event)?.notify())
      .subscribe((status) => {
        // Messages sent while the connection was down are gone, so catch up.
        if (status === 'SUBSCRIBED') {
          this.#everythingMayHaveChanged();
        }
      });
    this.#document.defaultView?.addEventListener('online', () => this.#everythingMayHaveChanged());
    // iOS cuts the connection of an app in the background without telling it.
    this.#document.addEventListener('visibilitychange', () => {
      if (this.#document.visibilityState === 'visible') {
        this.#everythingMayHaveChanged();
      }
    });
  }

  #everythingMayHaveChanged(): void {
    this.#listeners.forEach((listeners) => listeners.notify());
  }
}
