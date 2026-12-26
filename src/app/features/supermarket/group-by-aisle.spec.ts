import { SAMPLE_SHOPPING_ITEMS } from './data/sample-shopping-items';
import { groupByAisle } from './group-by-aisle';

describe('groupByAisle', () => {
  it('puts new items first, then the aisles in shop order', () => {
    const milk = { ...SAMPLE_SHOPPING_ITEMS[0], id: 'milk', aisle: null };
    const groups = groupByAisle([...SAMPLE_SHOPPING_ITEMS, milk].reverse());
    expect(groups.map(({ aisle }) => aisle)).toEqual([
      null,
      'vegetables',
      'meatAndDairy',
      'cupboard',
    ]);
  });

  it('leaves out aisles without items', () => {
    const vegetables = SAMPLE_SHOPPING_ITEMS.filter(({ aisle }) => aisle === 'vegetables');
    expect(groupByAisle(vegetables)).toEqual([{ aisle: 'vegetables', items: vegetables }]);
    expect(groupByAisle([])).toEqual([]);
  });
});
