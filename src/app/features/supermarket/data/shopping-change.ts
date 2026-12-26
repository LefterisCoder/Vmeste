import type { Amount } from '../../../core/amounts/amount';
import type { PersonId } from '../../../core/people/people';
import { Aisle, RecipeIngredient, RecipeSource, ShoppingItem } from './shopping-item';

/** A change to the list that can wait on the phone and be sent later. */
export type ShoppingChange =
  | {
      readonly kind: 'add';
      readonly id: string;
      readonly name: ShoppingItem['name'];
      readonly aisle?: Aisle;
      readonly by: PersonId;
    }
  | {
      readonly kind: 'addForRecipe';
      readonly recipe: Pick<RecipeSource, 'recipeId' | 'name'>;
      readonly ingredients: readonly NewIngredient[];
      readonly by: PersonId;
    }
  | { readonly kind: 'tick'; readonly id: string; readonly ticked: boolean }
  | { readonly kind: 'amount'; readonly id: string; readonly amount: Amount }
  | { readonly kind: 'remove'; readonly ids: readonly string[] };

export interface NewIngredient extends RecipeIngredient {
  /** The id on the list, if this ingredient is not there yet. */
  readonly itemId: string;
}

/**
 * The list after a change, by the same rules as the database. Items that stay the same keep
 * their identity. Applying a change again, or to an item that is gone, does nothing.
 */
export function applyChange(
  items: readonly ShoppingItem[],
  change: ShoppingChange,
): readonly ShoppingItem[] {
  switch (change.kind) {
    case 'add':
      return items.some(({ id }) => id === change.id)
        ? items
        : [
            ...items,
            {
              id: change.id,
              name: change.name,
              amount: null,
              aisle: change.aisle ?? null,
              addedBy: change.by,
              recipe: null,
              ticked: false,
            },
          ];
    case 'addForRecipe':
      return addForRecipe(items, change);
    case 'tick':
      return items.map((item) =>
        item.id === change.id && item.ticked !== change.ticked
          ? { ...item, ticked: change.ticked }
          : item,
      );
    case 'amount':
      return items.map((item) =>
        item.id === change.id ? { ...item, amount: change.amount } : item,
      );
    case 'remove':
      return items.filter(({ id }) => !change.ids.includes(id));
  }
}

function addForRecipe(
  items: readonly ShoppingItem[],
  { recipe, ingredients, by }: Extract<ShoppingChange, { kind: 'addForRecipe' }>,
): readonly ShoppingItem[] {
  const wanted = new Map(ingredients.map((ingredient) => [ingredient.id, ingredient]));
  const updated = items.map((item) => {
    const ingredientId = item.recipe?.recipeId === recipe.recipeId ? item.recipe.ingredientId : '';
    const ingredient = wanted.get(ingredientId);
    if (!ingredient || item.ticked) {
      return item;
    }
    wanted.delete(ingredientId);
    return { ...item, amount: ingredient.amount };
  });
  const added = [...wanted.values()]
    .filter(({ itemId }) => !items.some(({ id }) => id === itemId))
    .map((ingredient) => ({
      id: ingredient.itemId,
      name: ingredient.name,
      amount: ingredient.amount,
      aisle: ingredient.aisle,
      addedBy: by,
      recipe: { recipeId: recipe.recipeId, ingredientId: ingredient.id, name: recipe.name },
      ticked: false,
    }));
  return [...updated, ...added];
}
