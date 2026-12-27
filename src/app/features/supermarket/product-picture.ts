import { pictureForText } from '../../shared/picture/picture-for-text';
import { PictureName } from '../../shared/picture/picture-names';
import { AISLE_PICTURES, PRODUCTS_BY_PICTURE } from './data/product-pictures';
import { Aisle, ShoppingItem } from './data/shopping-item';
import { findProduct, findSimilarProduct } from './products';

const PICTURES: ReadonlyMap<string, PictureName> = new Map(
  (Object.entries(PRODUCTS_BY_PICTURE) as [PictureName, readonly string[]][]).flatMap(
    ([picture, products]) => products.map((product) => [product, picture] as const),
  ),
);

/** The picture of one of our products, by its English name. */
export function productPicture(product: string): PictureName | undefined {
  return PICTURES.get(product);
}

/** What is on the list can also be something typed, or from an aisle only a newer app knows. */
export function itemPicture(name: ShoppingItem['name'], aisle: Aisle | null): PictureName {
  const text = typeof name === 'string' ? name : name.en;
  const product = productPicture(text) ?? productPicture(findProduct(text)?.name.en ?? '');
  return (
    product ??
    productPicture(findSimilarProduct(text)?.name.en ?? '') ??
    pictureForText(text) ??
    (aisle && AISLE_PICTURES[aisle]) ??
    'shopping-cart'
  );
}
