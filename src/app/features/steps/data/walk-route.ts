import { LocalizedText } from '../../../core/i18n/language';

export const COUNTRIES = ['greece', 'ukraine'] as const;

export type Country = (typeof COUNTRIES)[number];

export const COUNTRY_NAMES: Readonly<Record<Country, LocalizedText>> = {
  greece: { el: 'Ελλάδα', en: 'Greece', ru: 'Греция' },
  ukraine: { el: 'Ουκρανία', en: 'Ukraine', ru: 'Украина' },
};

export type LabelPlacement = 'left' | 'right' | 'above' | 'below';

export interface RouteStop {
  readonly x: number;
  readonly y: number;
  /** Null for a bend in the line that is not a stop. */
  readonly label: { readonly name: LocalizedText; readonly placement: LabelPlacement } | null;
}

/**
 * A route on the picture `public/maps/<id>.webp`, in a box of 390 x 320. The picture is 100 units
 * taller at the top, so that the map can show more there. The last stop must have a label.
 */
export interface WalkRoute {
  readonly id: string;
  readonly country: Country;
  readonly name: LocalizedText;
  readonly stops: readonly RouteStop[];
}
