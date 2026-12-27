import { Component, computed, ElementRef, inject, signal, viewChild } from '@angular/core';
import { form, FormField, FormRoot, maxLength } from '@angular/forms/signals';
import { Amount, inLargestUnit } from '../../core/amounts/amount';
import { I18n } from '../../core/i18n/i18n';
import type { TranslationKey } from '../../core/i18n/translations/en';
import { People } from '../../core/people/people';
import { HapticButton } from '../../shared/haptics/haptic-button';
import { Icon } from '../../shared/icon/icon';
import { liveResource } from '../../shared/live-resource/live-resource';
import { LoadError } from '../../shared/load-error/load-error';
import { OfflineNotice } from '../../shared/offline-notice/offline-notice';
import { PersonMark } from '../../shared/person-mark/person-mark';
import { SwipeToRemove } from '../../shared/swipe-to-remove/swipe-to-remove';
import { UndoBar } from '../../shared/undo/undo-bar';
import { undoableRemoval } from '../../shared/undo/undoable-removal';
import { caloriesPer100 } from '../food/calories';
import { Aisle, BoughtProduct, ShoppingItem } from './data/shopping-item';
import { SUPERMARKET_REPOSITORY } from './data/supermarket-repository';
import { buyAgain, productKey } from './buy-again';
import { estimatePrices, PriceEstimate, totalPrice } from './estimate-prices';
import { groupByAisle } from './group-by-aisle';
import { lessOf, moreOf } from './change-amount';
import { PriceNote } from './price-note';
import { itemPicture } from './product-picture';
import { SuggestionList } from './suggestion-list/suggestion-list';
import { findProduct, Product, suggestProducts } from './products';
import { Picture } from '../../shared/picture/picture';
import { Haptic } from '../../shared/haptics/haptic';
import { Toasts } from '../../shared/toast/toasts';

const AISLE_NAMES: Readonly<Record<Aisle, TranslationKey>> = {
  vegetables: 'supermarket.vegetables',
  bakery: 'supermarket.bakery',
  meatAndFish: 'supermarket.meatAndFish',
  dairy: 'supermarket.dairy',
  meatAndDairy: 'supermarket.meatAndDairy',
  cupboard: 'supermarket.cupboard',
  snacks: 'supermarket.snacks',
  drinks: 'supermarket.drinks',
  frozen: 'supermarket.frozen',
  household: 'supermarket.household',
  personalCare: 'supermarket.personalCare',
};
const MAX_NAME_LENGTH = 80;

@Component({
  selector: 'app-supermarket-page',
  imports: [
    Haptic,
    Picture,
    FormField,
    FormRoot,
    HapticButton,
    Icon,
    PriceNote,
    LoadError,
    OfflineNotice,
    PersonMark,
    SuggestionList,
    SwipeToRemove,
    UndoBar,
  ],
  templateUrl: './supermarket-page.html',
  styleUrl: './supermarket-page.scss',
})
export class SupermarketPage {
  readonly #repository = inject(SUPERMARKET_REPOSITORY);
  readonly #people = inject(People);
  readonly #toasts = inject(Toasts);
  protected readonly i18n = inject(I18n);

