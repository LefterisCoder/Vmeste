import { ErrorHandler, inject, Service, signal } from '@angular/core';
import { Amount } from '../../../core/amounts/amount';
import { Backend } from '../../../core/backend/backend';
import { LiveUpdates } from '../../../core/backend/live-updates';
import { LocalizedText } from '../../../core/i18n/language';
import { newId } from '../../../core/ids/new-id';
import { SavedData } from '../../../core/offline/saved-data';
import { People, PersonId } from '../../../core/people/people';
import { applyChange, ShoppingChange } from './shopping-change';
import {
  Aisle,
  BoughtProduct,
  RecipeIngredient,
  RecipeSource,
  ShoppingItem,
} from './shopping-item';
import type { SupermarketRepository } from './supermarket-repository';

/** What the checks in the database guarantee beyond the generated types. */
interface CheckedColumns {
  readonly name: string | LocalizedText;
  readonly amount_unit: Amount['unit'];
  readonly aisle: Aisle | null;
  readonly added_by: PersonId;
  readonly recipe_name: LocalizedText | null;
}

interface WaitingChange {
  readonly key: string;
  readonly change: ShoppingChange;
}

const LIST = 'shopping-items';
const OFTEN_BOUGHT = 'often-bought';
/** More than are shown, because most are often on the list already. */
const MAX_OFTEN_BOUGHT = 40;
const WAITING = 'shopping-changes';

/**
 * Every change is first stored on the phone and then sent, in order. What the screen shows is
 * the last list from the database with the waiting changes on top.
 */
@Service()
export class SupabaseSupermarketRepository implements SupermarketRepository {
  readonly #backend = inject(Backend);
  readonly #live = inject(LiveUpdates);
  readonly #saved = inject(SavedData);
  readonly #person = inject(People).currentPerson;
  readonly #errors = inject(ErrorHandler);
  readonly #waiting = signal(this.#queue().length);
  readonly waiting = this.#waiting.asReadonly();

  #sending: Promise<void> | undefined;
  #nextLoad: Promise<readonly ShoppingItem[]> | undefined;
  /** How many changes were sent, to notice a list that was loaded before the latest one. */
  #sent = 0;

  constructor() {
    // Also sends what is waiting while another screen is open.
    const send = () => void this.#send().catch(() => undefined);
    this.#live.listen('shopping_items', send);
    send();
  }

  saved(): readonly ShoppingItem[] | undefined {
    const items = this.#saved.read<readonly ShoppingItem[]>(LIST);
    if (!items) {
      return undefined;
    }
    const known = new Set(items);
    return this.#queue()
      .reduce((list, { change }) => applyChange(list, change), items)
      .map((item) => (known.has(item) ? item : { ...item, waiting: true }));
  }

