import { LANGUAGES } from '../../core/i18n/language';
import { Recipe } from './data/recipe';

export type RecipeFilter = 'all' | 'greek' | 'ukrainian' | 'quick' | 'bothLike' | 'meat';

const QUICK_MINUTES = 30;

/** Finds names in every language, without needing accents or capitals. */
export function filterRecipes(
  recipes: readonly Recipe[],
  query: string,
  filter: RecipeFilter,
): readonly Recipe[] {
  const wanted = simplify(query);
  return recipes.filter(
    (recipe) =>
      matches(recipe, filter) &&
      LANGUAGES.some((language) => simplify(recipe.name[language]).includes(wanted)),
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
  }
}

/** "Σπετσοφάι" and "σπετσοφαι" become the same, and so do both forms of the Greek sigma. */
function simplify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replaceAll('ς', 'σ')
    .trim();
}
