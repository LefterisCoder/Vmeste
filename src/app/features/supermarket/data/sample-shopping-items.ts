import { RecipeSource, ShoppingItem } from './shopping-item';

const spetzofai = (ingredientId: string): RecipeSource => ({
  recipeId: 'spetzofai',
  ingredientId,
  name: { el: 'Σπετσοφάι', en: 'Spetzofai', ru: 'Спецофаи' },
});

/** The list from the design. */
export const SAMPLE_SHOPPING_ITEMS: readonly ShoppingItem[] = [
  {
    id: 'peppers',
    name: { el: 'Πιπεριές κέρατο', en: 'Horn peppers', ru: 'Длинный перец' },
    amount: { value: 4, unit: null },
    aisle: 'vegetables',
    addedBy: 'a',
    recipe: spetzofai('peppers'),
    ticked: false,
  },
  {
    id: 'onion',
    name: { el: 'Κρεμμύδι', en: 'Onion', ru: 'Лук' },
    amount: { value: 1, unit: null },
    aisle: 'vegetables',
    addedBy: 'a',
    recipe: spetzofai('onion'),
    ticked: false,
  },
  {
    id: 'lemons',
    name: { el: 'Λεμόνια', en: 'Lemons', ru: 'Лимоны' },
    amount: { value: 3, unit: null },
    aisle: 'vegetables',
    addedBy: 'b',
    recipe: null,
    ticked: false,
  },
  {
    id: 'sausage',
    name: { el: 'Χωριάτικο λουκάνικο', en: 'Village sausage', ru: 'Деревенская колбаса' },
    amount: { value: 300, unit: 'gram' },
    aisle: 'meatAndDairy',
    addedBy: 'a',
    recipe: spetzofai('sausage'),
    ticked: false,
  },
  {
    id: 'feta',
    name: { el: 'Φέτα', en: 'Feta', ru: 'Фета' },
    amount: { value: 200, unit: 'gram' },
    aisle: 'meatAndDairy',
    addedBy: 'b',
    recipe: null,
    ticked: true,
  },
  {
    id: 'yogurt',
    name: { el: 'Γιαούρτι', en: 'Yogurt', ru: 'Йогурт' },
    amount: { value: 1, unit: 'kilogram' },
    aisle: 'meatAndDairy',
    addedBy: 'b',
    recipe: null,
    ticked: false,
  },
  {
    id: 'tomatoes',
    name: { el: 'Ψιλοκομμένη ντομάτα', en: 'Chopped tomatoes', ru: 'Резаные помидоры' },
    amount: { value: 400, unit: 'gram' },
    aisle: 'cupboard',
    addedBy: 'a',
    recipe: spetzofai('tomatoes'),
    ticked: false,
  },
  {
    id: 'coffee',
    name: { el: 'Καφές', en: 'Coffee', ru: 'Кофе' },
    amount: null,
    aisle: 'cupboard',
    addedBy: 'a',
    recipe: null,
    ticked: true,
  },
];
