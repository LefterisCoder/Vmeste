import { SAMPLE_RECIPES } from './data/sample-recipes';
import { filterRecipes, RecipeFilter } from './filter-recipes';

describe('filterRecipes', () => {
  const find = (query: string, filter: RecipeFilter = 'all') =>
    filterRecipes(SAMPLE_RECIPES, query, filter).map(({ id }) => id);

  it.each(['spetzo', ' SPETZOFAI ', 'σπετσοφαι', 'Σπετσοφάι', 'спецо'])(
    'finds a dish by "%s"',
    (query) => expect(find(query)).toEqual(['spetzofai']),
  );

  it('treats both forms of the Greek sigma alike', () => {
    expect(find('γαριδεσ')).toEqual(['shrimp-saganaki']);
  });

  it('applies the filters, also together with a search', () => {
    expect(find('', 'quick')).toEqual(['greek-salad', 'lemon-pasta', 'shrimp-saganaki']);
    expect(find('', 'bothLike')).toEqual(['spetzofai', 'greek-salad', 'shrimp-saganaki']);
    expect(find('', 'meat')).toEqual(['spetzofai', 'avgolemono']);
    expect(find('salad', 'meat')).toEqual([]);
  });
});
