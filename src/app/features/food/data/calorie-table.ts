/**
 * Typical calories (kcal) of food as it is sold: raw, dry or drained. Brands differ, so these are
 * estimates. The names are the English names of our products. Things used in tiny amounts, such as
 * salt, spices and tea, count as nothing.
 */
// prettier-ignore
export const CALORIES_PER_100_GRAMS: Readonly<Record<string, number>> = {
  // Fruit and vegetables
  Apples: 52, Apricots: 48, Artichokes: 47, Arugula: 25, Asparagus: 20, Avocado: 160,
  'Baby potatoes': 77, 'Bagged salad': 17, Bananas: 89, 'Bean sprouts': 30, Beetroot: 43,
  Blueberries: 57, Broccoli: 34, 'Brussels sprouts': 43, 'Bunch of coriander': 23,
  'Bunch of dill': 43, 'Bunch of mint': 44, 'Bunch of parsley': 36, Carrot: 41, Cauliflower: 25,
  'Celery stalk': 14, Cherries: 63, 'Cherry tomatoes': 18, 'Chinese cabbage': 16,
  'Corn on the cob': 86, Cucumber: 15, Eggplant: 25, Endive: 17, Figs: 74, 'Fresh basil': 23,
  'Fresh ginger': 80, 'Fresh rosemary': 131, 'Fresh thyme': 101, Garlic: 149, Grapefruit: 42,
  Grapes: 69, 'Green apples': 58, 'Green beans': 31, 'Green pepper': 20, 'Horn peppers': 27,
  'Hot pepper': 40, 'Juicing oranges': 47, Kiwis: 61, Leek: 61, Lemon: 29, Lettuce: 15, Lime: 30,
  Mandarins: 53, Mango: 60, Melon: 34, Mushrooms: 22, Nectarines: 44, Okra: 33, Onion: 40,
  Oranges: 47, Peaches: 39, Pears: 57, Persimmon: 70, Pineapple: 50, Plums: 46, Pomegranate: 83,
  Potatoes: 77, Pumpkin: 26, Radishes: 16, Raspberries: 52, 'Red cabbage': 31, 'Red onion': 40,
  'Red pepper': 31, Shallots: 72, Sorrel: 22, 'Sour cherries': 50, Spinach: 23,
  'Spring onions': 32, Strawberries: 32, 'Sweet potatoes': 86, 'Swiss chard': 19, Tomatoes: 18,
  Watermelon: 30, 'White cabbage': 25, 'Wild greens': 25, 'Yellow pepper': 27, Zucchini: 17,

  // Bakery
  Baguette: 270, 'Barley rusks': 370, Bread: 265, 'Bread rolls': 280, Breadsticks: 410,
  'Burger buns': 279, Croissants: 406, 'Dark bread': 250, 'Day-old bread': 265, Flatbreads: 290,
  'Hot dog buns': 279, 'Phyllo pastry': 299, 'Pita breads': 275, 'Rice cakes': 387, Rusks: 400,
  'Sesame bread rings': 320, 'Sliced bread': 265, 'Small tortillas': 300,
  'Sweet braided bread': 370, 'Whole wheat bread': 247,

  // Meat and fish. Chicken thighs count without their bones.
  Bacon: 417, 'Beef steaks': 220, 'Bologna sausage': 300, 'Boneless chicken thighs': 121,
  'Burger patties': 254, 'Chicken breast': 120, 'Chicken thighs': 180, 'Chicken wings': 203,
  Cod: 82, 'Cooked ham': 120, 'Fish roe dip': 450, Frankfurters: 300, 'Fresh anchovies': 131,
  'Fresh sardines': 160, 'Ground beef': 254, 'Ground chicken': 143, 'Ground pork': 263,
  'Guanciale or pancetta': 550, Herring: 158, Lamb: 230, 'Lamb chops': 280, Liver: 135,
  'Meat skewers': 170, 'Mixed ground meat': 258, Mussels: 86, Octopus: 82, 'Peeled shrimp': 85,
  'Pork chops': 210, 'Pork ribs': 277, 'Pork shoulder': 220, 'Pork tenderloin': 120,
  Prosciutto: 250, Salami: 400, 'Salmon fillet': 208, 'Sea bass': 97, 'Sea bream': 100,
  'Smoked pork belly': 400, 'Smoked salmon': 117, 'Smoked turkey': 105, Squid: 92,
  'Stewing beef': 190, Turkey: 130, 'Village sausage': 300, 'White fish fillet': 82,
  'Whole chicken': 215,

  // Dairy and eggs
  'Blue cheese': 353, 'Brynza or feta': 265, Butter: 717, Cheddar: 403, 'Cottage cheese': 98,
  'Cream cheese': 300, Edam: 350, Eggs: 143, 'Farmer cheese': 159, Feta: 265, 'Fruit yogurt': 95,
  'Goat cheese': 290, Gouda: 356, 'Grated cheese': 370, 'Graviera cheese': 390,
  'Greek yogurt': 97, Halloumi: 320, Hummus: 250, 'Kasseri cheese': 350, 'Kefalotyri cheese': 380,
  'Manouri cheese': 370, Margarine: 600, Mascarpone: 430, 'Mizithra cheese': 180,
  Mozzarella: 280, Parmesan: 392, Pecorino: 387, 'Pizza dough': 260, 'Rice pudding': 120,
  Ricotta: 174, 'Sliced cheese': 330, 'Sour cream': 198, Tofu: 120, Tzatziki: 120,
  'Vanilla pudding': 110, 'Whipped cream': 260, Yogurt: 61,

  // Cupboard
  Almonds: 579, 'Anchovy fillets': 210, 'Baking chocolate': 520, 'Barbecue sauce': 170,
  'Basmati rice': 355, Breadcrumbs: 395, 'Breakfast cereal': 375, 'Brown lentils': 352,
  'Brown rice': 362, 'Brown sugar': 380, Buckwheat: 343, Bulgur: 342, 'Canned chickpeas': 120,
  'Canned corn': 80, 'Canned mushrooms': 25, 'Canned red beans': 100, 'Canned sardines': 208,
  'Canned tuna': 116, 'Canned white beans': 100, Capers: 23, Cashews: 553, 'Chia seeds': 486,
  'Chopped tomatoes': 24, Cocoa: 228, 'Condensed milk': 321, Cornmeal: 362, Cornstarch: 381,
  Couscous: 376, Dates: 282, 'Dried apricots': 241, 'Dried chickpeas': 378,
  'Dried giant beans': 338, 'Dried white beans': 333, 'Egg noodles': 384, 'Flax seeds': 534,
  Flour: 364, Fusilli: 371, Granola: 470, 'Green olives': 145, 'Hazelnut spread': 539,
  Hazelnuts: 628, Honey: 304, 'Instant mashed potatoes': 354, 'Instant noodles': 440, Jam: 250,
  'Kalamata olives': 230, Ketchup: 105, 'Lasagne sheets': 355, 'Maple syrup': 260,
  Mayonnaise: 680, Millet: 378, Muesli: 365, Mustard: 66, Oats: 379, 'Packet soup': 330,
  'Pasta sauce': 60, 'Peanut butter': 588, Peanuts: 567, 'Pearl barley': 352, Orzo: 371, Penne: 371,
  Pesto: 450, 'Pickled cucumbers': 14, 'Pickled peppers': 25, 'Pine nuts': 673, 'Poppy seeds': 525,
  'Powdered sugar': 389, Prunes: 240, Quinoa: 368, Raisins: 299, 'Red lentils': 358, Rice: 365,
  'Rice noodles': 364, 'Risotto rice': 350, Sauerkraut: 19, 'Self-rising flour': 354,
  Semolina: 360, 'Sesame seeds': 573, 'Short macaroni': 371, Spaghetti: 371, Sugar: 387,
  'Sun-dried tomatoes': 215, Tagliatelle: 371, Tahini: 595, 'Tamarind paste': 239,
  'Thick pasta tubes': 371, 'Tomato paste': 82, 'Tomato purée': 35, Vermicelli: 371,
  'Vine leaves in brine': 69, Walnuts: 654, 'Wheat berries': 340, 'Whole wheat flour': 340, 'Yellow split peas': 348,

  // Snacks
  Cake: 380, 'Cereal bars': 400, Chocolate: 535, 'Chocolate croissants': 420, Chocolates: 510,
  Cookies: 480, 'Corn puffs': 530, Crackers: 450, 'Dark chocolate': 580, 'Gummy candy': 340,
  Halva: 520, 'Hard candy': 390, Ladyfingers: 390, 'Mixed nuts': 600, Pistachios: 560, Popcorn: 390,
  'Potato chips': 536, Pretzels: 380, 'Protein bars': 370, 'Pumpkin seeds': 559,
  'Sandwich cookies': 480, 'Sesame honey bars': 520, 'Sunflower seeds': 584,
  'Tortilla chips': 490, 'Turkish delight': 350, Wafers: 520,

  // Frozen
  'Chicken nuggets': 250, 'Fish sticks': 220, 'Frozen berries': 48, 'Frozen cheese pies': 310,
  'Frozen fish': 82, 'Frozen fries': 150, 'Frozen green beans': 31, 'Frozen mixed vegetables': 65,
  'Frozen peas': 77, 'Frozen pizza': 250, 'Frozen shrimp': 85, 'Frozen spinach': 25,
  'Frozen varenyky': 200, 'Ice cream': 207, 'Ice cream bars': 300, Pelmeni: 260,
  'Puff pastry': 400,
};

