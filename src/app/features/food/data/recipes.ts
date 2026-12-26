import type { RecipeDetails } from './recipe';
import { GREEK_RECIPES } from './recipes/greek';
import { OTHER_RECIPES } from './recipes/other';
import { UKRAINIAN_RECIPES } from './recipes/ukrainian';

/** Our own recipes. Amounts are for one person. */
export const RECIPES: readonly RecipeDetails[] = [
  ...GREEK_RECIPES,
  ...UKRAINIAN_RECIPES,
  ...OTHER_RECIPES,
];
