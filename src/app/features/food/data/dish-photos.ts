/** The photo of a dish, 4 by 3. Add one for every recipe, and name its maker in `photo-credits.ts`. */
export function dishPhoto(recipeId: string): string {
  return `dishes/${recipeId}.webp`;
}

/** The same photo for the full width of the screen. */
export function largeDishPhoto(recipeId: string): string {
  return `dishes/large/${recipeId}.webp`;
}
