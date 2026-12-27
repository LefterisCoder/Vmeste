import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../../core/i18n/i18n';
import { Icon } from '../../shared/icon/icon';

/** Names where the data of our maps comes from, as the licences ask. */
@Component({
  selector: 'app-map-credits-page',
  imports: [Icon, RouterLink],
  templateUrl: './map-credits-page.html',
  styleUrl: './map-credits-page.scss',
})
export class MapCreditsPage {
  protected readonly i18n = inject(I18n);

  protected readonly credits = [
    { name: '© OpenStreetMap contributors', url: 'https://www.openstreetmap.org/copyright' },
    { name: 'Overture Maps Foundation', url: 'https://docs.overturemaps.org/attribution/' },
    {
      name: 'Terrain Tiles by Mapzen, with data from SRTM, EU-DEM (Copernicus) and others',
      url: 'https://github.com/tilezen/joerd/blob/master/docs/attribution.md',
    },
  ];
}
