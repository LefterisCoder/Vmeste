import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../../core/i18n/i18n';
import { Icon } from '../../shared/icon/icon';
import { RECIPES } from '../food/data/recipes';
import { MAP_CREDITS, PHOTO_CREDITS } from './photo-credits';

/** Names the people whose photos and map data the app uses, as their licences ask. */
@Component({
  selector: 'app-photo-credits-page',
  imports: [Icon, RouterLink],
  templateUrl: './photo-credits-page.html',
  styleUrl: './photo-credits-page.scss',
})
export class PhotoCreditsPage {
  protected readonly i18n = inject(I18n);

  protected readonly maps = MAP_CREDITS;
  protected readonly photos = computed(() =>
    RECIPES.map(({ id, name }) => ({ id, dish: this.i18n.pick(name), ...PHOTO_CREDITS[id] })).sort(
      (one, other) => one.dish.localeCompare(other.dish, this.i18n.language()),
    ),
  );
}
