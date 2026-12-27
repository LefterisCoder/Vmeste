import { readFeed } from '../../supabase/functions/matches/read-feed';
import {
  notificationFor,
  type Reminder,
  topicFor,
} from '../../supabase/functions/matches/reminder-text';
import {
  createPushKeys,
  encrypt,
  fromBase64Url,
  pushRequest,
  toBase64Url,
} from '../../supabase/functions/_shared/web-push';

/** The parts of the Edge Function `matches` that run anywhere. */
describe('the matches function', () => {
  const ARSENAL = { id: 57, name: 'Arsenal FC', shortName: 'Arsenal' };
  const PALACE = { id: 354, name: 'Crystal Palace FC', shortName: 'Crystal Palace' };
  const match = (changes: object = {}) => ({
    id: 401,
    utcDate: '2026-12-27T19:00:00Z',
    status: 'TIMED',
    competition: { name: 'Premier League' },
    homeTeam: PALACE,
    awayTeam: ARSENAL,
    ...changes,
  });

  it('reads the matches', () => {
    expect(readFeed({ matches: [match()] })).toEqual([
      {
        id: '401',
        kickoff: '2026-12-27T19:00:00.000Z',
        time_known: true,
        opponent: 'Crystal Palace',
        home: false,
        competition: 'Premier League',
      },
    ]);
    const cup = match({
      status: 'SCHEDULED',
      competition: { name: 'UEFA Champions League' },
      homeTeam: ARSENAL,
      awayTeam: { id: 1, name: 'Sabah FK', shortName: null },
    });
    expect(readFeed({ matches: [cup] })).toMatchObject([
      { competition: 'Champions League', time_known: false, home: true, opponent: 'Sabah FK' },
    ]);
  });

  it('leaves out what is off, and notices when the feed changes', () => {
    expect(readFeed({ matches: [match({ status: 'POSTPONED' })] })).toEqual([]);
    const beforeTheDraw = match({ homeTeam: { id: null, name: null, shortName: null } });
    expect(readFeed({ matches: [beforeTheDraw, match()] })).toHaveLength(1);
    expect(readFeed({ matches: [] })).toEqual([]);
    expect(() => readFeed({ events: [] })).toThrow('no matches');
    expect(() => readFeed(null)).toThrow('no matches');
    expect(() => readFeed({ matches: [match({ utcDate: 'soon' })] })).toThrow('None');
  });

  const reminder: Reminder = {
    endpoint: 'https://web.push.apple.com/x',
    p256dh: '',
    auth: '',
    language: 'en',
    time_zone: 'Europe/Athens',
    match_id: '401',
    days_before: 2,
    kickoff: '2026-12-27T19:00:00+00:00',
    time_known: true,
    opponent: 'Crystal Palace',
    home: false,
    competition: 'Premier League',
    moved: false,
  };
  const textOf = (changes: Partial<Reminder>) => {
    const { notification } = notificationFor({ ...reminder, ...changes }) as {
      notification: { title: string; body: string };
    };
    return `${notification.title} | ${notification.body}`;
  };

  it('writes in the language and the time zone of the phone', () => {
    expect(textOf({})).toBe(
      'Arsenal play in 2 days | Sunday 27 December, 21:00–23:00\nCrystal Palace – Arsenal, Premier League',
    );
    expect(textOf({ language: 'el', days_before: 1, home: true })).toBe(
      'Η Άρσεναλ παίζει αύριο | Κυριακή 27 Δεκεμβρίου, 21:00–23:00\nArsenal – Crystal Palace, Premier League',
    );
    expect(textOf({ language: 'ru', days_before: 0, time_zone: 'Europe/London' })).toContain(
      '«Арсенал» играет сегодня | Воскресенье, 27 декабря, 19:00–21:00',
    );
    expect(textOf({ moved: true, time_known: false })).toContain(
      'New time: Arsenal play in 2 days | Sunday 27 December, time not known yet',
    );
  });

  it('gives every reminder a label of its own', () => {
    const changes = [
      {},
      { days_before: 1 },
      { days_before: 0 },
      { kickoff: '2026-12-28T20:00:00+00:00' },
      { match_id: '560712' },
    ] as const;
    const topics = changes.map((change) => topicFor({ ...reminder, days_before: 2, ...change }));
    expect(new Set(topics).size).toBe(changes.length);
    for (const topic of [...topics, topicFor({ ...reminder, match_id: 'x'.repeat(40) })]) {
      expect(topic).toMatch(/^[\w-]{1,32}$/);
    }
    expect(notificationFor(reminder)).toMatchObject({ notification: { tag: topicFor(reminder) } });
  });

  it('encrypts like the example in the standard (RFC 8291)', async () => {
    const sealed = await encrypt(
      'When I grow up, I want to be a watermelon',
      {
        p256dh:
          'BCVxsr7N_eNgVRqvHtD0zTZsEc6-VV-JvLexhqUzORcxaOzi6-AYWXvTBHm4bjyPjs7Vd8pZGH6SRpkNtoIAiw4',
        auth: 'BTBZMqHH6r4Tts7J_aSIgg',
      },
      {
        keys: {
          publicKey:
            'BP4z9KsN6nGRTbVYI_c7VJSPQTBtkgcy27mlmlMoZIIgDll6e3vCYLocInmYWAmS6TlzAC8wEqKK6PBru3jl7A8',
          privateKey: 'yfWPiYE-n46HLnH0KqZOF1fJJU3MYrct3AELtAQ-oRw',
        },
        salt: 'DGv6ra1nlYgDCS1FRnbzlw',
      },
    );
    expect(toBase64Url(sealed)).toBe(
      'DGv6ra1nlYgDCS1FRnbzlwAAEABBBP4z9KsN6nGRTbVYI_c7VJSPQTBtkgcy27mlmlMoZIIgDll6e3vCYLocInmYWAmS6TlzAC8wEqKK6PBru3jl7A_yl95bQpu6cVPTpK4Mqgkf1CXztLVBSt2Ks3oZwbuwXPXLWyouBWLVWGNWQexSgSxsj_Qulcy4a-fN',
    );
  });

  it('signs who sends it', async () => {
    const keys = await createPushKeys();
    const phone = await createPushKeys();
    const request = await pushRequest(
      { endpoint: reminder.endpoint, p256dh: phone.publicKey, auth: 'BTBZMqHH6r4Tts7J_aSIgg' },
      'hello',
      { keys, subject: 'https://vmeste.test', seconds: 60, topic: 'match-401' },
    );
    expect(request.headers.get('TTL')).toBe('60');
    const [, token = '', key = ''] =
      /^vapid t=(.+), k=(.+)$/.exec(request.headers.get('Authorization') ?? '') ?? [];
    expect(key).toBe(keys.publicKey);
    const [head = '', claims = '', signature = ''] = token.split('.');
    expect(JSON.parse(atob(claims))).toMatchObject({
      aud: 'https://web.push.apple.com',
      sub: 'https://vmeste.test',
    });
    const algorithm = { name: 'ECDSA', namedCurve: 'P-256' };
    const publicKey = await crypto.subtle.importKey('raw', fromBase64Url(key), algorithm, false, [
      'verify',
    ]);
    const valid = await crypto.subtle.verify(
      { name: 'ECDSA', hash: 'SHA-256' },
      publicKey,
      fromBase64Url(signature),
      new Uint8Array(new TextEncoder().encode(`${head}.${claims}`)),
    );
    expect(valid).toBe(true);
  });
});
