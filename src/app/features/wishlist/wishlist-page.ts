import { Component, computed, ElementRef, inject, signal, viewChild } from '@angular/core';
import { I18n } from '../../core/i18n/i18n';
import { People, PersonId } from '../../core/people/people';
import { Connectivity } from '../../shared/connectivity/connectivity';
import { saveFailedMessage } from '../../shared/connectivity/save-failed-message';
import { Icon } from '../../shared/icon/icon';
import { liveResource } from '../../shared/live-resource/live-resource';
import { LoadError } from '../../shared/load-error/load-error';
import { OfflineNotice } from '../../shared/offline-notice/offline-notice';
import { PersonMark } from '../../shared/person-mark/person-mark';
import { WishSheet } from './wish-sheet/wish-sheet';
import { SwipeToRemove } from '../../shared/swipe-to-remove/swipe-to-remove';
import { Wish, WishOwner } from './data/wish';
import { WISHLIST_REPOSITORY } from './data/wishlist-repository';
import { shopOf } from './parse-link';
import { centsToBuy, filterWishes, WishFilter } from './wish-filter';

const OWNERS: Readonly<Record<WishOwner, readonly PersonId[]>> = {
  a: ['a'],
  b: ['b'],
  both: ['a', 'b'],
};

@Component({
  selector: 'app-wishlist-page',
  imports: [Icon, LoadError, OfflineNotice, PersonMark, SwipeToRemove, WishSheet],
  templateUrl: './wishlist-page.html',
  styleUrl: './wishlist-page.scss',
})
export class WishlistPage {
  readonly #repository = inject(WISHLIST_REPOSITORY);
  readonly #people = inject(People);
  private readonly addButton = viewChild.required<ElementRef<HTMLButtonElement>>('addButton');
  protected readonly i18n = inject(I18n);
  protected readonly online = inject(Connectivity).online;
  protected readonly saveFailedMessage = saveFailedMessage();

  protected readonly wishes = liveResource<readonly Wish[], 'list'>({
    key: () => 'list',
    load: () => this.#repository.load(),
    saved: () => this.#repository.saved(),
    onChange: (listener) => this.#repository.onChange(listener),
  });
  protected readonly filter = signal<WishFilter>('all');
  protected readonly adding = signal(false);
  /** The wish as it was when its sheet opened, so a reload doesn't reset what is being typed. */
  protected readonly editing = signal<Wish | null>(null);
  /** Shown while the row that was swiped away folds up. */
  protected readonly deleting = signal<ReadonlySet<string>>(new Set());
  protected readonly saveFailed = signal(false);
  protected readonly deleteFailed = signal(false);

  protected readonly filters = computed(() => [
    { id: 'all' as const, name: this.i18n.translate('wishlist.all') },
    { id: 'both' as const, name: this.i18n.translate('wishlist.both') },
    ...this.#people.profiles().map(({ id, displayName }) => ({ id, name: displayName })),
  ]);

  readonly #shown = computed(() => filterWishes(this.wishes.value() ?? [], this.filter()));
  protected readonly total = computed(() => this.i18n.euros(centsToBuy(this.#shown())));
  protected readonly rows = computed(() =>
    this.#shown().map((wish) => ({
      id: wish.id,
      wish,
      name: this.i18n.pick(wish.name),
      note: this.i18n.pick(wish.note),
      shop: wish.link ? { link: wish.link, name: shopOf(wish.link) } : null,
      hidden: wish.surprise
        ? this.i18n.translate('wishlist.hiddenFrom', {
            name: this.#people.nameOf(this.#people.otherPerson()),
          })
        : null,
      price: wish.priceCents === null ? null : this.i18n.euros(wish.priceCents),
      bought: wish.bought,
      owners: OWNERS[wish.owner],
      ownersLabel:
        wish.owner === 'both'
          ? this.i18n.translate('wishlist.bothOfYou')
          : this.#people.nameOf(wish.owner),
    })),
  );

  protected async markBought(id: string, checkbox: HTMLInputElement): Promise<void> {
    const bought = checkbox.checked;
    this.saveFailed.set(false);
    try {
      await this.#repository.setBought(id, bought);
    } catch {
      this.saveFailed.set(true);
      checkbox.checked = !bought;
    }
  }

  protected async delete(id: string): Promise<void> {
    this.deleteFailed.set(false);
    this.deleting.update((ids) => new Set(ids).add(id));
    try {
      await this.#repository.delete(id);
    } catch {
      this.deleteFailed.set(true);
      this.deleting.update((ids) => new Set([...ids].filter((other) => other !== id)));
    }
  }

  /** Shows every wish, so the new one is always in view. */
  protected added(): void {
    this.filter.set('all');
  }

  /** The row that opened the sheet is gone, so focus needs another place. */
  protected deleted(): void {
    this.addButton().nativeElement.focus();
  }
}
