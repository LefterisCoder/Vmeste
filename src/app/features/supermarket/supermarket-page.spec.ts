import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { PageDriver } from '../../../testing/page-driver';
import { I18n } from '../../core/i18n/i18n';
import { provideI18n } from '../../core/i18n/provide-i18n';
import { SAMPLE_SHOPPING_ITEMS } from './data/sample-shopping-items';
import { BoughtProduct, ShoppingItem } from './data/shopping-item';
import { SUPERMARKET_REPOSITORY, SupermarketRepository } from './data/supermarket-repository';
import { SupermarketPage } from './supermarket-page';
import { Toasts } from '../../shared/toast/toasts';

class FakeRepository implements SupermarketRepository {
  items: readonly ShoppingItem[] = SAMPLE_SHOPPING_ITEMS;
  readonly #listeners = new Set<() => void>();
  readonly load = vi.fn(async (): Promise<readonly ShoppingItem[]> => this.items);
  readonly waiting = signal(0);
  readonly saved = (): readonly ShoppingItem[] | undefined => undefined;
  oftenBought: readonly BoughtProduct[] = [];
  readonly loadOftenBought = vi.fn(async (): Promise<readonly BoughtProduct[]> => this.oftenBought);
  readonly savedOftenBought = (): undefined => undefined;
  readonly add = vi.fn(async () => undefined);
  readonly addForRecipe = vi.fn(async () => undefined);
  readonly setTicked = vi.fn(async () => undefined);
  readonly setAmount = vi.fn(async () => undefined);
  readonly remove = vi.fn(async () => undefined);
  onChange(listener: () => void): () => void {
    this.#listeners.add(listener);
    return () => this.#listeners.delete(listener);
  }
  notify(): void {
    this.#listeners.forEach((listener) => listener());
  }
}