  /** Several loads that are asked for while changes are being sent share one request. */
  load(): Promise<readonly ShoppingItem[]> {
    return (this.#nextLoad ??= this.#sendAndLoad());
  }

  async add(name: ShoppingItem['name'], aisle?: Aisle): Promise<void> {
    this.#change({ kind: 'add', id: newId(), name, aisle, by: this.#person() });
  }

  async addForRecipe(
    recipe: Pick<RecipeSource, 'recipeId' | 'name'>,
    ingredients: readonly RecipeIngredient[],
  ): Promise<void> {
    this.#change({
      kind: 'addForRecipe',
      recipe,
      ingredients: ingredients.map((ingredient) => ({ ...ingredient, itemId: newId() })),
      by: this.#person(),
    });
  }

  async setTicked(id: string, ticked: boolean): Promise<void> {
    this.#change({ kind: 'tick', id, ticked });
  }

  async setAmount(id: string, amount: Amount): Promise<void> {
    this.#change({ kind: 'amount', id, amount });
  }

  async remove(ids: readonly string[]): Promise<void> {
    this.#change({ kind: 'remove', ids });
  }

  async loadOftenBought(): Promise<readonly BoughtProduct[]> {
    const { data } = await this.#backend.client
      .from('often_bought')
      .select('name, aisle')
      .order('times', { ascending: false })
      .order('last_bought_at', { ascending: false })
      .limit(MAX_OFTEN_BOUGHT)
      .overrideTypes<Pick<CheckedColumns, 'name' | 'aisle'>[]>()
      .throwOnError();
    this.#saved.write(OFTEN_BOUGHT, data);
    return data;
  }

  savedOftenBought(): readonly BoughtProduct[] | undefined {
    return this.#saved.read<readonly BoughtProduct[]>(OFTEN_BOUGHT);
  }

  onChange(listener: () => void): () => void {
    return this.#live.listen('shopping_items', listener);
  }

  /** Always read from storage, so a second open window cannot overwrite the changes of this one. */
  #queue(): readonly WaitingChange[] {
    return this.#saved.read<readonly WaitingChange[]>(WAITING) ?? [];
  }

  #setQueue(queue: readonly WaitingChange[]): void {
    this.#saved.write(WAITING, queue);
    this.#waiting.set(queue.length);
  }

  #change(change: ShoppingChange): void {
    this.#setQueue([...this.#queue(), { key: newId(), change }]);
    this.#live.changed('shopping_items');
  }

  async #sendAndLoad(): Promise<readonly ShoppingItem[]> {
    // What could not be sent keeps waiting and stays on top of the loaded list.
    await this.#send().catch(() => undefined);
    this.#nextLoad = undefined;
    const sent = this.#sent;
    const items = await this.#fetch();
    if (sent === this.#sent) {
      this.#saved.write(LIST, items);
    }
    return this.saved() ?? items;
  }

  #send(): Promise<void> {
    return (this.#sending ??= this.#sendAll().finally(() => (this.#sending = undefined)));
  }

  async #sendAll(): Promise<void> {
    for (let next = this.#queue().at(0); next; next = this.#queue().at(0)) {
      const { key, change } = next;
      let accepted = true;
      try {
        await this.#sendOne(change);
      } catch (error) {
        if (!isRefused(error)) {
          throw error;
        }
        // Trying again would not help, and everything after it would wait forever.
        this.#errors.handleError(error);
        accepted = false;
      }
      this.#sent++;
      const items = this.#saved.read<readonly ShoppingItem[]>(LIST);
      if (items && accepted) {
        this.#saved.write(LIST, applyChange(items, change));
      }
      this.#setQueue(this.#queue().filter((waiting) => waiting.key !== key));
    }
  }

  /** Sending any of these twice, after an answer got lost, does no harm. */
  async #sendOne(change: ShoppingChange): Promise<void> {
    const { client } = this.#backend;
    const table = client.from('shopping_items');
    switch (change.kind) {
      case 'add':
        await table
          .upsert(
            {
              id: change.id,
              name: typeof change.name === 'string' ? change.name : { ...change.name },
              aisle: change.aisle ?? null,
            },
            { ignoreDuplicates: true },
          )
          .throwOnError();
        return;
      case 'addForRecipe':
        await client
          .rpc('add_recipe_items', {
            recipe: change.recipe.recipeId,
            title: { ...change.recipe.name },
            ingredients: change.ingredients.map((ingredient) => ({
              id: ingredient.itemId,
              ingredient_id: ingredient.id,
              name: { ...ingredient.name },
              amount_value: ingredient.amount.value,
              amount_unit: ingredient.amount.unit,
              aisle: ingredient.aisle,
            })),
          })
          .throwOnError();
        return;
      case 'tick':
        await table.update({ ticked: change.ticked }).eq('id', change.id).throwOnError();
        return;
      case 'amount':
        await table
          .update({ amount_value: change.amount.value, amount_unit: change.amount.unit })
          .eq('id', change.id)
          .throwOnError();
        return;
      case 'remove':
        await table.delete().in('id', change.ids).throwOnError();
    }
  }

  async #fetch(): Promise<readonly ShoppingItem[]> {
    const { data } = await this.#backend.client
      .from('shopping_items')
      .select(
        'id, name, amount_value, amount_unit, aisle, added_by, recipe_id, ingredient_id, recipe_name, ticked',
      )
      .order('position')
      .overrideTypes<CheckedColumns[]>()
      .throwOnError();
    return data.map((row) => ({
      id: row.id,
      name: row.name,
      amount: row.amount_value === null ? null : { value: row.amount_value, unit: row.amount_unit },
      aisle: row.aisle,
      addedBy: row.added_by,
      recipe:
        row.recipe_id && row.ingredient_id && row.recipe_name
          ? { recipeId: row.recipe_id, ingredientId: row.ingredient_id, name: row.recipe_name }
          : null,
      ticked: row.ticked,
    }));
  }
}

/** Whether the database refused the data itself (SQL classes 22 and 23), not the connection or sign-in. */
function isRefused(error: unknown): boolean {
  return (
    error instanceof Error &&
    'code' in error &&
    typeof error.code === 'string' &&
    /^2[23]/.test(error.code)
  );
}
