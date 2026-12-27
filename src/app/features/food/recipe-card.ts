import { I18n } from '../../core/i18n/i18n';
import { PictureName } from '../../shared/picture/picture-names';
import { caloriesPerPerson } from './calories';
import { RecipeDetails } from './data/recipe';

/** What a recipe looks like in a list. */
export interface RecipeCard {
  readonly id: string;
  readonly picture: PictureName;
  readonly name: string;
  readonly time: string;
  readonly calories: string;
}

export function recipeCard(i18n: I18n, recipe: RecipeDetails): RecipeCard {
  return {
    id: recipe.id,
    picture: recipe.picture,
    name: i18n.pick(recipe.name),
    time: shortTime(i18n, recipe.minutes),
    calories: i18n.translate('food.calories', { count: i18n.number(caloriesPerPerson(recipe)) }),
  };
}

function shortTime(i18n: I18n, minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return [
    hours > 0 && i18n.translate('food.hours', { count: i18n.number(hours) }),
    rest > 0 && i18n.translate('food.minutes', { count: i18n.number(rest) }),
  ]
    .filter(Boolean)
    .join(' ');
}
