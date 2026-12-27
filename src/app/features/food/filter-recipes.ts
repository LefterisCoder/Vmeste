import { LANGUAGES } from '../../core/i18n/language';
import { simplifyText } from '../../core/i18n/simplify-text';
import { Recipe } from './data/recipe';

export type RecipeFilter = 'all' | 'greek' | 'ukrainian' | 'quick' | 'bothLike' | 'meat' | 'sweet';

const QUICK_MINUTES = 30;

/** Finds names in every language, without needing accents or capitals. */
export function filterRecipes(
  recipes: readonly Recipe[],
  query: string,
  filter: RecipeFilter,
): readonly Recipe[] {
  const wanted = simplifyText(query);
  return recipes.filter(
    (recipe) =>
      matches(recipe, filter) &&
      LANGUAGES.some((language) => simplifyText(recipe.name[language]).includes(wanted)),
  );
}

function matches(recipe: Recipe, filter: RecipeFilter): boolean {
  switch (filter) {
    case 'all':
      return true;
    case 'greek':
    case 'ukrainian':
      return recipe.cuisine === filter;
    case 'quick':
      return recipe.minutes <= QUICK_MINUTES;
    case 'bothLike':
      return recipe.likedBy.length === 2;
    case 'meat':
      return recipe.meat;
    case 'sweet':
      return recipe.sweet === true;
  }
}