/** Drinks, oils and other things that are poured. */
// prettier-ignore
export const CALORIES_PER_100_MILLILITERS: Readonly<Record<string, number>> = {
  'Alcohol-free beer': 22, 'Almond milk': 24, 'Apple cider vinegar': 21, 'Apple juice': 46,
  Ayran: 35, 'Balsamic vinegar': 95, Beer: 43, 'Chicken stock': 6, 'Chocolate milk': 80, Cider: 48,
  'Coconut milk': 197, Cola: 42, 'Corn oil': 824, 'Energy drink': 45, 'Evaporated milk': 140,
  'Fish sauce': 35, Gin: 230, 'Heavy cream': 335, 'Iced tea': 30, Kefir: 55,
  'Lactose-free milk': 47, Lemonade: 40, Milk: 64, 'Mixed fruit juice': 48, 'Oat milk': 45,
  'Olive oil': 824, 'Orange juice': 45, 'Orange soda': 45, Ouzo: 260, 'Red wine': 85,
  'Red wine vinegar': 19, 'Rosé wine': 80, Rum: 230, 'Sesame oil': 824, 'Soy milk': 42,
  'Soy sauce': 60, 'Sparkling wine': 78, 'Sunflower oil': 824, 'Tomato juice': 18,
  'Tonic water': 34, Tsipouro: 240, 'Vegetable stock': 5, Vodka: 230, Whisky: 240,
  'White vinegar': 18, 'White wine': 82,
};

