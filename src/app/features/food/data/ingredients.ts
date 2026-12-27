import type { Ingredient } from './recipe';

/** Names and aisles are shared, so an ingredient reads the same in every recipe. */
export const INGREDIENTS = {
  sausage: {
    id: 'sausage',
    name: { el: 'Χωριάτικο λουκάνικο', en: 'Village sausage', ru: 'Деревенская колбаса' },
    aisle: 'meatAndFish',
  },
  peppers: {
    id: 'peppers',
    name: { el: 'Πιπεριές κέρατο', en: 'Horn peppers', ru: 'Длинный перец' },
    aisle: 'vegetables',
  },
  onion: { id: 'onion', name: { el: 'Κρεμμύδι', en: 'Onion', ru: 'Лук' }, aisle: 'vegetables' },
  garlic: { id: 'garlic', name: { el: 'Σκόρδο', en: 'Garlic', ru: 'Чеснок' }, aisle: 'vegetables' },
  tomatoes: {
    id: 'tomatoes',
    name: { el: 'Ψιλοκομμένη ντομάτα', en: 'Chopped tomatoes', ru: 'Резаные помидоры' },
    aisle: 'cupboard',
  },
  redWine: {
    id: 'red-wine',
    name: { el: 'Κόκκινο κρασί', en: 'Red wine', ru: 'Красное вино' },
    aisle: 'drinks',
  },
  oliveOil: {
    id: 'olive-oil',
    name: { el: 'Ελαιόλαδο', en: 'Olive oil', ru: 'Оливковое масло' },
    aisle: 'cupboard',
  },
  oregano: {
    id: 'oregano',
    name: { el: 'Ρίγανη', en: 'Oregano', ru: 'Орегано' },
    aisle: 'cupboard',
  },
  freshTomatoes: {
    id: 'fresh-tomatoes',
    name: { el: 'Ντομάτες', en: 'Tomatoes', ru: 'Помидоры' },
    aisle: 'vegetables',
  },
  cucumber: {
    id: 'cucumber',
    name: { el: 'Αγγούρι', en: 'Cucumber', ru: 'Огурец' },
    aisle: 'vegetables',
  },
  greenPepper: {
    id: 'green-pepper',
    name: { el: 'Πράσινη πιπεριά', en: 'Green pepper', ru: 'Зелёный перец' },
    aisle: 'vegetables',
  },
  feta: { id: 'feta', name: { el: 'Φέτα', en: 'Feta', ru: 'Фета' }, aisle: 'dairy' },
  olives: {
    id: 'olives',
    name: { el: 'Ελιές Καλαμών', en: 'Kalamata olives', ru: 'Оливки каламата' },
    aisle: 'cupboard',
  },
  spaghetti: {
    id: 'spaghetti',
    name: { el: 'Σπαγγέτι', en: 'Spaghetti', ru: 'Спагетти' },
    aisle: 'cupboard',
  },
  lemon: { id: 'lemon', name: { el: 'Λεμόνι', en: 'Lemon', ru: 'Лимон' }, aisle: 'vegetables' },
  butter: {
    id: 'butter',
    name: { el: 'Βούτυρο', en: 'Butter', ru: 'Сливочное масло' },
    aisle: 'dairy',
  },
  parmesan: {
    id: 'parmesan',
    name: { el: 'Παρμεζάνα', en: 'Parmesan', ru: 'Пармезан' },
    aisle: 'dairy',
  },
  parsley: {
    id: 'parsley',
    name: { el: 'Μάτσο μαϊντανό', en: 'Bunch of parsley', ru: 'Пучок петрушки' },
    aisle: 'vegetables',
  },
  shrimp: {
    id: 'shrimp',
    name: { el: 'Καθαρισμένες γαρίδες', en: 'Peeled shrimp', ru: 'Очищенные креветки' },
    aisle: 'meatAndFish',
  },
  whiteWine: {
    id: 'white-wine',
    name: { el: 'Λευκό κρασί', en: 'White wine', ru: 'Белое вино' },
    aisle: 'drinks',
  },
  beans: {
    id: 'beans',
    name: { el: 'Ξερά φασόλια', en: 'Dried white beans', ru: 'Сухая белая фасоль' },
    aisle: 'cupboard',
  },
  carrot: {
    id: 'carrot',
    name: { el: 'Καρότο', en: 'Carrot', ru: 'Морковь' },
    aisle: 'vegetables',
  },
  celery: {
    id: 'celery',
    name: { el: 'Κλωνάρι σέλερι', en: 'Celery stalk', ru: 'Стебель сельдерея' },
    aisle: 'vegetables',
  },
  chicken: {
    id: 'chicken',
    name: { el: 'Μπούτια κοτόπουλου', en: 'Chicken thighs', ru: 'Куриные бёдра' },
    aisle: 'meatAndFish',
  },
  rice: { id: 'rice', name: { el: 'Ρύζι', en: 'Rice', ru: 'Рис' }, aisle: 'cupboard' },
  eggs: { id: 'eggs', name: { el: 'Αυγά', en: 'Eggs', ru: 'Яйца' }, aisle: 'dairy' },
  eggplant: {
    id: 'eggplant',
    name: { el: 'Μελιτζάνες', en: 'Eggplant', ru: 'Баклажаны' },
    aisle: 'vegetables',
  },
  potatoes: {
    id: 'potatoes',
    name: { el: 'Πατάτες', en: 'Potatoes', ru: 'Картофель' },
    aisle: 'vegetables',
  },
  zucchini: {
    id: 'zucchini',
    name: { el: 'Κολοκύθι', en: 'Zucchini', ru: 'Кабачок' },
    aisle: 'vegetables',
  },
  springOnions: {
    id: 'spring-onions',
    name: { el: 'Φρέσκα κρεμμυδάκια', en: 'Spring onions', ru: 'Зелёный лук' },
    aisle: 'vegetables',
  },
  spinach: {
    id: 'spinach',
    name: { el: 'Σπανάκι', en: 'Spinach', ru: 'Шпинат' },
    aisle: 'vegetables',
  },
  dill: {
    id: 'dill',
    name: { el: 'Μάτσο άνηθο', en: 'Bunch of dill', ru: 'Пучок укропа' },
    aisle: 'vegetables',
  },
  mint: {
    id: 'mint',
    name: { el: 'Μάτσο δυόσμο', en: 'Bunch of mint', ru: 'Пучок мяты' },
    aisle: 'vegetables',
  },
  shallots: {
    id: 'shallots',
    name: { el: 'Κρεμμυδάκια για στιφάδο', en: 'Shallots', ru: 'Лук-шалот' },
    aisle: 'vegetables',
  },
  beetroot: {
    id: 'beetroot',
    name: { el: 'Παντζάρια', en: 'Beetroot', ru: 'Свёкла' },
    aisle: 'vegetables',
  },
  cabbage: {
    id: 'cabbage',
    name: { el: 'Λάχανο', en: 'White cabbage', ru: 'Белокочанная капуста' },
    aisle: 'vegetables',
  },
  mushrooms: {
    id: 'mushrooms',
    name: { el: 'Μανιτάρια', en: 'Mushrooms', ru: 'Грибы' },
    aisle: 'vegetables',
  },
  redPepper: {
    id: 'red-pepper',
    name: { el: 'Κόκκινη πιπεριά', en: 'Red pepper', ru: 'Красный перец' },
    aisle: 'vegetables',
  },
  ginger: {
    id: 'ginger',
    name: { el: 'Φρέσκο τζίντζερ', en: 'Fresh ginger', ru: 'Свежий имбирь' },
    aisle: 'vegetables',
  },
  broccoli: {
    id: 'broccoli',
    name: { el: 'Μπρόκολο', en: 'Broccoli', ru: 'Брокколи' },
    aisle: 'vegetables',
  },
  groundBeef: {
    id: 'ground-beef',
    name: { el: 'Μοσχαρίσιος κιμάς', en: 'Ground beef', ru: 'Говяжий фарш' },
    aisle: 'meatAndFish',
  },
  groundPork: {
    id: 'ground-pork',
    name: { el: 'Χοιρινός κιμάς', en: 'Ground pork', ru: 'Свиной фарш' },
    aisle: 'meatAndFish',
  },
  beef: {
    id: 'beef',
    name: { el: 'Μοσχάρι για κατσαρόλα', en: 'Stewing beef', ru: 'Говядина для тушения' },
    aisle: 'meatAndFish',
  },
  pork: {
    id: 'pork',
    name: { el: 'Χοιρινή σπάλα', en: 'Pork shoulder', ru: 'Свиная лопатка' },
    aisle: 'meatAndFish',
  },
  chickenBreast: {
    id: 'chicken-breast',
    name: { el: 'Στήθος κοτόπουλου', en: 'Chicken breast', ru: 'Куриное филе' },
    aisle: 'meatAndFish',
  },
  bonelessChicken: {
    id: 'boneless-chicken',
    name: {
      el: 'Φιλέτο μπούτι κοτόπουλου',
      en: 'Boneless chicken thighs',
      ru: 'Филе куриного бедра',
    },
    aisle: 'meatAndFish',
  },
  smokedPork: {
    id: 'smoked-pork',
    name: { el: 'Καπνιστή πανσέτα', en: 'Smoked pork belly', ru: 'Копчёная грудинка' },
    aisle: 'meatAndFish',
  },
  guanciale: {
    id: 'guanciale',
    name: {
      el: 'Γκουαντσιάλε ή πανσέτα',
      en: 'Guanciale or pancetta',
      ru: 'Гуанчиале или панчетта',
    },
    aisle: 'meatAndFish',
  },
  salmon: {
    id: 'salmon',
    name: { el: 'Φιλέτο σολομού', en: 'Salmon fillet', ru: 'Филе лосося' },
    aisle: 'meatAndFish',
  },
  milk: { id: 'milk', name: { el: 'Γάλα', en: 'Milk', ru: 'Молоко' }, aisle: 'dairy' },
  yogurt: {
    id: 'yogurt',
    name: { el: 'Στραγγιστό γιαούρτι', en: 'Greek yogurt', ru: 'Греческий йогурт' },
    aisle: 'dairy',
  },
  sourCream: {
    id: 'sour-cream',
    name: { el: 'Ξινή κρέμα', en: 'Sour cream', ru: 'Сметана' },
    aisle: 'dairy',
  },
  farmerCheese: {
    id: 'farmer-cheese',
    name: { el: 'Ανθότυρο ή στραγγισμένο κότατζ', en: 'Farmer cheese', ru: 'Творог' },
    aisle: 'dairy',
  },
  hardCheese: {
    id: 'hard-cheese',
    name: { el: 'Κεφαλοτύρι', en: 'Kefalotyri cheese', ru: 'Сыр кефалотири' },
    aisle: 'dairy',
  },
  pecorino: {
    id: 'pecorino',
    name: { el: 'Πεκορίνο', en: 'Pecorino', ru: 'Пекорино' },
    aisle: 'dairy',
  },
  brynza: {
    id: 'brynza',
    name: { el: 'Μπρίντζα ή φέτα', en: 'Brynza or feta', ru: 'Брынза или фета' },
    aisle: 'dairy',
  },
  tubePasta: {
    id: 'tube-pasta',
    name: {
      el: 'Μακαρόνια για παστίτσιο',
      en: 'Thick pasta tubes',
      ru: 'Толстые трубчатые макароны',
    },
    aisle: 'cupboard',
  },
  orzo: { id: 'orzo', name: { el: 'Κριθαράκι', en: 'Orzo', ru: 'Паста орзо' }, aisle: 'cupboard' },
  pita: {
    id: 'pita',
    name: { el: 'Πίτες για σουβλάκι', en: 'Pita breads', ru: 'Лепёшки пита' },
    aisle: 'bakery',
  },
  phyllo: {
    id: 'phyllo',
    name: { el: 'Φύλλο κρούστας', en: 'Phyllo pastry', ru: 'Тесто фило' },
    aisle: 'frozen',
  },
  bread: {
    id: 'bread',
    name: { el: 'Μπαγιάτικο ψωμί', en: 'Day-old bread', ru: 'Вчерашний хлеб' },
    aisle: 'bakery',
  },
  freshBread: {
    id: 'fresh-bread',
    name: { el: 'Ψωμί', en: 'Bread', ru: 'Хлеб' },
    aisle: 'bakery',
  },
  breadcrumbs: {
    id: 'breadcrumbs',
    name: { el: 'Τριμμένη φρυγανιά', en: 'Breadcrumbs', ru: 'Панировочные сухари' },
    aisle: 'cupboard',
  },
  flour: { id: 'flour', name: { el: 'Αλεύρι', en: 'Flour', ru: 'Мука' }, aisle: 'cupboard' },
  sugar: { id: 'sugar', name: { el: 'Ζάχαρη', en: 'Sugar', ru: 'Сахар' }, aisle: 'cupboard' },
  honey: { id: 'honey', name: { el: 'Μέλι', en: 'Honey', ru: 'Мёд' }, aisle: 'cupboard' },
  lentils: {
    id: 'lentils',
    name: { el: 'Φακές', en: 'Brown lentils', ru: 'Коричневая чечевица' },
    aisle: 'cupboard',
  },
  cannedBeans: {
    id: 'canned-beans',
    name: {
      el: 'Κόκκινα φασόλια σε κονσέρβα',
      en: 'Canned red beans',
      ru: 'Консервированная красная фасоль',
    },
    aisle: 'cupboard',
  },
  peas: {
    id: 'peas',
    name: { el: 'Κατεψυγμένος αρακάς', en: 'Frozen peas', ru: 'Замороженный горошек' },
    aisle: 'frozen',
  },
  tomatoPaste: {
    id: 'tomato-paste',
    name: { el: 'Πελτές ντομάτας', en: 'Tomato paste', ru: 'Томатная паста' },
    aisle: 'cupboard',
  },
  coconutMilk: {
    id: 'coconut-milk',
    name: { el: 'Γάλα καρύδας', en: 'Coconut milk', ru: 'Кокосовое молоко' },
    aisle: 'cupboard',
  },
  stock: {
    id: 'stock',
    name: { el: 'Ζωμός λαχανικών', en: 'Vegetable stock', ru: 'Овощной бульон' },
    aisle: 'cupboard',
  },
  risottoRice: {
    id: 'risotto-rice',
    name: { el: 'Ρύζι για ριζότο', en: 'Risotto rice', ru: 'Рис для ризотто' },
    aisle: 'cupboard',
  },
  cornmeal: {
    id: 'cornmeal',
    name: { el: 'Καλαμποκάλευρο', en: 'Cornmeal', ru: 'Кукурузная крупа' },
    aisle: 'cupboard',
  },
  millet: { id: 'millet', name: { el: 'Κεχρί', en: 'Millet', ru: 'Пшено' }, aisle: 'cupboard' },
  sauerkraut: {
    id: 'sauerkraut',
    name: { el: 'Ξινολάχανο', en: 'Sauerkraut', ru: 'Квашеная капуста' },
    aisle: 'cupboard',
  },
  pickles: {
    id: 'pickles',
    name: { el: 'Αγγουράκια τουρσί', en: 'Pickled cucumbers', ru: 'Солёные огурцы' },
    aisle: 'cupboard',
  },
  vegetableOil: {
    id: 'vegetable-oil',
    name: { el: 'Ηλιέλαιο', en: 'Sunflower oil', ru: 'Подсолнечное масло' },
    aisle: 'cupboard',
  },
  sesameOil: {
    id: 'sesame-oil',
    name: { el: 'Σησαμέλαιο', en: 'Sesame oil', ru: 'Кунжутное масло' },
    aisle: 'cupboard',
  },
  soySauce: {
    id: 'soy-sauce',
    name: { el: 'Σάλτσα σόγιας', en: 'Soy sauce', ru: 'Соевый соус' },
    aisle: 'cupboard',
  },
  vinegar: {
    id: 'vinegar',
    name: { el: 'Ξίδι από κόκκινο κρασί', en: 'Red wine vinegar', ru: 'Красный винный уксус' },
    aisle: 'cupboard',
  },
  bayLeaf: {
    id: 'bay-leaf',
    name: { el: 'Φύλλα δάφνης', en: 'Bay leaves', ru: 'Лавровый лист' },
    aisle: 'cupboard',
  },
  cinnamonStick: {
    id: 'cinnamon-stick',
    name: { el: 'Ξύλο κανέλας', en: 'Cinnamon stick', ru: 'Палочка корицы' },
    aisle: 'cupboard',
  },
  cinnamon: {
    id: 'cinnamon',
    name: { el: 'Κανέλα', en: 'Ground cinnamon', ru: 'Молотая корица' },
    aisle: 'cupboard',
  },
  cumin: {
    id: 'cumin',
    name: { el: 'Κύμινο', en: 'Ground cumin', ru: 'Молотый кумин' },
    aisle: 'cupboard',
  },
  paprika: {
    id: 'paprika',
    name: { el: 'Πάπρικα', en: 'Paprika', ru: 'Паприка' },
    aisle: 'cupboard',
  },
  curryPowder: {
    id: 'curry-powder',
    name: { el: 'Κάρι', en: 'Curry powder', ru: 'Карри' },
    aisle: 'cupboard',
  },
  vineLeaves: {
    id: 'vine-leaves',
    name: {
      el: 'Αμπελόφυλλα σε άλμη',
      en: 'Vine leaves in brine',
      ru: 'Виноградные листья в рассоле',
    },
    aisle: 'cupboard',
  },
  giantBeans: {
    id: 'giant-beans',
    name: { el: 'Ξεροί γίγαντες', en: 'Dried giant beans', ru: 'Сухая гигантская фасоль' },
    aisle: 'cupboard',
  },
  chickpeas: {
    id: 'chickpeas',
    name: { el: 'Ξερά ρεβίθια', en: 'Dried chickpeas', ru: 'Сухой нут' },
    aisle: 'cupboard',
  },
  whiteFish: {
    id: 'white-fish',
    name: { el: 'Φιλέτο λευκού ψαριού', en: 'White fish fillet', ru: 'Филе белой рыбы' },
    aisle: 'meatAndFish',
  },
  walnuts: {
    id: 'walnuts',
    name: { el: 'Καρύδια', en: 'Walnuts', ru: 'Грецкие орехи' },
    aisle: 'cupboard',
  },
  yeast: {
    id: 'yeast',
    name: { el: 'Ξηρή μαγιά', en: 'Dried yeast', ru: 'Сухие дрожжи' },
    aisle: 'cupboard',
  },
  bakingPowder: {
    id: 'baking-powder',
    name: { el: 'Μπέικιν πάουντερ', en: 'Baking powder', ru: 'Разрыхлитель' },
    aisle: 'cupboard',
  },
  sorrel: {
    id: 'sorrel',
    name: { el: 'Ξινολάπαθο', en: 'Sorrel', ru: 'Щавель' },
    aisle: 'vegetables',
  },
  buckwheat: {
    id: 'buckwheat',
    name: { el: 'Φαγόπυρο', en: 'Buckwheat', ru: 'Гречка' },
    aisle: 'cupboard',
  },
  ham: {
    id: 'ham',
    name: { el: 'Βραστό ζαμπόν', en: 'Cooked ham', ru: 'Варёная ветчина' },
    aisle: 'meatAndFish',
  },
  mayonnaise: {
    id: 'mayonnaise',
    name: { el: 'Μαγιονέζα', en: 'Mayonnaise', ru: 'Майонез' },
    aisle: 'cupboard',
  },
  lasagneSheets: {
    id: 'lasagne-sheets',
    name: { el: 'Φύλλα για λαζάνια', en: 'Lasagne sheets', ru: 'Листы для лазаньи' },
    aisle: 'cupboard',
  },
  mozzarella: {
    id: 'mozzarella',
    name: { el: 'Μοτσαρέλα', en: 'Mozzarella', ru: 'Моцарелла' },
    aisle: 'dairy',
  },
  chiliFlakes: {
    id: 'chili-flakes',
    name: { el: 'Νιφάδες τσίλι', en: 'Chilli flakes', ru: 'Хлопья чили' },
    aisle: 'cupboard',
  },
  tortillas: {
    id: 'tortillas',
    name: { el: 'Μικρές τορτίγιες', en: 'Small tortillas', ru: 'Маленькие тортильи' },
    aisle: 'bakery',
  },
  avocado: {
    id: 'avocado',
    name: { el: 'Αβοκάντο', en: 'Avocado', ru: 'Авокадо' },
    aisle: 'vegetables',
  },
  lime: { id: 'lime', name: { el: 'Λάιμ', en: 'Lime', ru: 'Лайм' }, aisle: 'vegetables' },
  coriander: {
    id: 'coriander',
    name: { el: 'Μάτσο κόλιανδρο', en: 'Bunch of coriander', ru: 'Пучок кинзы' },
    aisle: 'vegetables',
  },
  riceNoodles: {
    id: 'rice-noodles',
    name: { el: 'Νουντλς ρυζιού', en: 'Rice noodles', ru: 'Рисовая лапша' },
    aisle: 'cupboard',
  },
  beanSprouts: {
    id: 'bean-sprouts',
    name: { el: 'Φύτρες φασολιών', en: 'Bean sprouts', ru: 'Ростки фасоли' },
    aisle: 'vegetables',
  },
  peanuts: {
    id: 'peanuts',
    name: { el: 'Φιστίκια αράπικα', en: 'Peanuts', ru: 'Арахис' },
    aisle: 'cupboard',
  },
  tamarind: {
    id: 'tamarind',
    name: { el: 'Πάστα ταμάρινδου', en: 'Tamarind paste', ru: 'Паста тамаринда' },
    aisle: 'cupboard',
  },
  fishSauce: {
    id: 'fish-sauce',
    name: { el: 'Σάλτσα ψαριού', en: 'Fish sauce', ru: 'Рыбный соус' },
    aisle: 'cupboard',
  },
  burgerBuns: {
    id: 'burger-buns',
    name: { el: 'Ψωμάκια για μπέργκερ', en: 'Burger buns', ru: 'Булочки для бургеров' },
    aisle: 'bakery',
  },
  cheddar: {
    id: 'cheddar',
    name: { el: 'Τσένταρ', en: 'Cheddar', ru: 'Чеддер' },
    aisle: 'dairy',
  },
  lettuce: {
    id: 'lettuce',
    name: { el: 'Μαρούλι', en: 'Lettuce', ru: 'Салат-латук' },
    aisle: 'vegetables',
  },
  mustard: {
    id: 'mustard',
    name: { el: 'Μουστάρδα', en: 'Mustard', ru: 'Горчица' },
    aisle: 'cupboard',
  },
  bananas: {
    id: 'bananas',
    name: { el: 'Μπανάνες', en: 'Bananas', ru: 'Бананы' },
    aisle: 'vegetables',
  },
  cannedTuna: {
    id: 'canned-tuna',
    name: { el: 'Τόνος σε κονσέρβα', en: 'Canned tuna', ru: 'Консервированный тунец' },
    aisle: 'cupboard',
  },
  capers: { id: 'capers', name: { el: 'Κάπαρη', en: 'Capers', ru: 'Каперсы' }, aisle: 'cupboard' },
  greenBeans: {
    id: 'green-beans',
    name: { el: 'Φασολάκια', en: 'Green beans', ru: 'Стручковая фасоль' },
    aisle: 'vegetables',
  },
  splitPeas: {
    id: 'yellow-split-peas',
    name: { el: 'Φάβα', en: 'Yellow split peas', ru: 'Колотый жёлтый горох' },
    aisle: 'cupboard',
  },
  barleyRusks: {
    id: 'barley-rusks',
    name: { el: 'Παξιμάδια', en: 'Barley rusks', ru: 'Ячменные сухари' },
    aisle: 'bakery',
  },
  freshSardines: {
    id: 'fresh-sardines',
    name: { el: 'Σαρδέλες', en: 'Fresh sardines', ru: 'Свежие сардины' },
    aisle: 'meatAndFish',
  },
  cornstarch: {
    id: 'cornstarch',
    name: { el: 'Κορν φλάουρ', en: 'Cornstarch', ru: 'Кукурузный крахмал' },
    aisle: 'cupboard',
  },
  vanilla: {
    id: 'vanilla',
    name: { el: 'Βανίλια', en: 'Vanilla', ru: 'Ваниль' },
    aisle: 'cupboard',
  },
  oranges: {
    id: 'oranges',
    name: { el: 'Πορτοκάλια', en: 'Oranges', ru: 'Апельсины' },
    aisle: 'vegetables',
  },
  semolina: {
    id: 'semolina',
    name: { el: 'Σιμιγδάλι', en: 'Semolina', ru: 'Манная крупа' },
    aisle: 'cupboard',
  },
  vermicelli: {
    id: 'vermicelli',
    name: { el: 'Φιδές', en: 'Vermicelli', ru: 'Вермишель' },
    aisle: 'cupboard',
  },
  kefir: { id: 'kefir', name: { el: 'Κεφίρ', en: 'Kefir', ru: 'Кефир' }, aisle: 'dairy' },
  radishes: {
    id: 'radishes',
    name: { el: 'Ραπανάκια', en: 'Radishes', ru: 'Редис' },
    aisle: 'vegetables',
  },
  groundChicken: {
    id: 'ground-chicken',
    name: { el: 'Κιμάς κοτόπουλου', en: 'Ground chicken', ru: 'Куриный фарш' },
    aisle: 'meatAndFish',
  },
  pearlBarley: {
    id: 'pearl-barley',
    name: { el: 'Μαργαριταρένιο κριθάρι', en: 'Pearl barley', ru: 'Перловка' },
    aisle: 'cupboard',
  },
  prunes: {
    id: 'prunes',
    name: { el: 'Αποξηραμένα δαμάσκηνα', en: 'Prunes', ru: 'Чернослив' },
    aisle: 'cupboard',
  },
  raisins: {
    id: 'raisins',
    name: { el: 'Σταφίδες', en: 'Raisins', ru: 'Изюм' },
    aisle: 'cupboard',
  },
  apples: { id: 'apples', name: { el: 'Μήλα', en: 'Apples', ru: 'Яблоки' }, aisle: 'vegetables' },
  pizzaDough: {
    id: 'pizza-dough',
    name: { el: 'Φρέσκια ζύμη πίτσας', en: 'Pizza dough', ru: 'Тесто для пиццы' },
    aisle: 'dairy',
  },
  tomatoPuree: {
    id: 'tomato-puree',
    name: { el: 'Χυμός ντομάτας για μαγείρεμα', en: 'Tomato purée', ru: 'Протёртые помидоры' },
    aisle: 'cupboard',
  },
  freshBasil: {
    id: 'fresh-basil',
    name: { el: 'Φρέσκος βασιλικός', en: 'Fresh basil', ru: 'Свежий базилик' },
    aisle: 'vegetables',
  },
  anchovies: {
    id: 'anchovy-fillets',
    name: { el: 'Αντσούγιες', en: 'Anchovy fillets', ru: 'Филе анчоусов' },
    aisle: 'cupboard',
  },
  redLentils: {
    id: 'red-lentils',
    name: { el: 'Κόκκινες φακές', en: 'Red lentils', ru: 'Красная чечевица' },
    aisle: 'cupboard',
  },
  pumpkin: {
    id: 'pumpkin',
    name: { el: 'Κολοκύθα', en: 'Pumpkin', ru: 'Тыква' },
    aisle: 'vegetables',
  },
  heavyCream: {
    id: 'heavy-cream',
    name: { el: 'Κρέμα γάλακτος', en: 'Heavy cream', ru: 'Сливки' },
    aisle: 'dairy',
  },
  penne: { id: 'penne', name: { el: 'Πένες', en: 'Penne', ru: 'Пенне' }, aisle: 'cupboard' },
  pesto: { id: 'pesto', name: { el: 'Πέστο', en: 'Pesto', ru: 'Песто' }, aisle: 'cupboard' },
  cherryTomatoes: {
    id: 'cherry-tomatoes',
    name: { el: 'Ντοματίνια', en: 'Cherry tomatoes', ru: 'Помидоры черри' },
    aisle: 'vegetables',
  },
  sesameSeeds: {
    id: 'sesame-seeds',
    name: { el: 'Σουσάμι', en: 'Sesame seeds', ru: 'Кунжут' },
    aisle: 'cupboard',
  },
  beefSteaks: {
    id: 'beef-steaks',
    name: { el: 'Μοσχαρίσιες μπριζόλες', en: 'Beef steaks', ru: 'Говяжьи стейки' },
    aisle: 'meatAndFish',
  },
  turmeric: {
    id: 'turmeric',
    name: { el: 'Κουρκουμάς', en: 'Turmeric', ru: 'Куркума' },
    aisle: 'cupboard',
  },
  macaroni: {
    id: 'short-macaroni',
    name: { el: 'Κοφτό μακαρονάκι', en: 'Short macaroni', ru: 'Короткие макароны' },
    aisle: 'cupboard',
  },
  porkTenderloin: {
    id: 'pork-tenderloin',
    name: { el: 'Ψαρονέφρι', en: 'Pork tenderloin', ru: 'Свиная вырезка' },
    aisle: 'meatAndFish',
  },
  oats: { id: 'oats', name: { el: 'Βρώμη', en: 'Oats', ru: 'Овсяные хлопья' }, aisle: 'cupboard' },
  darkChocolate: {
    id: 'dark-chocolate',
    name: { el: 'Μαύρη σοκολάτα', en: 'Dark chocolate', ru: 'Тёмный шоколад' },
    aisle: 'snacks',
  },
  cocoa: { id: 'cocoa', name: { el: 'Κακάο', en: 'Cocoa', ru: 'Какао' }, aisle: 'cupboard' },
  mascarpone: {
    id: 'mascarpone',
    name: { el: 'Μασκαρπόνε', en: 'Mascarpone', ru: 'Маскарпоне' },
    aisle: 'dairy',
  },
  coffee: { id: 'coffee', name: { el: 'Καφές', en: 'Coffee', ru: 'Кофе' }, aisle: 'drinks' },
  wheatBerries: {
    id: 'wheat-berries',
    name: { el: 'Σιτάρι για βράσιμο', en: 'Wheat berries', ru: 'Пшеница для кутьи' },
    aisle: 'cupboard',
  },
  poppySeeds: {
    id: 'poppy-seeds',
    name: { el: 'Παπαρουνόσπορος', en: 'Poppy seeds', ru: 'Мак' },
    aisle: 'cupboard',
  },
  ladyfingers: {
    id: 'ladyfingers',
    name: { el: 'Σαβαγιάρ', en: 'Ladyfingers', ru: 'Печенье савоярди' },
    aisle: 'snacks',
  },
} as const satisfies Readonly<Record<string, Pick<Ingredient, 'id' | 'name' | 'aisle'>>>;
