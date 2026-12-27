import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Today } from '../../../core/dates/today';
import { I18n } from '../../../core/i18n/i18n';
import { Icon } from '../../../shared/icon/icon';
import { liveResource } from '../../../shared/live-resource/live-resource';
import { LoadError } from '../../../shared/load-error/load-error';
import { OfflineNotice } from '../../../shared/offline-notice/offline-notice';
import { SharedBar } from '../../../shared/shared-bar/shared-bar';
import { Trip } from '../data/trip';
import { TRIPS_REPOSITORY } from '../data/trips-repository';
import { sortTrips, tripProgress, untilTrip } from '../trip-progress';
import { TripSheet } from '../trip-sheet/trip-sheet';
import { pictureForText } from '../../../shared/picture/picture-for-text';
import { Picture } from '../../../shared/picture/picture';
import { Haptic } from '../../../shared/haptics/haptic';

/** All trips, with how much we saved for each. */
@Component({
  selector: 'app-trips-page',
  imports: [Haptic, Picture, Icon, LoadError, OfflineNotice, RouterLink, SharedBar, TripSheet],
  templateUrl: './trips-page.html',
  styleUrl: './trips-page.scss',
})
export class TripsPage {
  readonly #repository = inject(TRIPS_REPOSITORY);
  readonly #today = inject(Today).date;
  protected readonly i18n = inject(I18n);

  protected readonly trips = liveResource<readonly Trip[], 'list'>({
    key: () => 'list',
    load: () => this.#repository.load(),
    saved: () => this.#repository.saved(),
    onChange: (listener) => this.#repository.onChange(listener),
  });
  protected readonly adding = signal(false);
  protected readonly cards = computed(() =>
    sortTrips(this.trips.value() ?? [], this.#today()).map((trip) => {
      const progress = tripProgress(trip, this.#today());
      return {
        id: trip.id,
        name: trip.name,
        picture: pictureForText(trip.name) ?? ('luggage' as const),
        when: untilTrip(this.i18n, trip, this.#today()),
        progress,
        goalCents: trip.goalCents,
        saved: this.i18n.translate('trips.savedOf', {
          saved: this.i18n.euros(progress.saved),
          goal: this.i18n.euros(trip.goalCents),
        }),
      };
    }),
  );
}
