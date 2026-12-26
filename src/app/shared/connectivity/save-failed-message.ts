import { computed, inject, Signal } from '@angular/core';
import { I18n } from '../../core/i18n/i18n';
import { Connectivity } from './connectivity';

/** Why a change was not saved, in the active language. Call it in an injection context. */
export function saveFailedMessage(): Signal<string> {
  const i18n = inject(I18n);
  const { online } = inject(Connectivity);
  return computed(() => i18n.translate(online() ? 'common.saveFailed' : 'common.needsConnection'));
}
