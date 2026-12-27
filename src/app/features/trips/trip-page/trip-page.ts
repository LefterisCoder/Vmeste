import { Component, computed, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { toLocalDate } from '../../../core/dates/local-date';
import { Today } from '../../../core/dates/today';
import { I18n } from '../../../core/i18n/i18n';
import { People } from '../../../core/people/people';
import { saveFailedMessage } from '../../../shared/connectivity/save-failed-message';
import { Icon } from '../../../shared/icon/icon';
import { liveResource } from '../../../shared/live-resource/live-resource';
import { LoadError } from '../../../shared/load-error/load-error';
import { OfflineNotice } from '../../../shared/offline-notice/offline-notice';
import { PersonMark } from '../../../shared/person-mark/person-mark';
import { SharedBar } from '../../../shared/shared-bar/shared-bar';
import { SwipeToRemove } from '../../../shared/swipe-to-remove/swipe-to-remove';
import { UndoBar } from '../../../shared/undo/undo-bar';
import { undoableRemoval } from '../../../shared/undo/undoable-removal';
import { Trip } from '../data/trip';
import { TRIPS_REPOSITORY } from '../data/trips-repository';
import { PutAside } from '../put-aside/put-aside';
import { tripProgress, untilTrip } from '../trip-progress';
import { TripSheet } from '../trip-sheet/trip-sheet';
import { Haptic } from '../../../shared/haptics/haptic';

/** One trip: what we saved, who saved it and what is still missing. */
@Component({
  selector: 'app-trip-page',
  imports: [
    Haptic,
    Icon,
    LoadError,
    OfflineNotice,
    PersonMark,
    PutAside,
    RouterLink,
    SharedBar,
    SwipeToRemove,
    TripSheet,
    UndoBar,
  ],
  templateUrl: './trip-page.html',
  styleUrl: './trip-page.scss',
})
export class TripPage {
  readonly #repository = inject(TRIPS_REPOSITORY);
  readonly #people = inject(People);
  readonly #router = inject(Router);
  readonly #today = inject(Today).date;
  protected readonly i18n = inject(I18n);

  /** From the address. */
  readonly tripId = input.required<string>();

  protected readonly trips = liveResource<readonly Trip[], 'list'>({
    key: () => 'list',
    load: () => this.#repository.load(),
    saved: () => this.#repository.saved(),
    onChange: (listener) => this.#repository.onChange(listener),
  });
  protected readonly editing = signal<Trip | null>(null);
  protected readonly removeFailed = signal(false);
  protected readonly saveFailedMessage = saveFailedMessage();
  protected readonly removal = undoableRemoval({
    remove: (ids) => this.#repository.removeSavings(ids),
    failed: () => this.removeFailed.set(true),
  });

  /** Without the savings that are being removed, so that the total follows at once. */
  protected readonly trip = computed(() => {
    const trip = this.trips.value()?.find(({ id }) => id === this.tripId());
    return (
      trip && {
        ...trip,
        savings: trip.savings.filter(({ id }) => !this.removal.hidden().has(id)),
      }
    );
  });
  protected readonly view = computed(() => {
    const trip = this.trip();
    if (!trip) {
      return undefined;
    }
    const progress = tripProgress(trip, this.#today());
    return {
      progress,
      when: [
        trip.startsOn && this.i18n.dayRange(trip.startsOn, trip.endsOn),
        untilTrip(this.i18n, trip, this.#today()),
      ]
        .filter(Boolean)
        .join(' · '),
      saved: this.i18n.euros(progress.saved),
      goal: this.i18n.euros(trip.goalCents),
      left: this.i18n.translate('trips.left', { amount: this.i18n.euros(progress.left) }),
      perMonth:
        progress.perMonth === null
          ? null
          : this.i18n.translate('trips.perMonth', { amount: this.i18n.euros(progress.perMonth) }),
      people: this.#people.profiles().map(({ id, displayName }) => ({
        id,
        displayName,
        amount: this.i18n.euros(progress[id]),
      })),
      savings: trip.savings.map(({ id, person, cents, createdAt }) => ({
        id,
        person: [person],
        name: this.#people.nameOf(person),
        amount: this.i18n.euros(cents),
        day:
          toLocalDate(new Date(createdAt)) === this.#today()
            ? this.i18n.translate('day.today')
            : this.i18n.dayAndMonth(createdAt),
      })),
    };
  });

  protected remove(id: string, amount: string): void {
    this.removeFailed.set(false);
    this.removal.start([id], this.i18n.translate('common.removed', { name: amount }));
  }

  protected leave(): void {
    void this.#router.navigateByUrl('/today/trips', { replaceUrl: true });
  }
}
