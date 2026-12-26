import { inject, InjectionToken } from '@angular/core';
import { Backend } from '../../../core/backend/backend';
import { mockLatency } from '../../../core/mock/mock-support';
import { Match } from './match';
import { SupabaseMatchesRepository } from './supabase-matches-repository';

/** Only the server changes the matches. */
export interface MatchesRepository {
  /** In order, from a few hours ago on. */
  load(): Promise<readonly Match[]>;
  /** What this phone kept from the last load, to show straight away and without a signal. */
  saved(): readonly Match[] | undefined;
}

/** Made-up matches without a backend. */
export const MATCHES_REPOSITORY = new InjectionToken<MatchesRepository>('MatchesRepository', {
  factory: () =>
    inject(Backend).enabled
      ? inject(SupabaseMatchesRepository)
      : {
          load: async () => {
            await mockLatency();
            return sampleMatches(new Date());
          },
          saved: () => undefined,
        },
});

function sampleMatches(now: Date): readonly Match[] {
  const sample = (days: number, hour: number, opponent: string, home: boolean, cup?: string) => ({
    id: opponent,
    kickoff: new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + days,
      hour,
      30,
    ).toISOString(),
    timeKnown: days < 14,
    opponent,
    home,
    competition: cup ?? 'Premier League',
    checkedAt: now.toISOString(),
  });
  return [
    sample(1, 19, 'Crystal Palace', false),
    sample(4, 21, 'Real Betis', true, 'Champions League'),
    sample(8, 17, 'Newcastle United', true),
    sample(15, 17, 'Brighton & Hove Albion', false),
  ];
}
