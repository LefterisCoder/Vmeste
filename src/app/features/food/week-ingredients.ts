import { RecipeIngredient, ShoppingItem } from '../supermarket/data/shopping-item';
import { PlannedMeal } from './data/planned-meal';
import { RecipeDetails } from './data/recipe';
import { scaleAmount } from './scale-amount';
import { hasAtHome, RecipeSession } from './session/recipe-sessions';

export interface RecipeToBuy {
  readonly recipe: RecipeDetails;
  readonly ingredients: readonly RecipeIngredient[];
}

/**
 * What to put on the list for these meals, together per recipe. The list keeps one amount per
 * recipe and ingredient. So when the same recipe was added for another day and is still to buy,
 * the new amount has to cover that day too.
 */
export function ingredientsFor(
  meals: readonly PlannedMeal[],
  {
    plan,
    recipes,
    list,
    sessionOf,
  }: {
    readonly plan: readonly PlannedMeal[];
    readonly recipes: readonly RecipeDetails[];
    readonly list: readonly ShoppingItem[];
    readonly sessionOf: (recipeId: string) => RecipeSession;
  },
): readonly RecipeToBuy[] {
  return recipes
    .map((recipe) => {
      const isThis = ({ recipeId }: { readonly recipeId: string }) => recipeId === recipe.id;
      const days = meals.filter(isThis).length;
      const addedBefore = plan.filter(
        (meal) => isThis(meal) && meal.added && !meals.some(({ date }) => date === meal.date),
      ).length;
      const stillToBuy = new Set(
        list
          .filter((item) => !item.ticked && item.recipe && isThis(item.recipe))
          .map((item) => item.recipe?.ingredientId),
      );
      const session = sessionOf(recipe.id);
      return {
        recipe,
        days,
        ingredients: recipe.ingredients
          .filter((ingredient) => !hasAtHome(session, ingredient))
          .map(({ id, name, aisle, perPerson }) => ({
            id,
            name,
            aisle,
            amount: scaleAmount(
              perPerson,
              session.servings * (days + (stillToBuy.has(id) ? addedBefore : 0)),
            ),
          })),
      };
    })
    .filter(({ days, ingredients }) => days > 0 && ingredients.length > 0)
    .map(({ recipe, ingredients }) => ({ recipe, ingredients }));
}
