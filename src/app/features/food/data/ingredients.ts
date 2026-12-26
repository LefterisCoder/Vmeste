import type { Ingredient } from './recipe';

/** Names and aisles are shared, so an ingredient reads the same in every recipe. */
export const INGREDIENTS = {
  sausage: {
    id: 'sausage',
    name: { el: 'Χωριάτικο λουκάνικο', en: 'Village sausage', ru: 'Деревенская колбаса' },
    aisle: 'meatAndDairy',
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
    aisle: 'cupboard',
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
  feta: { id: 'feta', name: { el: 'Φέτα', en: 'Feta', ru: 'Фета' }, aisle: 'meatAndDairy' },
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
    aisle: 'meatAndDairy',
  },
  parmesan: {
    id: 'parmesan',
    name: { el: 'Παρμεζάνα', en: 'Parmesan', ru: 'Пармезан' },
    aisle: 'meatAndDairy',
  },
  parsley: {
    id: 'parsley',
    name: { el: 'Μάτσο μαϊντανό', en: 'Bunch of parsley', ru: 'Пучок петрушки' },
    aisle: 'vegetables',
  },
  shrimp: {
    id: 'shrimp',
    name: { el: 'Καθαρισμένες γαρίδες', en: 'Peeled shrimp', ru: 'Очищенные креветки' },
    aisle: 'meatAndDairy',
  },
  whiteWine: {
    id: 'white-wine',
    name: { el: 'Λευκό κρασί', en: 'White wine', ru: 'Белое вино' },
    aisle: 'cupboard',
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
    aisle: 'meatAndDairy',
  },
  rice: { id: 'rice', name: { el: 'Ρύζι', en: 'Rice', ru: 'Рис' }, aisle: 'cupboard' },
  eggs: { id: 'eggs', name: { el: 'Αυγά', en: 'Eggs', ru: 'Яйца' }, aisle: 'meatAndDairy' },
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
    aisle: 'meatAndDairy',
  },
  groundPork: {
    id: 'ground-pork',
    name: { el: 'Χοιρινός κιμάς', en: 'Ground pork', ru: 'Свиной фарш' },
    aisle: 'meatAndDairy',
  },
  beef: {
    id: 'beef',
    name: { el: 'Μοσχάρι για κατσαρόλα', en: 'Stewing beef', ru: 'Говядина для тушения' },
    aisle: 'meatAndDairy',
  },
  pork: {
    id: 'pork',
    name: { el: 'Χοιρινή σπάλα', en: 'Pork shoulder', ru: 'Свиная лопатка' },
    aisle: 'meatAndDairy',
  },
  chickenBreast: {
    id: 'chicken-breast',
    name: { el: 'Στήθος κοτόπουλου', en: 'Chicken breast', ru: 'Куриное филе' },
    aisle: 'meatAndDairy',
  },
  bonelessChicken: {
    id: 'boneless-chicken',
    name: {
      el: 'Φιλέτο μπούτι κοτόπουλου',
      en: 'Boneless chicken thighs',
      ru: 'Филе куриного бедра',
    },
    aisle: 'meatAndDairy',
  },
  smokedPork: {
    id: 'smoked-pork',
    name: { el: 'Καπνιστή πανσέτα', en: 'Smoked pork belly', ru: 'Копчёная грудинка' },
    aisle: 'meatAndDairy',
  },
  guanciale: {
    id: 'guanciale',
    name: {
      el: 'Γκουαντσιάλε ή πανσέτα',
      en: 'Guanciale or pancetta',
      ru: 'Гуанчиале или панчетта',
    },
    aisle: 'meatAndDairy',
  },
  salmon: {
    id: 'salmon',
    name: { el: 'Φιλέτο σολομού', en: 'Salmon fillet', ru: 'Филе лосося' },
    aisle: 'meatAndDairy',
  },
  milk: { id: 'milk', name: { el: 'Γάλα', en: 'Milk', ru: 'Молоко' }, aisle: 'meatAndDairy' },
  yogurt: {
    id: 'yogurt',
    name: { el: 'Στραγγιστό γιαούρτι', en: 'Greek yogurt', ru: 'Греческий йогурт' },
    aisle: 'meatAndDairy',
  },
  sourCream: {
    id: 'sour-cream',
    name: { el: 'Ξινή κρέμα', en: 'Sour cream', ru: 'Сметана' },
    aisle: 'meatAndDairy',
  },
  farmerCheese: {
    id: 'farmer-cheese',
    name: { el: 'Ανθότυρο ή στραγγισμένο κότατζ', en: 'Farmer cheese', ru: 'Творог' },
    aisle: 'meatAndDairy',
  },
  hardCheese: {
    id: 'hard-cheese',
    name: { el: 'Κεφαλοτύρι', en: 'Kefalotyri cheese', ru: 'Сыр кефалотири' },
    aisle: 'meatAndDairy',
  },
  pecorino: {
    id: 'pecorino',
    name: { el: 'Πεκορίνο', en: 'Pecorino', ru: 'Пекорино' },
    aisle: 'meatAndDairy',
  },
  brynza: {
    id: 'brynza',
    name: { el: 'Μπρίντζα ή φέτα', en: 'Brynza or feta', ru: 'Брынза или фета' },
    aisle: 'meatAndDairy',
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
    aisle: 'cupboard',
  },
  phyllo: {
    id: 'phyllo',
    name: { el: 'Φύλλο κρούστας', en: 'Phyllo pastry', ru: 'Тесто фило' },
    aisle: 'cupboard',
  },
  bread: {
    id: 'bread',
    name: { el: 'Μπαγιάτικο ψωμί', en: 'Day-old bread', ru: 'Вчерашний хлеб' },
    aisle: 'cupboard',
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
    aisle: 'cupboard',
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
} as const satisfies Readonly<Record<string, Pick<Ingredient, 'id' | 'name' | 'aisle'>>>;
