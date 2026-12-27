/**
 * Typical prices in Greek supermarkets, in euros with VAT, for an ordinary brand without an offer.
 * They are our own estimates, compared with prices in the news and on Open Prices, so a shop can be
 * cheaper or dearer. The names are the English names of our products.
 */
export const PRICES_CHECKED = '2026-12';

type SoldByWeight = readonly [euros: number, usualGrams: number, gramsPerPiece?: number];
type SoldInPacks = readonly [euros: number, size: number];

/** Sold loose or cut to order: the price per kilo, how much people usually buy, and one piece. */
// prettier-ignore
export const PRICES_PER_KILO: Readonly<Record<string, SoldByWeight>> = {
  // Fruit and vegetables
  Apples: [1.9, 1000, 180], Apricots: [3, 1000], Artichokes: [3, 1000], Asparagus: [12, 250],
  'Baby potatoes': [1.8, 1000], Bananas: [1.8, 1000, 180], Beetroot: [1.6, 1000, 150],
  Broccoli: [2.2, 500], 'Brussels sprouts': [4, 500], Carrot: [1.2, 500, 80],
  Cauliflower: [1.7, 1000], Cherries: [6, 500], 'Chinese cabbage': [1.8, 1000],
  Eggplant: [2.2, 1000, 300], Endive: [2, 500], Figs: [5, 500], 'Fresh ginger': [6, 100],
  Grapefruit: [1.6, 1000], Grapes: [3.2, 500], 'Green apples': [1.9, 1000],
  'Green beans': [4.5, 500], 'Green pepper': [2.6, 500, 150], 'Horn peppers': [3, 500, 80],
  'Hot pepper': [4, 200], 'Juicing oranges': [1.1, 2000], Kiwis: [2.8, 500], Leek: [2, 1000],
  Lemon: [1.9, 500, 120], Lime: [5, 200, 70], Mandarins: [1.5, 1000], Melon: [1.5, 2000],
  Mushrooms: [5, 250], Nectarines: [2.4, 1000], Okra: [5, 500], Onion: [1.2, 1000, 120],
  Oranges: [1.4, 1000, 220], Peaches: [2.2, 1000], Pears: [2.4, 1000], Persimmon: [2.4, 1000],
  Plums: [2.6, 500], Pomegranate: [2.5, 500], Potatoes: [1.5, 2000, 200], Pumpkin: [1.6, 1000],
  'Red cabbage': [1.6, 1000], 'Red onion': [1.7, 500], 'Red pepper': [3.6, 500, 180],
  Shallots: [4, 250], Sorrel: [6, 250], 'Sour cherries': [5, 500], Spinach: [2.8, 1000],
  'Sweet potatoes': [2.4, 1000], 'Swiss chard': [2.6, 500], Tomatoes: [2.2, 1000, 130],
  Watermelon: [0.8, 5000], 'White cabbage': [1.1, 1000], 'Wild greens': [3, 1000],
  'Yellow pepper': [3.6, 500], Zucchini: [2.4, 1000, 200],

  // Meat and fish
  'Beef steaks': [17, 500], 'Bologna sausage': [9, 200], 'Boneless chicken thighs': [9, 500],
  'Burger patties': [11, 500], 'Chicken breast': [9.5, 500], 'Chicken thighs': [5.2, 1000],
  'Chicken wings': [4.8, 1000], Cod: [13, 500], 'Cooked ham': [11, 200], 'Fresh anchovies': [5, 500],
  'Fresh sardines': [5.5, 500], 'Ground beef': [13, 500], 'Ground chicken': [9.5, 500],
  'Ground pork': [8, 500], 'Guanciale or pancetta': [20, 150], Lamb: [15, 1000],
  'Lamb chops': [17, 500], Liver: [8, 500], 'Meat skewers': [10, 500],
  'Mixed ground meat': [10.5, 500], Mussels: [6, 500], Octopus: [17, 1000],
  'Peeled shrimp': [16, 400], 'Pork chops': [7.5, 1000], 'Pork ribs': [8, 1000],
  'Pork shoulder': [7, 1000], 'Pork tenderloin': [10, 500], Prosciutto: [28, 100],
  Salami: [14, 200], 'Salmon fillet': [22, 400], 'Sea bass': [10, 800], 'Sea bream': [9.5, 800],
  'Smoked pork belly': [12, 200], 'Smoked turkey': [14, 200], Squid: [13, 500],
  'Stewing beef': [15, 1000], Turkey: [8, 1000], 'Village sausage': [9.5, 500],
  'White fish fillet': [13, 400], 'Whole chicken': [4.8, 1500],

  // Dairy
  'Brynza or feta': [13, 400], Edam: [11, 300], Feta: [13, 400], Gouda: [11, 300],
  'Graviera cheese': [15, 300], 'Kasseri cheese': [15, 300], 'Kefalotyri cheese': [15, 300],
  'Manouri cheese': [14, 200], 'Mizithra cheese': [9, 300],
};

