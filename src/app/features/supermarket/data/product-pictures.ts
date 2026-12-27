import { PictureName } from '../../../shared/picture/picture-names';
import { Aisle } from './shopping-item';

/** The English names of the products that share a picture. */
// prettier-ignore
export const PRODUCTS_BY_PICTURE: Readonly<Partial<Record<PictureName, readonly string[]>>> = {
  'hot-pepper': ['Horn peppers', 'Hot pepper', 'Chilli flakes', 'Hot sauce', 'Paprika'],
  onion: ['Onion', 'Shallots', 'Red onion'],
  garlic: ['Garlic', 'Garlic powder'],
  tomato: [
    'Tomatoes', 'Chopped tomatoes', 'Tomato paste', 'Tomato purée', 'Cherry tomatoes',
    'Pasta sauce', 'Ketchup', 'Sun-dried tomatoes', 'Tomato juice'
  ],
  cucumber: ['Cucumber', 'Zucchini', 'Pickled cucumbers'],
  'bell-pepper': ['Green pepper', 'Red pepper', 'Yellow pepper', 'Pickled peppers'],
  lemon: ['Lemon', 'Lemonade'],
  lime: ['Lime'],
  herb: [
    'Bunch of parsley', 'Bunch of dill', 'Bunch of mint', 'Bunch of coriander', 'Fresh basil',
    'Fresh rosemary', 'Fresh thyme', 'Oregano', 'Bay leaves', 'Dried rosemary', 'Dried thyme',
    'Dried basil', 'Pesto'
  ],
  carrot: ['Carrot', 'Frozen mixed vegetables'],
  'leafy-green': [
    'Celery stalk', 'Spring onions', 'Leek', 'Spinach', 'White cabbage', 'Sorrel', 'Lettuce',
    'Red cabbage', 'Chinese cabbage', 'Brussels sprouts', 'Arugula', 'Wild greens', 'Endive',
    'Swiss chard', 'Artichokes', 'Beetroot', 'Radishes', 'Sauerkraut', 'Vine leaves in brine',
    'Frozen spinach'
  ],
  eggplant: ['Eggplant'],
  potato: ['Potatoes', 'Baby potatoes', 'Instant mashed potatoes'],
  'roasted-sweet-potato': ['Sweet potatoes'],
  'brown-mushroom': ['Mushrooms', 'Canned mushrooms'],
  'ginger-root': ['Fresh ginger', 'Turmeric'],
  broccoli: ['Broccoli', 'Cauliflower'],
  avocado: ['Avocado'],
  seedling: ['Bean sprouts'],
  banana: ['Bananas'],
  'pea-pod': ['Green beans', 'Okra', 'Asparagus', 'Frozen peas', 'Frozen green beans'],
  tangerine: [
    'Oranges', 'Juicing oranges', 'Mandarins', 'Grapefruit', 'Persimmon', 'Orange juice',
    'Orange soda'
  ],
  'red-apple': ['Apples', 'Pomegranate', 'Apple juice', 'Apple cider vinegar'],
  'green-apple': ['Green apples'],
  'jack-o-lantern': ['Pumpkin'],
  pear: ['Pears'],
  grapes: [
    'Grapes', 'Raisins', 'Prunes', 'Dates', 'Figs', 'Plums', 'Red wine vinegar',
    'Balsamic vinegar'
  ],
  strawberry: ['Strawberries', 'Raspberries', 'Jam'],
  blueberries: ['Blueberries', 'Frozen berries'],
  cherries: ['Cherries', 'Sour cherries'],
  peach: ['Peaches', 'Nectarines', 'Apricots', 'Dried apricots'],
  'kiwi-fruit': ['Kiwis'],
  watermelon: ['Watermelon'],
  melon: ['Melon'],
  pineapple: ['Pineapple'],
  mango: ['Mango'],
  'green-salad': ['Bagged salad'],
  'ear-of-corn': [
    'Corn on the cob', 'Canned corn', 'Cornmeal', 'Cornstarch', 'Corn oil', 'Corn puffs',
    'Tortilla chips'
  ],
  flatbread: ['Pita breads', 'Small tortillas', 'Flatbreads'],
  bread: [
    'Day-old bread', 'Bread', 'Sliced bread', 'Dark bread', 'Whole wheat bread',
    'Barley rusks', 'Rusks', 'Bread rolls', 'Breadcrumbs', 'Sweet braided bread'
  ],
  hamburger: ['Burger buns', 'Burger patties'],
  'hot-dog': ['Hot dog buns', 'Frankfurters', 'Village sausage'],
  'baguette-bread': ['Baguette', 'Breadsticks'],
  bagel: ['Sesame bread rings'],
  croissant: ['Croissants', 'Chocolate croissants'],
  'rice-cracker': ['Rice cakes'],
  bacon: [
    'Smoked pork belly', 'Guanciale or pancetta', 'Bacon', 'Prosciutto', 'Cooked ham',
    'Smoked turkey', 'Salami', 'Bologna sausage'
  ],
  shrimp: ['Peeled shrimp', 'Frozen shrimp'],
  'poultry-leg': [
    'Chicken thighs', 'Chicken breast', 'Boneless chicken thighs', 'Ground chicken',
    'Whole chicken', 'Chicken wings', 'Turkey', 'Chicken nuggets', 'Chicken stock'
  ],
  'cut-of-meat': [
    'Ground beef', 'Ground pork', 'Stewing beef', 'Beef steaks', 'Pork shoulder',
    'Pork tenderloin', 'Pork chops', 'Mixed ground meat', 'Liver'
  ],
  'meat-on-bone': ['Pork ribs', 'Lamb', 'Lamb chops'],
  oden: ['Meat skewers'],
  fish: [
    'Salmon fillet', 'White fish fillet', 'Fresh sardines', 'Sea bream', 'Sea bass', 'Cod',
    'Fresh anchovies', 'Smoked salmon', 'Herring', 'Fish roe dip', 'Frozen fish',
    'Fish sticks', 'Anchovy fillets'
  ],
  octopus: ['Octopus'],
  squid: ['Squid'],
  oyster: ['Mussels'],
  'canned-food': ['Canned tuna', 'Canned sardines', 'Condensed milk', 'Evaporated milk'],
  'cheese-wedge': [
    'Feta', 'Parmesan', 'Farmer cheese', 'Kefalotyri cheese', 'Pecorino', 'Brynza or feta',
    'Mozzarella', 'Cheddar', 'Mascarpone', 'Cream cheese', 'Sliced cheese', 'Grated cheese',
    'Gouda', 'Edam', 'Kasseri cheese', 'Graviera cheese', 'Halloumi', 'Manouri cheese',
    'Mizithra cheese', 'Cottage cheese', 'Ricotta', 'Blue cheese', 'Goat cheese'
  ],
  butter: ['Butter', 'Margarine'],
  egg: ['Eggs'],
  'glass-of-milk': [
    'Milk', 'Lactose-free milk', 'Almond milk', 'Oat milk', 'Soy milk', 'Chocolate milk',
    'Kefir', 'Ayran', 'Heavy cream'
  ],
  'bowl-with-spoon': [
    'Greek yogurt', 'Yogurt', 'Fruit yogurt', 'Sour cream', 'Whipped cream', 'Tzatziki',
    'Hummus', 'Rice pudding', 'Breakfast cereal', 'Granola', 'Muesli'
  ],
  custard: ['Vanilla pudding', 'Gelatin'],
  pizza: ['Pizza dough', 'Frozen pizza'],
  olive: ['Kalamata olives', 'Green olives', 'Olive oil', 'Capers'],
  sunflower: ['Sunflower oil', 'Sunflower seeds', 'Pumpkin seeds'],
  jar: [
    'Sesame oil', 'Soy sauce', 'Fish sauce', 'Barbecue sauce', 'White vinegar',
    'Tamarind paste', 'Mayonnaise', 'Mustard', 'Tahini'
  ],
  spaghetti: [
    'Spaghetti', 'Thick pasta tubes', 'Orzo', 'Lasagne sheets', 'Vermicelli', 'Penne',
    'Short macaroni', 'Fusilli', 'Tagliatelle', 'Egg noodles'
  ],
  'steaming-bowl': ['Rice noodles', 'Instant noodles', 'Vegetable stock', 'Stock cubes', 'Packet soup'],
  beans: [
    'Dried white beans', 'Brown lentils', 'Canned red beans', 'Dried giant beans',
    'Dried chickpeas', 'Yellow split peas', 'Red lentils', 'Canned chickpeas',
    'Canned white beans', 'Tofu'
  ],
  'cooked-rice': ['Rice', 'Risotto rice', 'Basmati rice', 'Brown rice'],
  'sheaf-of-rice': [
    'Flour', 'Whole wheat flour', 'Self-rising flour', 'Semolina', 'Millet', 'Buckwheat',
    'Pearl barley', 'Wheat berries', 'Oats', 'Couscous', 'Bulgur', 'Quinoa'
  ],
  salt: ['Salt', 'Coarse salt', 'Black pepper', 'Dishwasher salt'],
  spoon: [
    'Sugar', 'Brown sugar', 'Powdered sugar', 'Stevia', 'Baking powder', 'Baking soda',
    'Dried yeast', 'Vanilla', 'Cinnamon stick', 'Ground cinnamon', 'Ground cumin',
    'Curry powder', 'Allspice', 'Cloves', 'Nutmeg', 'Sesame seeds', 'Poppy seeds',
    'Chia seeds', 'Flax seeds'
  ],
  'honey-pot': ['Honey', 'Maple syrup', 'Sesame honey bars'],
  coconut: ['Coconut milk'],
  chestnut: [
    'Walnuts', 'Almonds', 'Cashews', 'Hazelnuts', 'Pine nuts', 'Pistachios', 'Mixed nuts',
    'Hazelnut spread'
  ],
  peanuts: ['Peanuts', 'Peanut butter'],
  'chocolate-bar': [
    'Cocoa', 'Baking chocolate', 'Dark chocolate', 'Chocolate', 'Chocolates', 'Hot chocolate',
    'Cereal bars', 'Protein bars'
  ],
  cookie: ['Cookies', 'Sandwich cookies', 'Wafers', 'Ladyfingers', 'Crackers'],
  shortcake: ['Cake'],
  'french-fries': ['Frozen fries', 'Potato chips'],
  popcorn: ['Popcorn'],
  pretzel: ['Pretzels'],
  candy: ['Hard candy', 'Gummy candy', 'Turkish delight', 'Halva', 'Chewing gum'],
  'wine-glass': ['Red wine', 'White wine', 'Rosé wine'],
  'bottle-with-popping-cork': ['Sparkling wine'],
  'beer-mug': ['Beer', 'Alcohol-free beer', 'Cider'],
  'tumbler-glass': ['Whisky', 'Rum', 'Ouzo', 'Tsipouro'],
  'cocktail-glass': ['Vodka', 'Gin'],
  'hot-beverage': [
    'Coffee', 'Greek coffee', 'Espresso coffee', 'Coffee capsules', 'Filter coffee',
    'Instant coffee', 'Coffee filters'
  ],
  teapot: ['Black tea', 'Green tea', 'Chamomile tea', 'Greek mountain tea'],
  droplet: ['Water', 'Limescale remover', 'Bleach'],
  bubbles: ['Sparkling water', 'Tonic water'],
  'beverage-box': ['Mixed fruit juice'],
  'cup-with-straw': ['Cola', 'Sugar-free cola', 'Iced tea', 'Energy drink'],
  pie: ['Phyllo pastry', 'Puff pastry', 'Frozen cheese pies'],
  'ice-cream': ['Ice cream', 'Ice cream bars'],
  ice: ['Ice cubes'],
  dumpling: ['Pelmeni', 'Frozen varenyky'],
  'roll-of-paper': [
    'Toilet paper', 'Paper towels', 'Napkins', 'Tissues', 'Aluminum foil', 'Plastic wrap',
    'Baking paper', 'Wet wipes'
  ],
  wastebasket: ['Trash bags'],
  'shopping-bags': ['Food bags'],
  'fork-and-knife-with-plate': ['Dish soap', 'Dishwasher tablets', 'Dishwasher rinse aid'],
  sponge: ['Sponges', 'Steel wool', 'Cleaning cloths'],
  't-shirt': ['Laundry detergent', 'Laundry capsules', 'Fabric softener', 'Stain remover', 'Clothespins'],
  bucket: ['All-purpose cleaner', 'Floor cleaner', 'Mop'],
  window: ['Glass cleaner'],
  toilet: ['Toilet cleaner'],
  shower: ['Bathroom cleaner'],
  plunger: ['Drain cleaner'],
  'cherry-blossom': ['Air freshener', 'Sanitary pads', 'Panty liners', 'Tampons'],
  gloves: ['Rubber gloves'],
  broom: ['Broom'],
  mosquito: ['Insect spray', 'Mosquito repellent'],
  battery: ['Batteries'],
  'light-bulb': ['Light bulbs'],
  candle: ['Candles'],
  fire: ['Matches', 'Lighter', 'Charcoal'],
  'lotion-bottle': [
    'Shampoo', 'Conditioner', 'Hair mask', 'Hair gel', 'Hair dye', 'Shower gel', 'Hand soap',
    'Hand sanitizer', 'Deodorant', 'Face cream', 'Hand cream', 'Body lotion', 'Face wash',
    'Rubbing alcohol'
  ],
  soap: ['Bar of soap'],
  toothbrush: ['Toothpaste', 'Toothbrush', 'Mouthwash'],
  tooth: ['Dental floss'],
  razor: ['Razors', 'Shaving foam'],
  sun: ['Sunscreen'],
  lipstick: ['Lip balm', 'Makeup remover'],
  cloud: ['Cotton wool', 'Cotton pads', 'Cotton swabs'],
  'red-heart': ['Condoms'],
  'adhesive-bandage': ['Band-aids'],
  'baby-bottle': ['Baby formula', 'Baby food'],
  baby: ['Diapers'],
  cat: ['Dry cat food', 'Wet cat food', 'Cat litter'],
  dog: ['Dry dog food', 'Wet dog food', 'Dog treats'],
};

/** For what someone typed that is not one of our products. */
export const AISLE_PICTURES: Readonly<Record<Aisle, PictureName>> = {
  vegetables: 'carrot',
  bakery: 'bread',
  meatAndFish: 'cut-of-meat',
  dairy: 'glass-of-milk',
  meatAndDairy: 'cut-of-meat',
  cupboard: 'jar',
  snacks: 'cookie',
  drinks: 'cup-with-straw',
  frozen: 'ice',
  household: 'bucket',
  personalCare: 'lotion-bottle',
};
