import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LocalDate } from '../../../core/dates/local-date';
import { Today } from '../../../core/dates/today';
import { I18n } from '../../../core/i18n/i18n';
import { Icon } from '../../../shared/icon/icon';
import { liveResource } from '../../../shared/live-resource/live-resource';
import { LoadError } from '../../../shared/load-error/load-error';
import { OfflineNotice } from '../../../shared/offline-notice/offline-notice';
import { Match } from '../data/match';
import { MATCHES_REPOSITORY } from '../data/matches-repository';
import { matchDay, matchHours } from '../match-hours';
import { RemindersSetting } from '../../../shared/reminders-setting/reminders-setting';

/** The server checks every hour, so after this long something is wrong. */
const STALE_AFTER_MS = 2 * 86_400_000;

/** When Arsenal play, and so when we are busy. */
@Component({
  selector: 'app-matches-page',
  imports: [Icon, LoadError, OfflineNotice, RemindersSetting, RouterLink],
  templateUrl: './matches-page.html',
  styleUrl: './matches-page.scss',
})
export class MatchesPage {
  readonly #repository = inject(MATCHES_REPOSITORY);
  readonly #today = inject(Today).date;
  protected readonly i18n = inject(I18n);

  protected readonly matches = liveResource<readonly Match[], LocalDate>({
    key: () => this.#today(),
    load: () => this.#repository.load(),
    saved: () => this.#repository.saved(),
    onChange: () => () => undefined,
  });
  protected readonly rows = computed(() =>
    this.matches.value()?.map((match) => ({
      id: match.id,
      day: `${this.i18n.weekdayLong(matchDay(match))}, ${this.i18n.dayAndMonth(match.kickoff)}`,
      hours: matchHours(this.i18n, match),
      teams: match.home ? `Arsenal – ${match.opponent}` : `${match.opponent} – Arsenal`,
      competition: match.competition,
    })),
  );
  /** The day of the last check, when that is too long ago. */
  protected readonly staleSince = computed(() => {
    const last = this.matches.value()?.[0]?.checkedAt;
    return last !== undefined && Date.now() - Date.parse(last) > STALE_AFTER_MS
      ? this.i18n.dayAndMonth(last)
      : null;
  });
}