  protected readonly items = liveResource<readonly ShoppingItem[], 'list'>({
    key: () => 'list',
    load: () => this.#repository.load(),
    saved: () => this.#repository.saved(),
    onChange: (listener) => this.#repository.onChange(listener),
  });
  readonly #oftenBought = liveResource<readonly BoughtProduct[], 'list'>({
    key: () => 'list',
    load: () => this.#repository.loadOftenBought(),
    saved: () => this.#repository.savedOftenBought(),
    onChange: (listener) => this.#repository.onChange(listener),
  });
  protected readonly buyAgain = computed(() => {
    const items = this.items.value();
    // Without the list we don't know what to leave out. An extra like this needs no error.
    return items
      ? buyAgain(this.#oftenBought.value() ?? [], items).map((product) => ({
          product,
          key: productKey(product.name),
          picture: itemPicture(product.name, product.aisle),
          name: this.i18n.pick(product.name),
        }))
      : [];
  });
  protected readonly buyAgainList = viewChild<ElementRef<HTMLElement>>('buyAgainList');
  protected readonly waiting = computed(() => {
    const count = this.#repository.waiting();
    return count > 0
      ? this.i18n.plural('supermarket.waiting', count, { count: this.i18n.number(count) })
      : null;
  });
  protected readonly saveFailed = signal(false);
  protected readonly removal = undoableRemoval({
    remove: (ids) => this.#repository.remove(ids),
    failed: () => this.saveFailed.set(true),
  });
  readonly #shown = computed(() =>
    (this.items.value() ?? []).filter(({ id }) => !this.removal.hidden().has(id)),
  );

  readonly #model = signal({ name: '' });
  protected readonly form = form(this.#model, (path) => maxLength(path.name, MAX_NAME_LENGTH), {
    submission: {
      action: async (field) => {
        const name = field().value().name.trim();
        const product = findProduct(name);
        if (name && (await this.#add(product?.name ?? name, product?.aisle))) {
          // Empty again and still focused, ready for the next item.
          field().reset({ name: '' });
        }
        return undefined;
      },
    },
  });

  protected readonly nameField = viewChild.required<ElementRef<HTMLInputElement>>('nameField');
  protected readonly suggestions = computed(() => {
    const toBuy = this.#shown().filter(({ ticked }) => !ticked);
    return suggestProducts(this.#model().name, this.i18n.language()).map((product) => ({
      product,
      name: this.i18n.pick(product.name),
      picture: itemPicture(product.name, product.aisle),
      aisle: this.i18n.translate(AISLE_NAMES[product.aisle]),
      onList: toBuy.some(({ name }) => this.i18n.pick(name) === this.i18n.pick(product.name)),
    }));
  });

  readonly #byAisle = computed(() => groupByAisle(this.#shown()));
  /** In the order of the page, so that a shared pack counts for the item that comes first. */
  readonly #prices = computed(() => estimatePrices(this.#byAisle().flatMap(({ items }) => items)));
  /** All that is paid in the end, so also what is in the basket already. */
  protected readonly total = computed(() => {
    const prices = this.#prices();
    const cents = totalPrice(prices);
    if (cents === null) {
      return null;
    }
    return {
      price: this.i18n.euros(cents),
      without: this.#shown()
        .filter(({ id }) => !prices.has(id))
        .map(({ name }) => this.i18n.pick(name)),
    };
  });
  protected readonly groups = computed(() =>
    this.#byAisle().map(({ aisle, items }) => ({
      id: aisle ?? 'justAdded',
      name: this.i18n.translate(aisle ? AISLE_NAMES[aisle] : 'supermarket.justAdded'),
      items: items.map((item) => ({
        id: item.id,
        ticked: item.ticked,
        waiting: item.waiting,
        name: this.i18n.pick(item.name),
        picture: itemPicture(item.name, item.aisle),
        recipe: item.recipe
          ? this.i18n.translate('supermarket.forRecipe', {
              recipe: this.i18n.pick(item.recipe.name),
            })
          : null,
        price: this.#price(this.#prices().get(item.id)),
        calories: this.#calories(item.name),
        amount: item.amount && this.i18n.amount(item.amount),
        // What is in the basket already keeps its amount.
        more: item.ticked ? undefined : moreOf(item.amount),
        less: item.ticked ? undefined : lessOf(item.amount),
        addedBy: [item.addedBy],
        addedByLabel: this.i18n.translate('supermarket.addedBy', {
          name: this.#people.nameOf(item.addedBy),
        }),
      })),
    })),
  );
  protected readonly left = computed(() => this.#shown().filter(({ ticked }) => !ticked).length);
  protected readonly tickedIds = computed(() =>
    this.#shown()
      .filter(({ ticked }) => ticked)
      .map(({ id }) => id),
  );

  protected async addProduct({ name, aisle }: Product): Promise<void> {
    // The tapped button disappears, so go back to the field for the next item.
    this.nameField().nativeElement.focus();
    if (await this.#add(name, aisle)) {
      this.form().reset({ name: '' });
    }
  }

  protected async addAgain({ name, aisle }: BoughtProduct): Promise<void> {
    // The pressed button disappears, so keep a keyboard or screen reader in the same place.
    this.buyAgainList()?.nativeElement.focus({ preventScroll: true });
    await this.#add(name, aisle ?? undefined);
  }

  protected async tick(id: string, checkbox: HTMLInputElement): Promise<void> {
    const ticked = checkbox.checked;
    if (!(await this.#save(() => this.#repository.setTicked(id, ticked)))) {
      checkbox.checked = !ticked;
    }
  }

  protected async setAmount(id: string, amount: Amount): Promise<void> {
    await this.#save(() => this.#repository.setAmount(id, amount));
  }

  protected remove(id: string, name: string): void {
    this.removal.start([id], this.i18n.translate('common.removed', { name }));
  }

  protected removeTicked(): void {
    const ids = this.tickedIds();
    const count = this.i18n.number(ids.length);
    this.removal.start(ids, this.i18n.translate('supermarket.removedTicked', { count }));
  }

  #price(estimate: PriceEstimate | undefined): string | null {
    if (!estimate) {
      return null;
    }
    const { cents, bought } = estimate;
    if (cents === 0) {
      return this.i18n.translate('supermarket.samePack');
    }
    const price = this.i18n.euros(cents);
    return bought
      ? this.i18n.translate('supermarket.priceFor', { price, amount: this.#packs(bought) })
      : this.i18n.translate('supermarket.price', { price });
  }

  /** Such as "1 kg" or "2 × 500 g", which stays on one line. */
  #packs({ packs, size }: NonNullable<PriceEstimate['bought']>): string {
    const text = this.i18n.amount(inLargestUnit(size));
    return (packs === 1 ? text : `${this.i18n.number(packs)} × ${text}`).replaceAll(' ', '\u00a0');
  }

  /** As on a label, so that products are easy to compare. Null when we don't know the product. */
  #calories(name: ShoppingItem['name']): string | null {
    const product = typeof name === 'string' ? findProduct(name)?.name.en : name.en;
    const density = product === undefined ? null : caloriesPer100(product);
    return (
      density &&
      this.i18n.translate('supermarket.calories', {
        calories: this.i18n.translate('food.calories', {
          count: this.i18n.number(density.calories),
        }),
        // Stays on one line.
        amount: this.i18n.measure(100, density.per).replace(' ', '\u00a0'),
      })
    );
  }

  async #add(name: ShoppingItem['name'], aisle: Aisle | undefined): Promise<boolean> {
    const added = await this.#save(() => this.#repository.add(name, aisle));
    if (added) {
      this.#toasts.show(this.i18n.translate('common.added', { name: this.i18n.pick(name) }));
    }
    return added;
  }

  async #save(change: () => Promise<void>): Promise<boolean> {
    this.saveFailed.set(false);
    try {
      await change();
      return true;
    } catch {
      this.saveFailed.set(true);
      return false;
    }
  }
}
