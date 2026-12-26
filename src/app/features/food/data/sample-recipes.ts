import { Recipe } from './recipe';

/** Names and aisles are shared, so an ingredient reads the same in every recipe. */
const INGREDIENTS = {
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
} as const;

/** Our own recipes. Amounts are for one person. */
export const SAMPLE_RECIPES: readonly Recipe[] = [
  {
    id: 'spetzofai',
    name: { el: 'Σπετσοφάι', en: 'Spetzofai', ru: 'Спецофаи' },
    image: 'dishes/spetzofai.svg',
    minutes: 55,
    note: { el: 'ένα τηγάνι', en: 'one pan', ru: 'одна сковорода' },
    meat: true,
    likedBy: ['a', 'b'],
    ingredients: [
      { ...INGREDIENTS.sausage, perPerson: { value: 150, unit: 'gram' }, usuallyAtHome: false },
      { ...INGREDIENTS.peppers, perPerson: { value: 2, unit: null }, usuallyAtHome: false },
      { ...INGREDIENTS.onion, perPerson: { value: 0.5, unit: null }, usuallyAtHome: false },
      { ...INGREDIENTS.garlic, perPerson: { value: 1, unit: 'clove' }, usuallyAtHome: true },
      { ...INGREDIENTS.tomatoes, perPerson: { value: 200, unit: 'gram' }, usuallyAtHome: false },
      {
        ...INGREDIENTS.redWine,
        perPerson: { value: 50, unit: 'milliliter' },
        usuallyAtHome: false,
      },
      { ...INGREDIENTS.oliveOil, perPerson: { value: 1, unit: 'tablespoon' }, usuallyAtHome: true },
      { ...INGREDIENTS.oregano, perPerson: { value: 0.5, unit: 'teaspoon' }, usuallyAtHome: true },
    ],
    steps: [
      {
        text: {
          el: 'Κόψε το λουκάνικο σε χοντρές ροδέλες.',
          en: 'Cut the sausage into thick coins.',
          ru: 'Нарежь колбасу толстыми кружками.',
        },
        minutes: null,
        meanwhile: {
          person: 'b',
          task: {
            el: 'Κόψε τις πιπεριές σε φαρδιές λωρίδες.',
            en: 'Cut the peppers into wide strips.',
            ru: 'Нарежь перец широкими полосками.',
          },
        },
      },
      {
        text: {
          el: 'Ρόδισε το λουκάνικο σε φαρδύ τηγάνι, βγάλ’ το και κράτησε το λίπος.',
          en: 'Brown the sausage in a wide pan, then lift it out and keep the fat.',
          ru: 'Обжарь колбасу в широкой сковороде, затем вынь её и оставь жир.',
        },
        minutes: 6,
        meanwhile: {
          person: 'b',
          task: {
            el: 'Κόψε το κρεμμύδι σε φέτες και ψιλόκοψε το σκόρδο.',
            en: 'Slice the onion and chop the garlic.',
            ru: 'Нарежь лук и измельчи чеснок.',
          },
        },
      },
      {
        text: {
          el: 'Μαλάκωσε τις πιπεριές και το κρεμμύδι στο ίδιο τηγάνι με το ελαιόλαδο.',
          en: 'Soften the peppers and onion in the same pan with the olive oil.',
          ru: 'Туши перец и лук до мягкости в той же сковороде с оливковым маслом.',
        },
        minutes: 10,
        meanwhile: {
          person: 'a',
          task: {
            el: 'Άνοιξε τις ντομάτες και μέτρησε το κρασί.',
            en: 'Open the tomatoes and measure the wine.',
            ru: 'Открой помидоры и отмерь вино.',
          },
        },
      },
      {
        text: {
          el: 'Ρίξε το σκόρδο και το κρασί και άφησέ τα να πάρουν βράση.',
          en: 'Stir in the garlic, pour in the wine and let it bubble.',
          ru: 'Добавь чеснок, влей вино и дай ему покипеть.',
        },
        minutes: 2,
        meanwhile: null,
      },
      {
        text: {
          el: 'Ρίξε τις ντομάτες, τη ρίγανη και το λουκάνικο. Σιγόβρασε μέχρι να δέσει η σάλτσα και να ψηθεί καλά το λουκάνικο.',
          en: 'Add the tomatoes, oregano and sausage. Simmer until thick and the sausage is cooked through.',
          ru: 'Добавь помидоры, орегано и колбасу. Туши, пока соус не загустеет, а колбаса полностью не приготовится.',
        },
        minutes: 25,
        meanwhile: {
          person: 'b',
          task: {
            el: 'Κόψε ψωμί και στρώσε το τραπέζι.',
            en: 'Cut the bread and set the table.',
            ru: 'Нарежь хлеб и накрой на стол.',
          },
        },
      },
      {
        text: {
          el: 'Δοκίμασε, βάλε αλάτι αν χρειάζεται και σέρβιρε.',
          en: 'Taste, add salt if it needs it, and serve.',
          ru: 'Попробуй, посоли, если нужно, и подавай.',
        },
        minutes: null,
        meanwhile: null,
      },
    ],
  },
  {
    id: 'greek-salad',
    name: { el: 'Ελληνική σαλάτα', en: 'Greek salad', ru: 'Греческий салат' },
    image: 'dishes/greek-salad.svg',
    minutes: 10,
    note: { el: 'χωρίς μαγείρεμα', en: 'no cooking', ru: 'без готовки' },
    meat: false,
    likedBy: ['a', 'b'],
    ingredients: [
      { ...INGREDIENTS.freshTomatoes, perPerson: { value: 1.5, unit: null }, usuallyAtHome: false },
      { ...INGREDIENTS.cucumber, perPerson: { value: 0.5, unit: null }, usuallyAtHome: false },
      { ...INGREDIENTS.greenPepper, perPerson: { value: 0.5, unit: null }, usuallyAtHome: false },
      { ...INGREDIENTS.onion, perPerson: { value: 0.25, unit: null }, usuallyAtHome: false },
      { ...INGREDIENTS.feta, perPerson: { value: 100, unit: 'gram' }, usuallyAtHome: false },
      { ...INGREDIENTS.olives, perPerson: { value: 6, unit: null }, usuallyAtHome: false },
      {
        ...INGREDIENTS.oliveOil,
        perPerson: { value: 1.5, unit: 'tablespoon' },
        usuallyAtHome: true,
      },
      { ...INGREDIENTS.oregano, perPerson: { value: 0.5, unit: 'teaspoon' }, usuallyAtHome: true },
    ],
    steps: [
      {
        text: {
          el: 'Κόψε τις ντομάτες σε φέτες.',
          en: 'Cut the tomatoes into wedges.',
          ru: 'Нарежь помидоры дольками.',
        },
        minutes: null,
        meanwhile: {
          person: 'b',
          task: {
            el: 'Κόψε το αγγούρι και την πιπεριά σε ροδέλες.',
            en: 'Slice the cucumber and the pepper.',
            ru: 'Нарежь огурец и перец кружками.',
          },
        },
      },
      {
        text: {
          el: 'Κόψε το κρεμμύδι όσο πιο λεπτά μπορείς.',
          en: 'Slice the onion as thin as you can.',
          ru: 'Нарежь лук как можно тоньше.',
        },
        minutes: null,
        meanwhile: {
          person: 'b',
          task: { el: 'Κόψε ψωμί.', en: 'Cut the bread.', ru: 'Нарежь хлеб.' },
        },
      },
      {
        text: {
          el: 'Βάλε τα όλα σε μπολ με τις ελιές και λίγο αλάτι.',
          en: 'Put everything in a bowl with the olives and a little salt.',
          ru: 'Сложи всё в миску с оливками и немного посоли.',
        },
        minutes: null,
        meanwhile: null,
      },
      {
        text: {
          el: 'Βάλε από πάνω τη φέτα, το ελαιόλαδο και τη ρίγανη.',
          en: 'Lay the feta on top. Finish with the olive oil and oregano.',
          ru: 'Положи сверху фету, полей маслом и посыпь орегано.',
        },
        minutes: null,
        meanwhile: null,
      },
    ],
  },
  {
    id: 'lemon-pasta',
    name: { el: 'Μακαρόνια με λεμόνι', en: 'Lemon pasta', ru: 'Паста с лимоном' },
    image: 'dishes/lemon-pasta.svg',
    minutes: 20,
    note: { el: 'μία κατσαρόλα', en: 'one pot', ru: 'одна кастрюля' },
    meat: false,
    likedBy: ['a'],
    ingredients: [
      { ...INGREDIENTS.spaghetti, perPerson: { value: 100, unit: 'gram' }, usuallyAtHome: false },
      { ...INGREDIENTS.lemon, perPerson: { value: 0.5, unit: null }, usuallyAtHome: false },
      { ...INGREDIENTS.butter, perPerson: { value: 20, unit: 'gram' }, usuallyAtHome: false },
      { ...INGREDIENTS.parmesan, perPerson: { value: 25, unit: 'gram' }, usuallyAtHome: false },
      { ...INGREDIENTS.parsley, perPerson: { value: 0.25, unit: null }, usuallyAtHome: false },
    ],
    steps: [
      {
        text: {
          el: 'Βράσε το σπαγγέτι σε αλατισμένο νερό μέχρι να είναι αλ ντέντε.',
          en: 'Cook the spaghetti in salted boiling water until it is just firm.',
          ru: 'Отвари спагетти в подсоленной воде до состояния аль денте.',
        },
        minutes: 9,
        meanwhile: {
          person: 'b',
          task: {
            el: 'Τρίψε το ξύσμα του λεμονιού και μετά στύψε το.',
            en: 'Grate the lemon zest, then squeeze the juice.',
            ru: 'Натри цедру лимона, затем выжми сок.',
          },
        },
      },
      {
        text: {
          el: 'Κράτησε ένα φλιτζάνι από το νερό και στράγγισε το σπαγγέτι.',
          en: 'Keep a cup of the cooking water, then drain the spaghetti.',
          ru: 'Отлей чашку воды от варки и слей спагетти.',
        },
        minutes: null,
        meanwhile: null,
      },
      {
        text: {
          el: 'Λιώσε το βούτυρο με το ξύσμα σε χαμηλή φωτιά.',
          en: 'Melt the butter with the lemon zest over a low heat.',
          ru: 'Растопи масло с цедрой на слабом огне.',
        },
        minutes: 2,
        meanwhile: {
          person: 'b',
          task: {
            el: 'Τρίψε την παρμεζάνα και ψιλόκοψε τον μαϊντανό.',
            en: 'Grate the parmesan and chop the parsley.',
            ru: 'Натри пармезан и измельчи петрушку.',
          },
        },
      },
      {
        text: {
          el: 'Ρίξε το σπαγγέτι, τον χυμό, την παρμεζάνα και λίγο από το νερό. Ανακάτεψε μέχρι να γίνει κρεμώδες.',
          en: 'Add the spaghetti, lemon juice, parmesan and a splash of the water. Toss until creamy.',
          ru: 'Добавь спагетти, сок, пармезан и немного воды. Перемешай, пока соус не станет кремовым.',
        },
        minutes: null,
        meanwhile: null,
      },
      {
        text: {
          el: 'Βάλε από πάνω μαϊντανό και μαύρο πιπέρι και σέρβιρε.',
          en: 'Top with the parsley and black pepper, and serve.',
          ru: 'Посыпь петрушкой и чёрным перцем и подавай.',
        },
        minutes: null,
        meanwhile: null,
      },
    ],
  },
  {
    id: 'shrimp-saganaki',
    name: { el: 'Γαρίδες σαγανάκι', en: 'Shrimp saganaki', ru: 'Креветки саганаки' },
    image: 'dishes/shrimp-saganaki.svg',
    minutes: 30,
    note: { el: 'ένα τηγάνι', en: 'one pan', ru: 'одна сковорода' },
    meat: false,
    likedBy: ['a', 'b'],
    ingredients: [
      { ...INGREDIENTS.shrimp, perPerson: { value: 200, unit: 'gram' }, usuallyAtHome: false },
      { ...INGREDIENTS.tomatoes, perPerson: { value: 200, unit: 'gram' }, usuallyAtHome: false },
      { ...INGREDIENTS.feta, perPerson: { value: 75, unit: 'gram' }, usuallyAtHome: false },
      { ...INGREDIENTS.onion, perPerson: { value: 0.5, unit: null }, usuallyAtHome: false },
      { ...INGREDIENTS.garlic, perPerson: { value: 1, unit: 'clove' }, usuallyAtHome: true },
      {
        ...INGREDIENTS.whiteWine,
        perPerson: { value: 50, unit: 'milliliter' },
        usuallyAtHome: false,
      },
      { ...INGREDIENTS.oliveOil, perPerson: { value: 1, unit: 'tablespoon' }, usuallyAtHome: true },
    ],
    steps: [
      {
        text: {
          el: 'Ψιλόκοψε το κρεμμύδι και μαλάκωσέ το στο ελαιόλαδο.',
          en: 'Chop the onion and soften it in the olive oil.',
          ru: 'Измельчи лук и туши его в оливковом масле до мягкости.',
        },
        minutes: 6,
        meanwhile: {
          person: 'b',
          task: {
            el: 'Ψιλόκοψε το σκόρδο και στέγνωσε τις γαρίδες.',
            en: 'Chop the garlic and pat the shrimp dry.',
            ru: 'Измельчи чеснок и обсуши креветки.',
          },
        },
      },
      {
        text: {
          el: 'Ρίξε το σκόρδο και το κρασί και άφησέ τα να πάρουν βράση.',
          en: 'Stir in the garlic, pour in the wine and let it bubble.',
          ru: 'Добавь чеснок, влей вино и дай ему покипеть.',
        },
        minutes: 2,
        meanwhile: null,
      },
      {
        text: {
          el: 'Ρίξε τις ντομάτες και σιγόβρασε μέχρι να δέσει η σάλτσα.',
          en: 'Add the tomatoes and simmer until thick.',
          ru: 'Добавь помидоры и туши, пока соус не загустеет.',
        },
        minutes: 12,
        meanwhile: {
          person: 'b',
          task: {
            el: 'Τρίψε τη φέτα και κόψε ψωμί.',
            en: 'Crumble the feta and cut the bread.',
            ru: 'Раскроши фету и нарежь хлеб.',
          },
        },
      },
      {
        text: {
          el: 'Ρίξε τις γαρίδες και μαγείρεψέ τες μέχρι να γίνουν ροζ και να ψηθούν καλά.',
          en: 'Add the shrimp and cook until they are pink all the way through.',
          ru: 'Добавь креветки и готовь, пока они полностью не станут розовыми.',
        },
        minutes: 5,
        meanwhile: null,
      },
      {
        text: {
          el: 'Ρίξε από πάνω τη φέτα, σκέπασε για ένα λεπτό και σέρβιρε.',
          en: 'Scatter the feta on top, cover for a minute and serve.',
          ru: 'Посыпь фетой, накрой на минуту и подавай.',
        },
        minutes: 1,
        meanwhile: null,
      },
    ],
  },
  {
    id: 'fasolada',
    name: { el: 'Φασολάδα', en: 'Fasolada', ru: 'Фасолада' },
    image: 'dishes/fasolada.svg',
    minutes: 90,
    note: {
      el: 'αφού μουλιάσουν τα φασόλια όλη νύχτα',
      en: 'after soaking the beans overnight',
      ru: 'после замачивания фасоли на ночь',
    },
    meat: false,
    likedBy: ['b'],
    ingredients: [
      { ...INGREDIENTS.beans, perPerson: { value: 100, unit: 'gram' }, usuallyAtHome: false },
      { ...INGREDIENTS.carrot, perPerson: { value: 1, unit: null }, usuallyAtHome: false },
      { ...INGREDIENTS.celery, perPerson: { value: 1, unit: null }, usuallyAtHome: false },
      { ...INGREDIENTS.onion, perPerson: { value: 0.5, unit: null }, usuallyAtHome: false },
      { ...INGREDIENTS.tomatoes, perPerson: { value: 100, unit: 'gram' }, usuallyAtHome: false },
      { ...INGREDIENTS.oliveOil, perPerson: { value: 2, unit: 'tablespoon' }, usuallyAtHome: true },
    ],
    steps: [
      {
        text: {
          el: 'Στράγγισε τα μουλιασμένα φασόλια, σκέπασέ τα με καθαρό νερό και βράσε τα δυνατά.',
          en: 'Drain the soaked beans, cover them with fresh water and boil them hard.',
          ru: 'Слей замоченную фасоль, залей свежей водой и дай ей сильно покипеть.',
        },
        minutes: 10,
        meanwhile: {
          person: 'b',
          task: {
            el: 'Ψιλόκοψε τα καρότα, το σέλερι και το κρεμμύδι.',
            en: 'Chop the carrots, celery and onion.',
            ru: 'Нарежь морковь, сельдерей и лук.',
          },
        },
      },
      {
        text: {
          el: 'Στράγγισε ξανά τα φασόλια, σκέπασέ τα με καθαρό νερό και σιγόβρασέ τα.',
          en: 'Drain the beans again, cover them with fresh water and simmer.',
          ru: 'Снова слей воду, залей фасоль свежей и вари на слабом огне.',
        },
        minutes: 30,
        meanwhile: null,
      },
      {
        text: {
          el: 'Ρίξε τα λαχανικά, τις ντομάτες και το μισό ελαιόλαδο. Σιγόβρασε μέχρι να μαλακώσουν τα φασόλια.',
          en: 'Add the vegetables, the tomatoes and half the olive oil. Simmer until the beans are soft.',
          ru: 'Добавь овощи, помидоры и половину масла. Вари, пока фасоль не станет мягкой.',
        },
        minutes: 45,
        meanwhile: {
          person: 'a',
          task: {
            el: 'Κόψε ψωμί και στρώσε το τραπέζι.',
            en: 'Cut the bread and set the table.',
            ru: 'Нарежь хлеб и накрой на стол.',
          },
        },
      },
      {
        text: {
          el: 'Βάλε αλάτι και το υπόλοιπο ελαιόλαδο και σέρβιρε.',
          en: 'Add salt and the rest of the olive oil, and serve.',
          ru: 'Посоли, добавь оставшееся масло и подавай.',
        },
        minutes: null,
        meanwhile: null,
      },
    ],
  },
  {
    id: 'avgolemono',
    name: { el: 'Σούπα αυγολέμονο', en: 'Avgolemono soup', ru: 'Суп авголемоно' },
    image: 'dishes/avgolemono.svg',
    minutes: 50,
    note: { el: 'μία κατσαρόλα', en: 'one pot', ru: 'одна кастрюля' },
    meat: true,
    likedBy: [],
    ingredients: [
      { ...INGREDIENTS.chicken, perPerson: { value: 200, unit: 'gram' }, usuallyAtHome: false },
      { ...INGREDIENTS.rice, perPerson: { value: 40, unit: 'gram' }, usuallyAtHome: false },
      { ...INGREDIENTS.eggs, perPerson: { value: 1, unit: null }, usuallyAtHome: false },
      { ...INGREDIENTS.lemon, perPerson: { value: 0.5, unit: null }, usuallyAtHome: false },
      { ...INGREDIENTS.carrot, perPerson: { value: 0.5, unit: null }, usuallyAtHome: false },
      { ...INGREDIENTS.onion, perPerson: { value: 0.5, unit: null }, usuallyAtHome: false },
    ],
    steps: [
      {
        text: {
          el: 'Σκέπασε με νερό το κοτόπουλο, το καρότο και το κρεμμύδι. Σιγόβρασε μέχρι να ψηθεί καλά το κοτόπουλο.',
          en: 'Cover the chicken, carrot and onion with water. Simmer until the chicken is cooked through.',
          ru: 'Залей водой курицу, морковь и лук. Вари на слабом огне, пока курица полностью не приготовится.',
        },
        minutes: 30,
        meanwhile: {
          person: 'b',
          task: { el: 'Στύψε τα λεμόνια.', en: 'Squeeze the lemons.', ru: 'Выжми сок из лимонов.' },
        },
      },
      {
        text: {
          el: 'Βγάλε το κοτόπουλο και τα λαχανικά και βράσε το ρύζι στον ζωμό.',
          en: 'Lift out the chicken and vegetables, then cook the rice in the broth.',
          ru: 'Вынь курицу и овощи и свари рис в бульоне.',
        },
        minutes: 15,
        meanwhile: {
          person: 'b',
          task: {
            el: 'Ξεψάχνισε το κοτόπουλο.',
            en: 'Shred the chicken.',
            ru: 'Разбери курицу на волокна.',
          },
        },
      },
      {
        text: {
          el: 'Βγάλε την κατσαρόλα από τη φωτιά. Χτύπησε τα αυγά με τον χυμό λεμονιού σε ένα μπολ.',
          en: 'Take the pot off the heat. Whisk the eggs with the lemon juice in a bowl.',
          ru: 'Сними кастрюлю с огня. Взбей яйца с лимонным соком в миске.',
        },
        minutes: null,
        meanwhile: null,
      },
      {
        text: {
          el: 'Ρίξε σιγά σιγά μια κουτάλα ζεστό ζωμό στα αυγά χτυπώντας, και μετά ρίξ’ τα όλα στην κατσαρόλα.',
          en: 'Slowly whisk a ladle of hot broth into the eggs, then stir it all back into the pot.',
          ru: 'Медленно влей в яйца половник горячего бульона, взбивая, и верни всё в кастрюлю.',
        },
        minutes: null,
        meanwhile: null,
      },
      {
        text: {
          el: 'Ρίξε το κοτόπουλο και ζέστανε σε χαμηλή φωτιά χωρίς να βράσει. Βάλε αλάτι και σέρβιρε.',
          en: 'Add the chicken and warm gently without boiling. Add salt and serve.',
          ru: 'Добавь курицу и прогрей на слабом огне, не доводя до кипения. Посоли и подавай.',
        },
        minutes: 3,
        meanwhile: null,
      },
    ],
  },
];
