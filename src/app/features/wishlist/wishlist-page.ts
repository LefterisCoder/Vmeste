import {
  AnimationCallbackEvent,
  Component,
  computed,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { I18n } from '../../core/i18n/i18n';
import { People, PersonId } from '../../core/people/people';
import { Connectivity } from '../../shared/connectivity/connectivity';
import { saveFailedMessage } from '../../shared/connectivity/save-failed-message';
import { liveResource } from '../../shared/live-resource/live-resource';
import { LoadError } from '../../shared/load-error/load-error';
import { OfflineNotice } from '../../shared/offline-notice/offline-notice';
import { PersonMark } from '../../shared/person-mark/person-mark';
import { WishSheet } from './wish-sheet/wish-sheet';
import { SwipeToRemove } from '../../shared/swipe-to-remove/swipe-to-remove';
import { UndoBar } from '../../shared/undo/undo-bar';
import { undoableRemoval } from '../../shared/undo/undoable-removal';
import { Wish, WishOwner } from './data/wish';
import { WISHLIST_REPOSITORY } from './data/wishlist-repository';
import { shopOf } from './parse-link';
import { centsToBuy, filterWishes, WishFilter } from './wish-filter';
import { pictureForText } from '../../shared/picture/picture-for-text';
import { Picture } from '../../shared/picture/picture';
import { Haptic } from '../../shared/haptics/haptic';

const OWNERS: Readonly<Record<WishOwner, readonly PersonId[]>> = {
  a: ['a'],
  b: ['b'],
  both: ['a', 'b'],
};

@Component({
  selector: 'app-wishlist-page',
  imports: [
    Haptic,
    Picture,
    LoadError,
    OfflineNotice,
    PersonMark,
    SwipeToRemove,
    UndoBar,
    WishSheet,
  ],
  templateUrl: './wishlist-page.html',
  styleUrl: './wishlist-page.scss',
})
export class WishlistPage {
  readonly #repository = inject(WISHLIST_REPOSITORY);
  readonly #people = inject(People);
  private readonly addButton = viewChild.required<unknown, ElementRef<HTMLButtonElement>>(
    'addButton',
    { read: ElementRef },
  );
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
  protected readonly saveFailed = signal(false);
  protected readonly deleteFailed = signal(false);
  protected readonly removal = undoableRemoval({
    remove: async ([id]) => this.#repository.delete(id),
    failed: () => this.deleteFailed.set(true),
  });

  protected readonly filters = computed(() => [
    { id: 'all' as const, name: this.i18n.translate('wishlist.all') },
    { id: 'both' as const, name: this.i18n.translate('wishlist.both') },
    ...this.#people.profiles().map(({ id, displayName }) => ({ id, name: displayName })),
  ]);

  readonly #shown = computed(() =>
    filterWishes(this.wishes.value() ?? [], this.filter()).filter(
      ({ id }) => !this.removal.hidden().has(id),
    ),
  );
  protected readonly total = computed(() => this.i18n.euros(centsToBuy(this.#shown())));
  protected readonly rows = computed(() =>
    this.#shown().map((wish) => ({
      id: wish.id,
      wish,
      name: this.i18n.pick(wish.name),
      picture: pictureForText(this.i18n.pick(wish.name)) ?? 'shopping-bags',
      photo: wish.picture,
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

  protected delete(id: string, name: string): void {
    this.deleteFailed.set(false);
    this.removal.start([id], this.i18n.translate('common.removed', { name }));
  }

  /** Only a deleted row folds up. Rows that a filter leaves out just go. */
  protected leave({ target, animationComplete }: AnimationCallbackEvent, id: string): void {
    if (!this.removal.hidden().has(id)) {
      animationComplete();
      return;
    }
    target.addEventListener('animationend', () => animationComplete(), { once: true });
    target.classList.add('leaving');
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
