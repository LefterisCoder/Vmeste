import { INGREDIENTS } from '../ingredients';
import type { RecipeDetails } from '../recipe';
import { atHome, step, toBuy } from '../recipe-parts';

/** Dishes from everywhere else. */
export const OTHER_RECIPES: readonly RecipeDetails[] = [
  {
    id: 'lemon-pasta',
    cuisine: 'other',
    name: { el: 'Μακαρόνια με λεμόνι', en: 'Lemon pasta', ru: 'Паста с лимоном' },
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
          el: 'Βράσε το σπαγγέτι σε αλατισμένο νερό μέχρι να είναι αλ ντέντε. Στο μεταξύ, τρίψε το ξύσμα του λεμονιού και μετά στύψε το.',
          en: 'Cook the spaghetti in salted boiling water until it is just firm. Meanwhile, grate the lemon zest, then squeeze the juice.',
          ru: 'Отвари спагетти в подсоленной воде до состояния аль денте. Тем временем натри цедру лимона, затем выжми сок.',
        },
        { minutes: 9 },
      ),
      step({
        el: 'Κράτησε ένα φλιτζάνι από το νερό και στράγγισε το σπαγγέτι.',
        en: 'Keep a cup of the cooking water, then drain the spaghetti.',
        ru: 'Отлей чашку воды от варки и слей спагетти.',
      }),
      step(
        {
          el: 'Τρίψε την παρμεζάνα και ψιλόκοψε τον μαϊντανό. Λιώσε το βούτυρο με το ξύσμα σε χαμηλή φωτιά.',
          en: 'Grate the parmesan and chop the parsley. Melt the butter with the lemon zest over a low heat.',
          ru: 'Натри пармезан и измельчи петрушку. Растопи масло с цедрой на слабом огне.',
        },
        { minutes: 2 },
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
      step({
        el: 'Βάλε νερό να βράσει με λίγο αλάτι, γιατί το τυρί είναι αλμυρό. Τρίψε το τυρί. Χτύπα τα αυγά με το τυρί και πολύ πιπέρι.',
        en: 'Boil water with only a little salt, because the cheese is salty. Grate the cheese. Beat the eggs with the cheese and plenty of pepper.',
        ru: 'Вскипяти воду и лишь немного посоли, потому что сыр солёный. Натри сыр. Взбей яйца с сыром и щедро поперчи.',
      }),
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
        { minutes: 9 },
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
          el: 'Ψιλόκοψε το σκόρδο και τον μαϊντανό. Κόψε το κρεμμύδι και την πιπεριά σε λεπτές φέτες και μαλάκωσέ τα στο ελαιόλαδο.',
          en: 'Chop the garlic and parsley. Slice the onion and pepper thinly and soften them in the olive oil.',
          ru: 'Измельчи чеснок и петрушку. Тонко нарежь лук и перец и потуши в оливковом масле до мягкости.',
        },
        { minutes: 10 },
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
          el: 'Ρίξε τις ντομάτες και αλάτι και σιγόβρασε μέχρι να δέσει η σάλτσα. Στο μεταξύ, ζέστανε ψωμί ή πίτες.',
          en: 'Add the tomatoes and salt, and simmer until thick. Meanwhile, warm some bread or pitas.',
          ru: 'Добавь помидоры и соль и туши, пока соус не загустеет. Тем временем подогрей хлеб или питы.',
        },
        { minutes: 10 },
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
          el: 'Ζέστανε τον ζωμό και ψιλόκοψε το κρεμμύδι. Κόψε τα μανιτάρια σε φέτες και τηγάνισέ τα στο ελαιόλαδο σε δυνατή φωτιά μέχρι να ροδίσουν. Αλάτισέ τα και βγάλ’ τα.',
          en: 'Heat the stock and finely chop the onion. Slice the mushrooms and fry in the olive oil over high heat until brown. Salt them and lift them out.',
          ru: 'Подогрей бульон и мелко нарежь лук. Нарежь грибы и обжарь в оливковом масле на сильном огне до румяности. Посоли и вынь.',
        },
        { minutes: 8 },
      ),
      step(
        {
          el: 'Τρίψε την παρμεζάνα. Μαλάκωσε το κρεμμύδι στο μισό βούτυρο, χωρίς να πάρει χρώμα.',
          en: 'Grate the parmesan. Soften the onion in half of the butter without browning it.',
          ru: 'Натри пармезан. Потуши лук в половине сливочного масла, не давая подрумяниться.',
        },
        { minutes: 5 },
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
          el: 'Τρίψε το τζίντζερ και το σκόρδο. Μετά κόψε το κοτόπουλο σε κομμάτια. Ψιλόκοψε το κρεμμύδι και τσιγάρισέ το στο λάδι μέχρι να πάρει χρυσό χρώμα.',
          en: 'Grate the ginger and garlic. Then cut the chicken into pieces. Fry the chopped onion in the oil until golden.',
          ru: 'Натри имбирь и чеснок. Затем нарежь курицу кусочками. Обжарь измельчённый лук в масле до золотистого цвета.',
        },
        { minutes: 8 },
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
        { minutes: 4 },
      ),
      step(
        {
          el: 'Ρίξε τις ντομάτες και το γάλα καρύδας. Σιγόβρασε μέχρι να ψηθεί καλά το κοτόπουλο και να δέσει η σάλτσα. Στο μεταξύ, ξέπλυνε το ρύζι και βάλ’ το να βράσει.',
          en: 'Add the tomatoes and coconut milk. Simmer until the chicken is cooked through and the sauce is thick. Meanwhile, rinse the rice and put it on to boil.',
          ru: 'Добавь помидоры и кокосовое молоко. Туши, пока курица полностью не приготовится, а соус не загустеет. Тем временем промой рис и поставь вариться.',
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
          el: 'Ξέπλυνε το ρύζι, βράσε το και στράγγισέ το καλά. Στο μεταξύ, κόψε το καρότο σε μικρά κυβάκια, τα κρεμμυδάκια σε ροδέλες και ψιλόκοψε το σκόρδο.',
          en: 'Rinse the rice, boil it and drain it well. Meanwhile, dice the carrot small, slice the spring onions and chop the garlic.',
          ru: 'Промой рис, отвари и хорошо откинь. Тем временем мелко нарежь морковь кубиками, зелёный лук колечками и измельчи чеснок.',
        },
        { minutes: 12 },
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
        { minutes: 4 },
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
          el: 'Ψήσε τις πατάτες στους 200°. Στο μεταξύ, κόψε το μπρόκολο σε μπουκετάκια, το λεμόνι σε φέτες και ψιλόκοψε τον άνηθο.',
          en: 'Roast the potatoes at 200°. Meanwhile, cut the broccoli into florets, slice the lemon and chop the dill.',
          ru: 'Запекай картофель при 200°. Тем временем раздели брокколи на соцветия, нарежь лимон кружками и измельчи укроп.',
        },
        { minutes: 25 },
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
        { minutes: 13 },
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
          el: 'Βάλε την ντομάτα, τον πελτέ, αλάτι και πιπέρι και σιγόβρασε. Στο μεταξύ, τρίψε την παρμεζάνα και κόψε τη μοτσαρέλα.',
          en: 'Add the tomatoes, tomato paste, salt and pepper, and simmer. Meanwhile, grate the parmesan and slice the mozzarella.',
          ru: 'Добавь помидоры, томатную пасту, соль и перец и туши. Тем временем натри пармезан и нарежь моцареллу.',
        },
        { minutes: 30 },
      ),
      step(
        {
          el: 'Άναψε τον φούρνο στους 190°. Λιώσε το βούτυρο, ανακάτεψε το αλεύρι και ρίξε το γάλα λίγο λίγο. Ανακάτευε μέχρι να πήξει η μπεσαμέλ.',
          en: 'Heat the oven to 190°. Melt the butter, stir in the flour and add the milk bit by bit. Stir until the white sauce thickens.',
          ru: 'Разогрей духовку до 190°. Растопи сливочное масло, вмешай муку и понемногу влей молоко. Мешай, пока соус бешамель не загустеет.',
        },
        { minutes: 8 },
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
          el: 'Λιώσε το σκόρδο και ξέπλυνε τα φασόλια. Μαλάκωσε το ψιλοκομμένο κρεμμύδι και την πιπεριά στο λάδι.',
          en: 'Crush the garlic and rinse the beans. Soften the chopped onion and pepper in the oil.',
          ru: 'Раздави чеснок и промой фасоль. Потуши измельчённые лук и перец в масле.',
        },
        { minutes: 7 },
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
          el: 'Βάλε την ντομάτα και αλάτι, μισοσκέπασε και σιγόβρασε. Στο μεταξύ, βράσε το ρύζι.',
          en: 'Add the tomatoes and salt, half cover and simmer. Meanwhile, cook the rice.',
          ru: 'Добавь помидоры и соль, неплотно накрой и туши. Тем временем отвари рис.',
        },
        { minutes: 25 },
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
        el: 'Κόψε την ντομάτα και το κρεμμύδι σε μικρούς κύβους. Ανακάτεψέ τα με κόλιανδρο, το μισό λάιμ και αλάτι. Ανακάτεψε το κοτόπουλο με το λάδι, το κύμινο, την πάπρικα, το τσίλι και αλάτι.',
        en: 'Dice the tomato and onion. Mix with coriander, half of the lime juice and salt. Mix the chicken with the oil, cumin, paprika, chilli and salt.',
        ru: 'Нарежь помидор и лук мелкими кубиками. Смешай с кинзой, половиной сока лайма и солью. Смешай курицу с маслом, кумином, паприкой, чили и солью.',
      }),
      step(
        {
          el: 'Ψήσε το σε καυτό τηγάνι μέχρι να ροδίσει και να μην είναι πουθενά ροζ. Γύρνα το στη μέση.',
          en: 'Fry it in a hot pan until browned and no longer pink anywhere. Turn it halfway.',
          ru: 'Жарь на горячей сковороде до румяности, пока внутри не останется розового. В середине переверни.',
        },
        { minutes: 12 },
      ),
      step(
        {
          el: 'Άφησε το κοτόπουλο να ξεκουραστεί και κόψε το σε λωρίδες. Στο μεταξύ, λιώσε το αβοκάντο με το υπόλοιπο λάιμ και αλάτι.',
          en: 'Let the chicken rest, then slice it. Meanwhile, mash the avocado with the rest of the lime juice and salt.',
          ru: 'Дай курице отдохнуть и нарежь её полосками. Тем временем разомни авокадо с оставшимся соком лайма и солью.',
        },
        { minutes: 5 },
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
          el: 'Μούλιασε τα νουντλς σε ζεστό νερό μέχρι να λυγίζουν, αλλά να είναι ακόμα σφιχτά. Στράγγισέ τα. Στο μεταξύ, κόψε τα κρεμμυδάκια, το σκόρδο και τα φιστίκια.',
          en: 'Soak the noodles in hot water until they bend but are still firm. Drain them. Meanwhile, chop the spring onions, garlic and peanuts.',
          ru: 'Замочи лапшу в горячей воде, пока она не станет гибкой, но ещё упругой. Откинь. Тем временем нарежь зелёный лук, чеснок и арахис.',
        },
        { minutes: 15 },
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
      step({
        el: 'Κόψε τις πατάτες σε μπαστουνάκια, ξέπλυνέ τες και στέγνωσέ τες καλά. Άναψε τον φούρνο στους 220°.',
        en: 'Cut the potatoes into sticks, rinse and dry them well. Heat the oven to 220°.',
        ru: 'Нарежь картофель брусочками, промой и хорошо обсуши. Разогрей духовку до 220°.',
      }),
      step(
        {
          el: 'Ανακάτεψε τις πατάτες με τα δύο τρίτα του λαδιού και άπλωσέ τες σε ταψί. Ψήσε στους 220° και γύρνα τες στη μέση. Στο μεταξύ, κόψε την ντομάτα, το κρεμμύδι και τα αγγουράκια σε φέτες και πλύνε το μαρούλι.',
          en: 'Toss the potatoes with two thirds of the oil and spread them on a tray. Bake at 220° and turn them halfway. Meanwhile, slice the tomato, onion and pickles, and wash the lettuce.',
          ru: 'Смешай картофель с двумя третями масла и разложи на противне. Запекай при 220°, в середине переверни. Тем временем нарежь помидор, лук и огурцы и вымой салат.',
        },
        { minutes: 35 },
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
        { minutes: 9 },
      ),
      step({
        el: 'Ζέστανε τα ψωμάκια στον φούρνο και άλειψέ τα με μαγιονέζα και μουστάρδα. Στήσε τα μπέργκερ και αλάτισε τις πατάτες.',
        en: 'Warm the buns in the oven and spread them with mayonnaise and mustard. Build the burgers and salt the fries.',
        ru: 'Прогрей булочки в духовке и смажь майонезом и горчицей. Собери бургеры и посоли картофель.',
      }),
    ],
  },
  {
    id: 'pancakes',
    cuisine: 'other',
    name: { el: 'Αφράτα πάνκεϊκ', en: 'Fluffy pancakes', ru: 'Пышные панкейки' },
    minutes: 25,
    note: { el: 'για πρωινό', en: 'for breakfast', ru: 'на завтрак' },
    meat: false,
    sweet: true,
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
      step({
        el: 'Ανακάτεψε το αλεύρι, το μπέικιν πάουντερ, τη ζάχαρη και λίγο αλάτι. Λιώσε το μισό βούτυρο.',
        en: 'Mix the flour, baking powder, sugar and a little salt. Melt half of the butter.',
        ru: 'Смешай муку, разрыхлитель, сахар и щепотку соли. Растопи половину масла.',
      }),
      step({
        el: 'Χτύπα το γάλα με το αυγό και το λιωμένο βούτυρο. Ρίξε τα στο αλεύρι και ανακάτεψε λίγο. Λίγοι σβόλοι δεν πειράζουν.',
        en: 'Whisk the milk with the egg and the melted butter. Pour into the flour and stir briefly. A few lumps are fine.',
        ru: 'Взбей молоко с яйцом и растопленным маслом. Влей в муку и немного перемешай. Небольшие комочки не страшны.',
      }),
      step(
        {
          el: 'Άφησε τον χυλό να ξεκουραστεί. Στο μεταξύ, κόψε τις μπανάνες σε φέτες.',
          en: 'Let the batter rest. Meanwhile, slice the bananas.',
          ru: 'Дай тесту отдохнуть. Тем временем нарежь бананы кружочками.',
        },
        { minutes: 5 },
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
          el: 'Βάλε μια μεγάλη κατσαρόλα αλατισμένο νερό να βράσει. Μαλάκωσε το ψιλοκομμένο κρεμμύδι στο λάδι.',
          en: 'Bring a large pot of salted water to the boil. Soften the chopped onion in the oil.',
          ru: 'Поставь кипятиться большую кастрюлю подсоленной воды. Потуши измельчённый лук в масле.',
        },
        { minutes: 5 },
      ),
      step({
        el: 'Βάλε το σκόρδο και το τσίλι και μετά την ντομάτα, τις ελιές και την κάπαρη. Σιγόβρασε.',
        en: 'Add the garlic and chilli, then the tomatoes, olives and capers. Simmer.',
        ru: 'Добавь чеснок и чили, затем помидоры, оливки и каперсы. Туши.',
      }),
      step(
        {
          el: 'Βράσε τα μακαρόνια ένα λεπτό λιγότερο από όσο γράφει το πακέτο. Κράτα ένα φλιτζάνι από το νερό. Στο μεταξύ, στράγγισε τον τόνο και ψιλόκοψε τον μαϊντανό.',
          en: 'Cook the pasta for one minute less than the packet says. Keep a cup of the water. Meanwhile, drain the tuna and chop the parsley.',
          ru: 'Вари пасту на минуту меньше, чем указано на упаковке. Сохрани чашку воды. Тем временем слей жидкость из тунца и измельчи петрушку.',
        },
        { minutes: 9 },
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
    minutes: 85,
    note: { el: 'ένα κέικ για οκτώ', en: 'one loaf for eight', ru: 'один кекс на восьмерых' },
    meat: false,
    sweet: true,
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
      step({
        el: 'Λιώσε ώριμες μπανάνες με ένα πιρούνι. Άναψε τον φούρνο στους 175°, λιώσε το βούτυρο και στρώσε μια μακρόστενη φόρμα με λαδόκολλα.',
        en: 'Mash ripe bananas with a fork. Heat the oven to 175°, melt the butter and line a loaf tin with baking paper.',
        ru: 'Разомни спелые бананы вилкой. Разогрей духовку до 175°, растопи масло и выстели прямоугольную форму бумагой для выпечки.',
      }),
      step({
        el: 'Ανακάτεψε τις μπανάνες με το βούτυρο, τη ζάχαρη και τα αυγά. Χοντροκόψε τα καρύδια.',
        en: 'Mix the bananas with the butter, sugar and eggs. Chop the walnuts.',
        ru: 'Смешай бананы с маслом, сахаром и яйцами. Поруби грецкие орехи.',
      }),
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
  {
    id: 'pizza-margherita',
    cuisine: 'other',
    name: { el: 'Πίτσα μαργαρίτα', en: 'Pizza margherita', ru: 'Пицца «Маргарита»' },
    minutes: 35,
    note: { el: 'με έτοιμη ζύμη', en: 'with ready-made dough', ru: 'из готового теста' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.pizzaDough, 200, 'gram'),
      toBuy(INGREDIENTS.mozzarella, 90, 'gram'),
      toBuy(INGREDIENTS.tomatoPuree, 80, 'gram'),
      toBuy(INGREDIENTS.freshBasil, 0.25),
      atHome(INGREDIENTS.oregano, 0.25, 'teaspoon'),
      atHome(INGREDIENTS.flour, 1, 'tablespoon'),
      atHome(INGREDIENTS.oliveOil, 0.5, 'tablespoon'),
    ],
    steps: [
      step({
        el: 'Βγάλε τη ζύμη από το ψυγείο. Προθέρμανε τον φούρνο στους 250°, ή όσο πιο δυνατά γίνεται, με το ταψί μέσα.',
        en: 'Take the dough out of the fridge. Heat the oven to 250°, or as hot as it goes, with the baking tray inside.',
        ru: 'Достань тесто из холодильника. Разогрей духовку до 250° или до максимума вместе с противнем.',
      }),
      step({
        el: 'Κόψε τη μοτσαρέλα και στράγγισέ τη σε χαρτί. Ανακάτεψε την ντομάτα με τη ρίγανη και αλάτι.',
        en: 'Slice the mozzarella and drain it on paper. Mix the tomato with the oregano and salt.',
        ru: 'Нарежь моцареллу и обсуши на бумаге. Смешай томат с орегано и солью.',
      }),
      step({
        el: 'Άνοιξε τη ζύμη με τα χέρια σε αλευρωμένη λαδόκολλα. Άπλωσε λίγη σάλτσα και άφησε γύρω μια άκρη.',
        en: 'Stretch the dough by hand on floured baking paper. Spread a thin layer of sauce and leave a border.',
        ru: 'Растяни тесто руками на присыпанной мукой бумаге для выпечки. Тонко намажь соус, оставив края.',
      }),
      step(
        {
          el: 'Βάλε τη μοτσαρέλα και γλίστρησε την πίτσα με τη λαδόκολλα στο καυτό ταψί. Ψήσε μέχρι να ροδίσει η άκρη.',
          en: 'Add the mozzarella and slide the pizza on its paper onto the hot tray. Bake until the edge is golden.',
          ru: 'Выложи моцареллу и перенеси пиццу вместе с бумагой на горячий противень. Выпекай до румяных краёв.',
        },
        { minutes: 10 },
      ),
      step({
        el: 'Ρίξε τον βασιλικό και το ελαιόλαδο και σέρβιρε.',
        en: 'Add the basil and olive oil and serve.',
        ru: 'Добавь базилик и оливковое масло и подавай.',
      }),
    ],
  },
  {
    id: 'caesar-salad',
    cuisine: 'other',
    name: {
      el: 'Σαλάτα του Καίσαρα με κοτόπουλο',
      en: 'Chicken Caesar salad',
      ru: 'Салат «Цезарь» с курицей',
    },
    minutes: 35,
    note: { el: 'με τραγανά κρουτόν', en: 'with crisp croutons', ru: 'с хрустящими гренками' },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.chickenBreast, 130, 'gram'),
      toBuy(INGREDIENTS.lettuce, 0.5),
      toBuy(INGREDIENTS.bread, 40, 'gram'),
      toBuy(INGREDIENTS.parmesan, 20, 'gram'),
      toBuy(INGREDIENTS.anchovies, 5, 'gram'),
      toBuy(INGREDIENTS.lemon, 0.25),
      atHome(INGREDIENTS.mayonnaise, 1.5, 'tablespoon'),
      atHome(INGREDIENTS.mustard, 0.25, 'teaspoon'),
      atHome(INGREDIENTS.garlic, 0.5, 'clove'),
      atHome(INGREDIENTS.oliveOil, 1, 'tablespoon'),
    ],
    steps: [
      step(
        {
          el: 'Κόψε το ψωμί σε κύβους, λάδωσέ τους με το μισό ελαιόλαδο και ψήσε τους στους 200° μέχρι να γίνουν τραγανοί.',
          en: 'Cube the bread, toss it with half of the olive oil and bake at 200° until crisp.',
          ru: 'Нарежь хлеб кубиками, смешай с половиной оливкового масла и подсуши при 200° до хруста.',
        },
        { minutes: 10 },
      ),
      step(
        {
          el: 'Αλατοπιπέρωσε το κοτόπουλο και ψήσε το στο υπόλοιπο ελαιόλαδο σε μέτρια φωτιά, γυρίζοντάς το, μέχρι να μην είναι ροζ στη μέση.',
          en: 'Season the chicken and fry it in the rest of the olive oil over medium heat, turning it, until no longer pink inside.',
          ru: 'Посоли и поперчи курицу и жарь в оставшемся масле на среднем огне, переворачивая, пока внутри не останется розового.',
        },
        { minutes: 12 },
      ),
      step({
        el: 'Λιώσε τις αντσούγιες με το σκόρδο. Ανακάτεψέ τες με τη μαγιονέζα, τη μουστάρδα, τον χυμό του λεμονιού και λίγο νερό.',
        en: 'Crush the anchovies with the garlic. Mix with the mayonnaise, mustard, lemon juice and a little water.',
        ru: 'Разотри анчоусы с чесноком. Смешай с майонезом, горчицей, лимонным соком и небольшим количеством воды.',
      }),
      step({
        el: 'Κόψε το μαρούλι και ανακάτεψέ το με τη σος. Τρίψε από πάνω την παρμεζάνα.',
        en: 'Tear the lettuce and toss it with the dressing. Grate the parmesan over it.',
        ru: 'Порви салат и смешай с заправкой. Посыпь тёртым пармезаном.',
      }),
      step({
        el: 'Κόψε το κοτόπουλο σε φέτες και σέρβιρέ το πάνω στη σαλάτα με τα κρουτόν.',
        en: 'Slice the chicken and serve it on the salad with the croutons.',
        ru: 'Нарежь курицу ломтиками и подавай на салате с гренками.',
      }),
    ],
  },
  {
    id: 'red-lentil-soup',
    cuisine: 'other',
    name: { el: 'Σούπα με κόκκινες φακές', en: 'Red lentil soup', ru: 'Суп из красной чечевицы' },
    minutes: 35,
    note: { el: 'μία κατσαρόλα', en: 'one pot', ru: 'одна кастрюля' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.redLentils, 80, 'gram'),
      toBuy(INGREDIENTS.carrot, 0.5),
      toBuy(INGREDIENTS.onion, 0.5),
      toBuy(INGREDIENTS.stock, 400, 'milliliter'),
      toBuy(INGREDIENTS.lemon, 0.25),
      atHome(INGREDIENTS.tomatoPaste, 0.5, 'tablespoon'),
      atHome(INGREDIENTS.cumin, 0.5, 'teaspoon'),
      atHome(INGREDIENTS.paprika, 0.25, 'teaspoon'),
      atHome(INGREDIENTS.oliveOil, 1, 'tablespoon'),
    ],
    steps: [
      step({
        el: 'Ξέπλυνε τις φακές. Ψιλόκοψε το κρεμμύδι και το καρότο.',
        en: 'Rinse the lentils. Chop the onion and carrot.',
        ru: 'Промой чечевицу. Измельчи лук и морковь.',
      }),
      step(
        {
          el: 'Μαλάκωσε το κρεμμύδι και το καρότο στο ελαιόλαδο.',
          en: 'Soften the onion and carrot in the olive oil.',
          ru: 'Потуши лук и морковь в оливковом масле до мягкости.',
        },
        { minutes: 6 },
      ),
      step(
        {
          el: 'Ρίξε τον πελτέ, το κύμινο και την πάπρικα και ανακάτεψε.',
          en: 'Stir in the tomato paste, cumin and paprika.',
          ru: 'Вмешай томатную пасту, кумин и паприку.',
        },
        { minutes: 1 },
      ),
      step(
        {
          el: 'Ρίξε τις φακές και τον ζωμό και σιγόβρασε μέχρι να λιώσουν οι φακές.',
          en: 'Add the lentils and stock and simmer until the lentils fall apart.',
          ru: 'Добавь чечевицу и бульон и вари на слабом огне, пока чечевица не разварится.',
        },
        { minutes: 18 },
      ),
      step({
        el: 'Πολτοποίησε τη σούπα και αλάτισέ τη. Σέρβιρέ τη με τον χυμό του λεμονιού.',
        en: 'Blend the soup and add salt. Serve with the lemon juice.',
        ru: 'Пюрируй суп и посоли. Подавай с лимонным соком.',
      }),
    ],
  },
  {
    id: 'pumpkin-soup',
    cuisine: 'other',
    name: { el: 'Κολοκυθόσουπα βελουτέ', en: 'Pumpkin soup', ru: 'Тыквенный суп-пюре' },
    minutes: 45,
    note: { el: 'με λίγο τζίντζερ', en: 'with a little ginger', ru: 'с ноткой имбиря' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.pumpkin, 350, 'gram'),
      toBuy(INGREDIENTS.potatoes, 80, 'gram'),
      toBuy(INGREDIENTS.onion, 0.5),
      toBuy(INGREDIENTS.stock, 300, 'milliliter'),
      toBuy(INGREDIENTS.heavyCream, 40, 'milliliter'),
      toBuy(INGREDIENTS.ginger, 5, 'gram'),
      atHome(INGREDIENTS.oliveOil, 1, 'tablespoon'),
    ],
    steps: [
      step({
        el: 'Καθάρισε και κόψε την κολοκύθα και τις πατάτες σε κύβους. Ψιλόκοψε το κρεμμύδι και τρίψε το τζίντζερ.',
        en: 'Peel and cube the pumpkin and potatoes. Chop the onion and grate the ginger.',
        ru: 'Почисти и нарежь кубиками тыкву и картофель. Измельчи лук и натри имбирь.',
      }),
      step(
        {
          el: 'Μαλάκωσε το κρεμμύδι στο ελαιόλαδο και ρίξε το τζίντζερ στο τέλος.',
          en: 'Soften the onion in the olive oil and add the ginger at the end.',
          ru: 'Потуши лук в оливковом масле до мягкости, в конце добавь имбирь.',
        },
        { minutes: 8 },
      ),
      step(
        {
          el: 'Ρίξε την κολοκύθα, τις πατάτες και τον ζωμό. Σκέπασε και σιγόβρασε μέχρι να μαλακώσουν πολύ.',
          en: 'Add the pumpkin, potatoes and stock. Cover and simmer until very soft.',
          ru: 'Добавь тыкву, картофель и бульон. Накрой и вари на слабом огне до полной мягкости.',
        },
        { minutes: 22 },
      ),
      step({
        el: 'Πολτοποίησε τη σούπα. Ρίξε την κρέμα γάλακτος, αλάτι και πιπέρι και σέρβιρε.',
        en: 'Blend the soup. Stir in the cream, salt and pepper and serve.',
        ru: 'Пюрируй суп. Вмешай сливки, соль и перец и подавай.',
      }),
    ],
  },
  {
    id: 'pesto-pasta',
    cuisine: 'other',
    name: {
      el: 'Πένες με πέστο και ντοματίνια',
      en: 'Pesto pasta with cherry tomatoes',
      ru: 'Пенне с песто и черри',
    },
    minutes: 20,
    note: { el: 'μία κατσαρόλα', en: 'one pot', ru: 'одна кастрюля' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.penne, 100, 'gram'),
      toBuy(INGREDIENTS.pesto, 40, 'gram'),
      toBuy(INGREDIENTS.cherryTomatoes, 100, 'gram'),
      toBuy(INGREDIENTS.mozzarella, 50, 'gram'),
    ],
    steps: [
      step(
        {
          el: 'Βράσε τις πένες σε αλατισμένο νερό. Στο μεταξύ, κόψε τα ντοματίνια στη μέση και τη μοτσαρέλα σε κύβους.',
          en: 'Cook the penne in salted boiling water. Meanwhile, halve the tomatoes and cube the mozzarella.',
          ru: 'Отвари пенне в подсоленной воде. Тем временем разрежь помидоры пополам, а моцареллу нарежь кубиками.',
        },
        { minutes: 11 },
      ),
      step({
        el: 'Κράτησε λίγο από το νερό, στράγγισε τις πένες και βάλε τες πίσω στην κατσαρόλα, μακριά από τη φωτιά.',
        en: 'Keep a little of the water, drain the penne and return it to the pot, off the heat.',
        ru: 'Отлей немного воды, слей остальное и верни пенне в кастрюлю, сняв её с огня.',
      }),
      step({
        el: 'Ανακάτεψε το πέστο με λίγο από το νερό μέχρι να γίνει κρεμώδες.',
        en: 'Stir in the pesto with a little of the water until creamy.',
        ru: 'Вмешай песто с небольшим количеством воды до кремовой консистенции.',
      }),
      step({
        el: 'Ρίξε τα ντοματίνια και τη μοτσαρέλα και σέρβιρε αμέσως.',
        en: 'Add the tomatoes and mozzarella and serve at once.',
        ru: 'Добавь помидоры и моцареллу и сразу подавай.',
      }),
    ],
  },
  {
    id: 'teriyaki-chicken',
    cuisine: 'other',
    name: {
      el: 'Κοτόπουλο τεριγιάκι με ρύζι',
      en: 'Teriyaki chicken with rice',
      ru: 'Курица терияки с рисом',
    },
    minutes: 35,
    note: { el: 'γλυκό και αλμυρό', en: 'sweet and salty', ru: 'сладко-солёная' },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.bonelessChicken, 170, 'gram'),
      toBuy(INGREDIENTS.rice, 75, 'gram'),
      toBuy(INGREDIENTS.broccoli, 120, 'gram'),
      toBuy(INGREDIENTS.ginger, 5, 'gram'),
      atHome(INGREDIENTS.soySauce, 2, 'tablespoon'),
      atHome(INGREDIENTS.honey, 1, 'tablespoon'),
      atHome(INGREDIENTS.garlic, 1, 'clove'),
      atHome(INGREDIENTS.cornstarch, 0.5, 'teaspoon'),
      atHome(INGREDIENTS.sesameSeeds, 0.5, 'tablespoon'),
      atHome(INGREDIENTS.vegetableOil, 0.5, 'tablespoon'),
    ],
    steps: [
      step({
        el: 'Τρίψε το τζίντζερ και το σκόρδο. Ανακάτεψέ τα με τη σόγια, το μέλι, το κορν φλάουρ και λίγο νερό.',
        en: 'Grate the ginger and garlic. Mix with the soy sauce, honey, cornstarch and a little water.',
        ru: 'Натри имбирь и чеснок. Смешай с соевым соусом, мёдом, крахмалом и небольшим количеством воды.',
      }),
      step(
        {
          el: 'Βράσε το ρύζι όπως γράφει η συσκευασία. Κόψε το κοτόπουλο σε μπουκιές και το μπρόκολο σε μπουκετάκια.',
          en: 'Cook the rice as the packet says. Cut the chicken into bites and the broccoli into florets.',
          ru: 'Свари рис, как указано на упаковке. Нарежь курицу кусочками, а брокколи раздели на соцветия.',
        },
        { minutes: 15 },
      ),
      step(
        {
          el: 'Ρόδισε το κοτόπουλο στο λάδι σε δυνατή φωτιά μέχρι να μην είναι ροζ στη μέση.',
          en: 'Brown the chicken in the oil over high heat until no longer pink inside.',
          ru: 'Обжарь курицу в масле на сильном огне, пока внутри не останется розового.',
        },
        { minutes: 9 },
      ),
      step(
        {
          el: 'Βράσε το μπρόκολο σε αλατισμένο νερό μέχρι να μαλακώσει λίγο και στράγγισέ το.',
          en: 'Boil the broccoli in salted water until just tender, then drain it.',
          ru: 'Отвари брокколи в подсоленной воде до полуготовности и слей воду.',
        },
        { minutes: 4 },
      ),
      step(
        {
          el: 'Ρίξε τη σάλτσα στο κοτόπουλο και ανακάτευε μέχρι να πήξει και να γυαλίσει.',
          en: 'Pour the sauce over the chicken and stir until thick and shiny.',
          ru: 'Влей соус к курице и мешай, пока он не загустеет и не заблестит.',
        },
        { minutes: 2 },
      ),
      step({
        el: 'Σέρβιρε με το ρύζι, το μπρόκολο και το σουσάμι.',
        en: 'Serve with the rice, broccoli and sesame seeds.',
        ru: 'Подавай с рисом, брокколи и кунжутом.',
      }),
    ],
  },
  {
    id: 'stroganoff',
    cuisine: 'other',
    name: { el: 'Μοσχάρι στρογγανόφ', en: 'Beef stroganoff', ru: 'Бефстроганов' },
    minutes: 35,
    note: { el: 'με ρύζι', en: 'with rice', ru: 'с рисом' },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.beefSteaks, 150, 'gram'),
      toBuy(INGREDIENTS.mushrooms, 100, 'gram'),
      toBuy(INGREDIENTS.sourCream, 50, 'gram'),
      toBuy(INGREDIENTS.onion, 0.5),
      toBuy(INGREDIENTS.rice, 70, 'gram'),
      toBuy(INGREDIENTS.butter, 15, 'gram'),
      atHome(INGREDIENTS.flour, 0.5, 'tablespoon'),
      atHome(INGREDIENTS.mustard, 1, 'teaspoon'),
      atHome(INGREDIENTS.paprika, 0.5, 'teaspoon'),
      atHome(INGREDIENTS.vegetableOil, 0.5, 'tablespoon'),
    ],
    steps: [
      step({
        el: 'Κόψε το κρέας σε λεπτές λωρίδες, σκούπισέ το και αλατοπιπέρωσέ το. Κόψε σε φέτες τα μανιτάρια και το κρεμμύδι.',
        en: 'Cut the beef into thin strips, pat dry and season. Slice the mushrooms and onion.',
        ru: 'Нарежь говядину тонкими полосками, обсуши, посоли и поперчи. Нарежь грибы и лук.',
      }),
      step(
        {
          el: 'Βράσε το ρύζι όπως γράφει η συσκευασία.',
          en: 'Cook the rice as the packet says.',
          ru: 'Свари рис, как указано на упаковке.',
        },
        { minutes: 15 },
      ),
      step(
        {
          el: 'Ρόδισε το κρέας στο λάδι σε πολύ δυνατή φωτιά, λίγο κάθε φορά. Βγάλε το αμέσως.',
          en: 'Brown the beef in the oil over very high heat, a little at a time. Take it out at once.',
          ru: 'Обжарь говядину в масле на очень сильном огне небольшими порциями. Сразу вынь.',
        },
        { minutes: 2 },
      ),
      step(
        {
          el: 'Μαλάκωσε το κρεμμύδι και τα μανιτάρια στο βούτυρο μέχρι να φύγουν τα υγρά και να ροδίσουν.',
          en: 'Cook the onion and mushrooms in the butter until the liquid is gone and they brown.',
          ru: 'Готовь лук и грибы в сливочном масле, пока жидкость не выпарится и они не подрумянятся.',
        },
        { minutes: 10 },
      ),
      step(
        {
          el: 'Ρίξε το αλεύρι και την πάπρικα, μετά λίγο νερό και τη μουστάρδα, και σιγόβρασε μέχρι να δέσει.',
          en: 'Stir in the flour and paprika, then a little water and the mustard, and simmer until thick.',
          ru: 'Вмешай муку и паприку, затем немного воды и горчицу, и прогрей до загустения.',
        },
        { minutes: 3 },
      ),
      step({
        el: 'Χαμήλωσε τη φωτιά και ρίξε την ξινή κρέμα και το κρέας. Ζέστανέ τα χωρίς να βράσουν και σέρβιρε με το ρύζι.',
        en: 'Lower the heat and add the sour cream and beef. Warm through without boiling and serve with the rice.',
        ru: 'Убавь огонь, добавь сметану и мясо. Прогрей, не доводя до кипения, и подавай с рисом.',
      }),
    ],
  },
  {
    id: 'salmon-rice-bowl',
    cuisine: 'other',
    name: { el: 'Μπολ με σολομό και ρύζι', en: 'Salmon rice bowl', ru: 'Боул с лососем и рисом' },
    minutes: 30,
    note: { el: 'φρέσκο και χορταστικό', en: 'fresh and filling', ru: 'свежо и сытно' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.salmon, 130, 'gram'),
      toBuy(INGREDIENTS.rice, 75, 'gram'),
      toBuy(INGREDIENTS.avocado, 0.5),
      toBuy(INGREDIENTS.cucumber, 0.25),
      toBuy(INGREDIENTS.carrot, 0.5),
      toBuy(INGREDIENTS.lime, 0.25),
      atHome(INGREDIENTS.soySauce, 1, 'tablespoon'),
      atHome(INGREDIENTS.sesameOil, 1, 'teaspoon'),
      atHome(INGREDIENTS.sesameSeeds, 0.5, 'tablespoon'),
    ],
    steps: [
      step(
        {
          el: 'Βράσε το ρύζι όπως γράφει η συσκευασία και άφησέ το λίγο σκεπασμένο.',
          en: 'Cook the rice as the packet says and let it rest covered.',
          ru: 'Свари рис, как указано на упаковке, и дай постоять под крышкой.',
        },
        { minutes: 15 },
      ),
      step(
        {
          el: 'Στο μεταξύ, ψήσε τον σολομό στους 200° μέχρι να ξεφλουδίζει εύκολα.',
          en: 'Meanwhile, bake the salmon at 200° until it flakes easily.',
          ru: 'Тем временем запеки лосося при 200°, пока он не станет легко делиться на хлопья.',
        },
        { minutes: 12 },
      ),
      step({
        el: 'Κόψε το αγγούρι και το αβοκάντο σε φέτες και τρίψε το καρότο.',
        en: 'Slice the cucumber and avocado and grate the carrot.',
        ru: 'Нарежь огурец и авокадо ломтиками и натри морковь.',
      }),
      step({
        el: 'Ανακάτεψε τη σόγια, το σησαμέλαιο και τον χυμό του λάιμ.',
        en: 'Mix the soy sauce, sesame oil and lime juice.',
        ru: 'Смешай соевый соус, кунжутное масло и сок лайма.',
      }),
      step({
        el: 'Μοίρασε το ρύζι σε μπολ. Βάλε από πάνω τα λαχανικά και τον σολομό, τη σος και το σουσάμι.',
        en: 'Divide the rice between bowls. Top with the vegetables, salmon, sauce and sesame seeds.',
        ru: 'Разложи рис по пиалам. Сверху выложи овощи и лосося, полей соусом и посыпь кунжутом.',
      }),
    ],
  },
  {
    id: 'quesadillas',
    cuisine: 'other',
    name: { el: 'Κεσαδίγιας με φασόλια', en: 'Bean quesadillas', ru: 'Кесадильи с фасолью' },
    minutes: 25,
    note: { el: 'ένα τηγάνι', en: 'one pan', ru: 'одна сковорода' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.tortillas, 3),
      toBuy(INGREDIENTS.cheddar, 60, 'gram'),
      toBuy(INGREDIENTS.cannedBeans, 80, 'gram'),
      toBuy(INGREDIENTS.redPepper, 0.5),
      toBuy(INGREDIENTS.springOnions, 1),
      toBuy(INGREDIENTS.sourCream, 30, 'gram'),
      toBuy(INGREDIENTS.lime, 0.25),
      atHome(INGREDIENTS.cumin, 0.25, 'teaspoon'),
      atHome(INGREDIENTS.oliveOil, 0.5, 'tablespoon'),
    ],
    steps: [
      step({
        el: 'Κόψε την πιπεριά σε λεπτές λωρίδες, ψιλόκοψε το κρεμμυδάκι και τρίψε το τυρί. Στράγγισε τα φασόλια.',
        en: 'Slice the pepper thinly, chop the spring onion and grate the cheese. Drain the beans.',
        ru: 'Тонко нарежь перец, измельчи зелёный лук и натри сыр. Слей жидкость с фасоли.',
      }),
      step(
        {
          el: 'Σοτάρισε την πιπεριά στο ελαιόλαδο. Ρίξε τα φασόλια, το κύμινο και αλάτι και λιώσε τα λίγο.',
          en: 'Fry the pepper in the olive oil. Add the beans, cumin and salt and mash them a little.',
          ru: 'Обжарь перец в оливковом масле. Добавь фасоль, кумин и соль и слегка разомни.',
        },
        { minutes: 6 },
      ),
      step({
        el: 'Μοίρασε το τυρί, τη γέμιση και το κρεμμυδάκι στη μισή πλευρά κάθε τορτίγιας και δίπλωσέ την.',
        en: 'Divide the cheese, filling and spring onion over one half of each tortilla and fold it over.',
        ru: 'Разложи сыр, начинку и зелёный лук на половину каждой тортильи и сложи её.',
      }),
      step(
        {
          el: 'Ψήσε τες σε στεγνό τηγάνι σε μέτρια φωτιά, γυρίζοντάς τες, μέχρι να ροδίσουν και να λιώσει το τυρί.',
          en: 'Toast in a dry pan over medium heat, turning them, until golden and the cheese has melted.',
          ru: 'Поджарь на сухой сковороде на среднем огне, переворачивая, до румяности, пока сыр не расплавится.',
        },
        { minutes: 6 },
      ),
      step({
        el: 'Σέρβιρέ τες με την ξινή κρέμα και το λάιμ.',
        en: 'Serve with the sour cream and lime.',
        ru: 'Подавай со сметаной и лаймом.',
      }),
    ],
  },
  {
    id: 'mushroom-omelette',
    cuisine: 'other',
    name: { el: 'Ομελέτα με μανιτάρια', en: 'Mushroom omelette', ru: 'Омлет с грибами' },
    minutes: 15,
    note: { el: 'ένα τηγάνι', en: 'one pan', ru: 'одна сковорода' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.eggs, 3),
      toBuy(INGREDIENTS.mushrooms, 100, 'gram'),
      toBuy(INGREDIENTS.cheddar, 25, 'gram'),
      toBuy(INGREDIENTS.parsley, 0.25),
      toBuy(INGREDIENTS.butter, 15, 'gram'),
    ],
    steps: [
      step({
        el: 'Κόψε τα μανιτάρια σε φέτες, τρίψε το τυρί και ψιλόκοψε τον μαϊντανό. Χτύπα τα αυγά με αλάτι και πιπέρι.',
        en: 'Slice the mushrooms, grate the cheese and chop the parsley. Beat the eggs with salt and pepper.',
        ru: 'Нарежь грибы, натри сыр и измельчи петрушку. Взбей яйца с солью и перцем.',
      }),
      step(
        {
          el: 'Ρόδισε τα μανιτάρια στο μισό βούτυρο σε δυνατή φωτιά και βγάλε τα σε ένα πιάτο.',
          en: 'Brown the mushrooms in half of the butter over high heat and set them aside.',
          ru: 'Обжарь грибы в половине масла на сильном огне до румяности и отложи.',
        },
        { minutes: 6 },
      ),
      step(
        {
          el: 'Λιώσε το υπόλοιπο βούτυρο σε μέτρια φωτιά και ρίξε τα αυγά. Τράβα τις άκρες προς τη μέση μέχρι σχεδόν να πήξουν.',
          en: 'Melt the rest of the butter over medium heat and pour in the eggs. Pull the edges towards the middle until almost set.',
          ru: 'Растопи оставшееся масло на среднем огне и влей яйца. Сдвигай края к середине, пока они почти не схватятся.',
        },
        { minutes: 3 },
      ),
      step({
        el: 'Βάλε τα μανιτάρια, το τυρί και τον μαϊντανό στη μισή ομελέτα, δίπλωσέ τη και σέρβιρε.',
        en: 'Put the mushrooms, cheese and parsley on one half, fold it over and serve.',
        ru: 'Выложи грибы, сыр и петрушку на половину омлета, сложи его и подавай.',
      }),
    ],
  },
  {
    id: 'paella',
    cuisine: 'other',
    name: {
      el: 'Παέγια με κοτόπουλο και γαρίδες',
      en: 'Chicken and shrimp paella',
      ru: 'Паэлья с курицей и креветками',
    },
    minutes: 60,
    note: {
      el: 'ένα τηγάνι, χωρίς ανακάτεμα',
      en: 'one pan, no stirring',
      ru: 'одна сковорода, без помешивания',
    },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.risottoRice, 85, 'gram'),
      toBuy(INGREDIENTS.bonelessChicken, 110, 'gram'),
      toBuy(INGREDIENTS.shrimp, 60, 'gram'),
      toBuy(INGREDIENTS.redPepper, 0.5),
      toBuy(INGREDIENTS.tomatoes, 60, 'gram'),
      toBuy(INGREDIENTS.onion, 0.25),
      toBuy(INGREDIENTS.peas, 30, 'gram'),
      toBuy(INGREDIENTS.stock, 300, 'milliliter'),
      toBuy(INGREDIENTS.lemon, 0.25),
      atHome(INGREDIENTS.garlic, 1, 'clove'),
      atHome(INGREDIENTS.paprika, 0.5, 'teaspoon'),
      atHome(INGREDIENTS.turmeric, 0.25, 'teaspoon'),
      atHome(INGREDIENTS.oliveOil, 1.5, 'tablespoon'),
    ],
    steps: [
      step({
        el: 'Κόψε το κοτόπουλο σε μπουκιές και την πιπεριά σε λωρίδες. Ψιλόκοψε το κρεμμύδι και το σκόρδο. Ζέστανε τον ζωμό.',
        en: 'Cut the chicken into bites and the pepper into strips. Chop the onion and garlic. Heat the stock.',
        ru: 'Нарежь курицу кусочками, а перец полосками. Измельчи лук и чеснок. Подогрей бульон.',
      }),
      step(
        {
          el: 'Αλάτισε και ρόδισε το κοτόπουλο στο ελαιόλαδο σε φαρδύ τηγάνι.',
          en: 'Salt the chicken and brown it in the olive oil in a wide pan.',
          ru: 'Посоли курицу и обжарь в оливковом масле на широкой сковороде до румяности.',
        },
        { minutes: 8 },
      ),
      step(
        {
          el: 'Ρίξε το κρεμμύδι και την πιπεριά και μαλάκωσέ τα. Ρίξε το σκόρδο, την πάπρικα, τον κουρκουμά και την ντομάτα.',
          en: 'Add the onion and pepper and soften them. Stir in the garlic, paprika, turmeric and tomatoes.',
          ru: 'Добавь лук и перец и потуши до мягкости. Вмешай чеснок, паприку, куркуму и помидоры.',
        },
        { minutes: 6 },
      ),
      step(
        {
          el: 'Άπλωσε το ρύζι και ρίξε τον ζεστό ζωμό. Σιγόβρασε χωρίς να ανακατεύεις.',
          en: 'Spread out the rice and pour in the hot stock. Simmer without stirring.',
          ru: 'Распредели рис и влей горячий бульон. Вари на слабом огне, не помешивая.',
        },
        { minutes: 12 },
      ),
      step(
        {
          el: 'Βάλε από πάνω τις γαρίδες και τον αρακά. Συνέχισε μέχρι να γίνουν ροζ οι γαρίδες και να στεγνώσει το ρύζι.',
          en: 'Put the shrimp and peas on top. Carry on until the shrimp are pink and the rice is dry.',
          ru: 'Сверху выложи креветки и горошек. Готовь, пока креветки не порозовеют, а рис не впитает жидкость.',
        },
        { minutes: 7 },
      ),
      step(
        {
          el: 'Σβήσε τη φωτιά, σκέπασε το τηγάνι και άφησέ το να σταθεί. Σέρβιρε με το λεμόνι.',
          en: 'Turn off the heat, cover the pan and let it rest. Serve with the lemon.',
          ru: 'Выключи огонь, накрой сковороду и дай постоять. Подавай с лимоном.',
        },
        { minutes: 5 },
      ),
    ],
  },
  {
    id: 'mac-and-cheese',
    cuisine: 'other',
    name: {
      el: 'Μακαρόνια με τυρί στον φούρνο',
      en: 'Baked mac and cheese',
      ru: 'Макароны с сыром в духовке',
    },
    minutes: 45,
    note: { el: 'με τραγανή κρούστα', en: 'with a crisp top', ru: 'с хрустящей корочкой' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.macaroni, 90, 'gram'),
      toBuy(INGREDIENTS.cheddar, 65, 'gram'),
      toBuy(INGREDIENTS.milk, 160, 'milliliter'),
      toBuy(INGREDIENTS.butter, 12, 'gram'),
      atHome(INGREDIENTS.flour, 1.5, 'tablespoon'),
      atHome(INGREDIENTS.mustard, 0.5, 'teaspoon'),
      atHome(INGREDIENTS.breadcrumbs, 10, 'gram'),
    ],
    steps: [
      step(
        {
          el: 'Προθέρμανε τον φούρνο στους 200°. Βράσε τα μακαρόνια σε αλατισμένο νερό για λίγο λιγότερο απ’ όσο γράφει η συσκευασία και στράγγισέ τα.',
          en: 'Heat the oven to 200°. Cook the macaroni in salted boiling water for a little less than the packet says, then drain.',
          ru: 'Разогрей духовку до 200°. Отвари макароны в подсоленной воде чуть меньше, чем указано на упаковке, и слей воду.',
        },
        { minutes: 7 },
      ),
      step(
        {
          el: 'Λιώσε το βούτυρο, ρίξε το αλεύρι και μετά σιγά σιγά το γάλα, ανακατεύοντας μέχρι να πήξει η σάλτσα.',
          en: 'Melt the butter, stir in the flour, then slowly add the milk, stirring until thick.',
          ru: 'Растопи масло, вмешай муку, затем понемногу влей молоко, помешивая до загустения.',
        },
        { minutes: 6 },
      ),
      step({
        el: 'Βγάλε τη σάλτσα από τη φωτιά. Τρίψε το τυρί, κράτησε λίγο και λιώσε το υπόλοιπο στη σάλτσα με τη μουστάρδα.',
        en: 'Take the sauce off the heat. Grate the cheese, keep a little and melt the rest in the sauce with the mustard.',
        ru: 'Сними соус с огня. Натри сыр, немного отложи, а остальной расплавь в соусе с горчицей.',
      }),
      step(
        {
          el: 'Ανακάτεψε τα μακαρόνια με τη σάλτσα και βάλε τα σε ταψάκι. Πασπάλισε με τη φρυγανιά και το υπόλοιπο τυρί και ψήσε μέχρι να ροδίσουν.',
          en: 'Mix the macaroni with the sauce and put it in a baking dish. Top with the breadcrumbs and the rest of the cheese and bake until golden.',
          ru: 'Смешай макароны с соусом и выложи в форму. Посыпь сухарями и оставшимся сыром и запекай до золотистой корочки.',
        },
        { minutes: 18 },
      ),
    ],
  },
  {
    id: 'pork-schnitzel',
    cuisine: 'other',
    name: {
      el: 'Χοιρινό σνίτσελ με πατάτες',
      en: 'Pork schnitzel with potatoes',
      ru: 'Свиной шницель с картофелем',
    },
    minutes: 45,
    note: { el: 'τραγανό και χρυσαφένιο', en: 'crisp and golden', ru: 'хрустящий и золотистый' },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.porkTenderloin, 150, 'gram'),
      toBuy(INGREDIENTS.potatoes, 250, 'gram'),
      toBuy(INGREDIENTS.eggs, 0.5),
      toBuy(INGREDIENTS.lemon, 0.25),
      toBuy(INGREDIENTS.parsley, 0.25),
      toBuy(INGREDIENTS.butter, 10, 'gram'),
      atHome(INGREDIENTS.breadcrumbs, 30, 'gram'),
      atHome(INGREDIENTS.flour, 1.5, 'tablespoon'),
      { ...atHome(INGREDIENTS.vegetableOil, 60, 'milliliter'), eatenShare: 0.3 },
    ],
    steps: [
      step(
        {
          el: 'Βράσε τις πατάτες σε αλατισμένο νερό μέχρι να μαλακώσουν. Στο μεταξύ, ψιλόκοψε τον μαϊντανό.',
          en: 'Boil the potatoes in salted water until soft. Meanwhile, chop the parsley.',
          ru: 'Отвари картофель в подсоленной воде до мягкости. Тем временем измельчи петрушку.',
        },
        { minutes: 20 },
      ),
      step({
        el: 'Κόψε το κρέας σε χοντρές φέτες και χτύπα τες ανάμεσα σε δύο λαδόκολλες μέχρι να γίνουν πολύ λεπτές. Αλατοπιπέρωσέ τες.',
        en: 'Cut the pork into thick slices and pound them very thin between two sheets of baking paper. Season them.',
        ru: 'Нарежь свинину толстыми ломтями и отбей очень тонко между двумя листами бумаги для выпечки. Посоли и поперчи.',
      }),
      step({
        el: 'Πέρασε τις φέτες από το αλεύρι, μετά από το χτυπημένο αυγό και τέλος από τη φρυγανιά, χωρίς να πιέζεις.',
        en: 'Dip the slices in the flour, then the beaten egg, then the breadcrumbs, without pressing.',
        ru: 'Обваляй ломти в муке, затем во взбитом яйце и в сухарях, не прижимая.',
      }),
      step(
        {
          el: 'Τηγάνισέ τες στο καυτό λάδι, λίγες κάθε φορά, γυρίζοντάς τες μία φορά, μέχρι να ροδίσουν. Στράγγισέ τες σε χαρτί.',
          en: 'Fry in the hot oil, a few at a time, turning once, until golden. Drain on paper.',
          ru: 'Жарь в горячем масле по несколько штук, перевернув один раз, до золотистой корочки. Обсуши на бумаге.',
        },
        { minutes: 6 },
      ),
      step({
        el: 'Στράγγισε τις πατάτες και ανακάτεψέ τες με το βούτυρο και τον μαϊντανό. Σέρβιρε με το λεμόνι.',
        en: 'Drain the potatoes and toss them with the butter and parsley. Serve with the lemon.',
        ru: 'Слей воду с картофеля и смешай его с маслом и петрушкой. Подавай с лимоном.',
      }),
    ],
  },
  {
    id: 'french-toast',
    cuisine: 'other',
    name: { el: 'Αυγοφέτες', en: 'French toast', ru: 'Французские тосты' },
    minutes: 15,
    note: { el: 'για πρωινό', en: 'for breakfast', ru: 'на завтрак' },
    meat: false,
    sweet: true,
    ingredients: [
      toBuy(INGREDIENTS.bread, 80, 'gram'),
      toBuy(INGREDIENTS.eggs, 1),
      toBuy(INGREDIENTS.milk, 60, 'milliliter'),
      toBuy(INGREDIENTS.bananas, 0.5),
      toBuy(INGREDIENTS.butter, 10, 'gram'),
      atHome(INGREDIENTS.honey, 1, 'tablespoon'),
      atHome(INGREDIENTS.cinnamon, 0.25, 'teaspoon'),
    ],
    steps: [
      step({
        el: 'Χτύπα τα αυγά με το γάλα, την κανέλα και λίγο αλάτι σε ένα ρηχό πιάτο. Κόψε το ψωμί σε χοντρές φέτες.',
        en: 'Beat the eggs with the milk, cinnamon and a little salt in a shallow dish. Slice the bread thickly.',
        ru: 'Взбей яйца с молоком, корицей и щепоткой соли в мелкой тарелке. Нарежь хлеб толстыми ломтями.',
      }),
      step({
        el: 'Μούλιασε τις φέτες και από τις δύο πλευρές.',
        en: 'Soak the slices on both sides.',
        ru: 'Замочи ломти с обеих сторон.',
      }),
      step(
        {
          el: 'Λιώσε το βούτυρο σε μέτρια φωτιά και ψήσε τις φέτες μέχρι να ροδίσουν και από τις δύο πλευρές.',
          en: 'Melt the butter over medium heat and fry the slices until golden on both sides.',
          ru: 'Растопи масло на среднем огне и обжарь ломти до золотистости с обеих сторон.',
        },
        { minutes: 6 },
      ),
      step({
        el: 'Σέρβιρέ τες με φέτες μπανάνας και μέλι.',
        en: 'Serve with sliced banana and the honey.',
        ru: 'Подавай с ломтиками банана и мёдом.',
      }),
    ],
  },
  {
    id: 'overnight-oats',
    cuisine: 'other',
    name: { el: 'Βρώμη της νύχτας', en: 'Overnight oats', ru: 'Ленивая овсянка' },
    minutes: 10,
    note: {
      el: 'ετοίμασέ τη από το βράδυ',
      en: 'make it the evening before',
      ru: 'приготовь с вечера',
    },
    meat: false,
    sweet: true,
    ingredients: [
      toBuy(INGREDIENTS.oats, 50, 'gram'),
      toBuy(INGREDIENTS.milk, 120, 'milliliter'),
      toBuy(INGREDIENTS.yogurt, 60, 'gram'),
      toBuy(INGREDIENTS.bananas, 0.5),
      toBuy(INGREDIENTS.walnuts, 10, 'gram'),
      atHome(INGREDIENTS.honey, 1, 'tablespoon'),
    ],
    steps: [
      step({
        el: 'Ανακάτεψε τη βρώμη, το γάλα, το γιαούρτι και το μισό μέλι σε ένα βάζο ή μπολ.',
        en: 'Mix the oats, milk, yogurt and half of the honey in a jar or bowl.',
        ru: 'Смешай овсяные хлопья, молоко, йогурт и половину мёда в банке или миске.',
      }),
      step({
        el: 'Σκέπασέ το και άφησέ το στο ψυγείο όλη τη νύχτα.',
        en: 'Cover it and leave it in the fridge overnight.',
        ru: 'Накрой и оставь в холодильнике на ночь.',
      }),
      step({
        el: 'Το πρωί ανακάτεψέ το και, αν είναι πηχτό, ρίξε λίγο γάλα ακόμα.',
        en: 'In the morning, stir it and add a little more milk if it is thick.',
        ru: 'Утром перемешай и, если густо, добавь ещё немного молока.',
      }),
      step({
        el: 'Βάλε από πάνω μπανάνα, καρύδια και το υπόλοιπο μέλι.',
        en: 'Top with the banana, walnuts and the rest of the honey.',
        ru: 'Сверху выложи банан, орехи и оставшийся мёд.',
      }),
    ],
  },
  {
    id: 'brownies',
    cuisine: 'other',
    name: { el: 'Μπράουνις', en: 'Brownies', ru: 'Брауни' },
    minutes: 50,
    note: { el: 'για οχτώ κομμάτια', en: 'best for eight', ru: 'лучше на восьмерых' },
    meat: false,
    sweet: true,
    ingredients: [
      toBuy(INGREDIENTS.darkChocolate, 25, 'gram'),
      toBuy(INGREDIENTS.butter, 20, 'gram'),
      toBuy(INGREDIENTS.eggs, 0.25),
      toBuy(INGREDIENTS.walnuts, 8, 'gram'),
      atHome(INGREDIENTS.sugar, 28, 'gram'),
      atHome(INGREDIENTS.flour, 10, 'gram'),
      atHome(INGREDIENTS.cocoa, 0.5, 'tablespoon'),
    ],
    steps: [
      step({
        el: 'Προθέρμανε τον φούρνο στους 175° και στρώσε λαδόκολλα σε μικρό τετράγωνο ταψί.',
        en: 'Heat the oven to 175° and line a small square tin with baking paper.',
        ru: 'Разогрей духовку до 175° и застели бумагой небольшую квадратную форму.',
      }),
      step(
        {
          el: 'Λιώσε τη σοκολάτα με το βούτυρο σε μπολ πάνω από νερό που σιγοβράζει. Άφησέ τη να κρυώσει λίγο.',
          en: 'Melt the chocolate and butter in a bowl over simmering water. Let it cool a little.',
          ru: 'Растопи шоколад с маслом в миске над слабо кипящей водой. Дай немного остыть.',
        },
        { minutes: 4 },
      ),
      step({
        el: 'Χτύπα μέσα τη ζάχαρη και μετά τα αυγά. Ανακάτεψε το αλεύρι, το κακάο, λίγο αλάτι και τα καρύδια, μόνο όσο χρειάζεται.',
        en: 'Beat in the sugar, then the eggs. Fold in the flour, cocoa, a little salt and the walnuts until just mixed.',
        ru: 'Вбей сахар, затем яйца. Вмешай муку, какао, щепотку соли и орехи, только до соединения.',
      }),
      step(
        {
          el: 'Ψήσε μέχρι να πήξουν οι άκρες αλλά η μέση να μένει λίγο υγρή.',
          en: 'Bake until the edges are set but the middle is still a little soft.',
          ru: 'Выпекай, пока края не схватятся, а середина останется слегка влажной.',
        },
        { minutes: 22 },
      ),
      step({
        el: 'Άφησέ τα να κρυώσουν τελείως πριν τα κόψεις.',
        en: 'Let them cool completely before cutting.',
        ru: 'Дай полностью остыть, прежде чем резать.',
      }),
    ],
  },
  {
    id: 'apple-crumble',
    cuisine: 'other',
    name: { el: 'Μήλα με τραγανό τρίμμα', en: 'Apple crumble', ru: 'Яблочный крамбл' },
    minutes: 60,
    note: { el: 'με γιαούρτι', en: 'with yogurt', ru: 'с йогуртом' },
    meat: false,
    sweet: true,
    ingredients: [
      toBuy(INGREDIENTS.apples, 1),
      toBuy(INGREDIENTS.butter, 20, 'gram'),
      toBuy(INGREDIENTS.oats, 15, 'gram'),
      toBuy(INGREDIENTS.yogurt, 50, 'gram'),
      toBuy(INGREDIENTS.lemon, 0.25),
      atHome(INGREDIENTS.flour, 30, 'gram'),
      atHome(INGREDIENTS.sugar, 25, 'gram'),
      atHome(INGREDIENTS.cinnamon, 0.25, 'teaspoon'),
    ],
    steps: [
      step({
        el: 'Προθέρμανε τον φούρνο στους 180°. Κόψε τα μήλα σε κομμάτια και ανακάτεψέ τα σε ταψάκι με τον χυμό του λεμονιού, την κανέλα και λίγη από τη ζάχαρη.',
        en: 'Heat the oven to 180°. Cut the apples into chunks and toss them in a baking dish with the lemon juice, cinnamon and a little of the sugar.',
        ru: 'Разогрей духовку до 180°. Нарежь яблоки кусочками и смешай в форме с лимонным соком, корицей и частью сахара.',
      }),
      step({
        el: 'Τρίψε με τα δάχτυλα το κρύο βούτυρο με το αλεύρι, τη βρώμη και την υπόλοιπη ζάχαρη μέχρι να γίνουν ψίχουλα.',
        en: 'Rub the cold butter into the flour, oats and the rest of the sugar with your fingers until crumbly.',
        ru: 'Разотри пальцами холодное масло с мукой, овсянкой и оставшимся сахаром в крошку.',
      }),
      step(
        {
          el: 'Σκόρπισε τα ψίχουλα πάνω από τα μήλα και ψήσε μέχρι να ροδίσουν και να κοχλάζουν οι άκρες.',
          en: 'Scatter the crumbs over the apples and bake until golden and bubbling at the edges.',
          ru: 'Рассыпь крошку по яблокам и запекай до золотистого цвета, пока по краям не забулькает сок.',
        },
        { minutes: 40 },
      ),
      step({
        el: 'Σέρβιρέ το ζεστό με το γιαούρτι.',
        en: 'Serve warm with the yogurt.',
        ru: 'Подавай тёплым с йогуртом.',
      }),
    ],
  },
  {
    id: 'tiramisu',
    cuisine: 'other',
    name: { el: 'Τιραμισού', en: 'Tiramisu', ru: 'Тирамису' },
    minutes: 270,
    note: { el: 'μαζί με το ψυγείο', en: 'including the chilling', ru: 'вместе с охлаждением' },
    meat: false,
    sweet: true,
    ingredients: [
      toBuy(INGREDIENTS.mascarpone, 60, 'gram'),
      toBuy(INGREDIENTS.ladyfingers, 35, 'gram'),
      toBuy(INGREDIENTS.eggs, 0.5),
      toBuy(INGREDIENTS.coffee, 5, 'gram'),
      atHome(INGREDIENTS.sugar, 15, 'gram'),
      atHome(INGREDIENTS.cocoa, 0.5, 'tablespoon'),
    ],
    steps: [
      step({
        el: 'Φτιάξε δυνατό καφέ και άφησέ τον να κρυώσει. Χώρισε τα αυγά και διάλεξε πολύ φρέσκα, γιατί δεν ψήνονται.',
        en: 'Make strong coffee and let it cool. Separate the eggs, and use very fresh ones because they stay raw.',
        ru: 'Свари крепкий кофе и дай остыть. Отдели белки от желтков. Бери самые свежие яйца: они остаются сырыми.',
      }),
      step(
        {
          el: 'Χτύπα τους κρόκους με τη ζάχαρη μέχρι να ασπρίσουν. Ανακάτεψε μέσα το μασκαρπόνε.',
          en: 'Beat the yolks with the sugar until pale. Stir in the mascarpone.',
          ru: 'Взбей желтки с сахаром добела. Вмешай маскарпоне.',
        },
        { minutes: 5 },
      ),
      step({
        el: 'Χτύπα τα ασπράδια με λίγο αλάτι σε σφιχτή μαρέγκα και ανακάτεψέ τα απαλά με την κρέμα.',
        en: 'Beat the whites with a little salt until stiff and fold them gently into the cream.',
        ru: 'Взбей белки с щепоткой соли до крепкой пены и осторожно вмешай в крем.',
      }),
      step({
        el: 'Βούτα τα σαβαγιάρ γρήγορα στον καφέ. Στρώσε σε ένα σκεύος μπισκότα και κρέμα σε δύο στρώσεις.',
        en: 'Dip the ladyfingers quickly in the coffee. Layer them with the cream twice in a dish.',
        ru: 'Быстро обмакни савоярди в кофе. Выложи в форму печенье и крем в два слоя.',
      }),
      step(
        {
          el: 'Σκέπασέ το και άφησέ το στο ψυγείο.',
          en: 'Cover it and leave it in the fridge.',
          ru: 'Накрой и убери в холодильник.',
        },
        { minutes: 240 },
      ),
      step({
        el: 'Κοσκίνισε από πάνω το κακάο και σέρβιρε.',
        en: 'Sift the cocoa over the top and serve.',
        ru: 'Посыпь сверху какао через сито и подавай.',
      }),
    ],
  },
];