/** The price of one pack and the grams in it. */
// prettier-ignore
export const PACKS_IN_GRAMS: Readonly<Record<string, SoldInPacks>> = {
  // Fruit and vegetables
  Arugula: [1.4, 100], 'Bagged salad': [2, 200], 'Bean sprouts': [2, 200], Blueberries: [2.8, 125],
  'Cherry tomatoes': [2, 500], Garlic: [0.6, 40], Raspberries: [2.9, 125], Strawberries: [2.5, 500],

  // Bakery
  Bread: [1.5, 500], Breadsticks: [1.8, 200], 'Barley rusks': [2.6, 400], 'Dark bread': [1.9, 500],
  'Day-old bread': [1.5, 500], 'Phyllo pastry': [2.2, 450], 'Rice cakes': [1.4, 100],
  Rusks: [1.9, 250], 'Sliced bread': [1.9, 500], 'Sweet braided bread': [3.8, 400],
  'Whole wheat bread': [1.9, 500],

  // Meat and fish
  Bacon: [2.6, 150], 'Fish roe dip': [2.2, 250], Frankfurters: [2.6, 280], Herring: [3.8, 200],
  'Smoked salmon': [5.5, 100],

  // Dairy
  'Blue cheese': [2.4, 125], Butter: [3.6, 250], Cheddar: [3, 200], 'Cottage cheese': [2.2, 225],
  'Cream cheese': [2.3, 200], 'Farmer cheese': [2.8, 250], 'Fruit yogurt': [1.3, 170],
  'Goat cheese': [3.2, 150], 'Grated cheese': [2.8, 200], 'Greek yogurt': [3.4, 1000],
  Halloumi: [3.6, 225], Hummus: [2.3, 200], Margarine: [1.8, 250], Mascarpone: [3, 250],
  Mozzarella: [1.4, 125], Parmesan: [5, 200], Pecorino: [4.8, 200], 'Pizza dough': [2, 400],
  'Rice pudding': [1.2, 170], Ricotta: [2.5, 250], 'Sliced cheese': [2.8, 200],
  'Sour cream': [1.9, 200], Tofu: [2.6, 200], Tzatziki: [2, 250], 'Vanilla pudding': [1.2, 170],
  'Whipped cream': [2.8, 250], Yogurt: [2.8, 1000],

  // Cupboard
  Almonds: [3.6, 200], 'Anchovy fillets': [2.4, 50], 'Baking chocolate': [2.8, 125],
  'Barbecue sauce': [2.6, 300], 'Basmati rice': [2.4, 500], Breadcrumbs: [1.2, 200],
  'Breakfast cereal': [3.8, 375], 'Brown lentils': [1.8, 500], 'Brown rice': [2, 500],
  'Brown sugar': [2, 500], Buckwheat: [2.6, 500], Bulgur: [1.6, 500], 'Canned chickpeas': [1.1, 400],
  'Canned corn': [1.4, 340], 'Canned mushrooms': [1.4, 400], 'Canned red beans': [1.1, 400],
  'Canned sardines': [1.8, 100], 'Canned tuna': [1.8, 160], 'Canned white beans': [1.1, 400],
  Capers: [1.8, 100], Cashews: [4, 200], 'Chia seeds': [2.8, 200], 'Chopped tomatoes': [0.9, 400],
  'Coarse salt': [0.7, 1000], Cocoa: [2.8, 125], 'Condensed milk': [2.4, 400], Cornmeal: [1.4, 500],
  Cornstarch: [1.4, 200], Couscous: [1.8, 500], Dates: [2.8, 200], 'Dried apricots': [3, 200],
  'Dried chickpeas': [2, 500], 'Dried giant beans': [3.8, 500], 'Dried white beans': [2.3, 500],
  'Egg noodles': [1.8, 500], 'Flax seeds': [1.8, 200], Flour: [1.2, 1000], Fusilli: [1.1, 500],
  Granola: [3.6, 375], 'Green olives': [2.2, 200], 'Hazelnut spread': [4, 400], Hazelnuts: [4, 200],
  Honey: [6.5, 450], 'Instant mashed potatoes': [1.8, 125], 'Instant noodles': [0.9, 70],
  Jam: [2.6, 370], 'Kalamata olives': [2.4, 200], Ketchup: [2.2, 560], 'Lasagne sheets': [2.2, 500],
  Mayonnaise: [2.8, 450], Millet: [2, 500], Muesli: [3.4, 500], Mustard: [1.8, 250],
  Oats: [1.6, 500], 'Packet soup': [1.3, 80], 'Pasta sauce': [2.4, 400], 'Peanut butter': [3.6, 350],
  Peanuts: [1.8, 200], 'Pearl barley': [1.6, 500], Orzo: [1.1, 500], Penne: [1, 500],
  Pesto: [2.8, 190], 'Pickled cucumbers': [2.2, 350], 'Pickled peppers': [2, 350],
  'Pine nuts': [5, 70], 'Poppy seeds': [2, 100], 'Powdered sugar': [1.3, 400], Prunes: [2.6, 200], Quinoa: [3.4, 400],
  Raisins: [1.8, 200], 'Red lentils': [2.2, 500], Rice: [1.9, 500], 'Rice noodles': [2.4, 250],
  'Risotto rice': [2.4, 500], Salt: [0.6, 500], Sauerkraut: [2, 500],
  'Self-rising flour': [1.6, 500], Semolina: [1.1, 500], 'Sesame seeds': [1.6, 200],
  'Short macaroni': [1, 500], Spaghetti: [0.9, 500], Stevia: [3.6, 200], Sugar: [1.2, 1000],
  'Sun-dried tomatoes': [3, 200], Tagliatelle: [1.8, 500], Tahini: [3.6, 300],
  'Tamarind paste': [3.2, 200], 'Thick pasta tubes': [1.1, 500], 'Tomato paste': [1.1, 200],
  'Tomato purée': [1.1, 500], Vermicelli: [1.1, 500], 'Vine leaves in brine': [3.4, 250],
  Walnuts: [3.4, 200], 'Wheat berries': [1.8, 500], 'Whole wheat flour': [1.7, 1000], 'Yellow split peas': [2.6, 500],

  // Snacks
  Cake: [3, 400], Chocolate: [2, 100], Chocolates: [6, 200], Cookies: [1.9, 200],
  'Corn puffs': [1.3, 85], Crackers: [1.5, 100], 'Dark chocolate': [2.2, 100],
  'Gummy candy': [1.6, 100], Halva: [3.6, 400], 'Hard candy': [1.6, 150], Ladyfingers: [2.2, 200], 'Mixed nuts': [3.6, 200],
  Pistachios: [4.5, 200], Popcorn: [1.4, 90], 'Potato chips': [1.9, 140], Pretzels: [1.4, 150],
  'Pumpkin seeds': [2, 150], 'Sandwich cookies': [1.6, 200], 'Sunflower seeds': [1.3, 150],
  'Tortilla chips': [2.2, 200], 'Turkish delight': [3, 300], Wafers: [2.6, 250],

  // Drinks that are sold dry
  'Chamomile tea': [1.6, 20], 'Greek mountain tea': [2, 40], Coffee: [4.5, 200],
  'Espresso coffee': [5, 250], 'Filter coffee': [5, 250], 'Greek coffee': [3.4, 194],
  'Hot chocolate': [3.8, 400], 'Instant coffee': [5, 100],

  // Frozen
  'Chicken nuggets': [4.5, 400], 'Fish sticks': [4.2, 300], 'Frozen berries': [3.8, 400],
  'Frozen cheese pies': [4, 750], 'Frozen fish': [6.5, 500], 'Frozen fries': [2.8, 1000],
  'Frozen green beans': [2.2, 750], 'Frozen mixed vegetables': [2.4, 750], 'Frozen peas': [2.2, 750],
  'Frozen pizza': [3.6, 400], 'Frozen shrimp': [6.5, 400], 'Frozen spinach': [2.2, 750],
  'Frozen varenyky': [4.5, 500], 'Ice cream': [5.5, 1000], 'Ice cubes': [1.5, 2000],
  Pelmeni: [5, 500], 'Puff pastry': [2.6, 450],
};

