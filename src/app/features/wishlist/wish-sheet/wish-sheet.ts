import {
  afterNextRender,
  Component,
  computed,
  ElementRef,
  inject,
  Injector,
  input,
  linkedSignal,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { form, FormField, FormRoot, maxLength, validate } from '@angular/forms/signals';
import { I18n } from '../../../core/i18n/i18n';
import { People } from '../../../core/people/people';
import { saveFailedMessage } from '../../../shared/connectivity/save-failed-message';
import { BottomSheet } from '../../../shared/bottom-sheet/bottom-sheet';
import { NewWish, Wish, WishChanges, WishOwner } from '../data/wish';
import { WISHLIST_REPOSITORY } from '../data/wishlist-repository';
import { parsePrice } from '../parse-price';

interface WishForm {
  readonly name: string;
  readonly price: string;
  readonly note: string;
  readonly owner: WishOwner;
  readonly surprise: boolean;
}

const MAX_NAME_LENGTH = 80;
const MAX_NOTE_LENGTH = 200;

/** Adds a wish, or edits and deletes the one it is given. */
@Component({
  selector: 'app-wish-sheet',
  imports: [BottomSheet, FormField, FormRoot],
  templateUrl: './wish-sheet.html',
  styleUrl: './wish-sheet.scss',
})
export class WishSheet {
  readonly #repository = inject(WISHLIST_REPOSITORY);
  readonly #people = inject(People);
  readonly #injector = inject(Injector);
  private readonly sheet = viewChild.required(BottomSheet);
  protected readonly i18n = inject(I18n);
  protected readonly saveFailedMessage = saveFailedMessage();

  private readonly keepButton = viewChild<ElementRef<HTMLButtonElement>>('keepButton');
  private readonly deleteButton = viewChild<ElementRef<HTMLButtonElement>>('deleteButton');

  /** The wish to edit. Without one, the sheet adds a new wish. */
  readonly wish = input<Wish>();
  readonly added = output();
  readonly deleted = output();
  readonly closed = output();

  protected readonly saveFailed = signal(false);
  protected readonly confirmingDelete = signal(false);
  protected readonly deleting = signal(false);
  protected readonly deleteFailed = signal(false);
  protected readonly wishName = computed(() => this.i18n.pick(this.wish()?.name ?? ''));
  protected readonly title = computed(() =>
    this.wish()
      ? this.i18n.translate('wishlist.edit', { item: this.wishName() })
      : this.i18n.translate('wishlist.add'),
  );
  protected readonly canHide = computed(
    () => (this.wish()?.createdBy ?? this.#people.currentPerson()) === this.#people.currentPerson(),
  );

  readonly #original = computed<WishForm>(() => {
    const wish = this.wish();
    return {
      name: this.wishName(),
      price: wish?.priceCents == null ? '' : this.i18n.editableEuros(wish.priceCents),
      note: this.i18n.pick(wish?.note ?? ''),
      owner: wish?.owner ?? 'both',
      surprise: wish?.surprise ?? false,
    };
  });
  readonly #model = linkedSignal(this.#original);
  protected readonly form = form(
    this.#model,
    (path) => {
      validate(path.name, ({ value }) => (value().trim() ? undefined : { kind: 'required' }));
      maxLength(path.name, MAX_NAME_LENGTH);
      validate(path.price, ({ value }) =>
        value().trim() && parsePrice(value()) === null ? { kind: 'price' } : undefined,
      );
      maxLength(path.note, MAX_NOTE_LENGTH);
    },
    {
      submission: {
        action: async (field) => {
          await this.#save(field().value());
          return undefined;
        },
        onInvalid: (field) =>
          (field.name().invalid() ? field.name() : field.price()).focusBoundControl(),
      },
    },
  );

  protected readonly owners = computed(() => [
    { id: 'both' as const, name: this.i18n.translate('wishlist.bothOfYou') },
    ...this.#people.profiles().map(({ id, displayName }) => ({ id, name: displayName })),
  ]);
  protected readonly otherName = computed(() => this.#people.nameOf(this.#people.otherPerson()));

  protected cancel(): void {
    this.sheet().close();
  }

  protected askToDelete(): void {
    this.deleteFailed.set(false);
    this.confirmingDelete.set(true);
    this.#focusAfterRender(() => this.keepButton());
  }

  protected keep(): void {
    this.confirmingDelete.set(false);
    this.#focusAfterRender(() => this.deleteButton());
  }

  protected async delete({ id }: Wish): Promise<void> {
    this.deleteFailed.set(false);
    this.deleting.set(true);
    try {
      await this.#repository.delete(id);
    } catch {
      this.deleteFailed.set(true);
      return;
    } finally {
      this.deleting.set(false);
    }
    this.sheet().close();
    this.deleted.emit();
  }

  async #save(value: WishForm): Promise<void> {
    const wish = this.wish();
    this.saveFailed.set(false);
    try {
      if (wish) {
        const changes = changedFields(toNewWish(this.#original()), toNewWish(value));
        if (Object.keys(changes).length > 0) {
          await this.#repository.update(wish.id, changes);
        }
      } else {
        await this.#repository.add(toNewWish(value));
      }
    } catch {
      this.saveFailed.set(true);
      return;
    }
    if (!wish) {
      this.added.emit();
    }
    this.sheet().close();
  }

  /** The button that had focus is gone when the sheet swaps its content. */
  #focusAfterRender(button: () => ElementRef<HTMLButtonElement> | undefined): void {
    afterNextRender(() => button()?.nativeElement.focus(), { injector: this.#injector });
  }
}

function toNewWish({ name, price, note, owner, surprise }: WishForm): NewWish {
  return {
    name: name.trim(),
    priceCents: parsePrice(price),
    note: note.trim(),
    owner,
    surprise,
  };
}

function changedFields(before: NewWish, after: NewWish): WishChanges {
  return {
    ...(after.name !== before.name && { name: after.name }),
    ...(after.priceCents !== before.priceCents && { priceCents: after.priceCents }),
    ...(after.note !== before.note && { note: after.note }),
    ...(after.owner !== before.owner && { owner: after.owner }),
    ...(after.surprise !== before.surprise && { surprise: after.surprise }),
  };
}
