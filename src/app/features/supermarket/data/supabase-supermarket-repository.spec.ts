import { TestBed } from '@angular/core/testing';
import { fakeBackend } from '../../../../testing/fake-backend';
import { Backend } from '../../../core/backend/backend';
import { SupabaseSupermarketRepository } from './supabase-supermarket-repository';

const SOUP = { el: 'Σούπα', en: 'Soup', ru: 'Суп' };

describe('SupabaseSupermarketRepository', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('reads typed items and recipe items', async () => {
    const empty = { amount_value: null, amount_unit: null, aisle: null, recipe_id: null };
    const { provider } = fakeBackend(() => ({
      body: [
        { ...empty, id: '1', name: 'Milk', added_by: 'b', recipe_name: null, ticked: true },
        {
          id: '2',
          name: SOUP,
          amount_value: 3,
          amount_unit: null,
          aisle: 'vegetables',
          added_by: 'a',
          recipe_id: 'soup',
          ingredient_id: 'onion',
          recipe_name: SOUP,
          ticked: false,
        },
      ],
    }));
    TestBed.configureTestingModule({ providers: [provider] });
    await TestBed.inject(Backend).connect();

    expect(await TestBed.inject(SupabaseSupermarketRepository).load()).toEqual([
      {
        id: '1',
        name: 'Milk',
        amount: null,
        aisle: null,
        addedBy: 'b',
        recipe: null,
        ticked: true,
      },
      {
        id: '2',
        name: SOUP,
        amount: { value: 3, unit: null },
        aisle: 'vegetables',
        addedBy: 'a',
        recipe: { recipeId: 'soup', ingredientId: 'onion', name: SOUP },
        ticked: false,
      },
    ]);
  });
});
