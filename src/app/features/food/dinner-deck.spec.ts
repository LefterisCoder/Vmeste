import { LocalDate } from '../../core/dates/local-date';
import { PersonId } from '../../core/people/people';
import { DinnerVote } from './data/dinner-vote';
import { RECIPES } from './data/recipes';
import { dinnerDeck, dinnerMatches } from './dinner-deck';

const MONDAY = '2026-12-28' as LocalDate;
const TUESDAY = '2026-12-29' as LocalDate;
const vote = (person: PersonId, recipeId: string, wanted = true): DinnerVote => ({
  date: MONDAY,
  person,
  recipeId,
  wanted,
});
const ids = (votes: readonly DinnerVote[], person: PersonId = 'a', date = MONDAY) =>
  dinnerDeck(RECIPES, votes, person, date).map(({ id }) => id);

describe('dinnerDeck', () => {
  it('has the same order on both phones, and another one each day', () => {
    expect(ids([])).toHaveLength(RECIPES.length);
    expect(ids([], 'b')).toEqual(ids([]));
    expect(ids([], 'a', TUESDAY)).not.toEqual(ids([]));
    expect(ids([], 'a', TUESDAY).sort()).toEqual(ids([]).sort());
  });

  it('starts with what the other person wants', () => {
    const last = ids([]).at(-1) ?? '';
    expect(ids([vote('b', last)])[0]).toBe(last);
  });

  it('leaves out what was voted on, and what cannot match any more', () => {
    const left = ids([vote('a', 'borscht'), vote('b', 'moussaka', false)]);
    expect(left).toHaveLength(RECIPES.length - 2);
    expect(left).not.toContain('borscht');
    expect(left).not.toContain('moussaka');
  });
});

describe('dinnerMatches', () => {
  it('needs a yes from both', () => {
    const votes = [
      vote('a', 'borscht'),
      vote('b', 'borscht'),
      vote('a', 'moussaka'),
      vote('b', 'moussaka', false),
      vote('b', 'fasolada'),
    ];
    expect(dinnerMatches(RECIPES, votes).map(({ id }) => id)).toEqual(['borscht']);
  });
});