/** Not worth counting. */
// prettier-ignore
export const WITHOUT_CALORIES: readonly string[] = [
  'Allspice', 'Baking powder', 'Baking soda', 'Bay leaves', 'Black pepper', 'Black tea',
  'Chamomile tea', 'Chewing gum', 'Chilli flakes', 'Cinnamon stick', 'Cloves', 'Coarse salt',
  'Coffee', 'Coffee capsules', 'Curry powder', 'Dried basil', 'Dried rosemary', 'Dried thyme',
  'Dried yeast', 'Espresso coffee', 'Filter coffee', 'Garlic powder', 'Gelatin', 'Greek coffee',
  'Greek mountain tea', 'Green tea', 'Ground cinnamon', 'Ground cumin', 'Hot chocolate',
  'Hot sauce', 'Ice cubes', 'Instant coffee', 'Nutmeg', 'Oregano', 'Paprika', 'Salt',
  'Sparkling water', 'Stevia', 'Stock cubes', 'Sugar-free cola', 'Turmeric', 'Vanilla', 'Water',
];

/** What can be eaten of one piece or one bunch, in grams. */
// prettier-ignore
export const GRAMS_PER_PIECE: Readonly<Record<string, number>> = {
  Apples: 150, Avocado: 150, Bananas: 120, 'Bunch of coriander': 40, 'Bunch of dill': 40, 'Bunch of mint': 30,
  'Bunch of parsley': 50, 'Burger buns': 65, Carrot: 70, 'Celery stalk': 40, Cucumber: 250,
  Eggs: 50, 'Fresh basil': 20, 'Green pepper': 130, 'Horn peppers': 70, 'Kalamata olives': 5, Lemon: 60,
  Lettuce: 300, Lime: 45, Onion: 110, Oranges: 130, 'Pickled cucumbers': 60, 'Pita breads': 85,
  Radishes: 150, 'Red pepper': 150, 'Small tortillas': 28, 'Spring onions': 15, Tomatoes: 125,
  'Vine leaves in brine': 4, Zucchini: 200,
};

/** A level tablespoon in grams. Liquids don't need one. */
// prettier-ignore
export const GRAMS_PER_TABLESPOON: Readonly<Record<string, number>> = {
  Capers: 9, Cocoa: 6, Cornstarch: 8, Flour: 8, Honey: 21, Mayonnaise: 14, Mustard: 15, 'Sesame seeds': 9, Sugar: 12.5, 'Tamarind paste': 18,
  'Tomato paste': 16,
};
