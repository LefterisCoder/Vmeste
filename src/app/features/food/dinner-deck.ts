import { LocalDate } from '../../core/dates/local-date';
import { PersonId } from '../../core/people/people';
import { DinnerVote } from './data/dinner-vote';

interface WithId {
  readonly id: string;
}

/**
 * The recipes a person can still vote on. What the other one wants comes first and what they do
 * not want is left out, so that a match comes quickly. The rest is in an order that differs per
 * day but is the same on both phones, so that both see the same dishes early.
 */
export function dinnerDeck<T extends WithId>(
  recipes: readonly T[],
  votes: readonly DinnerVote[],
  person: PersonId,
  date: LocalDate,
): readonly T[] {
  const mine = new Set(votes.filter((vote) => vote.person === person).map((v) => v.recipeId));
  const others = new Map(
    votes.filter((vote) => vote.person !== person).map((vote) => [vote.recipeId, vote.wanted]),
  );
  return recipes
    .filter(({ id }) => !mine.has(id) && others.get(id) !== false)
    .map((recipe) => ({
      recipe,
      wanted: others.has(recipe.id) ? 0 : 1,
      order: scramble(`${date} ${recipe.id}`),
    }))
    .sort((a, b) => a.wanted - b.wanted || a.order - b.order)
    .map(({ recipe }) => recipe);
}

/** The recipes that both people want. */
export function dinnerMatches<T extends WithId>(
  recipes: readonly T[],
  votes: readonly DinnerVote[],
): readonly T[] {
  return recipes.filter(({ id }) => {
    const wanted = votes.filter((vote) => vote.recipeId === id && vote.wanted);
    return new Set(wanted.map(({ person }) => person)).size === 2;
  });
}

/** A number that looks random, but is always the same for the same text (FNV-1a). */
function scramble(text: string): number {
  let hash = 0x811c9dc5;
  for (const character of text) {
    hash = Math.imul(hash ^ character.charCodeAt(0), 0x01000193);
  }
  // Texts that differ only at the end would stay close together without this.
  hash = Math.imul(hash ^ (hash >>> 15), 0x2c1b3c6d);
  return (hash ^ (hash >>> 13)) >>> 0;
}
