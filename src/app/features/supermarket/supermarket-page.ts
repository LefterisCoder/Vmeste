import { Component, computed, ElementRef, inject, signal, viewChild } from '@angular/core';
import { form, FormField, FormRoot, maxLength } from '@angular/forms/signals';
import { I18n } from '../../core/i18n/i18n';
import type { TranslationKey } from '../../core/i18n/translations/en';
import { People } from '../../core/people/people';
import { Icon } from '../../shared/icon/icon';
import { liveResource } from '../../shared/live-resource/live-resource';
import { LoadError } from '../../shared/load-error/load-error';
import { OfflineNotice } from '../../shared/offline-notice/offline-notice';
import { PersonMark } from '../../shared/person-mark/person-mark';
import { Aisle, ShoppingItem } from './data/shopping-item';
import { SUPERMARKET_REPOSITORY } from './data/supermarket-repository';
import { groupByAisle } from './group-by-aisle';
import { findProduct, Product, suggestProducts } from './products';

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
  imports: [FormField, FormRoot, Icon, LoadError, OfflineNotice, PersonMark],
  templateUrl: './supermarket-page.html',
  styleUrl: './supermarket-page.scss',
})
export class SupermarketPage {
  readonly #repository = inject(SUPERMARKET_REPOSITORY);
  readonly #people = inject(People);
  protected readonly i18n = inject(I18n);

  protected readonly items = liveResource<readonly ShoppingItem[], 'list'>({
    key: () => 'list',
    load: () => this.#repository.load(),
    saved: () => this.#repository.saved(),
    onChange: (listener) => this.#repository.onChange(listener),
  });
  protected readonly waiting = computed(() => {
    const count = this.#repository.waiting();
    return count > 0
      ? this.i18n.plural('supermarket.waiting', count, { count: this.i18n.number(count) })
      : null;
  });
  protected readonly saveFailed = signal(false);

  readonly #model = signal({ name: '' });
  protected readonly form = form(this.#model, (path) => maxLength(path.name, MAX_NAME_LENGTH), {
    submission: {
      action: async (field) => {
        const name = field().value().name.trim();
        const product = findProduct(name);
        const add = () => this.#repository.add(product?.name ?? name, product?.aisle);
        if (name && (await this.#save(add))) {
          // Empty again and still focused, ready for the next item.
          field().reset({ name: '' });
        }
        return undefined;
      },
    },
  });

  protected readonly nameField = viewChild.required<ElementRef<HTMLInputElement>>('nameField');
  protected readonly suggestions = computed(() => {
    const toBuy = (this.items.value() ?? []).filter(({ ticked }) => !ticked);
    return suggestProducts(this.#model().name, this.i18n.language()).map((product) => ({
      product,
      name: this.i18n.pick(product.name),
      aisle: this.i18n.translate(AISLE_NAMES[product.aisle]),
      onList: toBuy.some(({ name }) => this.i18n.pick(name) === this.i18n.pick(product.name)),
    }));
  });

  protected readonly groups = computed(() =>
    groupByAisle(this.items.value() ?? []).map(({ aisle, items }) => ({
      id: aisle ?? 'justAdded',
      name: this.i18n.translate(aisle ? AISLE_NAMES[aisle] : 'supermarket.justAdded'),
      items: items.map((item) => ({
        id: item.id,
        ticked: item.ticked,
        waiting: item.waiting,
        name: this.i18n.pick(item.name),
        recipe: item.recipe
          ? this.i18n.translate('supermarket.forRecipe', {
              recipe: this.i18n.pick(item.recipe.name),
            })
          : null,
        amount: item.amount && this.i18n.amount(item.amount),
        addedBy: [item.addedBy],
        addedByLabel: this.i18n.translate('supermarket.addedBy', {
          name: this.#people.nameOf(item.addedBy),
        }),
      })),
    })),
  );
  protected readonly left = computed(
    () => this.items.value()?.filter(({ ticked }) => !ticked).length ?? 0,
  );
  protected readonly tickedIds = computed(() =>
    (this.items.value() ?? []).filter(({ ticked }) => ticked).map(({ id }) => id),
  );

  protected async addProduct({ name, aisle }: Product): Promise<void> {
    // The tapped button disappears, so go back to the field for the next item.
    this.nameField().nativeElement.focus();
    if (await this.#save(() => this.#repository.add(name, aisle))) {
      this.form().reset({ name: '' });
    }
  }

  protected async tick(id: string, checkbox: HTMLInputElement): Promise<void> {
    const ticked = checkbox.checked;
    if (!(await this.#save(() => this.#repository.setTicked(id, ticked)))) {
      checkbox.checked = !ticked;
    }
  }

  protected async removeTicked(): Promise<void> {
    await this.#save(() => this.#repository.remove(this.tickedIds()));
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
