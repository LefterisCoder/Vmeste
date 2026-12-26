import type { PersonId } from '../../../core/people/people';
import { Recipe } from './recipe';
import { RECIPES } from './recipes';

const SAMPLE_LIKES: Readonly<Record<string, readonly PersonId[]>> = {
  spetzofai: ['a', 'b'],
  'greek-salad': ['a', 'b'],
  'lemon-pasta': ['a'],
  'shrimp-saganaki': ['a', 'b'],
  fasolada: ['b'],
};

/** The recipes with likes from the design. */
export const SAMPLE_RECIPES: readonly Recipe[] = RECIPES.map((recipe) => ({
  ...recipe,
  likedBy: SAMPLE_LIKES[recipe.id] ?? [],
}));
