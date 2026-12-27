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
    expect(find('γαριδεσ')).toContain('shrimp-saganaki');
  });

  it('applies the filters, also together with a search', () => {
    expect(find('', 'greek')).toContain('moussaka');
    expect(find('', 'greek')).not.toContain('borscht');
    expect(find('', 'ukrainian')).toContain('borscht');
    expect(find('', 'ukrainian')).not.toContain('lemon-pasta');
    expect(find('', 'quick')).toContain('lemon-pasta');
    expect(find('', 'quick')).not.toContain('fasolada');
    expect(find('', 'bothLike')).toEqual(['spetzofai', 'greek-salad', 'shrimp-saganaki']);
    expect(find('', 'meat')).toContain('avgolemono');
    expect(find('', 'meat')).not.toContain('greek-salad');
    expect(find('salad', 'meat')).toEqual(['olivier', 'caesar-salad']);
    expect(find('', 'sweet')).toContain('portokalopita');
    expect(find('', 'sweet')).not.toContain('greek-salad');
  });
});
