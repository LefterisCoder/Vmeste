import {
  afterNextRender,
  Component,
  computed,
  effect,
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
import { parseLink } from '../parse-link';
import { parsePrice } from '../../../shared/money/parse-price';
import { Icon } from '../../../shared/icon/icon';
import { Picture } from '../../../shared/picture/picture';
import { Spinner } from '../../../shared/spinner/spinner';
import { Haptic } from '../../../shared/haptics/haptic';
import { Toasts } from '../../../shared/toast/toasts';

interface WishForm {
  readonly name: string;
  readonly price: string;
  readonly note: string;
  readonly link: string;
  readonly owner: WishOwner;
  readonly surprise: boolean;
}

type LookUpStatus =
  'wishlist.lookingUp' | 'wishlist.lookedUp' | 'wishlist.noPrice' | 'wishlist.notReadable';

/** Long enough to finish typing. A pasted link hardly notices it. */
const LOOK_UP_DELAY_MS = 400;
const MAX_NAME_LENGTH = 80;
const MAX_NOTE_LENGTH = 200;

/** Adds a wish, or edits and deletes the one it is given. */
@Component({
  selector: 'app-wish-sheet',
  imports: [Haptic, BottomSheet, FormField, FormRoot, Icon, Picture, Spinner],
  templateUrl: './wish-sheet.html',
  styleUrl: './wish-sheet.scss',
})
export class WishSheet {
  readonly #repository = inject(WISHLIST_REPOSITORY);
  readonly #people = inject(People);
  readonly #injector = inject(Injector);
  private readonly sheet = viewChild.required(BottomSheet);
  readonly #toasts = inject(Toasts);
  protected readonly i18n = inject(I18n);
  protected readonly saveFailedMessage = saveFailedMessage();

  private readonly keepButton = viewChild<unknown, ElementRef<HTMLButtonElement>>('keepButton', {
    read: ElementRef,
  });
  private readonly deleteButton = viewChild<unknown, ElementRef<HTMLButtonElement>>(
    'deleteButton',
    { read: ElementRef },
  );

  private readonly nameField = viewChild<ElementRef<HTMLElement>>('nameField');

  /** The wish to edit. Without one, the sheet adds a new wish. */
  readonly wish = input<Wish>();
  readonly added = output();
  readonly deleted = output();
  readonly closed = output();

  protected readonly saveFailed = signal(false);
  protected readonly confirmingDelete = signal(false);
  protected readonly deleting = signal(false);
  protected readonly deleteFailed = signal(false);
  protected readonly lookUpStatus = signal<LookUpStatus | null>(null);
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
      link: wish?.link ?? '',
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
      validate(path.link, ({ value }) =>
        value().trim() && !parseLink(value()) ? { kind: 'link' } : undefined,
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
          [field.link(), field.name(), field.price()]
            .find((control) => control.invalid())
            ?.focusBoundControl(),
      },
    },
  );

  protected readonly owners = computed(() => [
    { id: 'both' as const, name: this.i18n.translate('wishlist.bothOfYou') },
    ...this.#people.profiles().map(({ id, displayName }) => ({ id, name: displayName })),
  ]);
  protected readonly otherName = computed(() => this.#people.nameOf(this.#people.otherPerson()));

  readonly #link = computed(() => parseLink(this.#model().link));
  /** Belongs to the link, so it goes when the link changes. */
  protected readonly picture = linkedSignal<string | null, string | null>({
    source: this.#link,
    computation: (link) =>
      (link && link === this.wish()?.link ? this.wish()?.picture : null) ?? null,
  });
  /** What the last link filled in, which the next one may replace. Typed text always stays. */
  readonly #filled = new Map<'name' | 'price', string>();

  constructor() {
    effect((onCleanup) => {
      const link = this.#link();
      this.lookUpStatus.set(null);
      if (!link || link === this.wish()?.link) {
        return;
      }
      let outdated = false;
      const timer = setTimeout(() => void this.#lookUp(link, () => outdated), LOOK_UP_DELAY_MS);
      onCleanup(() => {
        outdated = true;
        clearTimeout(timer);
      });
    });
  }

  protected cancel(): void {
    this.sheet().close();
  }

  /** Some shops give their logo instead of the product. */
  protected removePicture(): void {
    this.picture.set(null);
    this.#focusAfterRender(() => this.nameField());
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

  async #lookUp(link: string, isOutdated: () => boolean): Promise<void> {
    this.lookUpStatus.set('wishlist.lookingUp');
    const { name, priceCents, picture } = await this.#repository
      .lookUp(link)
      .catch(() => ({ name: null, priceCents: null, picture: null }));
    if (isOutdated()) {
      return;
    }
    const price = priceCents === null ? '' : this.i18n.editableEuros(priceCents);
    this.#fillIn('name', name ?? '');
    this.#fillIn('price', price);
    this.picture.set(picture);
    this.lookUpStatus.set(
      price ? 'wishlist.lookedUp' : name ? 'wishlist.noPrice' : 'wishlist.notReadable',
    );
  }

  #fillIn(field: 'name' | 'price', text: string): void {
    const current = this.#model()[field];
    if (!current.trim() || current === this.#filled.get(field)) {
      this.#model.update((model) => ({ ...model, [field]: text }));
      this.#filled.set(field, text);
    }
  }

  async #save(value: WishForm): Promise<void> {
    const wish = this.wish();
    this.saveFailed.set(false);
    try {
      if (wish) {
        const changes = changedFields(
          toNewWish(this.#original(), wish.picture ?? null),
          toNewWish(value, this.picture()),
        );
        if (Object.keys(changes).length > 0) {
          await this.#repository.update(wish.id, changes);
        }
      } else {
        await this.#repository.add(toNewWish(value, this.picture()));
      }
    } catch {
      this.saveFailed.set(true);
      return;
    }
    if (!wish) {
      this.added.emit();
      this.#toasts.show(this.i18n.translate('common.added', { name: value.name.trim() }));
    }
    this.sheet().close();
  }

  /** The button that had focus is gone. */
  #focusAfterRender(element: () => ElementRef<HTMLElement> | undefined): void {
    afterNextRender(() => element()?.nativeElement.focus(), { injector: this.#injector });
  }
}

function toNewWish(
  { name, price, note, link, owner, surprise }: WishForm,
  picture: string | null,
): NewWish {
  return {
    name: name.trim(),
    priceCents: parsePrice(price),
    note: note.trim(),
    link: parseLink(link),
    picture,
    owner,
    surprise,
  };
}

function changedFields(before: NewWish, after: NewWish): WishChanges {
  return {
    ...(after.name !== before.name && { name: after.name }),
    ...(after.priceCents !== before.priceCents && { priceCents: after.priceCents }),
    ...(after.note !== before.note && { note: after.note }),
    ...(after.link !== before.link && { link: after.link }),
    ...(after.picture !== before.picture && { picture: after.picture }),
    ...(after.owner !== before.owner && { owner: after.owner }),
    ...(after.surprise !== before.surprise && { surprise: after.surprise }),
  };
}
