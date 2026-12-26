import { TestBed } from '@angular/core/testing';
import { PageDriver, stubDialog } from '../../../testing/page-driver';
import { I18n } from '../../core/i18n/i18n';
import { provideI18n } from '../../core/i18n/provide-i18n';
import { SAMPLE_WISHES } from './data/sample-wishes';
import { Wish } from './data/wish';
import { WISHLIST_REPOSITORY, WishlistRepository } from './data/wishlist-repository';
import { WishlistPage } from './wishlist-page';

class FakeRepository implements WishlistRepository {
  wishes: readonly Wish[] = SAMPLE_WISHES.filter(({ id }) => id !== 'hidden-from-a');
  notify: () => void = () => undefined;
  readonly load = vi.fn(async (): Promise<readonly Wish[]> => this.wishes);
  readonly saved = (): readonly Wish[] | undefined => undefined;
  readonly add = vi.fn(async () => undefined);
  readonly update = vi.fn(async () => undefined);
  readonly delete = vi.fn(async () => undefined);
  readonly setBought = vi.fn(async () => undefined);
  onChange(listener: () => void): () => void {
    this.notify = listener;
    return () => undefined;
  }
}

describe('WishlistPage', () => {
  let repository: FakeRepository;

  beforeEach(async () => {
    stubDialog();
    repository = new FakeRepository();
    TestBed.configureTestingModule({
      providers: [provideI18n(), { provide: WISHLIST_REPOSITORY, useValue: repository }],
    });
    await TestBed.inject(I18n).use('en');
  });

  it('shows each wish and what is still to buy', async () => {
    const page = await PageDriver.open(WishlistPage);
    expect(page.text).toContain('Air fryer For the kitchen €120');
    expect(page.text).toContain('Silver earrings Hidden from Olena €45');
    // 120 + 95 + 60 + 80 + 45. The lamp for 35 is already bought.
    expect(page.text).toContain('Still to buy €400');
  });

  it('filters the wishes and the total', async () => {
    const page = await PageDriver.open(WishlistPage);
    await page.click(page.button('Both'));
    expect(page.button('Both').getAttribute('aria-pressed')).toBe('true');
    expect(page.element.querySelectorAll('li')).toHaveLength(2);
    expect(page.text).toContain('Still to buy €200');
  });

  it('marks a wish as bought, and takes it back if that could not be saved', async () => {
    const page = await PageDriver.open(WishlistPage);
    await page.click(page.input('Bought Air fryer'));
    expect(repository.setBought).toHaveBeenCalledWith('air-fryer', true);

    repository.setBought.mockRejectedValueOnce(new Error('offline'));
    await page.click(page.input('Bought Hiking shoes'));
    expect(page.input('Bought Hiking shoes').checked).toBe(false);
    expect(page.text).toContain('That didn’t save.');
  });

  it('adds a surprise with every detail and shows the whole list again', async () => {
    const page = await PageDriver.open(WishlistPage);
    await page.click(page.button('Both'));
    await page.click(page.button('Add something'));
    await page.type('What is it?', ' Tent ');
    await page.type('Price in euros', '89,90');
    await page.type('Note', 'Green');
    await page.click(page.input('Olena'));
    await page.click(page.input('It’s a surprise'));
    await page.click(page.button('Add to wishlist'));

    expect(repository.add).toHaveBeenCalledExactlyOnceWith({
      name: 'Tent',
      priceCents: 8990,
      note: 'Green',
      owner: 'b',
      surprise: true,
    });
    expect(page.element.querySelector('dialog')).toBeNull();
    expect(page.button('All').getAttribute('aria-pressed')).toBe('true');
  });

  it('asks for a name and a real price, and allows no price', async () => {
    const page = await PageDriver.open(WishlistPage);
    await page.click(page.button('Add something'));
    await page.type('Price in euros', 'cheap');
    await page.click(page.button('Add to wishlist'));
    expect(page.text).toContain('Write what it is.');
    expect(page.text).toContain('Write a price like 25 or 19.99.');
    expect(repository.add).not.toHaveBeenCalled();

    await page.type('What is it?', 'Tent');
    await page.type('Price in euros', '');
    await page.click(page.button('Add to wishlist'));
    expect(repository.add).toHaveBeenCalledWith(
      expect.objectContaining({ name: 'Tent', priceCents: null, owner: 'both', surprise: false }),
    );
  });

  it('keeps the sheet and its text when adding fails', async () => {
    repository.add.mockRejectedValueOnce(new Error('offline'));
    const page = await PageDriver.open(WishlistPage);
    await page.click(page.button('Add something'));
    await page.type('What is it?', 'Tent');
    await page.click(page.button('Add to wishlist'));
    expect(page.input('What is it?').value).toBe('Tent');
    expect(page.text).toContain('That didn’t save.');
  });

  it('edits a wish and sends only what changed', async () => {
    await TestBed.inject(I18n).use('el');
    repository.wishes = [{ ...repository.wishes[0], priceCents: 1999 }];
    const page = await PageDriver.open(WishlistPage);
    await page.click(page.button('Αλλαγή: Φριτέζα αέρος'));
    const sheet = page.element.querySelector('dialog');
    expect(sheet?.getAttribute('aria-label')).toBe('Αλλαγή: Φριτέζα αέρος');
    expect(document.activeElement).not.toBe(page.input('Τι είναι;'));
    expect(page.input('Τι είναι;').value).toBe('Φριτέζα αέρος');
    expect(page.input('Τιμή σε ευρώ').value).toBe('19,99');

    await page.type('Τιμή σε ευρώ', '110');
    await page.click(page.button('Αποθήκευση'));
    expect(repository.update).toHaveBeenCalledExactlyOnceWith('air-fryer', { priceCents: 11000 });
    expect(page.element.querySelector('dialog')).toBeNull();
  });

  it('saves nothing when nothing changed', async () => {
    const page = await PageDriver.open(WishlistPage);
    await page.click(page.button('Edit Air fryer'));
    await page.click(page.button('Save'));
    expect(repository.update).not.toHaveBeenCalled();
    expect(page.element.querySelector('dialog')).toBeNull();
  });

  it('keeps what is being typed when the other phone changes the list', async () => {
    const page = await PageDriver.open(WishlistPage);
    await page.click(page.button('Edit Air fryer'));
    await page.type('What is it?', 'Big air fryer');
    repository.wishes = repository.wishes.map((wish) => ({ ...wish, bought: true }));
    repository.notify();
    await page.settle();
    expect(page.input('What is it?').value).toBe('Big air fryer');
  });

  it('lets only the person who added a wish hide it', async () => {
    repository.wishes = [{ ...repository.wishes[0], createdBy: 'b', surprise: false }];
    const page = await PageDriver.open(WishlistPage);
    await page.click(page.button('Edit Air fryer'));
    expect(page.text).not.toContain('It’s a surprise');
  });

  it('deletes a wish only after asking', async () => {
    const page = await PageDriver.open(WishlistPage);
    await page.click(page.button('Edit Air fryer'));
    await page.click(page.button('Delete'));
    expect(page.text).toContain('Delete Air fryer?');
    await page.click(page.button('Keep it'));
    expect(page.input('What is it?').value).toBe('Air fryer');
    expect(repository.delete).not.toHaveBeenCalled();

    await page.click(page.button('Delete'));
    repository.delete.mockRejectedValueOnce(new Error('offline'));
    await page.click(page.button('Delete'));
    expect(page.text).toContain('That didn’t delete.');

    await page.click(page.button('Delete'));
    expect(repository.delete).toHaveBeenLastCalledWith('air-fryer');
    expect(page.element.querySelector('dialog')).toBeNull();
  });

  it('has empty, error and outdated states', async () => {
    repository.load.mockRejectedValueOnce(new Error('offline'));
    const page = await PageDriver.open(WishlistPage);
    expect(page.text).toContain('We couldn’t load your wishes.');

    repository.wishes = [];
    await page.click(page.button('Try again'));
    expect(page.text).toContain('Nothing here yet.');

    repository.load.mockRejectedValueOnce(new Error('offline'));
    repository.notify();
    await page.settle();
    expect(page.text).toContain('We couldn’t get the latest wishes.');
  });
});
