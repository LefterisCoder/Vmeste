/** A row for the database function `save_matches`. */
export interface Match {
  readonly id: string;
  readonly kickoff: string;
  readonly time_known: boolean;
  readonly opponent: string;
  readonly home: boolean;
  readonly competition: string;
}

const ARSENAL = 57;

/** Football-data.org. The free plan has the Premier League and the Champions League. */
export const FEED = `https://api.football-data.org/v4/teams/${ARSENAL}/matches?status=SCHEDULED,TIMED`;

interface Feed {
  readonly matches?: readonly FeedMatch[];
}

interface FeedMatch {
  readonly id?: number;
  readonly utcDate?: string;
  /** `TIMED` when the time is certain, `SCHEDULED` when only the day is. */
  readonly status?: string;
  readonly competition?: { readonly name?: string };
  readonly homeTeam?: FeedTeam;
  readonly awayTeam?: FeedTeam;
}

/** Empty until the draw, in the later rounds of a cup. */
interface FeedTeam {
  readonly id?: number | null;
  readonly name?: string | null;
  readonly shortName?: string | null;
}

/** Throws when the feed looks different from what we know, so that it is noticed. */
export function readFeed(feed: unknown): readonly Match[] {
  const all = (feed as Feed | null)?.matches;
  if (!Array.isArray(all)) {
    throw new Error('The feed has no matches');
  }
  // What was postponed or cancelled has another status. It comes back with its new date.
  const planned = (all as readonly FeedMatch[]).filter(
    ({ status }) => status === 'TIMED' || status === 'SCHEDULED',
  );
  const usable = planned.map(readMatch).filter((match) => match !== undefined);
  if (planned.length > 0 && usable.length === 0) {
    throw new Error('None of the matches could be read');
  }
  return usable;
}

function readMatch(match: FeedMatch): Match | undefined {
  const home = match.homeTeam?.id === ARSENAL;
  const other = home ? match.awayTeam : match.homeTeam;
  const opponent = other?.shortName || other?.name;
  const kickoff = Date.parse(match.utcDate ?? '');
  if (!match.id || !opponent || Number.isNaN(kickoff)) {
    return undefined;
  }
  return {
    id: String(match.id),
    kickoff: new Date(kickoff).toISOString(),
    time_known: match.status === 'TIMED',
    opponent,
    home,
    // The "UEFA Champions League" is known by its short name.
    competition: (match.competition?.name ?? 'Football').replace(/^UEFA /, ''),
  };
}
