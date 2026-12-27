import { Component, inject, input, output } from '@angular/core';
import { I18n } from '../../../core/i18n/i18n';
import { Picture } from '../../../shared/picture/picture';
import { PictureName } from '../../../shared/picture/picture-names';
import { Product } from '../products';

export interface Suggestion {
  readonly product: Product;
  readonly name: string;
  readonly picture: PictureName;
  readonly aisle: string;
  /** Can't be added again. */
  readonly onList: boolean;
}

/** Products that fit what is being typed. */
@Component({
  selector: 'app-suggestion-list',
  imports: [Picture],
  templateUrl: './suggestion-list.html',
  styleUrl: './suggestion-list.scss',
})
export class SuggestionList {
  protected readonly i18n = inject(I18n);

  readonly suggestions = input.required<readonly Suggestion[]>();
  readonly chosen = output<Product>();
}
