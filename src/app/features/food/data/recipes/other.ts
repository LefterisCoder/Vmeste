import { INGREDIENTS } from '../ingredients';
import type { RecipeDetails } from '../recipe';
import { atHome, step, toBuy } from '../recipe-parts';

/** Dishes from everywhere else. */
export const OTHER_RECIPES: readonly RecipeDetails[] = [
  {
    id: 'lemon-pasta',
    cuisine: 'other',
    name: { el: 'Μακαρόνια με λεμόνι', en: 'Lemon pasta', ru: 'Паста с лимоном' },
    image: 'dishes/lemon-pasta.svg',
    minutes: 20,
    note: { el: 'μία κατσαρόλα', en: 'one pot', ru: 'одна кастрюля' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.spaghetti, 100, 'gram'),
      toBuy(INGREDIENTS.lemon, 0.5),
      toBuy(INGREDIENTS.butter, 20, 'gram'),
      toBuy(INGREDIENTS.parmesan, 25, 'gram'),
      toBuy(INGREDIENTS.parsley, 0.25),
    ],
    steps: [
      step(
        {
          el: 'Βράσε το σπαγγέτι σε αλατισμένο νερό μέχρι να είναι αλ ντέντε.',
          en: 'Cook the spaghetti in salted boiling water until it is just firm.',
          ru: 'Отвари спагетти в подсоленной воде до состояния аль денте.',
        },
        {
          minutes: 9,
          b: {
            el: 'Τρίψε το ξύσμα του λεμονιού και μετά στύψε το.',
            en: 'Grate the lemon zest, then squeeze the juice.',
            ru: 'Натри цедру лимона, затем выжми сок.',
          },
        },
      ),
      step({
        el: 'Κράτησε ένα φλιτζάνι από το νερό και στράγγισε το σπαγγέτι.',
        en: 'Keep a cup of the cooking water, then drain the spaghetti.',
        ru: 'Отлей чашку воды от варки и слей спагетти.',
      }),
      step(
        {
          el: 'Λιώσε το βούτυρο με το ξύσμα σε χαμηλή φωτιά.',
          en: 'Melt the butter with the lemon zest over a low heat.',
          ru: 'Растопи масло с цедрой на слабом огне.',
        },
        {
          minutes: 2,
          b: {
            el: 'Τρίψε την παρμεζάνα και ψιλόκοψε τον μαϊντανό.',
            en: 'Grate the parmesan and chop the parsley.',
            ru: 'Натри пармезан и измельчи петрушку.',
          },
        },
      ),
      step({
        el: 'Ρίξε το σπαγγέτι, τον χυμό, την παρμεζάνα και λίγο από το νερό. Ανακάτεψε μέχρι να γίνει κρεμώδες.',
        en: 'Add the spaghetti, lemon juice, parmesan and a splash of the water. Toss until creamy.',
        ru: 'Добавь спагетти, сок, пармезан и немного воды. Перемешай, пока соус не станет кремовым.',
      }),
      step({
        el: 'Βάλε από πάνω μαϊντανό και μαύρο πιπέρι και σέρβιρε.',
        en: 'Top with the parsley and black pepper, and serve.',
        ru: 'Посыпь петрушкой и чёрным перцем и подавай.',
      }),
    ],
  },
  {
    id: 'carbonara',
    cuisine: 'other',
    name: { el: 'Καρμπονάρα', en: 'Carbonara', ru: 'Карбонара' },
    image: 'dishes/carbonara.svg',
    minutes: 25,
    note: { el: 'από τη Ρώμη', en: 'from Rome', ru: 'из Рима' },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.spaghetti, 100, 'gram'),
      toBuy(INGREDIENTS.guanciale, 45, 'gram'),
      toBuy(INGREDIENTS.eggs, 1),
      toBuy(INGREDIENTS.pecorino, 35, 'gram'),
    ],
    steps: [
      step(
        {
          el: 'Βάλε νερό να βράσει με λίγο αλάτι, γιατί το τυρί είναι αλμυρό.',
          en: 'Boil water with only a little salt, because the cheese is salty.',
          ru: 'Вскипяти воду и лишь немного посоли, потому что сыр солёный.',
        },
        {
          b: {
            el: 'Τρίψε το τυρί. Χτύπα τα αυγά με το τυρί και πολύ πιπέρι.',
            en: 'Grate the cheese. Beat the eggs with the cheese and plenty of pepper.',
            ru: 'Натри сыр. Взбей яйца с сыром и щедро поперчи.',
          },
        },
      ),
      step(
        {
          el: 'Κόψε το γκουαντσιάλε σε μπαστουνάκια και ψήσε το σε κρύο στην αρχή τηγάνι μέχρι να γίνει τραγανό. Τράβα το από τη φωτιά.',
          en: 'Cut the guanciale into strips. Start it in a cold pan and fry until crisp, then take it off the heat.',
          ru: 'Нарежь гуанчиале брусочками. Положи на холодную сковороду и обжарь до хруста, затем сними с огня.',
        },
        { minutes: 8 },
      ),
      step(
        {
          el: 'Βράσε το σπαγγέτι μέχρι να είναι αλ ντέντε. Κράτησε ένα φλιτζάνι από το νερό και στράγγισέ το.',
          en: 'Cook the spaghetti until just firm. Keep a cup of the water and drain it.',
          ru: 'Отвари спагетти до состояния аль денте. Отлей чашку воды и слей остальное.',
        },
        {
          minutes: 9,
          b: {
            el: 'Στρώσε το τραπέζι και ζέστανε τα πιάτα.',
            en: 'Set the table and warm the plates.',
            ru: 'Накрой на стол и подогрей тарелки.',
          },
        },
      ),
      step({
        el: 'Ανακάτεψε το σπαγγέτι στο τηγάνι με το λίπος, μακριά από τη φωτιά, και περίμενε ένα λεπτό.',
        en: 'Toss the spaghetti with the fat in the pan, off the heat, and wait a minute.',
        ru: 'Перемешай спагетти с жиром в сковороде, сняв её с огня, и подожди минуту.',
      }),
      step({
        el: 'Ρίξε τα αυγά με το τυρί και λίγο από το νερό. Ανακάτευε γρήγορα μέχρι να γίνει κρέμα.',
        en: 'Add the eggs and cheese with a splash of the water. Toss quickly until creamy.',
        ru: 'Влей яйца с сыром и немного воды. Быстро перемешивай, пока соус не станет кремовым.',
      }),
    ],
  },
  {
    id: 'shakshuka',
    cuisine: 'other',
    name: { el: 'Σακσούκα', en: 'Shakshuka', ru: 'Шакшука' },
    image: 'dishes/shakshuka.svg',
    minutes: 35,
    note: { el: 'ένα τηγάνι', en: 'one pan', ru: 'одна сковорода' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.eggs, 2),
      toBuy(INGREDIENTS.tomatoes, 200, 'gram'),
      toBuy(INGREDIENTS.redPepper, 0.5),
      toBuy(INGREDIENTS.onion, 0.5),
      toBuy(INGREDIENTS.parsley, 0.25),
      atHome(INGREDIENTS.garlic, 1, 'clove'),
      atHome(INGREDIENTS.cumin, 0.5, 'teaspoon'),
      atHome(INGREDIENTS.paprika, 0.5, 'teaspoon'),
      atHome(INGREDIENTS.oliveOil, 1, 'tablespoon'),
    ],
    steps: [
      step(
        {
          el: 'Κόψε το κρεμμύδι και την πιπεριά σε λεπτές φέτες και μαλάκωσέ τα στο ελαιόλαδο.',
          en: 'Slice the onion and pepper thinly and soften them in the olive oil.',
          ru: 'Тонко нарежь лук и перец и потуши в оливковом масле до мягкости.',
        },
        {
          minutes: 10,
          b: {
            el: 'Ψιλόκοψε το σκόρδο και τον μαϊντανό.',
            en: 'Chop the garlic and parsley.',
            ru: 'Измельчи чеснок и петрушку.',
          },
        },
      ),
      step(
        {
          el: 'Ρίξε το σκόρδο, το κύμινο και την πάπρικα και ανακάτεψε μέχρι να μυρίσουν.',
          en: 'Stir in the garlic, cumin and paprika until fragrant.',
          ru: 'Вмешай чеснок, кумин и паприку и прогрей до аромата.',
        },
        { minutes: 1 },
      ),
      step(
        {
          el: 'Ρίξε τις ντομάτες και αλάτι και σιγόβρασε μέχρι να δέσει η σάλτσα.',
          en: 'Add the tomatoes and salt, and simmer until thick.',
          ru: 'Добавь помидоры и соль и туши, пока соус не загустеет.',
        },
        {
          minutes: 10,
          b: {
            el: 'Ζέστανε ψωμί ή πίτες.',
            en: 'Warm some bread or pitas.',
            ru: 'Подогрей хлеб или питы.',
          },
        },
      ),
      step(
        {
          el: 'Κάνε λακκουβίτσες με ένα κουτάλι και σπάσε μέσα τα αυγά. Σκέπασε και ψήσε μέχρι να πήξουν τα ασπράδια.',
          en: 'Make hollows with a spoon and crack in the eggs. Cover and cook until the whites are set.',
          ru: 'Сделай ложкой углубления и разбей в них яйца. Накрой и готовь, пока белки не схватятся.',
        },
        { minutes: 6 },
      ),
      step({
        el: 'Πασπάλισε με τον μαϊντανό και σέρβιρε από το τηγάνι.',
        en: 'Scatter over the parsley and serve from the pan.',
        ru: 'Посыпь петрушкой и подавай прямо в сковороде.',
      }),
    ],
  },
  {
    id: 'mushroom-risotto',
    cuisine: 'other',
    name: { el: 'Ριζότο με μανιτάρια', en: 'Mushroom risotto', ru: 'Ризотто с грибами' },
    image: 'dishes/mushroom-risotto.svg',
    minutes: 45,
    note: { el: 'θέλει ανακάτεμα', en: 'needs stirring', ru: 'нужно помешивать' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.risottoRice, 80, 'gram'),
      toBuy(INGREDIENTS.mushrooms, 125, 'gram'),
      toBuy(INGREDIENTS.stock, 300, 'milliliter'),
      toBuy(INGREDIENTS.whiteWine, 30, 'milliliter'),
      toBuy(INGREDIENTS.onion, 0.25),
      toBuy(INGREDIENTS.butter, 20, 'gram'),
      toBuy(INGREDIENTS.parmesan, 25, 'gram'),
      atHome(INGREDIENTS.oliveOil, 0.5, 'tablespoon'),
    ],
    steps: [
      step(
        {
          el: 'Κόψε τα μανιτάρια σε φέτες και τηγάνισέ τα στο ελαιόλαδο σε δυνατή φωτιά μέχρι να ροδίσουν. Αλάτισέ τα και βγάλ’ τα.',
          en: 'Slice the mushrooms and fry in the olive oil over high heat until brown. Salt them and lift them out.',
          ru: 'Нарежь грибы и обжарь в оливковом масле на сильном огне до румяности. Посоли и вынь.',
        },
        {
          minutes: 8,
          b: {
            el: 'Ζέστανε τον ζωμό και ψιλόκοψε το κρεμμύδι.',
            en: 'Heat the stock and finely chop the onion.',
            ru: 'Подогрей бульон и мелко нарежь лук.',
          },
        },
      ),
      step(
        {
          el: 'Μαλάκωσε το κρεμμύδι στο μισό βούτυρο, χωρίς να πάρει χρώμα.',
          en: 'Soften the onion in half of the butter without browning it.',
          ru: 'Потуши лук в половине сливочного масла, не давая подрумяниться.',
        },
        {
          minutes: 5,
          b: { el: 'Τρίψε την παρμεζάνα.', en: 'Grate the parmesan.', ru: 'Натри пармезан.' },
        },
      ),
      step(
        {
          el: 'Ρίξε το ρύζι και ανακάτεψε για δύο λεπτά. Σβήσε με το κρασί.',
          en: 'Stir in the rice for two minutes, then pour in the wine and let it bubble away.',
          ru: 'Всыпь рис и помешивай две минуты. Влей вино и дай ему выпариться.',
        },
        { minutes: 3 },
      ),
      step(
        {
          el: 'Πρόσθεσε τον ζεστό ζωμό κουτάλα κουτάλα, ανακατεύοντας, μέχρι το ρύζι να είναι μαλακό αλλά να κρατάει στη μέση.',
          en: 'Add the hot stock a ladle at a time, stirring, until the rice is soft but still firm in the middle.',
          ru: 'Подливай горячий бульон по половнику, помешивая, пока рис не станет мягким, но чуть твёрдым внутри.',
        },
        { minutes: 18 },
      ),
      step({
        el: 'Βγάλε από τη φωτιά και ανακάτεψε τα μανιτάρια, το υπόλοιπο βούτυρο και την παρμεζάνα. Σέρβιρε αμέσως.',
        en: 'Take off the heat and stir in the mushrooms, the rest of the butter and the parmesan. Serve at once.',
        ru: 'Сними с огня и вмешай грибы, оставшееся масло и пармезан. Сразу подавай.',
      }),
    ],
  },
  {
    id: 'chicken-curry',
    cuisine: 'other',
    name: { el: 'Κοτόπουλο με κάρι', en: 'Chicken curry', ru: 'Куриное карри' },
    image: 'dishes/chicken-curry.svg',
    minutes: 45,
    note: { el: 'με ρύζι', en: 'with rice', ru: 'с рисом' },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.bonelessChicken, 150, 'gram'),
      toBuy(INGREDIENTS.coconutMilk, 100, 'milliliter'),
      toBuy(INGREDIENTS.tomatoes, 100, 'gram'),
      toBuy(INGREDIENTS.rice, 75, 'gram'),
      toBuy(INGREDIENTS.onion, 0.5),
      toBuy(INGREDIENTS.ginger, 10, 'gram'),
      atHome(INGREDIENTS.garlic, 1, 'clove'),
      atHome(INGREDIENTS.curryPowder, 0.5, 'tablespoon'),
      atHome(INGREDIENTS.vegetableOil, 1, 'tablespoon'),
    ],
    steps: [
      step(
        {
          el: 'Ψιλόκοψε το κρεμμύδι και τσιγάρισέ το στο λάδι μέχρι να πάρει χρυσό χρώμα.',
          en: 'Fry the chopped onion in the oil until golden.',
          ru: 'Обжарь измельчённый лук в масле до золотистого цвета.',
        },
        {
          minutes: 8,
          b: {
            el: 'Τρίψε το τζίντζερ και το σκόρδο. Μετά κόψε το κοτόπουλο σε κομμάτια.',
            en: 'Grate the ginger and garlic. Then cut the chicken into pieces.',
            ru: 'Натри имбирь и чеснок. Затем нарежь курицу кусочками.',
          },
        },
      ),
      step(
        {
          el: 'Ρίξε το τζίντζερ, το σκόρδο και το κάρι και ανακάτεψε μέχρι να μυρίσουν.',
          en: 'Stir in the ginger, garlic and curry powder until fragrant.',
          ru: 'Вмешай имбирь, чеснок и карри и прогрей до аромата.',
        },
        { minutes: 2 },
      ),
      step(
        {
          el: 'Βάλε το κοτόπουλο και αλάτι και γύρισέ το στα μπαχαρικά μέχρι να ασπρίσει απ’ έξω.',
          en: 'Add the chicken and salt. Turn it in the spices until white on the outside.',
          ru: 'Добавь курицу и соль. Обжаривай в специях, пока она не побелеет снаружи.',
        },
        {
          minutes: 4,
          b: {
            el: 'Ξέπλυνε το ρύζι και βάλ’ το να βράσει.',
            en: 'Rinse the rice and put it on to boil.',
            ru: 'Промой рис и поставь вариться.',
          },
        },
      ),
      step(
        {
          el: 'Ρίξε τις ντομάτες και το γάλα καρύδας. Σιγόβρασε μέχρι να ψηθεί καλά το κοτόπουλο και να δέσει η σάλτσα.',
          en: 'Add the tomatoes and coconut milk. Simmer until the chicken is cooked through and the sauce is thick.',
          ru: 'Добавь помидоры и кокосовое молоко. Туши, пока курица полностью не приготовится, а соус не загустеет.',
        },
        { minutes: 20 },
      ),
      step({
        el: 'Δοκίμασε, βάλε αλάτι αν χρειάζεται και σέρβιρε με το ρύζι.',
        en: 'Taste, add salt if it needs it, and serve with the rice.',
        ru: 'Попробуй, посоли, если нужно, и подавай с рисом.',
      }),
    ],
  },
  {
    id: 'egg-fried-rice',
    cuisine: 'other',
    name: { el: 'Τηγανητό ρύζι με αυγό', en: 'Egg fried rice', ru: 'Жареный рис с яйцом' },
    image: 'dishes/egg-fried-rice.svg',
    minutes: 45,
    note: {
      el: 'πιο γρήγορο με έτοιμο ρύζι',
      en: 'quicker with cooked rice',
      ru: 'быстрее с готовым рисом',
    },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.rice, 70, 'gram'),
      toBuy(INGREDIENTS.eggs, 1),
      toBuy(INGREDIENTS.peas, 40, 'gram'),
      toBuy(INGREDIENTS.carrot, 0.5),
      toBuy(INGREDIENTS.springOnions, 2),
      atHome(INGREDIENTS.garlic, 1, 'clove'),
      atHome(INGREDIENTS.soySauce, 1, 'tablespoon'),
      atHome(INGREDIENTS.sesameOil, 1, 'teaspoon'),
      atHome(INGREDIENTS.vegetableOil, 1, 'tablespoon'),
    ],
    steps: [
      step(
        {
          el: 'Ξέπλυνε το ρύζι, βράσε το και στράγγισέ το καλά.',
          en: 'Rinse the rice, boil it and drain it well.',
          ru: 'Промой рис, отвари и хорошо откинь.',
        },
        {
          minutes: 12,
          b: {
            el: 'Κόψε το καρότο σε μικρά κυβάκια, τα κρεμμυδάκια σε ροδέλες και ψιλόκοψε το σκόρδο.',
            en: 'Dice the carrot small, slice the spring onions and chop the garlic.',
            ru: 'Мелко нарежь морковь кубиками, зелёный лук колечками и измельчи чеснок.',
          },
        },
      ),
      step(
        {
          el: 'Άπλωσε το ρύζι σε έναν δίσκο να στεγνώσει. Αν το κρατήσεις για αύριο, βάλ’ το στο ψυγείο μέσα σε μία ώρα.',
          en: 'Spread the rice on a tray to dry. If you keep it for tomorrow, put it in the fridge within an hour.',
          ru: 'Разложи рис на подносе, чтобы он подсох. Если оставляешь на завтра, убери в холодильник в течение часа.',
        },
        { minutes: 15 },
      ),
      step(
        {
          el: 'Ζέστανε το μισό λάδι σε μεγάλο τηγάνι, ψήσε τα χτυπημένα αυγά ανακατεύοντας και βγάλ’ τα.',
          en: 'Heat half of the oil in a large pan, scramble the beaten eggs and lift them out.',
          ru: 'Разогрей половину масла в большой сковороде, приготовь болтунью из взбитых яиц и вынь её.',
        },
        { minutes: 1 },
      ),
      step(
        {
          el: 'Τηγάνισε στο υπόλοιπο λάδι το καρότο, τον αρακά και το σκόρδο σε δυνατή φωτιά.',
          en: 'Fry the carrot, peas and garlic in the rest of the oil over high heat.',
          ru: 'Обжарь морковь, горошек и чеснок в оставшемся масле на сильном огне.',
        },
        {
          minutes: 4,
          b: { el: 'Στρώσε το τραπέζι.', en: 'Set the table.', ru: 'Накрой на стол.' },
        },
      ),
      step(
        {
          el: 'Ρίξε το ρύζι και ανακάτευε μέχρι να καίει παντού. Βάλε τη σόγια, το σησαμέλαιο, τα αυγά και τα κρεμμυδάκια.',
          en: 'Add the rice and toss until steaming hot all over. Stir in the soy sauce, sesame oil, eggs and spring onions.',
          ru: 'Добавь рис и перемешивай, пока весь не станет очень горячим. Вмешай соевый соус, кунжутное масло, яйца и зелёный лук.',
        },
        { minutes: 4 },
      ),
    ],
  },
  {
    id: 'baked-salmon',
    cuisine: 'other',
    name: {
      el: 'Σολομός στον φούρνο με πατάτες',
      en: 'Baked salmon with potatoes',
      ru: 'Запечённый лосось с картофелем',
    },
    image: 'dishes/baked-salmon.svg',
    minutes: 50,
    note: { el: 'ένα ταψί', en: 'one tray', ru: 'один противень' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.salmon, 150, 'gram'),
      toBuy(INGREDIENTS.potatoes, 250, 'gram'),
      toBuy(INGREDIENTS.broccoli, 120, 'gram'),
      toBuy(INGREDIENTS.lemon, 0.5),
      toBuy(INGREDIENTS.dill, 0.25),
      atHome(INGREDIENTS.oliveOil, 1.5, 'tablespoon'),
    ],
    steps: [
      step({
        el: 'Άναψε τον φούρνο στους 200°. Κόψε τις πατάτες σε μικρά κομμάτια και ανακάτεψέ τες στο ταψί με το περισσότερο λάδι και αλάτι.',
        en: 'Heat the oven to 200°. Cut the potatoes into small pieces and mix them on a tray with most of the oil and some salt.',
        ru: 'Разогрей духовку до 200°. Нарежь картофель небольшими кусочками и смешай на противне с большей частью масла и солью.',
      }),
      step(
        {
          el: 'Ψήσε τις πατάτες στους 200°.',
          en: 'Roast the potatoes at 200°.',
          ru: 'Запекай картофель при 200°.',
        },
        {
          minutes: 25,
          b: {
            el: 'Κόψε το μπρόκολο σε μπουκετάκια, το λεμόνι σε φέτες και ψιλόκοψε τον άνηθο.',
            en: 'Cut the broccoli into florets, slice the lemon and chop the dill.',
            ru: 'Раздели брокколи на соцветия, нарежь лимон кружками и измельчи укроп.',
          },
        },
      ),
      step({
        el: 'Κάνε χώρο για τον σολομό και το μπρόκολο. Ρίξε το υπόλοιπο λάδι και αλάτι και βάλε το λεμόνι πάνω στο ψάρι.',
        en: 'Make room for the salmon and broccoli. Add the rest of the oil and some salt, and lay the lemon on the fish.',
        ru: 'Освободи место для лосося и брокколи. Полей оставшимся маслом, посоли и положи лимон на рыбу.',
      }),
      step(
        {
          el: 'Ψήσε μέχρι ο σολομός να ξεφυλλίζει εύκολα με το πιρούνι.',
          en: 'Roast until the salmon flakes easily with a fork.',
          ru: 'Запекай, пока лосось не начнёт легко расслаиваться вилкой.',
        },
        {
          minutes: 13,
          a: { el: 'Στρώσε το τραπέζι.', en: 'Set the table.', ru: 'Накрой на стол.' },
        },
      ),
      step({
        el: 'Πασπάλισε με τον άνηθο και σέρβιρε.',
        en: 'Scatter over the dill and serve.',
        ru: 'Посыпь укропом и подавай.',
      }),
    ],
  },
  {
    id: 'lasagne',
    cuisine: 'other',
    name: { el: 'Λαζάνια', en: 'Lasagne', ru: 'Лазанья' },
    image: 'dishes/lasagne.svg',
    minutes: 125,
    note: {
      el: 'αξίζει για τέσσερις',
      en: 'worth making for four',
      ru: 'лучше готовить на четверых',
    },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.groundBeef, 110, 'gram'),
      toBuy(INGREDIENTS.lasagneSheets, 70, 'gram'),
      toBuy(INGREDIENTS.tomatoes, 150, 'gram'),
      toBuy(INGREDIENTS.mozzarella, 50, 'gram'),
      toBuy(INGREDIENTS.parmesan, 15, 'gram'),
      toBuy(INGREDIENTS.milk, 180, 'milliliter'),
      toBuy(INGREDIENTS.butter, 15, 'gram'),
      toBuy(INGREDIENTS.onion, 0.25),
      toBuy(INGREDIENTS.carrot, 0.25),
      toBuy(INGREDIENTS.celery, 0.25),
      atHome(INGREDIENTS.redWine, 2, 'tablespoon'),
      atHome(INGREDIENTS.flour, 15, 'gram'),
      atHome(INGREDIENTS.oliveOil, 1, 'tablespoon'),
      atHome(INGREDIENTS.garlic, 0.5, 'clove'),
      atHome(INGREDIENTS.tomatoPaste, 0.5, 'tablespoon'),
    ],
    steps: [
      step(
        {
          el: 'Μαλάκωσε το ψιλοκομμένο κρεμμύδι, το καρότο και το σέλερι στο λάδι.',
          en: 'Soften the chopped onion, carrot and celery in the oil.',
          ru: 'Потуши измельчённые лук, морковь и сельдерей в масле.',
        },
        { minutes: 8 },
      ),
      step(
        {
          el: 'Δυνάμωσε τη φωτιά και ρόδισε τον κιμά. Βάλε το σκόρδο και το κρασί και άφησέ το να εξατμιστεί.',
          en: 'Turn up the heat and brown the beef. Add the garlic and wine, and let the wine boil off.',
          ru: 'Прибавь огонь и обжарь фарш. Добавь чеснок и вино и дай вину выпариться.',
        },
        { minutes: 8 },
      ),
      step(
        {
          el: 'Βάλε την ντομάτα, τον πελτέ, αλάτι και πιπέρι και σιγόβρασε.',
          en: 'Add the tomatoes, tomato paste, salt and pepper, and simmer.',
          ru: 'Добавь помидоры, томатную пасту, соль и перец и туши.',
        },
        {
          minutes: 30,
          b: {
            el: 'Τρίψε την παρμεζάνα και κόψε τη μοτσαρέλα.',
            en: 'Grate the parmesan and slice the mozzarella.',
            ru: 'Натри пармезан и нарежь моцареллу.',
          },
        },
      ),
      step(
        {
          el: 'Λιώσε το βούτυρο, ανακάτεψε το αλεύρι και ρίξε το γάλα λίγο λίγο. Ανακάτευε μέχρι να πήξει η μπεσαμέλ.',
          en: 'Melt the butter, stir in the flour and add the milk bit by bit. Stir until the white sauce thickens.',
          ru: 'Растопи сливочное масло, вмешай муку и понемногу влей молоко. Мешай, пока соус бешамель не загустеет.',
        },
        {
          minutes: 8,
          a: {
            el: 'Άναψε τον φούρνο στους 190°.',
            en: 'Heat the oven to 190°.',
            ru: 'Разогрей духовку до 190°.',
          },
        },
      ),
      step({
        el: 'Στρώσε σε ταψί λίγο κιμά, φύλλα, κιμά, μπεσαμέλ και μοτσαρέλα. Συνέχισε με στρώσεις και τελείωσε με μπεσαμέλ και παρμεζάνα.',
        en: 'Layer a little meat sauce, pasta sheets, meat sauce, white sauce and mozzarella in a dish. Repeat, ending with white sauce and parmesan.',
        ru: 'Выкладывай в форму слоями немного мясного соуса, листы, мясной соус, бешамель и моцареллу. Повторяй и закончи бешамелем и пармезаном.',
      }),
      step(
        {
          el: 'Ψήσε στους 190° μέχρι να ροδίσουν και να μαλακώσουν τα φύλλα.',
          en: 'Bake at 190° until golden and the pasta is tender.',
          ru: 'Запекай при 190° до румяности и мягкости листов.',
        },
        { minutes: 35 },
      ),
      step(
        {
          el: 'Άφησέ τα να σταθούν για να κόβονται ωραία.',
          en: 'Let it rest, so that it cuts cleanly.',
          ru: 'Дай постоять, чтобы лазанья ровно резалась.',
        },
        { minutes: 10 },
      ),
    ],
  },
  {
    id: 'chili',
    cuisine: 'other',
    name: { el: 'Τσίλι με κιμά', en: 'Chili con carne', ru: 'Чили кон карне' },
    image: 'dishes/chili.svg',
    minutes: 60,
    note: { el: 'με ρύζι', en: 'with rice', ru: 'с рисом' },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.groundBeef, 125, 'gram'),
      toBuy(INGREDIENTS.cannedBeans, 120, 'gram'),
      toBuy(INGREDIENTS.tomatoes, 200, 'gram'),
      toBuy(INGREDIENTS.rice, 75, 'gram'),
      toBuy(INGREDIENTS.onion, 0.5),
      toBuy(INGREDIENTS.redPepper, 0.5),
      toBuy(INGREDIENTS.sourCream, 30, 'gram'),
      atHome(INGREDIENTS.oliveOil, 1, 'tablespoon'),
      atHome(INGREDIENTS.garlic, 1, 'clove'),
      atHome(INGREDIENTS.tomatoPaste, 0.5, 'tablespoon'),
      atHome(INGREDIENTS.cumin, 0.5, 'teaspoon'),
      atHome(INGREDIENTS.paprika, 0.5, 'teaspoon'),
      atHome(INGREDIENTS.chiliFlakes, 0.25, 'teaspoon'),
    ],
    steps: [
      step(
        {
          el: 'Μαλάκωσε το ψιλοκομμένο κρεμμύδι και την πιπεριά στο λάδι.',
          en: 'Soften the chopped onion and pepper in the oil.',
          ru: 'Потуши измельчённые лук и перец в масле.',
        },
        {
          minutes: 7,
          a: {
            el: 'Λιώσε το σκόρδο και ξέπλυνε τα φασόλια.',
            en: 'Crush the garlic and rinse the beans.',
            ru: 'Раздави чеснок и промой фасоль.',
          },
        },
      ),
      step(
        {
          el: 'Δυνάμωσε τη φωτιά και ρόδισε τον κιμά.',
          en: 'Turn up the heat and brown the beef.',
          ru: 'Прибавь огонь и обжарь фарш.',
        },
        { minutes: 7 },
      ),
      step(
        {
          el: 'Βάλε το σκόρδο, το κύμινο, την πάπρικα, το τσίλι και τον πελτέ και ανακάτευε μέχρι να μυρίσουν.',
          en: 'Add the garlic, cumin, paprika, chilli and tomato paste, and stir until fragrant.',
          ru: 'Добавь чеснок, кумин, паприку, чили и томатную пасту и мешай до появления аромата.',
        },
        { minutes: 1 },
      ),
      step(
        {
          el: 'Βάλε την ντομάτα και αλάτι, μισοσκέπασε και σιγόβρασε.',
          en: 'Add the tomatoes and salt, half cover and simmer.',
          ru: 'Добавь помидоры и соль, неплотно накрой и туши.',
        },
        { minutes: 25, b: { el: 'Βράσε το ρύζι.', en: 'Cook the rice.', ru: 'Отвари рис.' } },
      ),
      step(
        {
          el: 'Βάλε τα φασόλια και σιγόβρασε μέχρι να δέσει η σάλτσα.',
          en: 'Add the beans and simmer until the sauce is thick.',
          ru: 'Добавь фасоль и туши, пока соус не загустеет.',
        },
        { minutes: 10 },
      ),
      step({
        el: 'Σέρβιρέ το με το ρύζι και ξινή κρέμα.',
        en: 'Serve with the rice and sour cream.',
        ru: 'Подавай с рисом и сметаной.',
      }),
    ],
  },
  {
    id: 'chicken-tacos',
    cuisine: 'other',
    name: { el: 'Τάκος με κοτόπουλο', en: 'Chicken tacos', ru: 'Тако с курицей' },
    image: 'dishes/chicken-tacos.svg',
    minutes: 35,
    note: { el: 'τρώγονται με τα χέρια', en: 'eaten with your hands', ru: 'едят руками' },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.bonelessChicken, 150, 'gram'),
      toBuy(INGREDIENTS.tortillas, 3),
      toBuy(INGREDIENTS.avocado, 0.5),
      toBuy(INGREDIENTS.freshTomatoes, 1),
      toBuy(INGREDIENTS.onion, 0.25),
      toBuy(INGREDIENTS.lime, 0.5),
      toBuy(INGREDIENTS.coriander, 0.25),
      toBuy(INGREDIENTS.sourCream, 30, 'gram'),
      atHome(INGREDIENTS.oliveOil, 1, 'tablespoon'),
      atHome(INGREDIENTS.cumin, 0.5, 'teaspoon'),
      atHome(INGREDIENTS.paprika, 0.5, 'teaspoon'),
      atHome(INGREDIENTS.chiliFlakes, 0.25, 'teaspoon'),
    ],
    steps: [
      step({
        el: 'Ανακάτεψε το κοτόπουλο με το λάδι, το κύμινο, την πάπρικα, το τσίλι και αλάτι.',
        en: 'Mix the chicken with the oil, cumin, paprika, chilli and salt.',
        ru: 'Смешай курицу с маслом, кумином, паприкой, чили и солью.',
      }),
      step(
        {
          el: 'Ψήσε το σε καυτό τηγάνι μέχρι να ροδίσει και να μην είναι πουθενά ροζ. Γύρνα το στη μέση.',
          en: 'Fry it in a hot pan until browned and no longer pink anywhere. Turn it halfway.',
          ru: 'Жарь на горячей сковороде до румяности, пока внутри не останется розового. В середине переверни.',
        },
        {
          minutes: 12,
          b: {
            el: 'Κόψε την ντομάτα και το κρεμμύδι σε μικρούς κύβους. Ανακάτεψέ τα με κόλιανδρο, το μισό λάιμ και αλάτι.',
            en: 'Dice the tomato and onion. Mix with coriander, half of the lime juice and salt.',
            ru: 'Нарежь помидор и лук мелкими кубиками. Смешай с кинзой, половиной сока лайма и солью.',
          },
        },
      ),
      step(
        {
          el: 'Άφησε το κοτόπουλο να ξεκουραστεί και κόψε το σε λωρίδες.',
          en: 'Let the chicken rest, then slice it.',
          ru: 'Дай курице отдохнуть и нарежь её полосками.',
        },
        {
          minutes: 5,
          a: {
            el: 'Λιώσε το αβοκάντο με το υπόλοιπο λάιμ και αλάτι.',
            en: 'Mash the avocado with the rest of the lime juice and salt.',
            ru: 'Разомни авокадо с оставшимся соком лайма и солью.',
          },
        },
      ),
      step({
        el: 'Ζέστανε τις τορτίγιες σε στεγνό τηγάνι, μισό λεπτό από κάθε πλευρά.',
        en: 'Warm the tortillas in a dry pan, half a minute on each side.',
        ru: 'Прогрей тортильи на сухой сковороде, по полминуты с каждой стороны.',
      }),
      step({
        el: 'Γέμισέ τες με αβοκάντο, κοτόπουλο, ντομάτα και ξινή κρέμα.',
        en: 'Fill them with avocado, chicken, tomato and sour cream.',
        ru: 'Начини их авокадо, курицей, помидорами и сметаной.',
      }),
    ],
  },
  {
    id: 'pad-thai',
    cuisine: 'other',
    name: { el: 'Παντ Τάι με γαρίδες', en: 'Pad thai with shrimp', ru: 'Пад тай с креветками' },
    image: 'dishes/pad-thai.svg',
    minutes: 35,
    note: {
      el: 'το πολύ για δύο κάθε φορά',
      en: 'two portions at a time',
      ru: 'не больше двух порций за раз',
    },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.riceNoodles, 90, 'gram'),
      toBuy(INGREDIENTS.shrimp, 100, 'gram'),
      toBuy(INGREDIENTS.eggs, 1),
      toBuy(INGREDIENTS.beanSprouts, 50, 'gram'),
      toBuy(INGREDIENTS.springOnions, 1),
      toBuy(INGREDIENTS.peanuts, 15, 'gram'),
      toBuy(INGREDIENTS.lime, 0.5),
      toBuy(INGREDIENTS.tamarind, 1, 'tablespoon'),
      toBuy(INGREDIENTS.fishSauce, 1, 'tablespoon'),
      atHome(INGREDIENTS.vegetableOil, 1.5, 'tablespoon'),
      atHome(INGREDIENTS.sugar, 1, 'tablespoon'),
      atHome(INGREDIENTS.garlic, 1, 'clove'),
      atHome(INGREDIENTS.chiliFlakes, 0.25, 'teaspoon'),
    ],
    steps: [
      step(
        {
          el: 'Μούλιασε τα νουντλς σε ζεστό νερό μέχρι να λυγίζουν, αλλά να είναι ακόμα σφιχτά. Στράγγισέ τα.',
          en: 'Soak the noodles in hot water until they bend but are still firm. Drain them.',
          ru: 'Замочи лапшу в горячей воде, пока она не станет гибкой, но ещё упругой. Откинь.',
        },
        {
          minutes: 15,
          a: {
            el: 'Κόψε τα κρεμμυδάκια, το σκόρδο και τα φιστίκια.',
            en: 'Chop the spring onions, garlic and peanuts.',
            ru: 'Нарежь зелёный лук, чеснок и арахис.',
          },
        },
      ),
      step({
        el: 'Ανακάτεψε τον ταμάρινδο, τη σάλτσα ψαριού και τη ζάχαρη μέχρι να λιώσει η ζάχαρη.',
        en: 'Stir the tamarind, fish sauce and sugar until the sugar dissolves.',
        ru: 'Размешай тамаринд, рыбный соус и сахар до растворения сахара.',
      }),
      step(
        {
          el: 'Τηγάνισε τις γαρίδες στο μισό λάδι σε δυνατή φωτιά μέχρι να γίνουν ροζ. Βγάλε τες.',
          en: 'Fry the shrimp in half of the oil over high heat until pink. Take them out.',
          ru: 'Обжарь креветки в половине масла на сильном огне, пока не порозовеют. Вынь их.',
        },
        { minutes: 3 },
      ),
      step(
        {
          el: 'Βάλε το υπόλοιπο λάδι, το σκόρδο, τα νουντλς και τη σάλτσα. Ανακάτευε μέχρι τα νουντλς να την πιουν. Αν μείνουν σκληρά, βάλε λίγο νερό.',
          en: 'Add the rest of the oil, the garlic, noodles and sauce. Toss until the noodles absorb it. If they are still hard, add a splash of water.',
          ru: 'Добавь оставшееся масло, чеснок, лапшу и соус. Мешай, пока лапша его не впитает. Если она ещё жёсткая, влей немного воды.',
        },
        { minutes: 3 },
      ),
      step(
        {
          el: 'Κάνε τα νουντλς στην άκρη, σπάσε το αυγό στο τηγάνι και ανακάτεψέ το μέχρι να πήξει.',
          en: 'Push the noodles aside, crack the egg into the pan and scramble it until set.',
          ru: 'Сдвинь лапшу в сторону, разбей яйцо на сковороду и мешай, пока не схватится.',
        },
        { minutes: 1 },
      ),
      step(
        {
          el: 'Βάλε τις γαρίδες, τις φύτρες και τα κρεμμυδάκια και ανακάτευε μέχρι να ζεσταθούν καλά.',
          en: 'Add the shrimp, bean sprouts and spring onions, and toss until hot through.',
          ru: 'Добавь креветки, ростки и зелёный лук и мешай, пока всё хорошо не прогреется.',
        },
        { minutes: 2 },
      ),
      step({
        el: 'Σέρβιρέ το με τα φιστίκια, το τσίλι και λάιμ.',
        en: 'Serve with the peanuts, chilli and lime.',
        ru: 'Подавай с арахисом, чили и лаймом.',
      }),
    ],
  },
  {
    id: 'burgers',
    cuisine: 'other',
    name: { el: 'Μπέργκερ με πατάτες', en: 'Burgers with fries', ru: 'Бургеры с картофелем' },
    image: 'dishes/burgers.svg',
    minutes: 55,
    note: { el: 'πατάτες στον φούρνο', en: 'fries from the oven', ru: 'картофель из духовки' },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.groundBeef, 150, 'gram'),
      toBuy(INGREDIENTS.burgerBuns, 1),
      toBuy(INGREDIENTS.potatoes, 200, 'gram'),
      toBuy(INGREDIENTS.cheddar, 25, 'gram'),
      toBuy(INGREDIENTS.freshTomatoes, 0.5),
      toBuy(INGREDIENTS.lettuce, 0.25),
      toBuy(INGREDIENTS.onion, 0.25),
      toBuy(INGREDIENTS.pickles, 1),
      atHome(INGREDIENTS.vegetableOil, 1.5, 'tablespoon'),
      atHome(INGREDIENTS.mayonnaise, 1, 'tablespoon'),
      atHome(INGREDIENTS.mustard, 1, 'teaspoon'),
    ],
    steps: [
      step(
        {
          el: 'Κόψε τις πατάτες σε μπαστουνάκια, ξέπλυνέ τες και στέγνωσέ τες καλά.',
          en: 'Cut the potatoes into sticks, rinse and dry them well.',
          ru: 'Нарежь картофель брусочками, промой и хорошо обсуши.',
        },
        {
          b: {
            el: 'Άναψε τον φούρνο στους 220°.',
            en: 'Heat the oven to 220°.',
            ru: 'Разогрей духовку до 220°.',
          },
        },
      ),
      step(
        {
          el: 'Ανακάτεψε τις πατάτες με τα δύο τρίτα του λαδιού και άπλωσέ τες σε ταψί. Ψήσε στους 220° και γύρνα τες στη μέση.',
          en: 'Toss the potatoes with two thirds of the oil and spread them on a tray. Bake at 220° and turn them halfway.',
          ru: 'Смешай картофель с двумя третями масла и разложи на противне. Запекай при 220°, в середине переверни.',
        },
        {
          minutes: 35,
          a: {
            el: 'Κόψε την ντομάτα, το κρεμμύδι και τα αγγουράκια σε φέτες και πλύνε το μαρούλι.',
            en: 'Slice the tomato, onion and pickles, and wash the lettuce.',
            ru: 'Нарежь помидор, лук и огурцы и вымой салат.',
          },
        },
      ),
      step({
        el: 'Πλάσε ένα μπιφτέκι για κάθε άτομο, λίγο πιο φαρδύ από το ψωμάκι, χωρίς να ζυμώσεις τον κιμά. Αλάτισέ το λίγο πριν το ψήσεις.',
        en: 'Shape one patty for each person, a little wider than the bun, without kneading the meat. Salt it just before frying.',
        ru: 'Слепи по одной котлете на человека, чуть шире булочки, не вымешивая фарш. Посоли прямо перед жаркой.',
      }),
      step(
        {
          el: 'Ψήσε τα μπιφτέκια στο υπόλοιπο λάδι σε δυνατή φωτιά, μέχρι να μην είναι ροζ στη μέση. Γύρνα τα μία φορά και βάλε το τυρί στο τέλος.',
          en: 'Fry the patties in the rest of the oil over high heat until no longer pink in the middle. Turn once and add the cheese at the end.',
          ru: 'Жарь котлеты в оставшемся масле на сильном огне, пока внутри не останется розового. Переверни один раз и в конце положи сыр.',
        },
        {
          minutes: 9,
          b: {
            el: 'Ζέστανε τα ψωμάκια στον φούρνο και άλειψέ τα με μαγιονέζα και μουστάρδα.',
            en: 'Warm the buns in the oven and spread them with mayonnaise and mustard.',
            ru: 'Прогрей булочки в духовке и смажь майонезом и горчицей.',
          },
        },
      ),
      step({
        el: 'Στήσε τα μπέργκερ και αλάτισε τις πατάτες.',
        en: 'Build the burgers and salt the fries.',
        ru: 'Собери бургеры и посоли картофель.',
      }),
    ],
  },
  {
    id: 'pancakes',
    cuisine: 'other',
    name: { el: 'Αφράτα πάνκεϊκ', en: 'Fluffy pancakes', ru: 'Пышные панкейки' },
    image: 'dishes/pancakes.svg',
    minutes: 25,
    note: { el: 'για πρωινό', en: 'for breakfast', ru: 'на завтрак' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.milk, 80, 'milliliter'),
      toBuy(INGREDIENTS.eggs, 0.5),
      toBuy(INGREDIENTS.butter, 15, 'gram'),
      toBuy(INGREDIENTS.bananas, 0.5),
      atHome(INGREDIENTS.flour, 65, 'gram'),
      atHome(INGREDIENTS.honey, 1, 'tablespoon'),
      atHome(INGREDIENTS.sugar, 0.5, 'tablespoon'),
      atHome(INGREDIENTS.bakingPowder, 1, 'teaspoon'),
    ],
    steps: [
      step(
        {
          el: 'Ανακάτεψε το αλεύρι, το μπέικιν πάουντερ, τη ζάχαρη και λίγο αλάτι.',
          en: 'Mix the flour, baking powder, sugar and a little salt.',
          ru: 'Смешай муку, разрыхлитель, сахар и щепотку соли.',
        },
        {
          a: {
            el: 'Λιώσε το μισό βούτυρο.',
            en: 'Melt half of the butter.',
            ru: 'Растопи половину масла.',
          },
        },
      ),
      step({
        el: 'Χτύπα το γάλα με το αυγό και το λιωμένο βούτυρο. Ρίξε τα στο αλεύρι και ανακάτεψε λίγο. Λίγοι σβόλοι δεν πειράζουν.',
        en: 'Whisk the milk with the egg and the melted butter. Pour into the flour and stir briefly. A few lumps are fine.',
        ru: 'Взбей молоко с яйцом и растопленным маслом. Влей в муку и немного перемешай. Небольшие комочки не страшны.',
      }),
      step(
        {
          el: 'Άφησε τον χυλό να ξεκουραστεί.',
          en: 'Let the batter rest.',
          ru: 'Дай тесту отдохнуть.',
        },
        {
          minutes: 5,
          b: {
            el: 'Κόψε τις μπανάνες σε φέτες.',
            en: 'Slice the bananas.',
            ru: 'Нарежь бананы кружочками.',
          },
        },
      ),
      step({
        el: 'Λιώσε λίγο βούτυρο σε μέτρια φωτιά και ρίξε μικρές κουταλιές χυλό. Όταν βγουν φουσκάλες, γύρνα τα και ψήσε ακόμα ένα λεπτό.',
        en: 'Melt a little butter over medium heat and add small ladles of batter. When bubbles appear, flip them and cook one more minute.',
        ru: 'Растопи немного масла на среднем огне и наливай тесто маленьким половником. Когда появятся пузырьки, переверни и жарь ещё минуту.',
      }),
      step({
        el: 'Σέρβιρέ τα με μπανάνα και μέλι.',
        en: 'Serve with banana and honey.',
        ru: 'Подавай с бананом и мёдом.',
      }),
    ],
  },
  {
    id: 'tuna-pasta',
    cuisine: 'other',
    name: { el: 'Μακαρόνια με τόνο', en: 'Tuna pasta', ru: 'Паста с тунцом' },
    image: 'dishes/tuna-pasta.svg',
    minutes: 25,
    note: { el: 'από το ντουλάπι', en: 'from the cupboard', ru: 'из запасов' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.spaghetti, 100, 'gram'),
      toBuy(INGREDIENTS.cannedTuna, 80, 'gram'),
      toBuy(INGREDIENTS.tomatoes, 150, 'gram'),
      toBuy(INGREDIENTS.onion, 0.25),
      toBuy(INGREDIENTS.parsley, 0.25),
      toBuy(INGREDIENTS.olives, 6),
      toBuy(INGREDIENTS.capers, 1, 'teaspoon'),
      atHome(INGREDIENTS.oliveOil, 1.5, 'tablespoon'),
      atHome(INGREDIENTS.garlic, 1, 'clove'),
      atHome(INGREDIENTS.chiliFlakes, 0.25, 'teaspoon'),
    ],
    steps: [
      step(
        {
          el: 'Μαλάκωσε το ψιλοκομμένο κρεμμύδι στο λάδι.',
          en: 'Soften the chopped onion in the oil.',
          ru: 'Потуши измельчённый лук в масле.',
        },
        {
          minutes: 5,
          b: {
            el: 'Βάλε μια μεγάλη κατσαρόλα αλατισμένο νερό να βράσει.',
            en: 'Bring a large pot of salted water to the boil.',
            ru: 'Поставь кипятиться большую кастрюлю подсоленной воды.',
          },
        },
      ),
      step({
        el: 'Βάλε το σκόρδο και το τσίλι και μετά την ντομάτα, τις ελιές και την κάπαρη. Σιγόβρασε.',
        en: 'Add the garlic and chilli, then the tomatoes, olives and capers. Simmer.',
        ru: 'Добавь чеснок и чили, затем помидоры, оливки и каперсы. Туши.',
      }),
      step(
        {
          el: 'Βράσε τα μακαρόνια ένα λεπτό λιγότερο από όσο γράφει το πακέτο. Κράτα ένα φλιτζάνι από το νερό.',
          en: 'Cook the pasta for one minute less than the packet says. Keep a cup of the water.',
          ru: 'Вари пасту на минуту меньше, чем указано на упаковке. Сохрани чашку воды.',
        },
        {
          minutes: 9,
          a: {
            el: 'Στράγγισε τον τόνο και ψιλόκοψε τον μαϊντανό.',
            en: 'Drain the tuna and chop the parsley.',
            ru: 'Слей жидкость из тунца и измельчи петрушку.',
          },
        },
      ),
      step(
        {
          el: 'Ανακάτεψε τα μακαρόνια με τη σάλτσα, τον τόνο και λίγο από το νερό.',
          en: 'Toss the pasta with the sauce, the tuna and a little of the water.',
          ru: 'Смешай пасту с соусом, тунцом и небольшим количеством воды.',
        },
        { minutes: 1 },
      ),
      step({
        el: 'Βάλε τον μαϊντανό και πιπέρι.',
        en: 'Add the parsley and pepper.',
        ru: 'Добавь петрушку и перец.',
      }),
    ],
  },
  {
    id: 'banana-bread',
    cuisine: 'other',
    name: { el: 'Κέικ μπανάνας', en: 'Banana bread', ru: 'Банановый хлеб' },
    image: 'dishes/banana-bread.svg',
    minutes: 85,
    note: { el: 'ένα κέικ για οκτώ', en: 'one loaf for eight', ru: 'один кекс на восьмерых' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.bananas, 0.5),
      toBuy(INGREDIENTS.eggs, 0.25),
      toBuy(INGREDIENTS.butter, 15, 'gram'),
      toBuy(INGREDIENTS.walnuts, 10, 'gram'),
      atHome(INGREDIENTS.flour, 35, 'gram'),
      atHome(INGREDIENTS.sugar, 15, 'gram'),
      atHome(INGREDIENTS.bakingPowder, 0.25, 'teaspoon'),
    ],
    steps: [
      step(
        {
          el: 'Λιώσε ώριμες μπανάνες με ένα πιρούνι.',
          en: 'Mash ripe bananas with a fork.',
          ru: 'Разомни спелые бананы вилкой.',
        },
        {
          b: {
            el: 'Άναψε τον φούρνο στους 175°, λιώσε το βούτυρο και στρώσε μια μακρόστενη φόρμα με λαδόκολλα.',
            en: 'Heat the oven to 175°, melt the butter and line a loaf tin with baking paper.',
            ru: 'Разогрей духовку до 175°, растопи масло и выстели прямоугольную форму бумагой для выпечки.',
          },
        },
      ),
      step(
        {
          el: 'Ανακάτεψε τις μπανάνες με το βούτυρο, τη ζάχαρη και τα αυγά.',
          en: 'Mix the bananas with the butter, sugar and eggs.',
          ru: 'Смешай бананы с маслом, сахаром и яйцами.',
        },
        {
          a: { el: 'Χοντροκόψε τα καρύδια.', en: 'Chop the walnuts.', ru: 'Поруби грецкие орехи.' },
        },
      ),
      step({
        el: 'Βάλε το αλεύρι, το μπέικιν πάουντερ και λίγο αλάτι. Σταμάτα μόλις ενωθούν και ρίξε τα καρύδια.',
        en: 'Add the flour, baking powder and a little salt. Stop as soon as it comes together and fold in the walnuts.',
        ru: 'Добавь муку, разрыхлитель и щепотку соли. Перемешай только до однородности и всыпь орехи.',
      }),
      step(
        {
          el: 'Ψήσε στους 175° μέχρι ένα ξυλάκι στη μέση να βγαίνει καθαρό.',
          en: 'Bake at 175° until a skewer in the middle comes out clean.',
          ru: 'Выпекай при 175°, пока шпажка из середины не выйдет сухой.',
        },
        { minutes: 60 },
      ),
      step(
        {
          el: 'Άφησέ το να κρυώσει λίγο πριν το κόψεις.',
          en: 'Let it cool a little before slicing.',
          ru: 'Дай немного остыть, прежде чем резать.',
        },
        { minutes: 10 },
      ),
    ],
  },
];