/** The price of one bottle or carton and the millilitres in it. */
// prettier-ignore
export const PACKS_IN_MILLILITERS: Readonly<Record<string, SoldInPacks>> = {
  'Almond milk': [2.4, 1000], Ayran: [1.3, 500], 'Chocolate milk': [1.7, 500], 'Heavy cream': [1.8, 200],
  Kefir: [1.9, 500], 'Lactose-free milk': [1.9, 1000], Milk: [1.6, 1000], 'Oat milk': [2.4, 1000],
  'Soy milk': [2.2, 1000],

  'Apple cider vinegar': [1.8, 500], 'Balsamic vinegar': [2.8, 250], 'Chicken stock': [2.4, 1000],
  'Coconut milk': [2, 400], 'Corn oil': [2.8, 1000], 'Evaporated milk': [1.4, 400],
  'Fish sauce': [3, 200], 'Hot sauce': [2.2, 60], 'Maple syrup': [5, 250], 'Olive oil': [8, 1000],
  'Red wine vinegar': [1.3, 400], 'Sesame oil': [4, 250], 'Soy sauce': [2.6, 150],
  'Sunflower oil': [2.3, 1000], 'Vegetable stock': [2.4, 1000], 'White vinegar': [1.1, 400],

  'Alcohol-free beer': [1.4, 330], 'Apple juice': [1.8, 1000], Beer: [1.5, 500], Cider: [2, 330],
  Cola: [1.9, 1500], 'Energy drink': [1.6, 250], Gin: [18, 700], 'Iced tea': [1.7, 1500],
  Lemonade: [1.8, 1500], 'Mixed fruit juice': [1.8, 1000], 'Orange juice': [2, 1000],
  'Orange soda': [1.8, 1500], Ouzo: [10, 700], 'Red wine': [6, 750], 'Rosé wine': [6, 750],
  Rum: [16, 700], 'Sparkling water': [1, 1000], 'Sparkling wine': [9, 750],
  'Sugar-free cola': [1.9, 1500], 'Tomato juice': [1.8, 1000], 'Tonic water': [1.9, 1000],
  Tsipouro: [9, 700], Vodka: [14, 700], Water: [0.5, 1500], Whisky: [19, 700],
  'White wine': [6, 750],
};

