import { inject, Service } from '@angular/core';
import { Amount } from '../../../core/amounts/amount';
import { Backend } from '../../../core/backend/backend';
import { LiveUpdates } from '../../../core/backend/live-updates';
import { LocalizedText } from '../../../core/i18n/language';
import { newId } from '../../../core/ids/new-id';
import type { PersonId } from '../../../core/people/people';
import { Aisle, RecipeIngredient, RecipeSource, ShoppingItem } from './shopping-item';
import type { SupermarketRepository } from './supermarket-repository';

/** What the checks in the database guarantee beyond the generated types. */
interface CheckedColumns {
  readonly name: string | LocalizedText;
  readonly amount_unit: Amount['unit'];
  readonly aisle: Aisle | null;
  readonly added_by: PersonId;
  readonly recipe_name: LocalizedText | null;
}

@Service()
export class SupabaseSupermarketRepository implements SupermarketRepository {
  readonly #client = inject(Backend).client;
  readonly #live = inject(LiveUpdates);

  async load(): Promise<readonly ShoppingItem[]> {
    const { data } = await this.#client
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

  async add(name: string): Promise<void> {
    await this.#client
      .from('shopping_items')
      .upsert({ id: newId(), name }, { ignoreDuplicates: true })
      .throwOnError();
    this.#live.changed('shopping_items');
  }

  async addForRecipe(
    { recipeId, name }: Pick<RecipeSource, 'recipeId' | 'name'>,
    ingredients: readonly RecipeIngredient[],
  ): Promise<void> {
    await this.#client
      .rpc('add_recipe_items', {
        recipe: recipeId,
        title: { ...name },
        ingredients: ingredients.map((ingredient) => ({
          ingredient_id: ingredient.id,
          name: { ...ingredient.name },
          amount_value: ingredient.amount.value,
          amount_unit: ingredient.amount.unit,
          aisle: ingredient.aisle,
        })),
      })
      .throwOnError();
    this.#live.changed('shopping_items');
  }

  async setTicked(id: string, ticked: boolean): Promise<void> {
    await this.#client.from('shopping_items').update({ ticked }).eq('id', id).throwOnError();
    this.#live.changed('shopping_items');
  }

  async remove(ids: readonly string[]): Promise<void> {
    await this.#client.from('shopping_items').delete().in('id', ids).throwOnError();
    this.#live.changed('shopping_items');
  }

  onChange(listener: () => void): () => void {
    return this.#live.listen('shopping_items', listener);
  }
}
