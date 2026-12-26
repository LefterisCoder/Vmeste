import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PageDriver } from '../../../../testing/page-driver';
import { I18n } from '../../../core/i18n/i18n';
import { provideI18n } from '../../../core/i18n/provide-i18n';
import { Reminders, RemindersSupport, TurnOnResult } from '../../../core/push/reminders';
import { Match } from '../data/match';
import { MATCHES_REPOSITORY } from '../data/matches-repository';
import { MatchesPage } from './matches-page';

describe('MatchesPage', () => {
  // Without a zone, so that the test does not depend on where it runs.
  const match = (changes: Partial<Match> = {}): Match => ({
    id: '1',
    kickoff: '2026-12-27T21:00:00',
    timeKnown: true,
    opponent: 'Crystal Palace',
    home: false,
    competition: 'Premier League',
    checkedAt: new Date().toISOString(),
    ...changes,
  });
  const load = vi.fn<() => Promise<readonly Match[]>>();
  const turnOn = vi.fn<() => Promise<TurnOnResult>>();
  const turnOff = vi.fn<() => Promise<void>>();
  let support: RemindersSupport;

  beforeEach(async () => {
    support = 'ready';
    load.mockReset().mockResolvedValue([match()]);
    turnOn.mockReset().mockResolvedValue('on');
    turnOff.mockReset().mockResolvedValue();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideI18n(),
        { provide: MATCHES_REPOSITORY, useValue: { load, saved: () => undefined } },
        {
          provide: Reminders,
          useValue: { support: () => support, isOn: async () => false, turnOn, turnOff },
        },
      ],
    });
    await TestBed.inject(I18n).use('en');
  });

  it('shows when we are busy', async () => {
    load.mockResolvedValue([
      match(),
      match({ id: '2', home: true, opponent: 'Sabah FK', timeKnown: false }),
    ]);
    const page = await PageDriver.open(MatchesPage);
    expect(page.text).toContain(
      'Sunday, 27 December 21:00–23:00 Crystal Palace – Arsenal Premier League',
    );
    expect(page.text).toContain('time not known yet Arsenal – Sabah FK');
    expect(page.text).not.toContain('last checked');
  });

  it('says when the times are old, or there are none', async () => {
    load.mockResolvedValue([match({ checkedAt: '2026-01-05T10:00:00' })]);
    expect((await PageDriver.open(MatchesPage)).text).toContain('last checked on 5 January');
    load.mockResolvedValue([]);
    expect((await PageDriver.open(MatchesPage)).text).toContain('No matches planned right now.');
  });

  it('turns reminders on and off', async () => {
    const page = await PageDriver.open(MatchesPage);
    expect(page.text).toContain('Reminders are off.');
    turnOn.mockResolvedValueOnce('denied');
    await page.click(page.button('Turn on reminders'));
    expect(page.text).toContain('Notifications are blocked');
    await page.click(page.button('Turn on reminders'));
    expect(page.text).toContain('Reminders are on.');
    expect(page.text).not.toContain('blocked');
    await page.click(page.button('Turn off reminders'));
    expect(turnOff).toHaveBeenCalledOnce();
    expect(page.text).toContain('Reminders are off.');
  });

  it('explains that an iPhone needs the app on its Home Screen', async () => {
    support = 'needsInstall';
    const page = await PageDriver.open(MatchesPage);
    expect(page.text).toContain('Add Vmeste to your Home Screen first.');
    expect(page.element.querySelectorAll('app-reminders-setting button')).toHaveLength(0);
  });
});