/** The price of one pack and the pieces in it. Things that are used by the pack count as one. */
// prettier-ignore
export const PACKS_IN_PIECES: Readonly<Record<string, SoldInPacks>> = {
  // Fruit and vegetables
  Avocado: [1.3, 1], 'Bunch of coriander': [0.9, 1], 'Bunch of dill': [0.8, 1],
  'Bunch of mint': [0.9, 1], 'Bunch of parsley': [0.8, 1], 'Celery stalk': [1.4, 8],
  'Corn on the cob': [2.2, 2], Cucumber: [0.8, 1], 'Fresh basil': [1.6, 1],
  'Fresh rosemary': [1.3, 1], 'Fresh thyme': [1.3, 1], Lettuce: [1, 1], Mango: [2, 1],
  Pineapple: [2.8, 1], Radishes: [1, 1], 'Spring onions': [0.8, 6],

  // Bakery, eggs and cupboard
  Baguette: [1, 1], 'Bread rolls': [1.8, 6], 'Burger buns': [1.8, 4], Croissants: [2.6, 4],
  Flatbreads: [2.2, 6], 'Hot dog buns': [1.6, 4], 'Pita breads': [2, 10],
  'Sesame bread rings': [0.8, 1], 'Small tortillas': [2.2, 8], Eggs: [2.4, 6],
  Allspice: [1.4, 1], 'Baking powder': [0.8, 1], 'Baking soda': [0.6, 1], 'Bay leaves': [1, 20],
  'Black pepper': [1.8, 1], 'Chilli flakes': [1.4, 1], 'Cinnamon stick': [1.4, 4],
  Cloves: [1.6, 1], 'Curry powder': [1.6, 1], 'Dried basil': [1.3, 1], 'Dried rosemary': [1.2, 1],
  'Dried thyme': [1.2, 1], 'Dried yeast': [0.9, 1], 'Garlic powder': [1.4, 1], Gelatin: [1.4, 1],
  'Ground cinnamon': [1.3, 1], 'Ground cumin': [1.4, 1], Nutmeg: [1.8, 1], Oregano: [1.2, 1],
  Paprika: [1.4, 1], 'Stock cubes': [2.2, 12], Turmeric: [1.4, 1], Vanilla: [0.8, 1],

  // Snacks, drinks and frozen
  'Cereal bars': [2.8, 6], 'Chewing gum': [1.2, 1], 'Chocolate croissants': [2.8, 4],
  'Protein bars': [2.2, 1], 'Sesame honey bars': [0.8, 1], 'Black tea': [2.2, 20],
  'Coffee capsules': [3.4, 10], 'Green tea': [2.4, 20], 'Ice cream bars': [4.8, 4],

  // Cleaning and paper
  'Air freshener': [3, 1], 'All-purpose cleaner': [2.6, 1], 'Aluminum foil': [2, 1],
  'Baking paper': [1.8, 1], 'Bathroom cleaner': [3.2, 1], Batteries: [4, 4], Bleach: [1.6, 1],
  Broom: [4, 1], Candles: [2.5, 1], Charcoal: [5, 1], 'Cleaning cloths': [2, 1],
  Clothespins: [1.8, 1], 'Coffee filters': [1.8, 1], 'Dish soap': [2.2, 1],
  'Dishwasher rinse aid': [3.5, 1], 'Dishwasher salt': [1.8, 1], 'Dishwasher tablets': [9, 1],
  'Drain cleaner': [3.5, 1], 'Fabric softener': [4, 1], 'Floor cleaner': [2.8, 1],
  'Food bags': [1.4, 1], 'Glass cleaner': [2.4, 1], 'Insect spray': [4, 1],
  'Laundry capsules': [10, 1], 'Laundry detergent': [9, 1], 'Light bulbs': [2.5, 1],
  Lighter: [1.2, 1], 'Limescale remover': [3.2, 1], Matches: [0.8, 1], Mop: [5, 1],
  Napkins: [1.3, 1], 'Paper towels': [3.2, 1], 'Plastic wrap': [1.6, 1], 'Rubber gloves': [1.6, 1],
  Sponges: [1.6, 1], 'Stain remover': [5, 1], 'Steel wool': [1.2, 1], Tissues: [1.5, 1],
  'Toilet cleaner': [2.4, 1], 'Toilet paper': [5, 1], 'Trash bags': [2, 1],

  // Care, baby and pets
  'Baby food': [1.4, 1], 'Baby formula': [16, 1], 'Band-aids': [2.2, 1], 'Bar of soap': [1, 1],
  'Body lotion': [5, 1], 'Cat litter': [5, 1], Condoms: [8, 1], Conditioner: [4, 1],
  'Cotton pads': [1.4, 1], 'Cotton swabs': [1.2, 1], 'Cotton wool': [1.4, 1],
  'Dental floss': [3, 1], Deodorant: [3.5, 1], Diapers: [14, 1], 'Dog treats': [2.5, 1],
  'Dry cat food': [6, 1], 'Dry dog food': [9, 1], 'Face cream': [9, 1], 'Face wash': [5, 1],
  'Hair dye': [6, 1], 'Hair gel': [3, 1], 'Hair mask': [5, 1], 'Hand cream': [3, 1],
  'Hand sanitizer': [2, 1], 'Hand soap': [2, 1], 'Lip balm': [2.8, 1], 'Makeup remover': [4.5, 1],
  'Mosquito repellent': [5, 1], Mouthwash: [4, 1], 'Panty liners': [2.4, 1], Razors: [5, 1],
  'Rubbing alcohol': [1.6, 1], 'Sanitary pads': [3, 1], Shampoo: [4, 1], 'Shaving foam': [3, 1],
  'Shower gel': [3.5, 1], Sunscreen: [11, 1], Tampons: [3.5, 1], Toothbrush: [2.5, 1],
  Toothpaste: [2.5, 1], 'Wet cat food': [0.9, 1], 'Wet dog food': [1.5, 1], 'Wet wipes': [1.6, 1],
};