describe('SupermarketPage', () => {
  let repository: FakeRepository;

  beforeEach(async () => {
    repository = new FakeRepository();
    TestBed.configureTestingModule({
      providers: [provideI18n(), { provide: SUPERMARKET_REPOSITORY, useValue: repository }],
    });
    await TestBed.inject(I18n).use('en');
  });

  it('shows the list by aisle with amounts, recipes and who added what', async () => {
    const page = await PageDriver.open(SupermarketPage);
    const headings = [...page.element.querySelectorAll('h2')].map((h) => h.textContent);
    expect(headings).toEqual([
      'Fruit and vegetables',
      'Meat and fish',
      'Dairy and eggs',
      'Cupboard',
      'Drinks',
    ]);
    expect(page.text).toContain('6 left');
    expect(page.text).toContain('Village sausage ≈ €2.90 For Spetzofai 300 kcal / 100 g 300 g');
    expect(page.element.querySelector('[aria-label="Added by Olena"]')).not.toBeNull();
  });

  it('shows items, units and recipes in the chosen language', async () => {
    await TestBed.inject(I18n).use('el');
    const page = await PageDriver.open(SupermarketPage);
    expect(page.text).toContain(
      'Χωριάτικο λουκάνικο ≈ 2,90 € Για Σπετσοφάι 300 kcal / 100 γρ. 300 γρ.',
    );
    expect(page.text).toContain('Γιαούρτι ≈ 2,80 € 61 kcal / 100 γρ. 1 κιλό');
  });

  it('adds up what the list will cost, with what is in the basket', async () => {
    const page = await PageDriver.open(SupermarketPage);
    expect(page.text).toContain('6 left');
    expect(page.text).toContain('Total, with what you ticked ≈ €15');
    expect(page.text).toContain('Coffee ≈ €4.50 / 200 g');
    expect(page.text).toContain('supermarket prices in Greece (December 2026)');
    // A product we don't know is named, so that the total doesn't look complete.
    expect(page.text).toContain('we don’t know the price: Lemons.');
  });

  it('shows no total without any price', async () => {
    const [item] = SAMPLE_SHOPPING_ITEMS;
    repository.items = [{ ...item, name: 'Birthday card', recipe: null }];
    const page = await PageDriver.open(SupermarketPage);
    expect(page.text).toContain('1 left');
    expect(page.text).not.toContain('€');
  });

  it('counts a pack once for two recipes', async () => {
    const tomatoes = SAMPLE_SHOPPING_ITEMS.find(({ id }) => id === 'tomatoes')!;
    const half = { ...tomatoes, amount: { value: 200, unit: 'gram' } as const };
    repository.items = [half, { ...half, id: 'more-tomatoes' }];
    const page = await PageDriver.open(SupermarketPage);
    expect(page.text).toContain('Chopped tomatoes ≈ €0.90 / 400 g');
    expect(page.text).toContain('Chopped tomatoes In the same pack');
    expect(page.text).toContain('with what you ticked ≈ €1');
  });

  it('adds what was typed, without spaces around it, and clears the field', async () => {
    const page = await PageDriver.open(SupermarketPage);
    await page.type('Add an item', '  Birthday card ');
    await page.click(page.button('Add'));
    expect(repository.add).toHaveBeenCalledExactlyOnceWith('Birthday card', undefined);
    expect(TestBed.inject(Toasts).current()?.message).toBe('Added: Birthday card');
    expect(page.input('Add an item').value).toBe('');
  });

  it('knows the aisle of a product that was typed in full', async () => {
    const page = await PageDriver.open(SupermarketPage);
    await page.type('Add an item', 'молоко ');
    await page.click(page.button('Add'));
    expect(repository.add).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ en: 'Milk' }),
      'dairy',
    );
  });

  it('suggests products and adds one with its aisle, ready for the next', async () => {
    const page = await PageDriver.open(SupermarketPage);
    document.body.append(page.element);
    await page.type('Add an item', 'mush');
    expect(page.text).toContain('Suggestions: 2');
    await page.click(page.button('Mushrooms'));
    expect(repository.add).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ en: 'Mushrooms', el: 'Μανιτάρια' }),
      'vegetables',
    );
    expect(page.input('Add an item').value).toBe('');
    expect(document.activeElement).toBe(page.input('Add an item'));
    expect(page.element.querySelector('app-suggestion-list')).toBeNull();
    expect(TestBed.inject(Toasts).current()?.message).toBe('Added: Mushrooms');
  });

  it('does not add a suggestion that is already on the list', async () => {
    const page = await PageDriver.open(SupermarketPage);
    await page.type('Add an item', 'village');
    expect(page.button('Village sausage').disabled).toBe(true);
    expect(page.button('Village sausage').textContent).toContain('On the list');
  });

  it('offers what is bought often, but not what is on the list', async () => {
    const eggs = { el: 'Αυγά', en: 'Eggs', ru: 'Яйца' };
    repository.oftenBought = [
      { name: 'feta', aisle: null },
      { name: eggs, aisle: 'dairy' },
      { name: 'Candles', aisle: null },
    ];
    const page = await PageDriver.open(SupermarketPage);
    const offers = () =>
      [...page.element.querySelectorAll('.buy-again li')].map((li) => li.textContent.trim());
    expect(offers()).toEqual(['Eggs', 'Candles']);
    await page.click(page.button('Eggs'));
    expect(repository.add).toHaveBeenLastCalledWith(eggs, 'dairy');
    await page.click(page.button('Candles'));
    expect(repository.add).toHaveBeenLastCalledWith('Candles', undefined);

    repository.items = [...repository.items, { ...repository.items[0], id: 'e', name: eggs }];
    repository.notify();
    await page.settle();
    expect(offers()).toEqual(['Candles']);
  });

  it('works without knowing what is bought often', async () => {
    repository.loadOftenBought.mockRejectedValue(new Error('offline'));
    const page = await PageDriver.open(SupermarketPage);
    expect(page.text).toContain('6 left');
    expect(page.text).not.toContain('Buy again');
    expect(page.text).not.toContain('couldn’t');
  });

  it('ignores an empty item', async () => {
    const page = await PageDriver.open(SupermarketPage);
    await page.type('Add an item', '   ');
    await page.click(page.button('Add'));
    expect(repository.add).not.toHaveBeenCalled();
  });

  it('keeps the text when adding fails', async () => {
    repository.add.mockRejectedValueOnce(new Error('full'));
    const page = await PageDriver.open(SupermarketPage);
    await page.type('Add an item', 'Milk');
    await page.click(page.button('Add'));
    expect(page.input('Add an item').value).toBe('Milk');
    expect(page.text).toContain('That didn’t save.');
  });

  it('ticks an item, and unticks it again if that could not be saved', async () => {
    const page = await PageDriver.open(SupermarketPage);
    await page.click(page.input('Lemons'));
    expect(repository.setTicked).toHaveBeenCalledWith('lemons', true);

    repository.setTicked.mockRejectedValueOnce(new Error('full'));
    await page.click(page.input('Yogurt'));
    expect(page.input('Yogurt').checked).toBe(false);
    expect(page.text).toContain('That didn’t save.');
  });

  it('buys more or less of an item', async () => {
    const page = await PageDriver.open(SupermarketPage);
    await page.click(page.button('More: Lemons'));
    expect(repository.setAmount).toHaveBeenLastCalledWith('lemons', { value: 4, unit: null });
    await page.click(page.button('Less: Lemons'));
    expect(repository.setAmount).toHaveBeenLastCalledWith('lemons', { value: 2, unit: null });
    // One onion cannot become less, and feta is in the basket already.
    expect(() => page.button('Less: Onion')).toThrow();
    expect(() => page.button('More: Feta')).toThrow();
  });

  it('removes one item', async () => {
    const page = await PageDriver.open(SupermarketPage);
    await page.click(page.button('Remove Lemons'));
    expect(page.text).toContain('Lemons removed');
    expect(page.text).toContain('5 left');
    expect(repository.remove).not.toHaveBeenCalled();
    page.fixture.destroy();
    expect(repository.remove).toHaveBeenCalledExactlyOnceWith(['lemons']);
  });

  it('brings an item back', async () => {
    const page = await PageDriver.open(SupermarketPage);
    await page.click(page.button('Remove Lemons'));
    await page.click(page.button('Undo'));
    expect(page.text).toContain('Lemons');
    expect(page.text).toContain('6 left');
    expect(page.text).not.toContain('Lemons removed');
    page.fixture.destroy();
    expect(repository.remove).not.toHaveBeenCalled();
  });

  it('removes exactly the ticked items', async () => {
    const page = await PageDriver.open(SupermarketPage);
    await page.click(page.button('Remove ticked items'));
    expect(page.text).toContain('Removed: 2');
    page.fixture.destroy();
    expect(repository.remove).toHaveBeenCalledWith(['feta', 'coffee']);
  });

  it('shows changes from the other phone without touching what is being typed', async () => {
    const page = await PageDriver.open(SupermarketPage);
    await page.type('Add an item', 'Mil');
    repository.items = [
      ...repository.items,
      { ...repository.items[0], id: 'eggs', name: 'Eggs', aisle: null },
    ];
    repository.notify();
    await page.settle();
    expect(page.text).toContain('Just added Eggs');
    expect(page.text).toContain('7 left');
    expect(page.input('Add an item').value).toBe('Mil');
  });

  it('has empty, error and outdated states', async () => {
    repository.load.mockRejectedValueOnce(new Error('offline'));
    const page = await PageDriver.open(SupermarketPage);
    expect(page.text).toContain('We couldn’t load the list.');

    repository.items = [];
    await page.click(page.button('Try again'));
    expect(page.text).toContain('Nothing to buy.');

    repository.load.mockRejectedValueOnce(new Error('offline'));
    repository.notify();
    await page.settle();
    expect(page.text).toContain('We couldn’t get the latest list.');
  });
});
