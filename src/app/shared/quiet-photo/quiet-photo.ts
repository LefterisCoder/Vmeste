import { Directive } from '@angular/core';

const TRANSPARENT = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';

/** Shows an empty area, and no "broken picture" mark, for a photo the phone has not seen before it went offline. */
@Directive({
  selector: 'img[appQuietPhoto]',
  host: { '(error)': 'clear($event)' },
})
export class QuietPhoto {
  protected clear({ target }: Event): void {
    if (target instanceof HTMLImageElement && target.src !== TRANSPARENT) {
      target.src = TRANSPARENT;
    }
  }
}
