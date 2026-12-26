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
];
