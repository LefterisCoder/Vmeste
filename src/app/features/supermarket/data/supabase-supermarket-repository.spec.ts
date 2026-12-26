import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { BackendRequest, fakeBackend } from '../../../../testing/fake-backend';
import { Backend } from '../../../core/backend/backend';
import { LiveUpdates } from '../../../core/backend/live-updates';
import { Connectivity } from '../../../shared/connectivity/connectivity';
import { SupabaseSupermarketRepository } from './supabase-supermarket-repository';

const SOUP = { el: 'Σούπα', en: 'Soup', ru: 'Суп' };
const EMPTY = {
  amount_value: null,
  amount_unit: null,
  aisle: null,
  recipe_id: null,
  ingredient_id: null,
  recipe_name: null,
  ticked: false,
};
const MILK = { ...EMPTY, id: 'milk', name: 'Milk', added_by: 'b' };
const EGGS = { ...EMPTY, id: 'eggs', name: 'Eggs', added_by: 'b' };

describe('SupabaseSupermarketRepository', () => {
  const online = signal(true);
  let rows: readonly object[];
  let status: (request: BackendRequest) => number;
  let requests: BackendRequest[];

  beforeEach(() => {
    localStorage.clear();
    online.set(true);
    rows = [MILK, EGGS];
    status = () => 200;
  });
  afterEach(() => vi.unstubAllGlobals());

  /** Opens the app. Doing it again is like closing and opening it: only storage survives. */
  const open = async () => {
    TestBed.resetTestingModule();
    const backend = fakeBackend((request) => {
      const code = status(request);
      if (code !== 200) {
        return { status: code, body: { code: code === 400 ? '23514' : 'XX000', message: 'no' } };
      }
      return { body: request.method === 'GET' ? rows : [] };
    });
    requests = backend.requests;
    TestBed.configureTestingModule({
      providers: [backend.provider, { provide: Connectivity, useValue: { online } }],
    });
    await TestBed.inject(Backend).connect();
    return TestBed.inject(SupabaseSupermarketRepository);
  };
  const changesSent = () => requests.filter(({ method }) => method !== 'GET');
  const signalReturns = () => {
    online.set(true);
    TestBed.inject(LiveUpdates).changed('shopping_items');
  };

  it('reads typed items and recipe items', async () => {
    rows = [
      { ...MILK, ticked: true },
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
    ];
    expect(await (await open()).load()).toEqual([
      {
        id: 'milk',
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

  it('keeps changes made without a signal, marks them, and sends them in order', async () => {
    let repository = await open();
    await repository.load();
    online.set(false);
    await repository.add('Bread');
    await repository.setTicked('milk', true);
    await repository.remove(['eggs']);

    repository = await open();
    await expect(repository.load()).rejects.toThrow();
    expect(repository.waiting()).toBe(3);
    expect(repository.saved()).toMatchObject([
      { id: 'milk', ticked: true, waiting: true },
      { name: 'Bread', waiting: true },
    ]);
    expect(changesSent()).toEqual([]);

    signalReturns();
    await vi.waitFor(() => expect(repository.waiting()).toBe(0));
    expect(changesSent().map(({ method, path }) => `${method} ${path}`)).toEqual([
      'POST shopping_items',
      'PATCH shopping_items?id=eq.milk',
      'DELETE shopping_items?id=in.(eggs)',
    ]);
    expect(repository.saved()?.map(({ waiting }) => waiting)).toEqual([undefined, undefined]);
  });

  it('sends a product with its aisle and its name in every language', async () => {
    const repository = await open();
    const name = { el: 'Γάλα', en: 'Milk', ru: 'Молоко' };
    await repository.add(name, 'dairy');
    await vi.waitFor(() => expect(repository.waiting()).toBe(0));
    expect(changesSent()).toMatchObject([{ body: { name, aisle: 'dairy' } }]);
  });

  it('keeps what is bought often for when there is no signal', async () => {
    rows = [{ name: SOUP, aisle: 'cupboard' }];
    let repository = await open();
    expect(await repository.loadOftenBought()).toEqual(rows);
    expect(requests.at(-1)?.path).toContain('order=times.desc,last_bought_at.desc');
    repository = await open();
    expect(repository.savedOftenBought()).toEqual(rows);
  });

  it('sends a new amount', async () => {
    const repository = await open();
    await repository.setAmount('milk', { value: 2, unit: 'liter' });
    await vi.waitFor(() => expect(repository.waiting()).toBe(0));
    expect(changesSent()).toMatchObject([
      { path: 'shopping_items?id=eq.milk', body: { amount_value: 2, amount_unit: 'liter' } },
    ]);
  });

  it('sends the same change again with the same id when the answer got lost', async () => {
    const repository = await open();
    status = ({ method }) => (method === 'POST' ? 500 : 200);
    await repository.add('Bread');
    expect(await repository.load()).toMatchObject([
      { id: 'milk' },
      { id: 'eggs' },
      { name: 'Bread', waiting: true },
    ]);
    status = () => 200;
    signalReturns();
    await vi.waitFor(() => expect(repository.waiting()).toBe(0));
    const ids = changesSent().map(({ body }) => (body as { id: string }).id);
    expect(ids.length).toBeGreaterThan(1);
    expect(new Set(ids).size).toBe(1);
  });

  it('puts what still waits on top of what the other phone changed', async () => {
    const repository = await open();
    await repository.load();
    status = ({ method }) => (method === 'PATCH' ? 503 : 200);
    await repository.setTicked('milk', true);
    rows = [MILK];
    expect(await repository.load()).toMatchObject([{ id: 'milk', ticked: true, waiting: true }]);
    // Removed on the other phone: the waiting tick must not bring it back.
    rows = [];
    expect(await repository.load()).toEqual([]);
  });

  it('gives a recipe ingredient the same id for adding and ticking', async () => {
    const repository = await open();
    await repository.load();
    online.set(false);
    await repository.addForRecipe({ recipeId: 'soup', name: SOUP }, [
      { id: 'onion', name: SOUP, amount: { value: 1, unit: null }, aisle: 'vegetables' },
    ]);
    const id = repository.saved()?.at(-1)?.id ?? '';
    await repository.setTicked(id, true);
    signalReturns();
    await vi.waitFor(() => expect(repository.waiting()).toBe(0));
    expect(changesSent()).toMatchObject([
      { body: { ingredients: [{ id, ingredient_id: 'onion' }] } },
      { path: `shopping_items?id=eq.${id}`, body: { ticked: true } },
    ]);
  });

  it('does not let a change that the database refuses block the others', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const repository = await open();
    status = ({ method }) => (method === 'POST' ? 400 : 200);
    await repository.add('Refused');
    await repository.setTicked('milk', true);
    await vi.waitFor(() => expect(repository.waiting()).toBe(0));
    expect(changesSent().at(-1)?.method).toBe('PATCH');
    expect(console.error).toHaveBeenCalled();
    vi.restoreAllMocks();
  });
});
