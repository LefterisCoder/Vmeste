import { INGREDIENTS } from '../ingredients';
import type { RecipeDetails } from '../recipe';
import { atHome, step, toBuy } from '../recipe-parts';

/** Ukrainian dishes. */
export const UKRAINIAN_RECIPES: readonly RecipeDetails[] = [
  {
    id: 'borscht',
    picture: 'pot-of-food',
    cuisine: 'ukrainian',
    name: { el: 'Μπορς', en: 'Borscht', ru: 'Борщ' },
    minutes: 150,
    note: {
      el: 'την επόμενη μέρα ακόμα καλύτερο',
      en: 'even better the next day',
      ru: 'на следующий день ещё вкуснее',
    },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.beef, 120, 'gram'),
      toBuy(INGREDIENTS.beetroot, 125, 'gram'),
      toBuy(INGREDIENTS.potatoes, 120, 'gram'),
      toBuy(INGREDIENTS.cabbage, 75, 'gram'),
      toBuy(INGREDIENTS.carrot, 0.25),
      toBuy(INGREDIENTS.onion, 0.25),
      toBuy(INGREDIENTS.dill, 0.25),
      toBuy(INGREDIENTS.sourCream, 30, 'gram'),
      atHome(INGREDIENTS.garlic, 1, 'clove'),
      atHome(INGREDIENTS.tomatoPaste, 1, 'tablespoon'),
      atHome(INGREDIENTS.vinegar, 1, 'teaspoon'),
      atHome(INGREDIENTS.bayLeaf, 0.5),
      atHome(INGREDIENTS.vegetableOil, 1, 'tablespoon'),
    ],
    steps: [
      step({
        el: 'Βάλε το μοσχάρι σε κρύο νερό, μισό λίτρο για κάθε άτομο. Φέρε το σε βράση και ξάφρισε.',
        en: 'Put the beef in cold water, half a litre for each person. Bring to the boil and skim off the foam.',
        ru: 'Залей говядину холодной водой, пол-литра на человека. Доведи до кипения и сними пену.',
      }),
      step(
        {
          el: 'Βάλε τη δάφνη και αλάτι, μισοσκέπασε και σιγόβρασε μέχρι να μαλακώσει το κρέας. Στο μεταξύ, κόψε το παντζάρι σε λεπτά μπαστουνάκια. Τρίψε το καρότο και ψιλόκοψε το κρεμμύδι. Κόψε τις πατάτες σε κύβους και το λάχανο σε λεπτές λωρίδες.',
          en: 'Add the bay leaf and salt, half cover and simmer until the meat is tender. Meanwhile, cut the beetroot into thin sticks. Grate the carrot and chop the onion. Dice the potatoes and shred the cabbage.',
          ru: 'Добавь лавровый лист и соль, неплотно накрой и вари на слабом огне до мягкости мяса. Тем временем нарежь свёклу тонкой соломкой. Натри морковь и измельчи лук. Нарежь картофель кубиками, а капусту тонко нашинкуй.',
        },
        { minutes: 90 },
      ),
      step(
        {
          el: 'Τσιγάρισε το κρεμμύδι, το καρότο και το παντζάρι στο λάδι. Ρίξε το ξίδι για να κρατήσει το χρώμα και μετά τον πελτέ και μια κουτάλα ζωμό.',
          en: 'Fry the onion, carrot and beetroot in the oil. Add the vinegar to keep the colour, then the tomato paste and a ladle of broth.',
          ru: 'Обжарь лук, морковь и свёклу в масле. Влей уксус, чтобы сохранить цвет, затем добавь томатную пасту и половник бульона.',
        },
        { minutes: 12 },
      ),
      step(
        {
          el: 'Βγάλε το κρέας και κόψε το. Βράσε τις πατάτες στον ζωμό.',
          en: 'Lift out the meat and cut it up. Boil the potatoes in the broth.',
          ru: 'Вынь мясо и нарежь его. Вари картофель в бульоне.',
        },
        { minutes: 10 },
      ),
      step(
        {
          el: 'Βάλε το λάχανο, το παντζάρι και το κρέας και σιγόβρασε. Στο μεταξύ, λιώσε το σκόρδο και ψιλόκοψε τον άνηθο.',
          en: 'Add the cabbage, the beetroot and the meat, and simmer. Meanwhile, crush the garlic and chop the dill.',
          ru: 'Добавь капусту, свёклу и мясо и вари на слабом огне. Тем временем раздави чеснок и измельчи укроп.',
        },
        { minutes: 10 },
      ),
      step(
        {
          el: 'Σβήσε τη φωτιά, ρίξε το σκόρδο και τον άνηθο και άφησέ το σκεπασμένο.',
          en: 'Turn off the heat, add the garlic and dill, and leave it covered.',
          ru: 'Выключи огонь, добавь чеснок и укроп и оставь под крышкой.',
        },
        { minutes: 10 },
      ),
      step({
        el: 'Σέρβιρέ το με ξινή κρέμα και μαύρο ψωμί.',
        en: 'Serve with sour cream and dark bread.',
        ru: 'Подавай со сметаной и чёрным хлебом.',
      }),
    ],
  },
  {
    id: 'varenyky',
    picture: 'dumpling',
    cuisine: 'ukrainian',
    name: { el: 'Βαρένικι με πατάτα', en: 'Varenyky with potato', ru: 'Вареники с картофелем' },
    minutes: 90,
    note: { el: 'πιο γρήγορα με δύο', en: 'quicker with two', ru: 'вдвоём быстрее' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.potatoes, 200, 'gram'),
      toBuy(INGREDIENTS.onion, 0.5),
      toBuy(INGREDIENTS.butter, 20, 'gram'),
      toBuy(INGREDIENTS.sourCream, 40, 'gram'),
      atHome(INGREDIENTS.flour, 125, 'gram'),
      atHome(INGREDIENTS.vegetableOil, 0.5, 'tablespoon'),
    ],
    steps: [
      step(
        {
          el: 'Καθάρισε τις πατάτες και βράσε τες σε αλατισμένο νερό μέχρι να μαλακώσουν πολύ. Στο μεταξύ, ανακάτεψε αλεύρι, λάδι, αλάτι και ζεστό νερό, λίγο πάνω από το μισό βάρος του αλευριού. Ζύμωσε και σκέπασε τη ζύμη.',
          en: 'Peel the potatoes and boil them in salted water until very soft. Meanwhile, mix the flour, oil, salt and hot water, a little over half the weight of the flour. Knead until smooth and cover the dough.',
          ru: 'Очисти картофель и отвари в подсоленной воде до полной мягкости. Тем временем смешай муку, масло, соль и горячую воду, чуть больше половины веса муки. Вымеси гладкое тесто и накрой.',
        },
        { minutes: 20 },
      ),
      step(
        {
          el: 'Στράγγισε τις πατάτες και λιώσε τες χωρίς γάλα. Ψιλόκοψε το κρεμμύδι και τηγάνισέ το στο βούτυρο σε χαμηλή φωτιά μέχρι να πάρει χρυσό χρώμα.',
          en: 'Drain the potatoes and mash them without milk. Fry the chopped onion in the butter over low heat until golden.',
          ru: 'Слей воду с картофеля и разомни его без молока. Обжарь измельчённый лук в сливочном масле на слабом огне до золотистого цвета.',
        },
        { minutes: 12 },
      ),
      step({
        el: 'Ανακάτεψε τις πατάτες με το μισό κρεμμύδι, αλάτι και πιπέρι. Άφησέ τες να κρυώσουν.',
        en: 'Mix the potatoes with half of the onion, salt and pepper. Let them cool.',
        ru: 'Смешай картофель с половиной лука, солью и перцем. Дай остыть.',
      }),
      step({
        el: 'Άνοιξε τη ζύμη λεπτή και κόψε κύκλους με ένα ποτήρι. Βάλε ένα κουταλάκι γέμιση σε κάθε κύκλο, δίπλωσε και τσίμπησε καλά τις άκρες.',
        en: 'Roll the dough out thin and cut circles with a glass. Put a teaspoon of filling on each circle, fold it and pinch the edges shut.',
        ru: 'Тонко раскатай тесто и вырежь кружки стаканом. Клади на каждый кружок чайную ложку начинки, складывай и плотно защипывай края.',
      }),
      step(
        {
          el: 'Βράσε τα λίγα λίγα σε αλατισμένο νερό. Όταν ανέβουν στην επιφάνεια, περίμενε ακόμα δύο λεπτά.',
          en: 'Boil them in batches in salted water. Once they float, give them two more minutes.',
          ru: 'Вари порциями в подсоленной воде. Когда всплывут, подожди ещё две минуты.',
        },
        { minutes: 5 },
      ),
      step({
        el: 'Ανακάτεψέ τα με το υπόλοιπο κρεμμύδι και το βούτυρο. Σέρβιρέ τα με ξινή κρέμα.',
        en: 'Toss them with the rest of the onion and butter. Serve with sour cream.',
        ru: 'Перемешай с оставшимся луком и маслом. Подавай со сметаной.',
      }),
    ],
  },
  {
    id: 'holubtsi',
    picture: 'leafy-green',
    cuisine: 'ukrainian',
    name: { el: 'Χολουμπτσί (λαχανοντολμάδες)', en: 'Holubtsi (cabbage rolls)', ru: 'Голубцы' },
    minutes: 130,
    note: { el: 'μία κατσαρόλα', en: 'one pot', ru: 'одна кастрюля' },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.cabbage, 250, 'gram'),
      toBuy(INGREDIENTS.groundPork, 125, 'gram'),
      toBuy(INGREDIENTS.rice, 35, 'gram'),
      toBuy(INGREDIENTS.onion, 0.5),
      toBuy(INGREDIENTS.carrot, 0.5),
      toBuy(INGREDIENTS.tomatoes, 100, 'gram'),
      toBuy(INGREDIENTS.sourCream, 40, 'gram'),
      atHome(INGREDIENTS.tomatoPaste, 1, 'tablespoon'),
      atHome(INGREDIENTS.bayLeaf, 0.5),
      atHome(INGREDIENTS.vegetableOil, 1, 'tablespoon'),
    ],
    steps: [
      step(
        {
          el: 'Βγάλε το κοτσάνι από το λάχανο και βράσε το ολόκληρο. Ξεκόλλα τα φύλλα όσο μαλακώνουν. Στο μεταξύ, μισοβράσε το ρύζι για επτά λεπτά και στράγγισέ το.',
          en: 'Cut out the core and boil the whole cabbage. Peel off the leaves as they soften. Meanwhile, half cook the rice for seven minutes and drain it.',
          ru: 'Вырежь кочерыжку и вари капусту целиком. Снимай листья по мере размягчения. Тем временем отвари рис до полуготовности, семь минут, и слей воду.',
        },
        { minutes: 12 },
      ),
      step(
        {
          el: 'Κόψε το χοντρό νεύρο από κάθε φύλλο. Τσιγάρισε το ψιλοκομμένο κρεμμύδι και το τριμμένο καρότο στο λάδι.',
          en: 'Trim the thick rib from each leaf. Fry the chopped onion and grated carrot in the oil.',
          ru: 'Срежь толстую прожилку с каждого листа. Обжарь измельчённый лук и тёртую морковь в масле.',
        },
        { minutes: 8 },
      ),
      step({
        el: 'Ανακάτεψε τον κιμά με το ρύζι, τα μισά τηγανισμένα λαχανικά, αλάτι και πιπέρι. Ανακάτεψε τα υπόλοιπα λαχανικά με τις ντομάτες, τον πελτέ και ένα ποτήρι νερό.',
        en: 'Mix the pork with the rice, half of the fried vegetables, salt and pepper. Mix the other vegetables with the tomatoes, tomato paste and a glass of water.',
        ru: 'Смешай фарш с рисом, половиной обжаренных овощей, солью и перцем. Смешай остальные овощи с помидорами, томатной пастой и стаканом воды.',
      }),
      step({
        el: 'Βάλε γέμιση σε κάθε φύλλο, δίπλωσε τα πλάγια και τύλιξε σφιχτά.',
        en: 'Put filling on each leaf, fold in the sides and roll it up tightly.',
        ru: 'Положи начинку на каждый лист, подверни края и туго сверни.',
      }),
      step(
        {
          el: 'Στρώσε τα στην κατσαρόλα με την ένωση προς τα κάτω. Ρίξε τη σάλτσα, τη δάφνη και νερό μέχρι να σκεπαστούν σχεδόν. Σιγόβρασε σκεπασμένα. Στο μεταξύ, βράσε πατάτες ή κόψε ψωμί.',
          en: 'Pack them in a pot, seam down. Add the sauce, bay leaf and water to almost cover them. Simmer with the lid on. Meanwhile, boil some potatoes or cut some bread.',
          ru: 'Плотно уложи в кастрюлю швом вниз. Добавь соус, лавровый лист и воду почти до верха. Туши под крышкой. Тем временем отвари картофель или нарежь хлеб.',
        },
        { minutes: 60 },
      ),
      step(
        {
          el: 'Άφησέ τα να σταθούν και σέρβιρέ τα με ξινή κρέμα.',
          en: 'Let them rest, then serve with sour cream.',
          ru: 'Дай постоять и подавай со сметаной.',
        },
        { minutes: 10 },
      ),
    ],
  },
  {
    id: 'deruny',
    picture: 'potato',
    cuisine: 'ukrainian',
    name: { el: 'Ντερουνί (πατατοκεφτέδες)', en: 'Deruny (potato pancakes)', ru: 'Деруны' },
    minutes: 35,
    note: { el: 'ένα τηγάνι', en: 'one pan', ru: 'одна сковорода' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.potatoes, 300, 'gram'),
      toBuy(INGREDIENTS.onion, 0.5),
      toBuy(INGREDIENTS.eggs, 0.5),
      toBuy(INGREDIENTS.sourCream, 50, 'gram'),
      atHome(INGREDIENTS.flour, 1, 'tablespoon'),
      atHome(INGREDIENTS.vegetableOil, 2, 'tablespoon'),
    ],
    steps: [
      step({
        el: 'Τρίψε τις πατάτες στην ψιλή πλευρά του τρίφτη. Τρίψε το κρεμμύδι και ανακάτεψέ το αμέσως με τις πατάτες, για να μη μαυρίσουν.',
        en: 'Grate the potatoes on the fine side of the grater. Grate the onion and mix it into the potatoes at once, so that they stay pale.',
        ru: 'Натри картофель на мелкой тёрке. Натри лук и сразу смешай с картофелем, чтобы он не потемнел.',
      }),
      step({
        el: 'Στύψε το πολύ υγρό. Ανακάτεψε με το αυγό, το αλεύρι, αλάτι και πιπέρι. Ζέστανε το λάδι σε φαρδύ τηγάνι.',
        en: 'Squeeze out most of the liquid. Mix in the egg, flour, salt and pepper. Heat the oil in a wide pan.',
        ru: 'Отожми лишнюю жидкость. Добавь яйцо, муку, соль и перец. Разогрей масло в широкой сковороде.',
      }),
      step(
        {
          el: 'Ρίξε κουταλιές από το μείγμα, πάτησέ τες ελαφρά και τηγάνισε μέχρι να ροδίσουν από κάτω.',
          en: 'Drop in spoonfuls, flatten them a little and fry until brown underneath.',
          ru: 'Выкладывай массу ложкой, слегка приплюсни и жарь, пока низ не подрумянится.',
        },
        { minutes: 4 },
      ),
      step(
        {
          el: 'Γύρισέ τα και ψήσε και την άλλη πλευρά. Συνέχισε έτσι με το υπόλοιπο μείγμα.',
          en: 'Turn them and fry the other side. Do the same with the rest.',
          ru: 'Переверни и обжарь с другой стороны. Так же пожарь остальные.',
        },
        { minutes: 4 },
      ),
      step({
        el: 'Σέρβιρέ τα αμέσως με ξινή κρέμα.',
        en: 'Serve straight away with sour cream.',
        ru: 'Сразу подавай со сметаной.',
      }),
    ],
  },
  {
    id: 'chicken-kyiv',
    picture: 'poultry-leg',
    cuisine: 'ukrainian',
    name: { el: 'Κοτόπουλο Κιέβου', en: 'Chicken Kyiv', ru: 'Котлета по-киевски' },
    minutes: 100,
    note: { el: 'μαζί με το πάγωμα', en: 'including the freezing', ru: 'вместе с заморозкой' },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.chickenBreast, 180, 'gram'),
      toBuy(INGREDIENTS.butter, 30, 'gram'),
      toBuy(INGREDIENTS.parsley, 0.25),
      toBuy(INGREDIENTS.eggs, 0.5),
      toBuy(INGREDIENTS.breadcrumbs, 40, 'gram'),
      atHome(INGREDIENTS.garlic, 0.5, 'clove'),
      atHome(INGREDIENTS.flour, 2, 'tablespoon'),
      { ...atHome(INGREDIENTS.vegetableOil, 4, 'tablespoon'), eatenShare: 0.4 },
    ],
    steps: [
      step(
        {
          el: 'Ανακάτεψε μαλακό βούτυρο με μαϊντανό, λιωμένο σκόρδο και αλάτι. Πλάσε ένα ραβδάκι για κάθε άτομο και βάλε τα στην κατάψυξη. Στο μεταξύ, άνοιξε τα στήθη στη μέση και χτύπα τα ανάμεσα σε δύο φύλλα λαδόκολλας, μέχρι να γίνουν λεπτά.',
          en: 'Mix soft butter with chopped parsley, crushed garlic and salt. Shape one stick for each person and put them in the freezer. Meanwhile, butterfly the breasts and pound them thin between two sheets of baking paper.',
          ru: 'Смешай мягкое масло с петрушкой, давленым чесноком и солью. Сформируй по брусочку на человека и убери в морозилку. Тем временем разрежь филе книжкой и тонко отбей между двумя листами пергамента.',
        },
        { minutes: 30 },
      ),
      step({
        el: 'Αλάτισε το κοτόπουλο. Τύλιξε το καθένα γύρω από ένα ραβδάκι βούτυρο, χωρίς να μείνει κανένα άνοιγμα. Βάλε σε τρία πιάτα το αλεύρι, το χτυπημένο αυγό και τη φρυγανιά.',
        en: 'Salt the chicken. Wrap each piece around a stick of butter, leaving no gaps. Set out three plates with flour, beaten egg and breadcrumbs.',
        ru: 'Посоли курицу. Оберни каждым куском брусочек масла так, чтобы не осталось щелей. Приготовь три тарелки: с мукой, взбитым яйцом и сухарями.',
      }),
      step(
        {
          el: 'Πέρασέ τα από αλεύρι, αυγό και φρυγανιά και μετά ξανά από αυγό και φρυγανιά. Βάλε τα στην κατάψυξη να σφίξουν. Στο μεταξύ, άναψε τον φούρνο στους 180° και βράσε πατάτες.',
          en: 'Coat them in flour, egg and breadcrumbs, then egg and breadcrumbs again. Firm them up in the freezer. Meanwhile, heat the oven to 180° and boil some potatoes.',
          ru: 'Обваляй в муке, яйце и сухарях, затем ещё раз в яйце и сухарях. Убери в морозилку, чтобы схватились. Тем временем разогрей духовку до 180° и отвари картофель.',
        },
        { minutes: 20 },
      ),
      step(
        {
          el: 'Τηγάνισέ τα στο καυτό λάδι, γυρίζοντάς τα, μέχρι να ροδίσουν παντού.',
          en: 'Fry them in the hot oil, turning them, until golden all over.',
          ru: 'Обжарь в горячем масле, переворачивая, до золотистой корочки со всех сторон.',
        },
        { minutes: 5 },
      ),
      step(
        {
          el: 'Ψήσε τα στους 180° μέχρι το κρέας να φτάσει τους 74°.',
          en: 'Bake at 180° until the meat reaches 74°.',
          ru: 'Запекай при 180°, пока мясо не прогреется до 74°.',
        },
        { minutes: 20 },
      ),
      step({
        el: 'Σέρβιρέ τα και κόψε τα προσεκτικά. Το βούτυρο μέσα καίει.',
        en: 'Serve and cut carefully. The butter inside is very hot.',
        ru: 'Подавай и разрезай осторожно. Масло внутри очень горячее.',
      }),
    ],
  },
  {
    id: 'syrnyky',
    picture: 'pancakes',
    cuisine: 'ukrainian',
    name: { el: 'Σίρνικι (τηγανίτες με τυρί)', en: 'Syrnyky (cheese pancakes)', ru: 'Сырники' },
    minutes: 25,
    note: { el: 'για πρωινό', en: 'for breakfast', ru: 'на завтрак' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.farmerCheese, 200, 'gram'),
      toBuy(INGREDIENTS.eggs, 0.5),
      toBuy(INGREDIENTS.sourCream, 40, 'gram'),
      atHome(INGREDIENTS.flour, 2, 'tablespoon'),
      atHome(INGREDIENTS.sugar, 1, 'tablespoon'),
      atHome(INGREDIENTS.honey, 1, 'tablespoon'),
      atHome(INGREDIENTS.vegetableOil, 1, 'tablespoon'),
    ],
    steps: [
      step({
        el: 'Λιώσε το τυρί με ένα πιρούνι. Αν είναι υγρό, στράγγισέ το πρώτα σε ένα πανί.',
        en: 'Mash the cheese with a fork. If it is wet, squeeze it in a cloth first.',
        ru: 'Разомни творог вилкой. Если он влажный, сначала отожми его в ткани.',
      }),
      step({
        el: 'Ανακάτεψε το αυγό, τη ζάχαρη, λίγο αλάτι και το μισό αλεύρι. Άπλωσε το υπόλοιπο αλεύρι σε ένα πιάτο.',
        en: 'Mix in the egg, sugar, a little salt and half of the flour. Spread the rest of the flour on a plate.',
        ru: 'Вмешай яйцо, сахар, щепотку соли и половину муки. Рассыпь оставшуюся муку по тарелке.',
      }),
      step({
        el: 'Πλάσε χοντρά, στρογγυλά κομμάτια και αλεύρωσέ τα. Ζέστανε το λάδι σε μέτρια προς χαμηλή φωτιά.',
        en: 'Shape thick round cakes and coat them in the flour. Heat the oil over medium-low heat.',
        ru: 'Сформируй толстые круглые лепёшки и обваляй в муке. Разогрей масло на огне чуть ниже среднего.',
      }),
      step(
        {
          el: 'Τηγάνισέ τα μέχρι να ροδίσουν από κάτω.',
          en: 'Fry until golden underneath.',
          ru: 'Жарь, пока низ не станет золотистым.',
        },
        { minutes: 4 },
      ),
      step(
        {
          el: 'Γύρισέ τα, σκέπασε το τηγάνι και ψήσε την άλλη πλευρά.',
          en: 'Turn them, cover the pan and cook the other side.',
          ru: 'Переверни, накрой сковороду и готовь другую сторону.',
        },
        { minutes: 4 },
      ),
      step({
        el: 'Σέρβιρέ τα ζεστά με ξινή κρέμα και μέλι.',
        en: 'Serve warm with sour cream and honey.',
        ru: 'Подавай тёплыми со сметаной и мёдом.',
      }),
    ],
  },
  {
    id: 'banosh',
    picture: 'ear-of-corn',
    cuisine: 'ukrainian',
    name: { el: 'Μπάνος (καλαμποκάλευρο με κρέμα)', en: 'Banosh (creamy cornmeal)', ru: 'Банош' },
    minutes: 45,
    note: { el: 'από τα Καρπάθια', en: 'from the Carpathians', ru: 'из Карпат' },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.cornmeal, 60, 'gram'),
      toBuy(INGREDIENTS.sourCream, 150, 'gram'),
      toBuy(INGREDIENTS.smokedPork, 60, 'gram'),
      toBuy(INGREDIENTS.mushrooms, 75, 'gram'),
      toBuy(INGREDIENTS.brynza, 40, 'gram'),
    ],
    steps: [
      step(
        {
          el: 'Κόψε τα μανιτάρια σε φέτες. Κόψε την πανσέτα σε κυβάκια και τηγάνισέ τη μέχρι να γίνει τραγανή. Βγάλ’ τη και κράτησε το λίπος.',
          en: 'Slice the mushrooms. Dice the pork belly and fry until crisp. Lift it out and keep the fat.',
          ru: 'Нарежь грибы. Нарежь грудинку кубиками и обжарь до хруста. Вынь её и оставь жир.',
        },
        { minutes: 8 },
      ),
      step(
        {
          el: 'Τρίψε το τυρί. Τηγάνισε τα μανιτάρια στο λίπος.',
          en: 'Crumble the cheese. Fry the mushrooms in the fat.',
          ru: 'Раскроши брынзу. Обжарь грибы в этом жире.',
        },
        { minutes: 8 },
      ),
      step({
        el: 'Ζέστανε σε κατσαρόλα την ξινή κρέμα με άλλο τόσο νερό και λίγο αλάτι, μέχρι να αρχίσει να βράζει.',
        en: 'In a pot, heat the sour cream with the same amount of water and a little salt until it just starts to boil.',
        ru: 'Нагрей в кастрюле сметану с таким же количеством воды и щепоткой соли, пока не начнёт закипать.',
      }),
      step(
        {
          el: 'Ρίξε το καλαμποκάλευρο σαν βροχή. Ανακάτευε συνέχεια σε χαμηλή φωτιά μέχρι να πήξει και να ξεκολλάει από την κατσαρόλα.',
          en: 'Rain in the cornmeal. Stir all the time over low heat until thick and coming away from the pot.',
          ru: 'Всыпь крупу тонкой струйкой. Постоянно мешай на слабом огне, пока каша не загустеет и не начнёт отставать от стенок.',
        },
        { minutes: 15 },
      ),
      step(
        {
          el: 'Σκέπασε και άφησέ το να σταθεί.',
          en: 'Cover and let it rest.',
          ru: 'Накрой и дай постоять.',
        },
        { minutes: 5 },
      ),
      step({
        el: 'Σέρβιρέ το με το τυρί, τα μανιτάρια και την πανσέτα από πάνω.',
        en: 'Serve topped with the cheese, mushrooms and pork belly.',
        ru: 'Подавай, выложив сверху брынзу, грибы и грудинку.',
      }),
    ],
  },
  {
    id: 'nalysnyky',
    picture: 'pancakes',
    cuisine: 'ukrainian',
    name: {
      el: 'Ναλίσνικι (κρέπες με τυρί)',
      en: 'Nalysnyky (cheese crêpes)',
      ru: 'Налистники с творогом',
    },
    minutes: 75,
    note: { el: 'με άνηθο', en: 'with dill', ru: 'с укропом' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.milk, 120, 'milliliter'),
      toBuy(INGREDIENTS.eggs, 1),
      toBuy(INGREDIENTS.farmerCheese, 120, 'gram'),
      toBuy(INGREDIENTS.dill, 0.25),
      toBuy(INGREDIENTS.butter, 15, 'gram'),
      toBuy(INGREDIENTS.sourCream, 40, 'gram'),
      atHome(INGREDIENTS.flour, 50, 'gram'),
      atHome(INGREDIENTS.vegetableOil, 0.5, 'tablespoon'),
    ],
    steps: [
      step(
        {
          el: 'Χτύπα τα μισά αυγά με το γάλα, το αλεύρι, το λάδι και λίγο αλάτι, μέχρι να μην έχει σβόλους. Άφησε το μείγμα να ξεκουραστεί. Στο μεταξύ, ανακάτεψε το τυρί με τα υπόλοιπα αυγά, τον άνηθο και αλάτι.',
          en: 'Whisk half of the eggs with the milk, flour, oil and a little salt until smooth. Let the batter rest. Meanwhile, mix the cheese with the rest of the eggs, the chopped dill and salt.',
          ru: 'Взбей половину яиц с молоком, мукой, маслом и щепоткой соли до гладкости. Дай тесту постоять. Тем временем смешай творог с оставшимися яйцами, измельчённым укропом и солью.',
        },
        { minutes: 15 },
      ),
      step({
        el: 'Ψήσε λεπτές κρέπες σε καυτό, ελαφρά λαδωμένο τηγάνι, περίπου ένα λεπτό από κάθε πλευρά. Άπλωσε γέμιση στις έτοιμες κρέπες και τύλιξέ τες.',
        en: 'Cook thin crêpes in a hot, lightly oiled pan, about a minute on each side. Spread filling on the finished crêpes and roll them up.',
        ru: 'Жарь тонкие блинчики на горячей, слегка смазанной сковороде, примерно по минуте с каждой стороны. Клади начинку на готовые блинчики и сворачивай их.',
      }),
      step({
        el: 'Στρώσε τες σε βουτυρωμένο ταψί. Βάλε από πάνω το υπόλοιπο βούτυρο και τη μισή ξινή κρέμα.',
        en: 'Lay them in a buttered dish. Dot with the rest of the butter and half of the sour cream.',
        ru: 'Выложи в смазанную маслом форму. Сверху разложи оставшееся масло и половину сметаны.',
      }),
      step(
        {
          el: 'Σκέπασε και ψήσε στους 180° μέχρι να ζεσταθούν καλά ως μέσα.',
          en: 'Cover and bake at 180° until hot all the way through.',
          ru: 'Накрой и запекай при 180°, пока полностью не прогреются.',
        },
        { minutes: 20 },
      ),
      step({
        el: 'Σέρβιρέ τες με την υπόλοιπη ξινή κρέμα.',
        en: 'Serve with the rest of the sour cream.',
        ru: 'Подавай с оставшейся сметаной.',
      }),
    ],
  },
  {
    id: 'kulish',
    picture: 'pot-of-food',
    cuisine: 'ukrainian',
    name: { el: 'Κουλίς (κεχρί με πατάτες)', en: 'Kulish (millet and potato stew)', ru: 'Кулеш' },
    minutes: 55,
    note: { el: 'φαγητό των Κοζάκων', en: 'a Cossack dish', ru: 'блюдо казаков' },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.millet, 50, 'gram'),
      toBuy(INGREDIENTS.potatoes, 150, 'gram'),
      toBuy(INGREDIENTS.smokedPork, 60, 'gram'),
      toBuy(INGREDIENTS.onion, 0.5),
      toBuy(INGREDIENTS.carrot, 0.5),
      toBuy(INGREDIENTS.dill, 0.25),
      atHome(INGREDIENTS.garlic, 0.5, 'clove'),
    ],
    steps: [
      step(
        {
          el: 'Ψιλόκοψε το κρεμμύδι και κόψε το καρότο και τις πατάτες σε κύβους. Κόψε την πανσέτα σε κυβάκια και τηγάνισέ τη σε χαμηλή φωτιά μέχρι να ροδίσει και να βγάλει το λίπος της.',
          en: 'Chop the onion and dice the carrot and potatoes. Dice the pork belly and fry it gently until browned and the fat runs out.',
          ru: 'Измельчи лук, нарежь морковь и картофель кубиками. Нарежь грудинку кубиками и обжарь на слабом огне, пока она не подрумянится и не вытопится жир.',
        },
        { minutes: 8 },
      ),
      step(
        {
          el: 'Ξέπλυνε το κεχρί με ζεστό νερό μέχρι να βγαίνει καθαρό, για να μην πικρίζει. Ρίξε το κρεμμύδι και το καρότο στο λίπος και μαλάκωσέ τα.',
          en: 'Rinse the millet in hot water until it runs clear, so that it is not bitter. Add the onion and carrot to the fat and soften them.',
          ru: 'Промой пшено горячей водой, пока она не станет прозрачной, чтобы оно не горчило. Добавь лук и морковь и потуши до мягкости.',
        },
        { minutes: 6 },
      ),
      step(
        {
          el: 'Βάλε τις πατάτες, το κεχρί, αλάτι και σχεδόν μισό λίτρο νερό για κάθε άτομο. Σιγόβρασε, ανακατεύοντας πού και πού. Στο μεταξύ, ψιλόκοψε τον άνηθο και λιώσε το σκόρδο.',
          en: 'Add the potatoes, millet, salt and almost half a litre of water for each person. Simmer, stirring now and then. Meanwhile, chop the dill and crush the garlic.',
          ru: 'Добавь картофель, пшено, соль и почти пол-литра воды на человека. Вари на слабом огне, изредка помешивая. Тем временем измельчи укроп и раздави чеснок.',
        },
        { minutes: 25 },
      ),
      step(
        {
          el: 'Σβήσε τη φωτιά, ρίξε τον άνηθο και το σκόρδο και άφησέ το σκεπασμένο.',
          en: 'Turn off the heat, stir in the dill and garlic, and leave it covered.',
          ru: 'Выключи огонь, вмешай укроп и чеснок и оставь под крышкой.',
        },
        { minutes: 10 },
      ),
    ],
  },
  {
    id: 'pechenia',
    picture: 'potato',
    cuisine: 'ukrainian',
    name: {
      el: 'Πετσένια (χοιρινό με πατάτες)',
      en: 'Pechenia (pork and potato stew)',
      ru: 'Печеня (свинина с картофелем)',
    },
    minutes: 120,
    note: {
      el: 'κυρίως μόνο του στον φούρνο',
      en: 'mostly by itself in the oven',
      ru: 'в основном само в духовке',
    },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.pork, 180, 'gram'),
      toBuy(INGREDIENTS.potatoes, 300, 'gram'),
      toBuy(INGREDIENTS.mushrooms, 75, 'gram'),
      toBuy(INGREDIENTS.onion, 0.5),
      toBuy(INGREDIENTS.carrot, 0.5),
      toBuy(INGREDIENTS.sourCream, 40, 'gram'),
      atHome(INGREDIENTS.garlic, 1, 'clove'),
      atHome(INGREDIENTS.bayLeaf, 0.5),
      atHome(INGREDIENTS.vegetableOil, 1, 'tablespoon'),
    ],
    steps: [
      step(
        {
          el: 'Κόψε τα μανιτάρια, το κρεμμύδι και το καρότο. Κόψε το χοιρινό σε κύβους, αλάτισέ το και ρόδισέ το στο μισό λάδι σε σκεύος για τον φούρνο.',
          en: 'Slice the mushrooms, onion and carrot. Cut the pork into cubes, salt it and brown it in half of the oil in an ovenproof pot.',
          ru: 'Нарежь грибы, лук и морковь. Нарежь свинину кубиками, посоли и обжарь в половине масла в посуде для духовки.',
        },
        { minutes: 8 },
      ),
      step(
        {
          el: 'Καθάρισε τις πατάτες και κόψε τες σε μεγάλα κομμάτια. Βγάλε το κρέας. Τσιγάρισε τα μανιτάρια, το κρεμμύδι και το καρότο στο υπόλοιπο λάδι.',
          en: 'Peel the potatoes and cut them into large chunks. Lift out the meat. Fry the mushrooms, onion and carrot in the rest of the oil.',
          ru: 'Очисти картофель и нарежь крупными кусками. Вынь мясо. Обжарь грибы, лук и морковь в оставшемся масле.',
        },
        { minutes: 8 },
      ),
      step({
        el: 'Βάλε πάλι το κρέας με τις πατάτες, το σκόρδο, τη δάφνη και αλάτι. Ρίξε ζεστό νερό ως τη μέση. Άναψε τον φούρνο στους 180°.',
        en: 'Return the meat with the potatoes, garlic, bay leaf and salt. Pour in hot water to halfway up. Heat the oven to 180°.',
        ru: 'Верни мясо, добавь картофель, чеснок, лавровый лист и соль. Налей горячей воды до половины. Разогрей духовку до 180°.',
      }),
      step(
        {
          el: 'Σκέπασε και ψήσε στους 180° μέχρι να μαλακώσει πολύ το κρέας.',
          en: 'Cover and cook at 180° until the meat is very tender.',
          ru: 'Накрой и готовь при 180°, пока мясо не станет очень мягким.',
        },
        { minutes: 75 },
      ),
      step(
        {
          el: 'Ανακάτεψε την ξινή κρέμα και άφησέ το να σταθεί λίγο.',
          en: 'Stir in the sour cream and let it rest for a moment.',
          ru: 'Вмешай сметану и дай немного постоять.',
        },
        { minutes: 5 },
      ),
    ],
  },
  {
    id: 'vinehret',
    picture: 'green-salad',
    cuisine: 'ukrainian',
    name: { el: 'Βινεγκρέτ (σαλάτα με παντζάρι)', en: 'Vinehret (beetroot salad)', ru: 'Винегрет' },
    minutes: 110,
    note: { el: 'κυρίως βράσιμο', en: 'mostly boiling', ru: 'в основном варка' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.beetroot, 120, 'gram'),
      toBuy(INGREDIENTS.potatoes, 100, 'gram'),
      toBuy(INGREDIENTS.carrot, 0.5),
      toBuy(INGREDIENTS.pickles, 1),
      toBuy(INGREDIENTS.sauerkraut, 50, 'gram'),
      toBuy(INGREDIENTS.cannedBeans, 60, 'gram'),
      toBuy(INGREDIENTS.onion, 0.25),
      atHome(INGREDIENTS.vegetableOil, 1.5, 'tablespoon'),
    ],
    steps: [
      step(
        {
          el: 'Βράσε τα παντζάρια με τη φλούδα τους μέχρι να μπαίνει εύκολα το μαχαίρι. Τα μεγάλα θέλουν περισσότερη ώρα. Στο μεταξύ, βράσε σε άλλη κατσαρόλα τις πατάτες και τα καρότα με τη φλούδα, περίπου 25 λεπτά.',
          en: 'Boil the beetroot in its skin until a knife goes in easily. Large ones take longer. Meanwhile, boil the potatoes and carrots in their skins in another pot, about 25 minutes.',
          ru: 'Вари свёклу в кожуре, пока нож не будет входить легко. Крупная варится дольше. Тем временем в другой кастрюле отвари картофель и морковь в кожуре, около 25 минут.',
        },
        { minutes: 60 },
      ),
      step(
        {
          el: 'Στράγγισέ τα όλα και άφησέ τα να κρυώσουν. Στο μεταξύ, κόψε τα αγγουράκια και το κρεμμύδι σε κυβάκια. Ξέπλυνε τα φασόλια.',
          en: 'Drain everything and let it cool. Meanwhile, dice the pickles and onion. Rinse the beans.',
          ru: 'Слей воду и дай всему остыть. Тем временем нарежь огурцы и лук кубиками. Промой фасоль.',
        },
        { minutes: 30 },
      ),
      step({
        el: 'Καθάρισε τα παντζάρια, κόψε τα σε κυβάκια και ανακάτεψέ τα πρώτα με το λάδι, για να μη βάψουν τα υπόλοιπα. Καθάρισε και κόψε σε κυβάκια τις πατάτες και τα καρότα.',
        en: 'Peel and dice the beetroot. Mix it with the oil first, so that it doesn’t colour the rest. Peel and dice the potatoes and carrots.',
        ru: 'Очисти свёклу, нарежь кубиками и сначала смешай с маслом, чтобы она не окрасила остальное. Очисти и нарежь кубиками картофель и морковь.',
      }),
      step({
        el: 'Ανακάτεψε όλα τα υλικά με το ξινολάχανο. Δοκίμασε πριν βάλεις αλάτι.',
        en: 'Mix everything with the sauerkraut. Taste before adding salt.',
        ru: 'Смешай всё с квашеной капустой. Попробуй, прежде чем солить.',
      }),
    ],
  },
  {
    id: 'lazy-varenyky',
    picture: 'dumpling',
    cuisine: 'ukrainian',
    name: { el: 'Τεμπέλικα βαρένικι', en: 'Lazy varenyky', ru: 'Ленивые вареники' },
    minutes: 25,
    note: { el: 'για πρωινό', en: 'for breakfast', ru: 'на завтрак' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.farmerCheese, 180, 'gram'),
      toBuy(INGREDIENTS.eggs, 0.5),
      toBuy(INGREDIENTS.butter, 15, 'gram'),
      toBuy(INGREDIENTS.sourCream, 30, 'gram'),
      atHome(INGREDIENTS.flour, 40, 'gram'),
      atHome(INGREDIENTS.sugar, 1, 'tablespoon'),
    ],
    steps: [
      step({
        el: 'Λιώσε το τυρί με το αυγό, τη μισή ζάχαρη και λίγο αλάτι. Βάλε μια μεγάλη κατσαρόλα νερό να βράσει.',
        en: 'Mash the cheese with the egg, half of the sugar and a little salt. Bring a large pot of water to the boil.',
        ru: 'Разомни творог с яйцом, половиной сахара и щепоткой соли. Поставь кипятиться большую кастрюлю воды.',
      }),
      step({
        el: 'Πρόσθεσε το αλεύρι και ανακάτεψε μέχρι να γίνει μαλακή ζύμη. Αν κολλάει πολύ, βάλε λίγο ακόμα.',
        en: 'Add the flour and mix to a soft dough. If it is very sticky, add a little more.',
        ru: 'Добавь муку и замеси мягкое тесто. Если сильно липнет, добавь ещё немного.',
      }),
      step({
        el: 'Πλάσε ένα μακρύ κορδόνι σε αλευρωμένο πάγκο και κόψε το σε μικρά κομμάτια. Λιώσε το βούτυρο.',
        en: 'Roll it into a long rope on a floured surface and cut it into small pieces. Melt the butter.',
        ru: 'Раскатай на присыпанном мукой столе длинный жгут и нарежь небольшими кусочками. Растопи сливочное масло.',
      }),
      step(
        {
          el: 'Βράσε τα σε νερό που μόλις βράζει. Όταν ανέβουν στην επιφάνεια, περίμενε ακόμα δύο λεπτά.',
          en: 'Cook them in gently boiling water. Once they float, give them two more minutes.',
          ru: 'Вари в слабо кипящей воде. Когда всплывут, подожди ещё две минуты.',
        },
        { minutes: 4 },
      ),
      step({
        el: 'Βγάλε τα με τρυπητή κουτάλα και ανακάτεψέ τα με το βούτυρο και την υπόλοιπη ζάχαρη. Σέρβιρέ τα με ξινή κρέμα.',
        en: 'Lift them out with a slotted spoon and toss with the butter and the rest of the sugar. Serve with sour cream.',
        ru: 'Вынь шумовкой и перемешай со сливочным маслом и оставшимся сахаром. Подавай со сметаной.',
      }),
    ],
  },
  {
    id: 'green-borscht',
    picture: 'herb',
    cuisine: 'ukrainian',
    name: { el: 'Πράσινο μπορς', en: 'Green borscht', ru: 'Зелёный борщ' },
    minutes: 45,
    note: {
      el: 'με ξινολάπαθο, για την άνοιξη',
      en: 'with sorrel, for spring',
      ru: 'со щавелем, для весны',
    },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.sorrel, 50, 'gram'),
      toBuy(INGREDIENTS.potatoes, 150, 'gram'),
      toBuy(INGREDIENTS.eggs, 1),
      toBuy(INGREDIENTS.stock, 400, 'milliliter'),
      toBuy(INGREDIENTS.carrot, 0.25),
      toBuy(INGREDIENTS.onion, 0.25),
      toBuy(INGREDIENTS.springOnions, 1),
      toBuy(INGREDIENTS.dill, 0.25),
      toBuy(INGREDIENTS.sourCream, 30, 'gram'),
      atHome(INGREDIENTS.vegetableOil, 0.5, 'tablespoon'),
      atHome(INGREDIENTS.bayLeaf, 0.5),
    ],
    steps: [
      step(
        {
          el: 'Βάλε τον ζωμό να βράσει με τη δάφνη. Ρίξε τις πατάτες σε κύβους και βράσε τες μέχρι να μαλακώσουν. Στο μεταξύ, βράσε τα αυγά σφιχτά για δέκα λεπτά.',
          en: 'Bring the stock to the boil with the bay leaf. Add the diced potatoes and cook until tender. Meanwhile, hard-boil the eggs for ten minutes.',
          ru: 'Доведи бульон с лавровым листом до кипения. Положи картофель кубиками и вари до мягкости. Тем временем свари яйца вкрутую, десять минут.',
        },
        { minutes: 15 },
      ),
      step(
        {
          el: 'Πλύνε το ξινολάπαθο και κόψε το σε λωρίδες. Ψιλόκοψε τα κρεμμυδάκια και τον άνηθο. Μαλάκωσε το ψιλοκομμένο κρεμμύδι και το τριμμένο καρότο στο λάδι και βάλε τα στη σούπα.',
          en: 'Wash the sorrel and cut it into ribbons. Chop the spring onions and dill. Soften the chopped onion and grated carrot in the oil, then add them to the soup.',
          ru: 'Вымой щавель и нарежь полосками. Измельчи зелёный лук и укроп. Потуши измельчённый лук и тёртую морковь в масле и добавь в суп.',
        },
        { minutes: 6 },
      ),
      step(
        {
          el: 'Βάλε το ξινολάπαθο και βράσε το μόνο μέχρι να αλλάξει χρώμα.',
          en: 'Add the sorrel and cook only until it changes colour.',
          ru: 'Положи щавель и вари, только пока он не изменит цвет.',
        },
        { minutes: 3 },
      ),
      step({
        el: 'Σβήσε τη φωτιά και βάλε τα κρεμμυδάκια και τον άνηθο. Δοκίμασε πριν βάλεις αλάτι.',
        en: 'Turn off the heat and add the spring onions and dill. Taste before adding salt.',
        ru: 'Выключи огонь, добавь зелёный лук и укроп. Попробуй, прежде чем солить.',
      }),
      step({
        el: 'Σέρβιρέ το με το αυγό κομμένο στα δύο και ξινή κρέμα.',
        en: 'Serve with the egg cut in half and sour cream.',
        ru: 'Подавай с разрезанным пополам яйцом и сметаной.',
      }),
    ],
  },
  {
    id: 'kapusniak',
    picture: 'pot-of-food',
    cuisine: 'ukrainian',
    name: { el: 'Καπουσνιάκ με ξινολάχανο', en: 'Kapusniak (sauerkraut soup)', ru: 'Капустняк' },
    minutes: 110,
    note: {
      el: 'την επόμενη μέρα ακόμα καλύτερο',
      en: 'even better the next day',
      ru: 'на следующий день ещё вкуснее',
    },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.pork, 100, 'gram'),
      toBuy(INGREDIENTS.sauerkraut, 120, 'gram'),
      toBuy(INGREDIENTS.potatoes, 120, 'gram'),
      toBuy(INGREDIENTS.millet, 15, 'gram'),
      toBuy(INGREDIENTS.carrot, 0.25),
      toBuy(INGREDIENTS.onion, 0.25),
      toBuy(INGREDIENTS.dill, 0.25),
      toBuy(INGREDIENTS.sourCream, 30, 'gram'),
      atHome(INGREDIENTS.vegetableOil, 0.5, 'tablespoon'),
      atHome(INGREDIENTS.tomatoPaste, 0.5, 'tablespoon'),
      atHome(INGREDIENTS.bayLeaf, 0.5),
    ],
    steps: [
      step({
        el: 'Βάλε το χοιρινό σε κρύο νερό, μισό λίτρο για κάθε άτομο. Φέρε το σε βράση και ξάφρισε.',
        en: 'Put the pork in cold water, half a litre for each person. Bring to the boil and skim off the foam.',
        ru: 'Залей свинину холодной водой, пол-литра на человека. Доведи до кипения и сними пену.',
      }),
      step(
        {
          el: 'Βάλε τη δάφνη και σιγόβρασε μέχρι να μαλακώσει το κρέας. Στο μεταξύ, ψιλόκοψε το κρεμμύδι, τρίψε το καρότο και κόψε τις πατάτες σε κύβους.',
          en: 'Add the bay leaf and simmer until the meat is tender. Meanwhile, chop the onion, grate the carrot and dice the potatoes.',
          ru: 'Добавь лавровый лист и вари на слабом огне до мягкости мяса. Тем временем измельчи лук, натри морковь и нарежь картофель кубиками.',
        },
        { minutes: 60 },
      ),
      step(
        {
          el: 'Βάλε τις πατάτες και το πλυμένο κεχρί στη σούπα. Στο μεταξύ, τσιγάρισε το κρεμμύδι και το καρότο στο λάδι και μετά βάλε τον πελτέ.',
          en: 'Add the potatoes and the rinsed millet to the soup. Meanwhile, fry the onion and carrot in the oil, then stir in the tomato paste.',
          ru: 'Положи в суп картофель и промытое пшено. Тем временем обжарь лук и морковь в масле, затем добавь томатную пасту.',
        },
        { minutes: 15 },
      ),
      step(
        {
          el: 'Στύψε το ξινολάχανο. Βάλε το στη σούπα όταν μαλακώσουν οι πατάτες, μαζί με το τσιγαρισμένο κρεμμύδι και καρότο.',
          en: 'Squeeze the sauerkraut. Once the potatoes are soft, add it with the fried onion and carrot.',
          ru: 'Отожми капусту. Когда картофель станет мягким, добавь её вместе с обжаренными луком и морковью.',
        },
        { minutes: 15 },
      ),
      step({
        el: 'Βγάλε το κρέας, κόψε το σε κομμάτια και ξαναβάλε το στη σούπα. Δοκίμασε και βάλε αλάτι.',
        en: 'Lift out the meat, cut it up and return it to the soup. Taste and add salt.',
        ru: 'Вынь мясо, нарежь и верни в суп. Попробуй и посоли.',
      }),
      step({
        el: 'Σέρβιρέ το με άνηθο και ξινή κρέμα.',
        en: 'Serve with dill and sour cream.',
        ru: 'Подавай с укропом и сметаной.',
      }),
    ],
  },
  {
    id: 'mlyntsi',
    picture: 'pancakes',
    cuisine: 'ukrainian',
    name: {
      el: 'Μλίντσι (λεπτές κρέπες)',
      en: 'Mlyntsi (thin pancakes)',
      ru: 'Млинцы (тонкие блины)',
    },
    minutes: 40,
    note: { el: 'για πρωινό', en: 'for breakfast', ru: 'на завтрак' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.milk, 150, 'milliliter'),
      toBuy(INGREDIENTS.eggs, 0.5),
      toBuy(INGREDIENTS.butter, 10, 'gram'),
      toBuy(INGREDIENTS.sourCream, 30, 'gram'),
      atHome(INGREDIENTS.flour, 60, 'gram'),
      atHome(INGREDIENTS.honey, 1, 'tablespoon'),
      atHome(INGREDIENTS.sugar, 0.5, 'tablespoon'),
      atHome(INGREDIENTS.vegetableOil, 0.5, 'tablespoon'),
    ],
    steps: [
      step({
        el: 'Χτύπα το αυγό με τη ζάχαρη, λίγο αλάτι και το μισό γάλα.',
        en: 'Whisk the egg with the sugar, a little salt and half of the milk.',
        ru: 'Взбей яйцо с сахаром, щепоткой соли и половиной молока.',
      }),
      step({
        el: 'Ρίξε το αλεύρι και χτύπα μέχρι να μην έχει σβόλους. Μετά βάλε το υπόλοιπο γάλα και το λάδι.',
        en: 'Add the flour and whisk until there are no lumps. Then add the rest of the milk and the oil.',
        ru: 'Всыпь муку и взбей без комков. Затем влей оставшееся молоко и масло.',
      }),
      step(
        {
          el: 'Άφησε τον χυλό να ξεκουραστεί. Πρέπει να είναι λεπτός σαν κρέμα γάλακτος.',
          en: 'Let the batter rest. It should be as thin as cream.',
          ru: 'Дай тесту отдохнуть. Оно должно быть жидким, как сливки.',
        },
        { minutes: 15 },
      ),
      step({
        el: 'Ζέστανε καλά ένα τηγάνι με λίγο βούτυρο. Ρίξε μια μικρή κουτάλα χυλό και γύρνα το τηγάνι για να απλωθεί.',
        en: 'Heat a pan well with a little butter. Pour in a small ladle of batter and swirl to spread it.',
        ru: 'Хорошо разогрей сковороду с кусочком масла. Влей маленький половник теста и поверни сковороду, чтобы оно растеклось.',
      }),
      step({
        el: 'Ψήσε κάθε κρέπα περίπου ένα λεπτό από κάθε πλευρά και στοίβαξέ τες. Βάζε λίγο βούτυρο σε κάθε ζεστή κρέπα.',
        en: 'Cook each one for about a minute on each side and stack them. Put a little butter on each hot pancake.',
        ru: 'Жарь каждый блин около минуты с каждой стороны и складывай стопкой. Клади немного масла на каждый горячий блин.',
      }),
      step({
        el: 'Σέρβιρέ τες με ξινή κρέμα και μέλι.',
        en: 'Serve with sour cream and honey.',
        ru: 'Подавай со сметаной и мёдом.',
      }),
    ],
  },
  {
    id: 'pampushky',
    picture: 'garlic',
    cuisine: 'ukrainian',
    name: { el: 'Παμπούσκι με σκόρδο', en: 'Pampushky (garlic rolls)', ru: 'Пампушки с чесноком' },
    minutes: 125,
    note: { el: 'για δίπλα στο μπορς', en: 'to go with borscht', ru: 'к борщу' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.milk, 50, 'milliliter'),
      toBuy(INGREDIENTS.eggs, 0.25),
      toBuy(INGREDIENTS.dill, 0.25),
      atHome(INGREDIENTS.flour, 75, 'gram'),
      atHome(INGREDIENTS.vegetableOil, 1, 'tablespoon'),
      atHome(INGREDIENTS.garlic, 1, 'clove'),
      atHome(INGREDIENTS.yeast, 0.5, 'teaspoon'),
      atHome(INGREDIENTS.sugar, 0.5, 'teaspoon'),
    ],
    steps: [
      step({
        el: 'Ανακάτεψε το αλεύρι, τη μαγιά, τη ζάχαρη και λίγο αλάτι. Βάλε το γάλα χλιαρό και το μισό λάδι.',
        en: 'Mix the flour, yeast, sugar and a little salt. Add the milk, lukewarm, and half of the oil.',
        ru: 'Смешай муку, дрожжи, сахар и щепотку соли. Влей тёплое молоко и половину масла.',
      }),
      step(
        {
          el: 'Ζύμωσε μέχρι η ζύμη να γίνει λεία και ελαστική.',
          en: 'Knead until the dough is smooth and stretchy.',
          ru: 'Меси, пока тесто не станет гладким и эластичным.',
        },
        { minutes: 10 },
      ),
      step(
        {
          el: 'Σκέπασε τη ζύμη και άφησέ τη σε ζεστό μέρος μέχρι να διπλασιαστεί.',
          en: 'Cover the dough and leave it somewhere warm until doubled.',
          ru: 'Накрой тесто и оставь в тепле, пока оно не увеличится вдвое.',
        },
        { minutes: 60 },
      ),
      step(
        {
          el: 'Πλάσε μπαλάκια, δύο για κάθε άτομο, και βάλε τα κοντά κοντά σε λαδωμένο ταψί. Άφησέ τα να φουσκώσουν ξανά. Στο μεταξύ, άναψε τον φούρνο στους 190° και χτύπα το αυγό.',
          en: 'Shape balls, two for each person, and set them close together in an oiled tin. Let them rise again. Meanwhile, heat the oven to 190° and beat the egg.',
          ru: 'Скатай шарики, по два на человека, и уложи близко друг к другу в смазанную форму. Дай подняться ещё раз. Тем временем разогрей духовку до 190° и взбей яйцо.',
        },
        { minutes: 20 },
      ),
      step(
        {
          el: 'Άλειψέ τα με το αυγό και ψήσε στους 190° μέχρι να ροδίσουν. Στο μεταξύ, λιώσε το σκόρδο και ανακάτεψέ το με το υπόλοιπο λάδι, τον άνηθο και αλάτι.',
          en: 'Brush with the egg and bake at 190° until golden. Meanwhile, crush the garlic and mix it with the rest of the oil, the dill and salt.',
          ru: 'Смажь яйцом и выпекай при 190° до румяности. Тем временем раздави чеснок и смешай с оставшимся маслом, укропом и солью.',
        },
        { minutes: 20 },
      ),
      step({
        el: 'Άλειψε τα ζεστά ψωμάκια με το σκορδόλαδο.',
        en: 'Brush the hot rolls with the garlic oil.',
        ru: 'Смажь горячие пампушки чесночным маслом.',
      }),
    ],
  },
  {
    id: 'buckwheat-mushrooms',
    picture: 'brown-mushroom',
    cuisine: 'ukrainian',
    name: { el: 'Φαγόπυρο με μανιτάρια', en: 'Buckwheat with mushrooms', ru: 'Гречка с грибами' },
    minutes: 35,
    note: { el: 'απλό και χορταστικό', en: 'simple and filling', ru: 'просто и сытно' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.buckwheat, 75, 'gram'),
      toBuy(INGREDIENTS.mushrooms, 150, 'gram'),
      toBuy(INGREDIENTS.onion, 0.5),
      toBuy(INGREDIENTS.butter, 20, 'gram'),
      toBuy(INGREDIENTS.dill, 0.25),
      atHome(INGREDIENTS.vegetableOil, 0.5, 'tablespoon'),
    ],
    steps: [
      step(
        {
          el: 'Ξέπλυνε το φαγόπυρο. Βάλε για κάθε φλιτζάνι δύο φλιτζάνια νερό και αλάτι, σκέπασε και σιγόβρασε χωρίς να ανακατεύεις. Στο μεταξύ, κόψε τα μανιτάρια σε φέτες και ψιλόκοψε το κρεμμύδι.',
          en: 'Rinse the buckwheat. For each cup add two cups of water and some salt, cover and simmer without stirring. Meanwhile, slice the mushrooms and chop the onion.',
          ru: 'Промой гречку. На каждую чашку влей две чашки воды, посоли, накрой и вари на слабом огне, не мешая. Тем временем нарежь грибы ломтиками и измельчи лук.',
        },
        { minutes: 15 },
      ),
      step({
        el: 'Βγάλε το από τη φωτιά, βάλε το μισό βούτυρο και άφησέ το σκεπασμένο.',
        en: 'Take it off the heat, add half of the butter and leave it covered.',
        ru: 'Сними с огня, добавь половину масла и оставь под крышкой.',
      }),
      step(
        {
          el: 'Ψιλόκοψε τον άνηθο. Τηγάνισε τα μανιτάρια στο λάδι σε δυνατή φωτιά, μέχρι να φύγει το νερό τους και να ροδίσουν.',
          en: 'Chop the dill. Fry the mushrooms in the oil over high heat until their water is gone and they are golden.',
          ru: 'Измельчи укроп. Жарь грибы в растительном масле на сильном огне, пока не выпарится вода и они не зарумянятся.',
        },
        { minutes: 8 },
      ),
      step(
        {
          el: 'Χαμήλωσε τη φωτιά, βάλε το κρεμμύδι και το υπόλοιπο βούτυρο και μαγείρεψε μέχρι να γλυκάνει το κρεμμύδι.',
          en: 'Lower the heat, add the onion and the rest of the butter, and cook until the onion is sweet.',
          ru: 'Убавь огонь, добавь лук и оставшееся масло и готовь, пока лук не станет сладким.',
        },
        { minutes: 7 },
      ),
      step({
        el: 'Ανακάτεψέ τα με το φαγόπυρο, τον άνηθο, αλάτι και πιπέρι.',
        en: 'Mix with the buckwheat, dill, salt and pepper.',
        ru: 'Смешай с гречкой, укропом, солью и перцем.',
      }),
    ],
  },
  {
    id: 'olivier',
    picture: 'green-salad',
    cuisine: 'ukrainian',
    name: { el: 'Σαλάτα Ολιβιέ', en: 'Olivier salad', ru: 'Салат Оливье' },
    minutes: 70,
    note: { el: 'για γιορτές', en: 'for celebrations', ru: 'для праздников' },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.potatoes, 120, 'gram'),
      toBuy(INGREDIENTS.ham, 60, 'gram'),
      toBuy(INGREDIENTS.eggs, 1),
      toBuy(INGREDIENTS.carrot, 0.5),
      toBuy(INGREDIENTS.pickles, 1),
      toBuy(INGREDIENTS.peas, 40, 'gram'),
      toBuy(INGREDIENTS.springOnions, 1),
      toBuy(INGREDIENTS.mayonnaise, 40, 'gram'),
    ],
    steps: [
      step(
        {
          el: 'Βράσε τις πατάτες και το καρότο με τη φλούδα μέχρι να μαλακώσουν. Στο μεταξύ, βράσε τα αυγά σφιχτά για δέκα λεπτά και τον αρακά για τρία.',
          en: 'Boil the potatoes and carrot in their skins until tender. Meanwhile, hard-boil the eggs for ten minutes and cook the peas for three.',
          ru: 'Отвари картофель и морковь в кожуре до мягкости. Тем временем свари яйца вкрутую, десять минут, а горошек три минуты.',
        },
        { minutes: 25 },
      ),
      step(
        {
          el: 'Στράγγισέ τα όλα και άφησέ τα να κρυώσουν τελείως, αλλιώς η σαλάτα θα λασπώσει.',
          en: 'Drain everything and let it cool completely, or the salad turns mushy.',
          ru: 'Слей воду и дай всему полностью остыть, иначе салат размякнет.',
        },
        { minutes: 20 },
      ),
      step({
        el: 'Καθάρισε τις πατάτες, το καρότο και τα αυγά και κόψε τα σε μικρούς κύβους. Κόψε το ζαμπόν και τα αγγουράκια σε κύβους και ψιλόκοψε τα κρεμμυδάκια.',
        en: 'Peel the potatoes, carrot and eggs, and cut them into small cubes. Dice the ham and pickles and chop the spring onions.',
        ru: 'Очисти картофель, морковь и яйца и нарежь мелкими кубиками. Нарежь кубиками ветчину и огурцы и измельчи зелёный лук.',
      }),
      step({
        el: 'Ανακάτεψέ τα όλα απαλά με τον αρακά, τη μαγιονέζα και πιπέρι. Δοκίμασε πριν βάλεις αλάτι.',
        en: 'Gently mix everything with the peas, mayonnaise and pepper. Taste before adding salt.',
        ru: 'Аккуратно смешай всё с горошком, майонезом и перцем. Попробуй, прежде чем солить.',
      }),
      step({
        el: 'Κράτησέ τη στο ψυγείο μέχρι να τη σερβίρεις.',
        en: 'Keep it in the fridge until serving.',
        ru: 'Держи в холодильнике до подачи.',
      }),
    ],
  },
  {
    id: 'medivnyk',
    picture: 'honey-pot',
    cuisine: 'ukrainian',
    name: {
      el: 'Μεντίβνικ (κέικ με μέλι)',
      en: 'Medivnyk (honey cake)',
      ru: 'Медивнык (медовый кекс)',
    },
    minutes: 80,
    note: { el: 'ένα κέικ για οκτώ', en: 'one loaf for eight', ru: 'один кекс на восьмерых' },
    meat: false,
    sweet: true,
    ingredients: [
      toBuy(INGREDIENTS.sourCream, 15, 'gram'),
      toBuy(INGREDIENTS.eggs, 0.25),
      toBuy(INGREDIENTS.butter, 10, 'gram'),
      toBuy(INGREDIENTS.walnuts, 10, 'gram'),
      atHome(INGREDIENTS.flour, 30, 'gram'),
      atHome(INGREDIENTS.honey, 1, 'tablespoon'),
      atHome(INGREDIENTS.sugar, 10, 'gram'),
      atHome(INGREDIENTS.bakingPowder, 0.25, 'teaspoon'),
      atHome(INGREDIENTS.cinnamon, 0.25, 'teaspoon'),
    ],
    steps: [
      step({
        el: 'Άναψε τον φούρνο στους 170° και στρώσε μια μακρόστενη φόρμα με λαδόκολλα. Λιώσε το βούτυρο με το μέλι σε χαμηλή φωτιά και άφησέ τα να κρυώσουν λίγο.',
        en: 'Heat the oven to 170° and line a loaf tin with baking paper. Melt the butter with the honey over low heat and let it cool a little.',
        ru: 'Разогрей духовку до 170° и выстели прямоугольную форму бумагой для выпечки. Растопи масло с мёдом на слабом огне и дай немного остыть.',
      }),
      step({
        el: 'Χτύπα τα αυγά με τη ζάχαρη μέχρι να αφρίσουν. Βάλε το μέλι με το βούτυρο και την ξινή κρέμα. Χοντροκόψε τα καρύδια.',
        en: 'Beat the eggs with the sugar until foamy. Add the honey butter and the sour cream. Chop the walnuts.',
        ru: 'Взбей яйца с сахаром до пены. Добавь мёд с маслом и сметану. Поруби грецкие орехи.',
      }),
      step({
        el: 'Ανακάτεψε το αλεύρι, το μπέικιν πάουντερ, την κανέλα και λίγο αλάτι και βάλε τα στα υγρά. Σταμάτα μόλις ενωθούν και ρίξε τα καρύδια.',
        en: 'Mix the flour, baking powder, cinnamon and a little salt, and add to the wet mixture. Stop as soon as it comes together and fold in the walnuts.',
        ru: 'Смешай муку, разрыхлитель, корицу и щепотку соли и добавь к жидкой смеси. Перемешай только до однородности и всыпь орехи.',
      }),
      step(
        {
          el: 'Ψήσε στους 170° μέχρι ένα ξυλάκι στη μέση να βγαίνει καθαρό. Αν σκουραίνει νωρίς, σκέπασέ το με αλουμινόχαρτο.',
          en: 'Bake at 170° until a skewer in the middle comes out clean. If it darkens early, cover it with foil.',
          ru: 'Выпекай при 170°, пока шпажка из середины не выйдет сухой. Если рано темнеет, накрой фольгой.',
        },
        { minutes: 45 },
      ),
      step(
        {
          el: 'Άφησέ το να κρυώσει στη φόρμα. Την επόμενη μέρα είναι ακόμα καλύτερο.',
          en: 'Let it cool in the tin. It is even better the next day.',
          ru: 'Дай остыть в форме. На следующий день он ещё вкуснее.',
        },
        { minutes: 15 },
      ),
    ],
  },
  {
    id: 'chicken-noodle-soup',
    picture: 'steaming-bowl',
    cuisine: 'ukrainian',
    name: { el: 'Κοτόσουπα με φιδέ', en: 'Chicken noodle soup', ru: 'Куриный бульон с вермишелью' },
    minutes: 75,
    note: { el: 'ελαφριά και ζεστή', en: 'light and warming', ru: 'лёгкий и согревающий' },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.chicken, 200, 'gram'),
      toBuy(INGREDIENTS.vermicelli, 30, 'gram'),
      toBuy(INGREDIENTS.carrot, 0.5),
      toBuy(INGREDIENTS.onion, 0.25),
      toBuy(INGREDIENTS.celery, 0.5),
      toBuy(INGREDIENTS.dill, 0.25),
      atHome(INGREDIENTS.bayLeaf, 0.5),
    ],
    steps: [
      step({
        el: 'Βάλε το κοτόπουλο σε κρύο νερό και άφησέ το να πάρει βράση. Ξάφρισέ το.',
        en: 'Put the chicken in cold water and bring it to the boil. Skim off the foam.',
        ru: 'Залей курицу холодной водой и доведи до кипения. Сними пену.',
      }),
      step(
        {
          el: 'Ρίξε το κρεμμύδι ολόκληρο, το σέλερι, τη δάφνη και αλάτι. Σιγόβρασε χωρίς να κοχλάζει, για να μείνει διάφανος ο ζωμός.',
          en: 'Add the whole onion, celery, bay leaf and salt. Simmer very gently so that the broth stays clear.',
          ru: 'Добавь целую луковицу, сельдерей, лавровый лист и соль. Вари на самом слабом огне, чтобы бульон остался прозрачным.',
        },
        { minutes: 45 },
      ),
      step({
        el: 'Βγάλε το κοτόπουλο και τα λαχανικά. Ξεψάχνισε το κρέας και κόψε το καρότο σε λεπτές ροδέλες.',
        en: 'Take out the chicken and vegetables. Pull the meat off the bones and slice the carrot thinly.',
        ru: 'Вынь курицу и овощи. Сними мясо с костей и тонко нарежь морковь.',
      }),
      step(
        {
          el: 'Βράσε το καρότο στον ζωμό.',
          en: 'Cook the carrot in the broth.',
          ru: 'Отвари морковь в бульоне.',
        },
        { minutes: 8 },
      ),
      step(
        {
          el: 'Ρίξε τον φιδέ και το κρέας και βράσε μέχρι να μαλακώσει ο φιδές.',
          en: 'Add the noodles and chicken and cook until the noodles are soft.',
          ru: 'Добавь вермишель и мясо и вари, пока вермишель не станет мягкой.',
        },
        { minutes: 4 },
      ),
      step({
        el: 'Σέρβιρέ τη με ψιλοκομμένο άνηθο και πιπέρι.',
        en: 'Serve with chopped dill and pepper.',
        ru: 'Подавай с измельчённым укропом и перцем.',
      }),
    ],
  },
  {
    id: 'okroshka',
    picture: 'cucumber',
    cuisine: 'ukrainian',
    name: { el: 'Οκρόσκα (κρύα σούπα)', en: 'Okroshka (cold soup)', ru: 'Окрошка на кефире' },
    minutes: 40,
    note: { el: 'για ζεστές μέρες', en: 'for hot days', ru: 'для жарких дней' },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.kefir, 250, 'milliliter'),
      toBuy(INGREDIENTS.potatoes, 120, 'gram'),
      toBuy(INGREDIENTS.ham, 60, 'gram'),
      toBuy(INGREDIENTS.eggs, 1),
      toBuy(INGREDIENTS.cucumber, 0.5),
      toBuy(INGREDIENTS.radishes, 0.25),
      toBuy(INGREDIENTS.springOnions, 1),
      toBuy(INGREDIENTS.dill, 0.25),
      toBuy(INGREDIENTS.sourCream, 20, 'gram'),
    ],
    steps: [
      step(
        {
          el: 'Βράσε τις πατάτες με τη φλούδα μέχρι να μαλακώσουν.',
          en: 'Boil the potatoes in their skins until soft.',
          ru: 'Отвари картофель в мундире до мягкости.',
        },
        { minutes: 20 },
      ),
      step(
        {
          el: 'Βράσε τα αυγά σφιχτά. Κρύωσε τα αυγά και τις πατάτες σε κρύο νερό και καθάρισέ τα.',
          en: 'Boil the eggs hard. Cool the eggs and potatoes in cold water and peel them.',
          ru: 'Свари яйца вкрутую. Охлади яйца и картофель в холодной воде и почисти.',
        },
        { minutes: 9 },
      ),
      step({
        el: 'Κόψε τις πατάτες, τα αυγά, το ζαμπόν, το αγγούρι και τα ραπανάκια σε μικρά κυβάκια. Ψιλόκοψε τα κρεμμυδάκια και τον άνηθο.',
        en: 'Dice the potatoes, eggs, ham, cucumber and radishes small. Chop the spring onions and dill.',
        ru: 'Нарежь мелкими кубиками картофель, яйца, ветчину, огурец и редис. Измельчи зелёный лук и укроп.',
      }),
      step({
        el: 'Χτύπα το κεφίρ με την ξινή κρέμα και λίγο παγωμένο νερό. Αλάτισε.',
        en: 'Whisk the kefir with the sour cream and a little ice-cold water. Add salt.',
        ru: 'Взбей кефир со сметаной и небольшим количеством ледяной воды. Посоли.',
      }),
      step({
        el: 'Ανακάτεψέ τα όλα και σέρβιρε πολύ κρύα.',
        en: 'Mix everything and serve very cold.',
        ru: 'Всё смешай и подавай очень холодной.',
      }),
    ],
  },
  {
    id: 'sichenyky',
    picture: 'poultry-leg',
    cuisine: 'ukrainian',
    name: {
      el: 'Κεφτέδες κοτόπουλου με πουρέ',
      en: 'Chicken cutlets with mash',
      ru: 'Куриные котлеты с пюре',
    },
    minutes: 50,
    note: { el: 'σπιτικό φαγητό', en: 'home cooking', ru: 'по-домашнему' },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.groundChicken, 150, 'gram'),
      toBuy(INGREDIENTS.potatoes, 250, 'gram'),
      toBuy(INGREDIENTS.milk, 60, 'milliliter'),
      toBuy(INGREDIENTS.bread, 20, 'gram'),
      toBuy(INGREDIENTS.onion, 0.25),
      toBuy(INGREDIENTS.butter, 10, 'gram'),
      atHome(INGREDIENTS.breadcrumbs, 12, 'gram'),
      atHome(INGREDIENTS.vegetableOil, 1, 'tablespoon'),
    ],
    steps: [
      step(
        {
          el: 'Καθάρισε τις πατάτες, κόψε τες σε κομμάτια και βράσε τες σε αλατισμένο νερό μέχρι να μαλακώσουν.',
          en: 'Peel the potatoes, cut them into chunks and boil in salted water until soft.',
          ru: 'Почисти картофель, нарежь кусками и отвари в подсоленной воде до мягкости.',
        },
        { minutes: 20 },
      ),
      step({
        el: 'Μούλιασε το ψωμί στο μισό γάλα και τρίψε το κρεμμύδι. Ζύμωσέ τα με τον κιμά, αλάτι και πιπέρι.',
        en: 'Soak the bread in half of the milk and grate the onion. Knead both into the chicken with salt and pepper.',
        ru: 'Замочи хлеб в половине молока и натри лук. Вымеси их с фаршем, солью и перцем.',
      }),
      step({
        el: 'Πλάσε οβάλ μπιφτέκια με βρεγμένα χέρια και πέρασέ τα από τη φρυγανιά.',
        en: 'Shape oval patties with wet hands and coat them in the breadcrumbs.',
        ru: 'Мокрыми руками сформируй овальные котлеты и обваляй в сухарях.',
      }),
      step(
        {
          el: 'Τηγάνισέ τα στο λάδι σε μέτρια φωτιά, γυρίζοντάς τα, μέχρι να ροδίσουν και να μην είναι ροζ στη μέση.',
          en: 'Fry in the oil over medium heat, turning them, until golden and no longer pink inside.',
          ru: 'Жарь в масле на среднем огне, переворачивая, до румяности, пока внутри не останется розового.',
        },
        { minutes: 12 },
      ),
      step({
        el: 'Στράγγισε και λιώσε τις πατάτες με το βούτυρο και το υπόλοιπο γάλα ζεστό. Σέρβιρε μαζί.',
        en: 'Drain the potatoes and mash them with the butter and the rest of the milk, warmed. Serve together.',
        ru: 'Слей воду и разомни картофель с маслом и оставшимся тёплым молоком. Подавай вместе.',
      }),
    ],
  },
  {
    id: 'mushroom-barley-soup',
    picture: 'brown-mushroom',
    cuisine: 'ukrainian',
    name: {
      el: 'Μανιταρόσουπα με κριθάρι',
      en: 'Mushroom and barley soup',
      ru: 'Грибной суп с перловкой',
    },
    minutes: 65,
    note: { el: 'μία κατσαρόλα', en: 'one pot', ru: 'одна кастрюля' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.mushrooms, 120, 'gram'),
      toBuy(INGREDIENTS.pearlBarley, 30, 'gram'),
      toBuy(INGREDIENTS.potatoes, 120, 'gram'),
      toBuy(INGREDIENTS.carrot, 0.5),
      toBuy(INGREDIENTS.onion, 0.5),
      toBuy(INGREDIENTS.sourCream, 25, 'gram'),
      toBuy(INGREDIENTS.dill, 0.25),
      atHome(INGREDIENTS.bayLeaf, 0.5),
      atHome(INGREDIENTS.vegetableOil, 1, 'tablespoon'),
    ],
    steps: [
      step(
        {
          el: 'Ξέπλυνε το κριθάρι και βράσε το σε αλατισμένο νερό με τη δάφνη. Στο μεταξύ, κόψε τα μανιτάρια, τις πατάτες, το καρότο και το κρεμμύδι.',
          en: 'Rinse the barley and boil it in salted water with the bay leaf. Meanwhile, cut up the mushrooms, potatoes, carrot and onion.',
          ru: 'Промой перловку и вари в подсоленной воде с лавровым листом. Тем временем нарежь грибы, картофель, морковь и лук.',
        },
        { minutes: 30 },
      ),
      step(
        {
          el: 'Τηγάνισε τα μανιτάρια στο λάδι σε δυνατή φωτιά μέχρι να ροδίσουν. Ρίξε το κρεμμύδι και το καρότο και μαλάκωσέ τα.',
          en: 'Fry the mushrooms in the oil over high heat until browned. Add the onion and carrot and soften them.',
          ru: 'Обжарь грибы в масле на сильном огне до румяности. Добавь лук и морковь и потуши до мягкости.',
        },
        { minutes: 10 },
      ),
      step(
        {
          el: 'Ρίξε τα λαχανικά και τις πατάτες στο κριθάρι και σιγόβρασε μέχρι να μαλακώσουν όλα.',
          en: 'Add the vegetables and potatoes to the barley and simmer until everything is soft.',
          ru: 'Добавь овощи и картофель к перловке и вари на слабом огне до мягкости.',
        },
        { minutes: 18 },
      ),
      step({
        el: 'Βγάλε τη δάφνη. Σέρβιρέ τη με την ξινή κρέμα και ψιλοκομμένο άνηθο.',
        en: 'Take out the bay leaf. Serve with the sour cream and chopped dill.',
        ru: 'Вынь лавровый лист. Подавай со сметаной и измельчённым укропом.',
      }),
    ],
  },
  {
    id: 'goulash-buckwheat',
    picture: 'cut-of-meat',
    cuisine: 'ukrainian',
    name: { el: 'Γκούλας με φαγόπυρο', en: 'Goulash with buckwheat', ru: 'Гуляш с гречкой' },
    minutes: 115,
    note: { el: 'σιγοβράζει μόνο του', en: 'simmers by itself', ru: 'готовится само' },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.beef, 180, 'gram'),
      toBuy(INGREDIENTS.buckwheat, 70, 'gram'),
      toBuy(INGREDIENTS.onion, 0.5),
      toBuy(INGREDIENTS.carrot, 0.5),
      toBuy(INGREDIENTS.sourCream, 25, 'gram'),
      atHome(INGREDIENTS.tomatoPaste, 1, 'tablespoon'),
      atHome(INGREDIENTS.flour, 0.5, 'tablespoon'),
      atHome(INGREDIENTS.paprika, 1, 'teaspoon'),
      atHome(INGREDIENTS.bayLeaf, 0.5),
      atHome(INGREDIENTS.vegetableOil, 1, 'tablespoon'),
    ],
    steps: [
      step({
        el: 'Κόψε το μοσχάρι σε μικρά κομμάτια και σκούπισέ το. Ψιλόκοψε το κρεμμύδι και τρίψε το καρότο.',
        en: 'Cut the beef into small pieces and pat dry. Chop the onion and grate the carrot.',
        ru: 'Нарежь говядину небольшими кусочками и обсуши. Измельчи лук и натри морковь.',
      }),
      step(
        {
          el: 'Ρόδισε το κρέας στο λάδι σε δυνατή φωτιά, λίγο κάθε φορά.',
          en: 'Brown the beef in the oil over high heat, a little at a time.',
          ru: 'Обжарь мясо в масле на сильном огне небольшими порциями до румяности.',
        },
        { minutes: 8 },
      ),
      step(
        {
          el: 'Ρίξε το κρεμμύδι και το καρότο και μαλάκωσέ τα. Ανακάτεψε μέσα το αλεύρι, την πάπρικα και τον πελτέ.',
          en: 'Add the onion and carrot and soften them. Stir in the flour, paprika and tomato paste.',
          ru: 'Добавь лук и морковь и потуши до мягкости. Вмешай муку, паприку и томатную пасту.',
        },
        { minutes: 6 },
      ),
      step(
        {
          el: 'Ρίξε ζεστό νερό μέχρι να σκεπαστεί το κρέας, αλάτι και τη δάφνη. Σκέπασε και σιγόβρασε μέχρι να μαλακώσει.',
          en: 'Add hot water to cover the beef, salt and the bay leaf. Cover and simmer until tender.',
          ru: 'Залей мясо горячей водой, посоли и добавь лавровый лист. Накрой и туши до мягкости.',
        },
        { minutes: 75 },
      ),
      step(
        {
          el: 'Βράσε το φαγόπυρο σκεπασμένο σε διπλάσιο όγκο αλατισμένου νερού μέχρι να το πιει.',
          en: 'Cook the buckwheat, covered, in twice its volume of salted water until absorbed.',
          ru: 'Свари гречку под крышкой в двойном объёме подсоленной воды, пока вода не впитается.',
        },
        { minutes: 15 },
      ),
      step({
        el: 'Βγάλε τη δάφνη και ανακάτεψε την ξινή κρέμα στη σάλτσα. Σέρβιρε πάνω στο φαγόπυρο.',
        en: 'Take out the bay leaf and stir the sour cream into the sauce. Serve over the buckwheat.',
        ru: 'Вынь лавровый лист и вмешай сметану в соус. Подавай с гречкой.',
      }),
    ],
  },
  {
    id: 'braised-cabbage',
    picture: 'hot-dog',
    cuisine: 'ukrainian',
    name: {
      el: 'Λάχανο με λουκάνικο',
      en: 'Braised cabbage with sausage',
      ru: 'Тушёная капуста с колбасой',
    },
    minutes: 60,
    note: { el: 'μία κατσαρόλα', en: 'one pot', ru: 'одна кастрюля' },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.cabbage, 300, 'gram'),
      toBuy(INGREDIENTS.sausage, 120, 'gram'),
      toBuy(INGREDIENTS.onion, 0.5),
      toBuy(INGREDIENTS.carrot, 0.5),
      toBuy(INGREDIENTS.dill, 0.25),
      atHome(INGREDIENTS.tomatoPaste, 1, 'tablespoon'),
      atHome(INGREDIENTS.bayLeaf, 0.5),
      atHome(INGREDIENTS.vegetableOil, 0.5, 'tablespoon'),
    ],
    steps: [
      step({
        el: 'Κόψε το λάχανο σε λεπτές λωρίδες, το λουκάνικο σε ροδέλες και το κρεμμύδι σε φέτες. Τρίψε το καρότο.',
        en: 'Shred the cabbage, and slice the sausage and onion. Grate the carrot.',
        ru: 'Тонко нашинкуй капусту, нарежь колбасу кружками, а лук полукольцами. Натри морковь.',
      }),
      step(
        {
          el: 'Ρόδισε το λουκάνικο στο λάδι και βγάλε το σε ένα πιάτο.',
          en: 'Brown the sausage in the oil and set it aside.',
          ru: 'Обжарь колбасу в масле до румяности и отложи.',
        },
        { minutes: 6 },
      ),
      step(
        {
          el: 'Μαλάκωσε το κρεμμύδι και το καρότο στο ίδιο λάδι. Ρίξε τον πελτέ και ανακάτεψε.',
          en: 'Soften the onion and carrot in the same oil. Stir in the tomato paste.',
          ru: 'В том же масле потуши лук и морковь до мягкости. Вмешай томатную пасту.',
        },
        { minutes: 8 },
      ),
      step(
        {
          el: 'Ρίξε το λάχανο, τη δάφνη, αλάτι και λίγο νερό. Σκέπασε και σιγόβρασε μέχρι να μαλακώσει.',
          en: 'Add the cabbage, bay leaf, salt and a splash of water. Cover and cook gently until soft.',
          ru: 'Добавь капусту, лавровый лист, соль и немного воды. Накрой и туши до мягкости.',
        },
        { minutes: 30 },
      ),
      step(
        {
          el: 'Βάλε πίσω το λουκάνικο να ζεσταθεί. Βγάλε τη δάφνη και σέρβιρε με ψιλοκομμένο άνηθο.',
          en: 'Return the sausage to heat through. Take out the bay leaf and serve with chopped dill.',
          ru: 'Верни колбасу и прогрей. Вынь лавровый лист и подавай с измельчённым укропом.',
        },
        { minutes: 5 },
      ),
    ],
  },
  {
    id: 'eggplant-spread',
    picture: 'eggplant',
    cuisine: 'ukrainian',
    name: {
      el: 'Μελιτζάνα σε άλειμμα',
      en: 'Eggplant spread on bread',
      ru: 'Баклажанная икра с хлебом',
    },
    minutes: 75,
    note: { el: 'και κρύο', en: 'also good cold', ru: 'вкусна и холодной' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.eggplant, 300, 'gram'),
      toBuy(INGREDIENTS.redPepper, 0.5),
      toBuy(INGREDIENTS.freshTomatoes, 1),
      toBuy(INGREDIENTS.onion, 0.5),
      toBuy(INGREDIENTS.freshBread, 80, 'gram'),
      atHome(INGREDIENTS.garlic, 1, 'clove'),
      atHome(INGREDIENTS.vegetableOil, 1.5, 'tablespoon'),
    ],
    steps: [
      step(
        {
          el: 'Τρύπησε τις μελιτζάνες με ένα πιρούνι. Ψήσε τες ολόκληρες μαζί με την πιπεριά στους 200° μέχρι να μαλακώσουν πολύ.',
          en: 'Prick the eggplants with a fork. Roast them whole with the pepper at 200° until very soft.',
          ru: 'Наколи баклажаны вилкой. Запеки их целиком вместе с перцем при 200° до полной мягкости.',
        },
        { minutes: 40 },
      ),
      step({
        el: 'Άφησέ τες να κρυώσουν λίγο, ξεφλούδισέ τες και ψιλόκοψε τη σάρκα. Ψιλόκοψε και το κρεμμύδι, τις ντομάτες και το σκόρδο.',
        en: 'Let them cool a little, peel them and chop the flesh finely. Chop the onion, tomatoes and garlic too.',
        ru: 'Дай немного остыть, сними кожицу и мелко поруби мякоть. Измельчи также лук, помидоры и чеснок.',
      }),
      step(
        {
          el: 'Μαλάκωσε το κρεμμύδι στο λάδι μέχρι να ροδίσει ελαφρά.',
          en: 'Soften the onion in the oil until lightly golden.',
          ru: 'Потуши лук в масле до лёгкой золотистости.',
        },
        { minutes: 8 },
      ),
      step(
        {
          el: 'Ρίξε την ντομάτα και τα ψητά λαχανικά με αλάτι. Μαγείρεψε χωρίς καπάκι μέχρι να πήξει.',
          en: 'Add the tomatoes and roasted vegetables with salt. Cook without a lid until thick.',
          ru: 'Добавь помидоры и запечённые овощи, посоли. Туши без крышки до загустения.',
        },
        { minutes: 15 },
      ),
      step({
        el: 'Ανακάτεψε μέσα το σκόρδο και άφησέ το να κρυώσει. Σέρβιρέ το πάνω σε ψωμί.',
        en: 'Stir in the garlic and let it cool. Serve on the bread.',
        ru: 'Вмешай чеснок и дай остыть. Подавай на хлебе.',
      }),
    ],
  },
  {
    id: 'beetroot-prune-salad',
    picture: 'green-salad',
    cuisine: 'ukrainian',
    name: {
      el: 'Παντζάρια με δαμάσκηνα και καρύδια',
      en: 'Beetroot salad with prunes',
      ru: 'Салат из свёклы с черносливом',
    },
    minutes: 70,
    note: { el: 'για γιορτινό τραπέζι', en: 'for a festive table', ru: 'на праздничный стол' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.beetroot, 200, 'gram'),
      toBuy(INGREDIENTS.prunes, 30, 'gram'),
      toBuy(INGREDIENTS.walnuts, 20, 'gram'),
      toBuy(INGREDIENTS.sourCream, 25, 'gram'),
      atHome(INGREDIENTS.mayonnaise, 1, 'tablespoon'),
      atHome(INGREDIENTS.garlic, 0.5, 'clove'),
    ],
    steps: [
      step(
        {
          el: 'Βράσε τα παντζάρια ολόκληρα με τη φλούδα μέχρι να τρυπιούνται εύκολα.',
          en: 'Boil the beetroot whole in the skin until a knife goes in easily.',
          ru: 'Отвари свёклу целиком в кожуре, пока нож не будет входить легко.',
        },
        { minutes: 50 },
      ),
      step({
        el: 'Κρύωσέ τα σε κρύο νερό. Στο μεταξύ, μούλιασε τα δαμάσκηνα σε ζεστό νερό και χοντροκόψε τα καρύδια.',
        en: 'Cool them in cold water. Meanwhile, soak the prunes in hot water and chop the walnuts.',
        ru: 'Охлади в холодной воде. Тем временем замочи чернослив в горячей воде и поруби орехи.',
      }),
      step({
        el: 'Ξεφλούδισε και τρίψε τα παντζάρια στον χοντρό τρίφτη. Στράγγισε και κόψε τα δαμάσκηνα σε λωρίδες.',
        en: 'Peel the beetroot and grate it coarsely. Drain the prunes and cut them into strips.',
        ru: 'Почисти свёклу и натри на крупной тёрке. Слей воду с чернослива и нарежь его полосками.',
      }),
      step({
        el: 'Ανακάτεψε την ξινή κρέμα, τη μαγιονέζα, το λιωμένο σκόρδο και αλάτι. Ρίξε τα υπόλοιπα και ανακάτεψε.',
        en: 'Mix the sour cream, mayonnaise, crushed garlic and salt. Stir in the rest.',
        ru: 'Смешай сметану, майонез, толчёный чеснок и соль. Добавь остальное и перемешай.',
      }),
    ],
  },
  {
    id: 'cheese-bake',
    picture: 'cheese-wedge',
    cuisine: 'ukrainian',
    name: {
      el: 'Ζαπεκάνκα (γλυκό με τυρί)',
      en: 'Zapikanka (sweet cheese bake)',
      ru: 'Творожная запеканка',
    },
    minutes: 60,
    note: { el: 'και για πρωινό', en: 'for breakfast too', ru: 'и на завтрак' },
    meat: false,
    sweet: true,
    ingredients: [
      toBuy(INGREDIENTS.farmerCheese, 200, 'gram'),
      toBuy(INGREDIENTS.eggs, 0.5),
      toBuy(INGREDIENTS.sourCream, 30, 'gram'),
      toBuy(INGREDIENTS.raisins, 15, 'gram'),
      toBuy(INGREDIENTS.semolina, 15, 'gram'),
      atHome(INGREDIENTS.sugar, 1.5, 'tablespoon'),
      atHome(INGREDIENTS.vanilla, 0.25, 'teaspoon'),
      atHome(INGREDIENTS.butter, 5, 'gram'),
    ],
    steps: [
      step({
        el: 'Μούλιασε τις σταφίδες σε ζεστό νερό. Προθέρμανε τον φούρνο στους 180° και βουτύρωσε ένα μικρό ταψί.',
        en: 'Soak the raisins in hot water. Heat the oven to 180° and butter a small baking dish.',
        ru: 'Замочи изюм в горячей воде. Разогрей духовку до 180° и смажь маслом небольшую форму.',
      }),
      step({
        el: 'Λιώσε το τυρί με ένα πιρούνι. Ανακάτεψε τα αυγά, τη ζάχαρη, τη βανίλια, λίγο αλάτι και το σιμιγδάλι.',
        en: 'Mash the cheese with a fork. Mix in the eggs, sugar, vanilla, a little salt and the semolina.',
        ru: 'Разомни творог вилкой. Вмешай яйца, сахар, ваниль, щепотку соли и манку.',
      }),
      step(
        {
          el: 'Στράγγισε τις σταφίδες και ρίξε τες στο μείγμα. Άφησέ το να σταθεί για να φουσκώσει το σιμιγδάλι.',
          en: 'Drain the raisins and add them. Let the mixture stand so that the semolina swells.',
          ru: 'Слей воду с изюма и добавь его. Дай смеси постоять, чтобы манка набухла.',
        },
        { minutes: 10 },
      ),
      step(
        {
          el: 'Στρώσε το στο ταψί, άλειψε λίγη ξινή κρέμα από πάνω και ψήσε μέχρι να ροδίσει.',
          en: 'Spread it in the dish, brush with a little of the sour cream and bake until golden.',
          ru: 'Выложи в форму, смажь небольшим количеством сметаны и запекай до золотистой корочки.',
        },
        { minutes: 35 },
      ),
      step({
        el: 'Άφησέ το να κρυώσει λίγο πριν το κόψεις. Σέρβιρε με την υπόλοιπη ξινή κρέμα.',
        en: 'Let it cool a little before cutting. Serve with the rest of the sour cream.',
        ru: 'Дай немного остыть, прежде чем резать. Подавай с оставшейся сметаной.',
      }),
    ],
  },
  {
    id: 'sharlotka',
    picture: 'red-apple',
    cuisine: 'ukrainian',
    name: { el: 'Σαρλότκα (μηλόπιτα)', en: 'Sharlotka (apple cake)', ru: 'Шарлотка с яблоками' },
    minutes: 65,
    note: {
      el: 'για τέσσερις ή περισσότερους',
      en: 'best for four or more',
      ru: 'лучше на четверых и больше',
    },
    meat: false,
    sweet: true,
    ingredients: [
      toBuy(INGREDIENTS.apples, 1),
      toBuy(INGREDIENTS.eggs, 0.75),
      atHome(INGREDIENTS.sugar, 30, 'gram'),
      atHome(INGREDIENTS.flour, 30, 'gram'),
      atHome(INGREDIENTS.bakingPowder, 0.25, 'teaspoon'),
      atHome(INGREDIENTS.cinnamon, 0.25, 'teaspoon'),
      atHome(INGREDIENTS.butter, 5, 'gram'),
    ],
    steps: [
      step({
        el: 'Προθέρμανε τον φούρνο στους 180° και βουτύρωσε μια φόρμα. Κόψε τα μήλα σε λεπτές φέτες και ανακάτεψέ τα με την κανέλα.',
        en: 'Heat the oven to 180° and butter a cake tin. Slice the apples thinly and toss them with the cinnamon.',
        ru: 'Разогрей духовку до 180° и смажь форму маслом. Тонко нарежь яблоки и смешай с корицей.',
      }),
      step(
        {
          el: 'Χτύπα τα αυγά με τη ζάχαρη στο μίξερ μέχρι να ασπρίσουν και να αφρατέψουν πολύ.',
          en: 'Beat the eggs and sugar with a mixer until pale and very fluffy.',
          ru: 'Взбей яйца с сахаром миксером до светлой пышной массы.',
        },
        { minutes: 6 },
      ),
      step({
        el: 'Κοσκίνισε το αλεύρι με το μπέικιν πάουντερ και ανακάτεψέ το απαλά με μια σπάτουλα.',
        en: 'Sift in the flour and baking powder and fold gently with a spatula.',
        ru: 'Просей муку с разрыхлителем и осторожно вмешай лопаткой.',
      }),
      step({
        el: 'Βάλε τα μήλα στη φόρμα και περίχυσέ τα με το μείγμα.',
        en: 'Put the apples in the tin and pour the batter over them.',
        ru: 'Выложи яблоки в форму и залей тестом.',
      }),
      step(
        {
          el: 'Ψήσε μέχρι να βγαίνει στεγνή μια οδοντογλυφίδα. Μην ανοίξεις τον φούρνο την πρώτη μισή ώρα.',
          en: 'Bake until a toothpick comes out dry. Don’t open the oven for the first half hour.',
          ru: 'Выпекай, пока зубочистка не будет выходить сухой. Не открывай духовку первые полчаса.',
        },
        { minutes: 40 },
      ),
    ],
  },
  {
    id: 'kutia',
    picture: 'bowl-with-spoon',
    cuisine: 'ukrainian',
    name: {
      el: 'Κούτια (γλυκό των Χριστουγέννων)',
      en: 'Kutia (Christmas wheat pudding)',
      ru: 'Кутья',
    },
    minutes: 90,
    note: {
      el: 'μούλιασε το σιτάρι από το βράδυ',
      en: 'soak the wheat overnight',
      ru: 'пшеницу замочи с вечера',
    },
    meat: false,
    sweet: true,
    ingredients: [
      toBuy(INGREDIENTS.wheatBerries, 50, 'gram'),
      toBuy(INGREDIENTS.poppySeeds, 15, 'gram'),
      toBuy(INGREDIENTS.walnuts, 15, 'gram'),
      toBuy(INGREDIENTS.raisins, 15, 'gram'),
      atHome(INGREDIENTS.honey, 1.5, 'tablespoon'),
    ],
    steps: [
      step(
        {
          el: 'Στράγγισε το μουλιασμένο σιτάρι και βράσε το σε φρέσκο νερό με λίγο αλάτι μέχρι να μαλακώσει.',
          en: 'Drain the soaked wheat and boil it in fresh water with a little salt until soft.',
          ru: 'Слей воду с замоченной пшеницы и вари её в свежей воде с щепоткой соли до мягкости.',
        },
        { minutes: 70 },
      ),
      step({
        el: 'Στο μεταξύ, σκέπασε τον παπαρουνόσπορο με βραστό νερό. Κάνε το ίδιο με τις σταφίδες σε άλλο μπολ.',
        en: 'Meanwhile, cover the poppy seeds with boiling water. Do the same with the raisins in another bowl.',
        ru: 'Тем временем залей мак кипятком. В другой миске так же залей изюм.',
      }),
      step({
        el: 'Στράγγισε καλά τον παπαρουνόσπορο σε ψιλό σουρωτήρι και άλεσέ τον στο γουδί ή στο μπλέντερ μέχρι να γίνει σαν πάστα.',
        en: 'Drain the poppy seeds well in a fine sieve and grind them in a mortar or blender to a paste.',
        ru: 'Хорошо откинь мак на мелкое сито и разотри в ступке или блендере в пасту.',
      }),
      step({
        el: 'Στράγγισε το σιτάρι και τις σταφίδες και χοντροκόψε τα καρύδια.',
        en: 'Drain the wheat and raisins and chop the walnuts.',
        ru: 'Слей воду с пшеницы и изюма, поруби орехи.',
      }),
      step({
        el: 'Διάλυσε το μέλι σε λίγο ζεστό νερό. Ανακάτεψέ τα όλα και σέρβιρε χλιαρή ή κρύα.',
        en: 'Loosen the honey with a little warm water. Mix everything and serve lukewarm or cold.',
        ru: 'Разведи мёд небольшим количеством тёплой воды. Всё смешай и подавай тёплой или холодной.',
      }),
    ],
  },
];
