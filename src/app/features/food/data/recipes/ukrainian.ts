import { INGREDIENTS } from '../ingredients';
import type { RecipeDetails } from '../recipe';
import { atHome, step, toBuy } from '../recipe-parts';

/** Ukrainian dishes. */
export const UKRAINIAN_RECIPES: readonly RecipeDetails[] = [
  {
    id: 'borscht',
    cuisine: 'ukrainian',
    name: { el: 'Μπορς', en: 'Borscht', ru: 'Борщ' },
    image: 'dishes/borscht.svg',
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
          el: 'Βάλε τη δάφνη και αλάτι, μισοσκέπασε και σιγόβρασε μέχρι να μαλακώσει το κρέας.',
          en: 'Add the bay leaf and salt, half cover and simmer until the meat is tender.',
          ru: 'Добавь лавровый лист и соль, неплотно накрой и вари на слабом огне до мягкости мяса.',
        },
        {
          minutes: 90,
          b: {
            el: 'Κόψε το παντζάρι σε λεπτά μπαστουνάκια. Τρίψε το καρότο και ψιλόκοψε το κρεμμύδι.',
            en: 'Cut the beetroot into thin sticks. Grate the carrot and chop the onion.',
            ru: 'Нарежь свёклу тонкой соломкой. Натри морковь и измельчи лук.',
          },
        },
      ),
      step(
        {
          el: 'Τσιγάρισε το κρεμμύδι, το καρότο και το παντζάρι στο λάδι. Ρίξε το ξίδι για να κρατήσει το χρώμα και μετά τον πελτέ και μια κουτάλα ζωμό.',
          en: 'Fry the onion, carrot and beetroot in the oil. Add the vinegar to keep the colour, then the tomato paste and a ladle of broth.',
          ru: 'Обжарь лук, морковь и свёклу в масле. Влей уксус, чтобы сохранить цвет, затем добавь томатную пасту и половник бульона.',
        },
        {
          minutes: 12,
          a: {
            el: 'Κόψε τις πατάτες σε κύβους και το λάχανο σε λεπτές λωρίδες.',
            en: 'Dice the potatoes and shred the cabbage.',
            ru: 'Нарежь картофель кубиками, а капусту тонко нашинкуй.',
          },
        },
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
          el: 'Βάλε το λάχανο, το παντζάρι και το κρέας και σιγόβρασε.',
          en: 'Add the cabbage, the beetroot and the meat, and simmer.',
          ru: 'Добавь капусту, свёклу и мясо и вари на слабом огне.',
        },
        {
          minutes: 10,
          b: {
            el: 'Λιώσε το σκόρδο και ψιλόκοψε τον άνηθο.',
            en: 'Crush the garlic and chop the dill.',
            ru: 'Раздави чеснок и измельчи укроп.',
          },
        },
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
    cuisine: 'ukrainian',
    name: { el: 'Βαρένικι με πατάτα', en: 'Varenyky with potato', ru: 'Вареники с картофелем' },
    image: 'dishes/varenyky.svg',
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
          el: 'Καθάρισε τις πατάτες και βράσε τες σε αλατισμένο νερό μέχρι να μαλακώσουν πολύ.',
          en: 'Peel the potatoes and boil them in salted water until very soft.',
          ru: 'Очисти картофель и отвари в подсоленной воде до полной мягкости.',
        },
        {
          minutes: 20,
          b: {
            el: 'Ανακάτεψε αλεύρι, λάδι, αλάτι και ζεστό νερό, λίγο πάνω από το μισό βάρος του αλευριού. Ζύμωσε και σκέπασε τη ζύμη.',
            en: 'Mix the flour, oil, salt and hot water, a little over half the weight of the flour. Knead until smooth and cover the dough.',
            ru: 'Смешай муку, масло, соль и горячую воду, чуть больше половины веса муки. Вымеси гладкое тесто и накрой.',
          },
        },
      ),
      step(
        {
          el: 'Ψιλόκοψε το κρεμμύδι και τηγάνισέ το στο βούτυρο σε χαμηλή φωτιά μέχρι να πάρει χρυσό χρώμα.',
          en: 'Fry the chopped onion in the butter over low heat until golden.',
          ru: 'Обжарь измельчённый лук в сливочном масле на слабом огне до золотистого цвета.',
        },
        {
          minutes: 12,
          b: {
            el: 'Στράγγισε τις πατάτες και λιώσε τες χωρίς γάλα.',
            en: 'Drain the potatoes and mash them without milk.',
            ru: 'Слей воду с картофеля и разомни его без молока.',
          },
        },
      ),
      step({
        el: 'Ανακάτεψε τις πατάτες με το μισό κρεμμύδι, αλάτι και πιπέρι. Άφησέ τες να κρυώσουν.',
        en: 'Mix the potatoes with half of the onion, salt and pepper. Let them cool.',
        ru: 'Смешай картофель с половиной лука, солью и перцем. Дай остыть.',
      }),
      step(
        {
          el: 'Άνοιξε τη ζύμη λεπτή και κόψε κύκλους με ένα ποτήρι.',
          en: 'Roll the dough out thin and cut circles with a glass.',
          ru: 'Тонко раскатай тесто и вырежь кружки стаканом.',
        },
        {
          b: {
            el: 'Βάλε ένα κουταλάκι γέμιση σε κάθε κύκλο, δίπλωσε και τσίμπησε καλά τις άκρες.',
            en: 'Put a teaspoon of filling on each circle, fold it and pinch the edges shut.',
            ru: 'Клади на каждый кружок чайную ложку начинки, складывай и плотно защипывай края.',
          },
        },
      ),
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
    cuisine: 'ukrainian',
    name: { el: 'Χολουμπτσί (λαχανοντολμάδες)', en: 'Holubtsi (cabbage rolls)', ru: 'Голубцы' },
    image: 'dishes/holubtsi.svg',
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
          el: 'Βγάλε το κοτσάνι από το λάχανο και βράσε το ολόκληρο. Ξεκόλλα τα φύλλα όσο μαλακώνουν.',
          en: 'Cut out the core and boil the whole cabbage. Peel off the leaves as they soften.',
          ru: 'Вырежь кочерыжку и вари капусту целиком. Снимай листья по мере размягчения.',
        },
        {
          minutes: 12,
          b: {
            el: 'Μισοβράσε το ρύζι για επτά λεπτά και στράγγισέ το.',
            en: 'Half cook the rice for seven minutes and drain it.',
            ru: 'Отвари рис до полуготовности, семь минут, и слей воду.',
          },
        },
      ),
      step(
        {
          el: 'Τσιγάρισε το ψιλοκομμένο κρεμμύδι και το τριμμένο καρότο στο λάδι.',
          en: 'Fry the chopped onion and grated carrot in the oil.',
          ru: 'Обжарь измельчённый лук и тёртую морковь в масле.',
        },
        {
          minutes: 8,
          b: {
            el: 'Κόψε το χοντρό νεύρο από κάθε φύλλο.',
            en: 'Trim the thick rib from each leaf.',
            ru: 'Срежь толстую прожилку с каждого листа.',
          },
        },
      ),
      step(
        {
          el: 'Ανακάτεψε τον κιμά με το ρύζι, τα μισά τηγανισμένα λαχανικά, αλάτι και πιπέρι.',
          en: 'Mix the pork with the rice, half of the fried vegetables, salt and pepper.',
          ru: 'Смешай фарш с рисом, половиной обжаренных овощей, солью и перцем.',
        },
        {
          a: {
            el: 'Ανακάτεψε τα υπόλοιπα λαχανικά με τις ντομάτες, τον πελτέ και ένα ποτήρι νερό.',
            en: 'Mix the other vegetables with the tomatoes, tomato paste and a glass of water.',
            ru: 'Смешай остальные овощи с помидорами, томатной пастой и стаканом воды.',
          },
        },
      ),
      step({
        el: 'Βάλε γέμιση σε κάθε φύλλο, δίπλωσε τα πλάγια και τύλιξε σφιχτά.',
        en: 'Put filling on each leaf, fold in the sides and roll it up tightly.',
        ru: 'Положи начинку на каждый лист, подверни края и туго сверни.',
      }),
      step(
        {
          el: 'Στρώσε τα στην κατσαρόλα με την ένωση προς τα κάτω. Ρίξε τη σάλτσα, τη δάφνη και νερό μέχρι να σκεπαστούν σχεδόν. Σιγόβρασε σκεπασμένα.',
          en: 'Pack them in a pot, seam down. Add the sauce, bay leaf and water to almost cover them. Simmer with the lid on.',
          ru: 'Плотно уложи в кастрюлю швом вниз. Добавь соус, лавровый лист и воду почти до верха. Туши под крышкой.',
        },
        {
          minutes: 60,
          b: {
            el: 'Βράσε πατάτες ή κόψε ψωμί.',
            en: 'Boil some potatoes or cut some bread.',
            ru: 'Отвари картофель или нарежь хлеб.',
          },
        },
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
    cuisine: 'ukrainian',
    name: { el: 'Ντερουνί (πατατοκεφτέδες)', en: 'Deruny (potato pancakes)', ru: 'Деруны' },
    image: 'dishes/deruny.svg',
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
      step(
        {
          el: 'Τρίψε τις πατάτες στην ψιλή πλευρά του τρίφτη.',
          en: 'Grate the potatoes on the fine side of the grater.',
          ru: 'Натри картофель на мелкой тёрке.',
        },
        {
          b: {
            el: 'Τρίψε το κρεμμύδι και ανακάτεψέ το αμέσως με τις πατάτες, για να μη μαυρίσουν.',
            en: 'Grate the onion and mix it into the potatoes at once, so that they stay pale.',
            ru: 'Натри лук и сразу смешай с картофелем, чтобы он не потемнел.',
          },
        },
      ),
      step(
        {
          el: 'Στύψε το πολύ υγρό. Ανακάτεψε με το αυγό, το αλεύρι, αλάτι και πιπέρι.',
          en: 'Squeeze out most of the liquid. Mix in the egg, flour, salt and pepper.',
          ru: 'Отожми лишнюю жидкость. Добавь яйцо, муку, соль и перец.',
        },
        {
          a: {
            el: 'Ζέστανε το λάδι σε φαρδύ τηγάνι.',
            en: 'Heat the oil in a wide pan.',
            ru: 'Разогрей масло в широкой сковороде.',
          },
        },
      ),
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
        {
          minutes: 4,
          b: { el: 'Στρώσε το τραπέζι.', en: 'Set the table.', ru: 'Накрой на стол.' },
        },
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
    cuisine: 'ukrainian',
    name: { el: 'Κοτόπουλο Κιέβου', en: 'Chicken Kyiv', ru: 'Котлета по-киевски' },
    image: 'dishes/chicken-kyiv.svg',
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
          el: 'Ανακάτεψε μαλακό βούτυρο με μαϊντανό, λιωμένο σκόρδο και αλάτι. Πλάσε ένα ραβδάκι για κάθε άτομο και βάλε τα στην κατάψυξη.',
          en: 'Mix soft butter with chopped parsley, crushed garlic and salt. Shape one stick for each person and put them in the freezer.',
          ru: 'Смешай мягкое масло с петрушкой, давленым чесноком и солью. Сформируй по брусочку на человека и убери в морозилку.',
        },
        {
          minutes: 30,
          b: {
            el: 'Άνοιξε τα στήθη στη μέση και χτύπα τα ανάμεσα σε δύο φύλλα λαδόκολλας, μέχρι να γίνουν λεπτά.',
            en: 'Butterfly the breasts and pound them thin between two sheets of baking paper.',
            ru: 'Разрежь филе книжкой и тонко отбей между двумя листами пергамента.',
          },
        },
      ),
      step(
        {
          el: 'Αλάτισε το κοτόπουλο. Τύλιξε το καθένα γύρω από ένα ραβδάκι βούτυρο, χωρίς να μείνει κανένα άνοιγμα.',
          en: 'Salt the chicken. Wrap each piece around a stick of butter, leaving no gaps.',
          ru: 'Посоли курицу. Оберни каждым куском брусочек масла так, чтобы не осталось щелей.',
        },
        {
          b: {
            el: 'Βάλε σε τρία πιάτα το αλεύρι, το χτυπημένο αυγό και τη φρυγανιά.',
            en: 'Set out three plates with flour, beaten egg and breadcrumbs.',
            ru: 'Приготовь три тарелки: с мукой, взбитым яйцом и сухарями.',
          },
        },
      ),
      step(
        {
          el: 'Πέρασέ τα από αλεύρι, αυγό και φρυγανιά και μετά ξανά από αυγό και φρυγανιά. Βάλε τα στην κατάψυξη να σφίξουν.',
          en: 'Coat them in flour, egg and breadcrumbs, then egg and breadcrumbs again. Firm them up in the freezer.',
          ru: 'Обваляй в муке, яйце и сухарях, затем ещё раз в яйце и сухарях. Убери в морозилку, чтобы схватились.',
        },
        {
          minutes: 20,
          a: {
            el: 'Άναψε τον φούρνο στους 180° και βράσε πατάτες.',
            en: 'Heat the oven to 180° and boil some potatoes.',
            ru: 'Разогрей духовку до 180° и отвари картофель.',
          },
        },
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
    cuisine: 'ukrainian',
    name: { el: 'Σίρνικι (τηγανίτες με τυρί)', en: 'Syrnyky (cheese pancakes)', ru: 'Сырники' },
    image: 'dishes/syrnyky.svg',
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
      step(
        {
          el: 'Ανακάτεψε το αυγό, τη ζάχαρη, λίγο αλάτι και το μισό αλεύρι.',
          en: 'Mix in the egg, sugar, a little salt and half of the flour.',
          ru: 'Вмешай яйцо, сахар, щепотку соли и половину муки.',
        },
        {
          b: {
            el: 'Άπλωσε το υπόλοιπο αλεύρι σε ένα πιάτο.',
            en: 'Spread the rest of the flour on a plate.',
            ru: 'Рассыпь оставшуюся муку по тарелке.',
          },
        },
      ),
      step(
        {
          el: 'Πλάσε χοντρά, στρογγυλά κομμάτια και αλεύρωσέ τα.',
          en: 'Shape thick round cakes and coat them in the flour.',
          ru: 'Сформируй толстые круглые лепёшки и обваляй в муке.',
        },
        {
          b: {
            el: 'Ζέστανε το λάδι σε μέτρια προς χαμηλή φωτιά.',
            en: 'Heat the oil over medium-low heat.',
            ru: 'Разогрей масло на огне чуть ниже среднего.',
          },
        },
      ),
      step(
        {
          el: 'Τηγάνισέ τα μέχρι να ροδίσουν από κάτω.',
          en: 'Fry until golden underneath.',
          ru: 'Жарь, пока низ не станет золотистым.',
        },
        {
          minutes: 4,
          a: {
            el: 'Φτιάξε καφέ ή τσάι.',
            en: 'Make coffee or tea.',
            ru: 'Свари кофе или завари чай.',
          },
        },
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
    cuisine: 'ukrainian',
    name: { el: 'Μπάνος (καλαμποκάλευρο με κρέμα)', en: 'Banosh (creamy cornmeal)', ru: 'Банош' },
    image: 'dishes/banosh.svg',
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
          el: 'Κόψε την πανσέτα σε κυβάκια και τηγάνισέ τη μέχρι να γίνει τραγανή. Βγάλ’ τη και κράτησε το λίπος.',
          en: 'Dice the pork belly and fry until crisp. Lift it out and keep the fat.',
          ru: 'Нарежь грудинку кубиками и обжарь до хруста. Вынь её и оставь жир.',
        },
        {
          minutes: 8,
          b: { el: 'Κόψε τα μανιτάρια σε φέτες.', en: 'Slice the mushrooms.', ru: 'Нарежь грибы.' },
        },
      ),
      step(
        {
          el: 'Τηγάνισε τα μανιτάρια στο λίπος.',
          en: 'Fry the mushrooms in the fat.',
          ru: 'Обжарь грибы в этом жире.',
        },
        {
          minutes: 8,
          b: { el: 'Τρίψε το τυρί.', en: 'Crumble the cheese.', ru: 'Раскроши брынзу.' },
        },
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
        {
          minutes: 15,
          b: { el: 'Στρώσε το τραπέζι.', en: 'Set the table.', ru: 'Накрой на стол.' },
        },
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
    cuisine: 'ukrainian',
    name: {
      el: 'Ναλίσνικι (κρέπες με τυρί)',
      en: 'Nalysnyky (cheese crêpes)',
      ru: 'Налистники с творогом',
    },
    image: 'dishes/nalysnyky.svg',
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
          el: 'Χτύπα τα μισά αυγά με το γάλα, το αλεύρι, το λάδι και λίγο αλάτι, μέχρι να μην έχει σβόλους. Άφησε το μείγμα να ξεκουραστεί.',
          en: 'Whisk half of the eggs with the milk, flour, oil and a little salt until smooth. Let the batter rest.',
          ru: 'Взбей половину яиц с молоком, мукой, маслом и щепоткой соли до гладкости. Дай тесту постоять.',
        },
        {
          minutes: 15,
          b: {
            el: 'Ανακάτεψε το τυρί με τα υπόλοιπα αυγά, τον άνηθο και αλάτι.',
            en: 'Mix the cheese with the rest of the eggs, the chopped dill and salt.',
            ru: 'Смешай творог с оставшимися яйцами, измельчённым укропом и солью.',
          },
        },
      ),
      step(
        {
          el: 'Ψήσε λεπτές κρέπες σε καυτό, ελαφρά λαδωμένο τηγάνι, περίπου ένα λεπτό από κάθε πλευρά.',
          en: 'Cook thin crêpes in a hot, lightly oiled pan, about a minute on each side.',
          ru: 'Жарь тонкие блинчики на горячей, слегка смазанной сковороде, примерно по минуте с каждой стороны.',
        },
        {
          b: {
            el: 'Άπλωσε γέμιση στις έτοιμες κρέπες και τύλιξέ τες.',
            en: 'Spread filling on the finished crêpes and roll them up.',
            ru: 'Клади начинку на готовые блинчики и сворачивай их.',
          },
        },
      ),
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
        {
          minutes: 20,
          a: { el: 'Στρώσε το τραπέζι.', en: 'Set the table.', ru: 'Накрой на стол.' },
        },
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
    cuisine: 'ukrainian',
    name: { el: 'Κουλίς (κεχρί με πατάτες)', en: 'Kulish (millet and potato stew)', ru: 'Кулеш' },
    image: 'dishes/kulish.svg',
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
          el: 'Κόψε την πανσέτα σε κυβάκια και τηγάνισέ τη σε χαμηλή φωτιά μέχρι να ροδίσει και να βγάλει το λίπος της.',
          en: 'Dice the pork belly and fry it gently until browned and the fat runs out.',
          ru: 'Нарежь грудинку кубиками и обжарь на слабом огне, пока она не подрумянится и не вытопится жир.',
        },
        {
          minutes: 8,
          b: {
            el: 'Ψιλόκοψε το κρεμμύδι και κόψε το καρότο και τις πατάτες σε κύβους.',
            en: 'Chop the onion and dice the carrot and potatoes.',
            ru: 'Измельчи лук, нарежь морковь и картофель кубиками.',
          },
        },
      ),
      step(
        {
          el: 'Ρίξε το κρεμμύδι και το καρότο στο λίπος και μαλάκωσέ τα.',
          en: 'Add the onion and carrot to the fat and soften them.',
          ru: 'Добавь лук и морковь и потуши до мягкости.',
        },
        {
          minutes: 6,
          a: {
            el: 'Ξέπλυνε το κεχρί με ζεστό νερό μέχρι να βγαίνει καθαρό, για να μην πικρίζει.',
            en: 'Rinse the millet in hot water until it runs clear, so that it is not bitter.',
            ru: 'Промой пшено горячей водой, пока она не станет прозрачной, чтобы оно не горчило.',
          },
        },
      ),
      step(
        {
          el: 'Βάλε τις πατάτες, το κεχρί, αλάτι και σχεδόν μισό λίτρο νερό για κάθε άτομο. Σιγόβρασε, ανακατεύοντας πού και πού.',
          en: 'Add the potatoes, millet, salt and almost half a litre of water for each person. Simmer, stirring now and then.',
          ru: 'Добавь картофель, пшено, соль и почти пол-литра воды на человека. Вари на слабом огне, изредка помешивая.',
        },
        {
          minutes: 25,
          b: {
            el: 'Ψιλόκοψε τον άνηθο και λιώσε το σκόρδο.',
            en: 'Chop the dill and crush the garlic.',
            ru: 'Измельчи укроп и раздави чеснок.',
          },
        },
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
    cuisine: 'ukrainian',
    name: {
      el: 'Πετσένια (χοιρινό με πατάτες)',
      en: 'Pechenia (pork and potato stew)',
      ru: 'Печеня (свинина с картофелем)',
    },
    image: 'dishes/pechenia.svg',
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
          el: 'Κόψε το χοιρινό σε κύβους, αλάτισέ το και ρόδισέ το στο μισό λάδι σε σκεύος για τον φούρνο.',
          en: 'Cut the pork into cubes, salt it and brown it in half of the oil in an ovenproof pot.',
          ru: 'Нарежь свинину кубиками, посоли и обжарь в половине масла в посуде для духовки.',
        },
        {
          minutes: 8,
          b: {
            el: 'Κόψε τα μανιτάρια, το κρεμμύδι και το καρότο.',
            en: 'Slice the mushrooms, onion and carrot.',
            ru: 'Нарежь грибы, лук и морковь.',
          },
        },
      ),
      step(
        {
          el: 'Βγάλε το κρέας. Τσιγάρισε τα μανιτάρια, το κρεμμύδι και το καρότο στο υπόλοιπο λάδι.',
          en: 'Lift out the meat. Fry the mushrooms, onion and carrot in the rest of the oil.',
          ru: 'Вынь мясо. Обжарь грибы, лук и морковь в оставшемся масле.',
        },
        {
          minutes: 8,
          b: {
            el: 'Καθάρισε τις πατάτες και κόψε τες σε μεγάλα κομμάτια.',
            en: 'Peel the potatoes and cut them into large chunks.',
            ru: 'Очисти картофель и нарежь крупными кусками.',
          },
        },
      ),
      step(
        {
          el: 'Βάλε πάλι το κρέας με τις πατάτες, το σκόρδο, τη δάφνη και αλάτι. Ρίξε ζεστό νερό ως τη μέση.',
          en: 'Return the meat with the potatoes, garlic, bay leaf and salt. Pour in hot water to halfway up.',
          ru: 'Верни мясо, добавь картофель, чеснок, лавровый лист и соль. Налей горячей воды до половины.',
        },
        {
          a: {
            el: 'Άναψε τον φούρνο στους 180°.',
            en: 'Heat the oven to 180°.',
            ru: 'Разогрей духовку до 180°.',
          },
        },
      ),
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
    cuisine: 'ukrainian',
    name: { el: 'Βινεγκρέτ (σαλάτα με παντζάρι)', en: 'Vinehret (beetroot salad)', ru: 'Винегрет' },
    image: 'dishes/vinehret.svg',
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
          el: 'Βράσε τα παντζάρια με τη φλούδα τους μέχρι να μπαίνει εύκολα το μαχαίρι. Τα μεγάλα θέλουν περισσότερη ώρα.',
          en: 'Boil the beetroot in its skin until a knife goes in easily. Large ones take longer.',
          ru: 'Вари свёклу в кожуре, пока нож не будет входить легко. Крупная варится дольше.',
        },
        {
          minutes: 60,
          b: {
            el: 'Βράσε σε άλλη κατσαρόλα τις πατάτες και τα καρότα με τη φλούδα, περίπου 25 λεπτά.',
            en: 'Boil the potatoes and carrots in their skins in another pot, about 25 minutes.',
            ru: 'В другой кастрюле отвари картофель и морковь в кожуре, около 25 минут.',
          },
        },
      ),
      step(
        {
          el: 'Στράγγισέ τα όλα και άφησέ τα να κρυώσουν.',
          en: 'Drain everything and let it cool.',
          ru: 'Слей воду и дай всему остыть.',
        },
        {
          minutes: 30,
          b: {
            el: 'Κόψε τα αγγουράκια και το κρεμμύδι σε κυβάκια. Ξέπλυνε τα φασόλια.',
            en: 'Dice the pickles and onion. Rinse the beans.',
            ru: 'Нарежь огурцы и лук кубиками. Промой фасоль.',
          },
        },
      ),
      step(
        {
          el: 'Καθάρισε τα παντζάρια, κόψε τα σε κυβάκια και ανακάτεψέ τα πρώτα με το λάδι, για να μη βάψουν τα υπόλοιπα.',
          en: 'Peel and dice the beetroot. Mix it with the oil first, so that it doesn’t colour the rest.',
          ru: 'Очисти свёклу, нарежь кубиками и сначала смешай с маслом, чтобы она не окрасила остальное.',
        },
        {
          b: {
            el: 'Καθάρισε και κόψε σε κυβάκια τις πατάτες και τα καρότα.',
            en: 'Peel and dice the potatoes and carrots.',
            ru: 'Очисти и нарежь кубиками картофель и морковь.',
          },
        },
      ),
      step({
        el: 'Ανακάτεψε όλα τα υλικά με το ξινολάχανο. Δοκίμασε πριν βάλεις αλάτι.',
        en: 'Mix everything with the sauerkraut. Taste before adding salt.',
        ru: 'Смешай всё с квашеной капустой. Попробуй, прежде чем солить.',
      }),
    ],
  },
  {
    id: 'lazy-varenyky',
    cuisine: 'ukrainian',
    name: { el: 'Τεμπέλικα βαρένικι', en: 'Lazy varenyky', ru: 'Ленивые вареники' },
    image: 'dishes/lazy-varenyky.svg',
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
      step(
        {
          el: 'Λιώσε το τυρί με το αυγό, τη μισή ζάχαρη και λίγο αλάτι.',
          en: 'Mash the cheese with the egg, half of the sugar and a little salt.',
          ru: 'Разомни творог с яйцом, половиной сахара и щепоткой соли.',
        },
        {
          b: {
            el: 'Βάλε μια μεγάλη κατσαρόλα νερό να βράσει.',
            en: 'Bring a large pot of water to the boil.',
            ru: 'Поставь кипятиться большую кастрюлю воды.',
          },
        },
      ),
      step({
        el: 'Πρόσθεσε το αλεύρι και ανακάτεψε μέχρι να γίνει μαλακή ζύμη. Αν κολλάει πολύ, βάλε λίγο ακόμα.',
        en: 'Add the flour and mix to a soft dough. If it is very sticky, add a little more.',
        ru: 'Добавь муку и замеси мягкое тесто. Если сильно липнет, добавь ещё немного.',
      }),
      step(
        {
          el: 'Πλάσε ένα μακρύ κορδόνι σε αλευρωμένο πάγκο και κόψε το σε μικρά κομμάτια.',
          en: 'Roll it into a long rope on a floured surface and cut it into small pieces.',
          ru: 'Раскатай на присыпанном мукой столе длинный жгут и нарежь небольшими кусочками.',
        },
        { b: { el: 'Λιώσε το βούτυρο.', en: 'Melt the butter.', ru: 'Растопи сливочное масло.' } },
      ),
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
    cuisine: 'ukrainian',
    name: { el: 'Πράσινο μπορς', en: 'Green borscht', ru: 'Зелёный борщ' },
    image: 'dishes/green-borscht.svg',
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
          el: 'Βάλε τον ζωμό να βράσει με τη δάφνη. Ρίξε τις πατάτες σε κύβους και βράσε τες μέχρι να μαλακώσουν.',
          en: 'Bring the stock to the boil with the bay leaf. Add the diced potatoes and cook until tender.',
          ru: 'Доведи бульон с лавровым листом до кипения. Положи картофель кубиками и вари до мягкости.',
        },
        {
          minutes: 15,
          b: {
            el: 'Βράσε τα αυγά σφιχτά για δέκα λεπτά.',
            en: 'Hard-boil the eggs for ten minutes.',
            ru: 'Свари яйца вкрутую, десять минут.',
          },
        },
      ),
      step(
        {
          el: 'Μαλάκωσε το ψιλοκομμένο κρεμμύδι και το τριμμένο καρότο στο λάδι και βάλε τα στη σούπα.',
          en: 'Soften the chopped onion and grated carrot in the oil, then add them to the soup.',
          ru: 'Потуши измельчённый лук и тёртую морковь в масле и добавь в суп.',
        },
        {
          minutes: 6,
          a: {
            el: 'Πλύνε το ξινολάπαθο και κόψε το σε λωρίδες. Ψιλόκοψε τα κρεμμυδάκια και τον άνηθο.',
            en: 'Wash the sorrel and cut it into ribbons. Chop the spring onions and dill.',
            ru: 'Вымой щавель и нарежь полосками. Измельчи зелёный лук и укроп.',
          },
        },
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
    cuisine: 'ukrainian',
    name: { el: 'Καπουσνιάκ με ξινολάχανο', en: 'Kapusniak (sauerkraut soup)', ru: 'Капустняк' },
    image: 'dishes/kapusniak.svg',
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
          el: 'Βάλε τη δάφνη και σιγόβρασε μέχρι να μαλακώσει το κρέας.',
          en: 'Add the bay leaf and simmer until the meat is tender.',
          ru: 'Добавь лавровый лист и вари на слабом огне до мягкости мяса.',
        },
        {
          minutes: 60,
          a: {
            el: 'Ψιλόκοψε το κρεμμύδι, τρίψε το καρότο και κόψε τις πατάτες σε κύβους.',
            en: 'Chop the onion, grate the carrot and dice the potatoes.',
            ru: 'Измельчи лук, натри морковь и нарежь картофель кубиками.',
          },
        },
      ),
      step(
        {
          el: 'Βάλε τις πατάτες και το πλυμένο κεχρί στη σούπα.',
          en: 'Add the potatoes and the rinsed millet to the soup.',
          ru: 'Положи в суп картофель и промытое пшено.',
        },
        {
          minutes: 15,
          b: {
            el: 'Τσιγάρισε το κρεμμύδι και το καρότο στο λάδι και μετά βάλε τον πελτέ.',
            en: 'Fry the onion and carrot in the oil, then stir in the tomato paste.',
            ru: 'Обжарь лук и морковь в масле, затем добавь томатную пасту.',
          },
        },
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
    cuisine: 'ukrainian',
    name: {
      el: 'Μλίντσι (λεπτές κρέπες)',
      en: 'Mlyntsi (thin pancakes)',
      ru: 'Млинцы (тонкие блины)',
    },
    image: 'dishes/mlyntsi.svg',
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
      step(
        {
          el: 'Ψήσε κάθε κρέπα περίπου ένα λεπτό από κάθε πλευρά και στοίβαξέ τες.',
          en: 'Cook each one for about a minute on each side and stack them.',
          ru: 'Жарь каждый блин около минуты с каждой стороны и складывай стопкой.',
        },
        {
          b: {
            el: 'Βάζε λίγο βούτυρο σε κάθε ζεστή κρέπα.',
            en: 'Put a little butter on each hot pancake.',
            ru: 'Клади немного масла на каждый горячий блин.',
          },
        },
      ),
      step({
        el: 'Σέρβιρέ τες με ξινή κρέμα και μέλι.',
        en: 'Serve with sour cream and honey.',
        ru: 'Подавай со сметаной и мёдом.',
      }),
    ],
  },
  {
    id: 'pampushky',
    cuisine: 'ukrainian',
    name: { el: 'Παμπούσκι με σκόρδο', en: 'Pampushky (garlic rolls)', ru: 'Пампушки с чесноком' },
    image: 'dishes/pampushky.svg',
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
          el: 'Πλάσε μπαλάκια, δύο για κάθε άτομο, και βάλε τα κοντά κοντά σε λαδωμένο ταψί. Άφησέ τα να φουσκώσουν ξανά.',
          en: 'Shape balls, two for each person, and set them close together in an oiled tin. Let them rise again.',
          ru: 'Скатай шарики, по два на человека, и уложи близко друг к другу в смазанную форму. Дай подняться ещё раз.',
        },
        {
          minutes: 20,
          a: {
            el: 'Άναψε τον φούρνο στους 190° και χτύπα το αυγό.',
            en: 'Heat the oven to 190° and beat the egg.',
            ru: 'Разогрей духовку до 190° и взбей яйцо.',
          },
        },
      ),
      step(
        {
          el: 'Άλειψέ τα με το αυγό και ψήσε στους 190° μέχρι να ροδίσουν.',
          en: 'Brush with the egg and bake at 190° until golden.',
          ru: 'Смажь яйцом и выпекай при 190° до румяности.',
        },
        {
          minutes: 20,
          b: {
            el: 'Λιώσε το σκόρδο και ανακάτεψέ το με το υπόλοιπο λάδι, τον άνηθο και αλάτι.',
            en: 'Crush the garlic and mix it with the rest of the oil, the dill and salt.',
            ru: 'Раздави чеснок и смешай с оставшимся маслом, укропом и солью.',
          },
        },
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
    cuisine: 'ukrainian',
    name: { el: 'Φαγόπυρο με μανιτάρια', en: 'Buckwheat with mushrooms', ru: 'Гречка с грибами' },
    image: 'dishes/buckwheat-mushrooms.svg',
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
          el: 'Ξέπλυνε το φαγόπυρο. Βάλε για κάθε φλιτζάνι δύο φλιτζάνια νερό και αλάτι, σκέπασε και σιγόβρασε χωρίς να ανακατεύεις.',
          en: 'Rinse the buckwheat. For each cup add two cups of water and some salt, cover and simmer without stirring.',
          ru: 'Промой гречку. На каждую чашку влей две чашки воды, посоли, накрой и вари на слабом огне, не мешая.',
        },
        {
          minutes: 15,
          b: {
            el: 'Κόψε τα μανιτάρια σε φέτες και ψιλόκοψε το κρεμμύδι.',
            en: 'Slice the mushrooms and chop the onion.',
            ru: 'Нарежь грибы ломтиками и измельчи лук.',
          },
        },
      ),
      step({
        el: 'Βγάλε το από τη φωτιά, βάλε το μισό βούτυρο και άφησέ το σκεπασμένο.',
        en: 'Take it off the heat, add half of the butter and leave it covered.',
        ru: 'Сними с огня, добавь половину масла и оставь под крышкой.',
      }),
      step(
        {
          el: 'Τηγάνισε τα μανιτάρια στο λάδι σε δυνατή φωτιά, μέχρι να φύγει το νερό τους και να ροδίσουν.',
          en: 'Fry the mushrooms in the oil over high heat until their water is gone and they are golden.',
          ru: 'Жарь грибы в растительном масле на сильном огне, пока не выпарится вода и они не зарумянятся.',
        },
        {
          minutes: 8,
          a: { el: 'Ψιλόκοψε τον άνηθο.', en: 'Chop the dill.', ru: 'Измельчи укроп.' },
        },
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
    cuisine: 'ukrainian',
    name: { el: 'Σαλάτα Ολιβιέ', en: 'Olivier salad', ru: 'Салат Оливье' },
    image: 'dishes/olivier.svg',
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
          el: 'Βράσε τις πατάτες και το καρότο με τη φλούδα μέχρι να μαλακώσουν.',
          en: 'Boil the potatoes and carrot in their skins until tender.',
          ru: 'Отвари картофель и морковь в кожуре до мягкости.',
        },
        {
          minutes: 25,
          b: {
            el: 'Βράσε τα αυγά σφιχτά για δέκα λεπτά και τον αρακά για τρία.',
            en: 'Hard-boil the eggs for ten minutes and cook the peas for three.',
            ru: 'Свари яйца вкрутую, десять минут, а горошек три минуты.',
          },
        },
      ),
      step(
        {
          el: 'Στράγγισέ τα όλα και άφησέ τα να κρυώσουν τελείως, αλλιώς η σαλάτα θα λασπώσει.',
          en: 'Drain everything and let it cool completely, or the salad turns mushy.',
          ru: 'Слей воду и дай всему полностью остыть, иначе салат размякнет.',
        },
        { minutes: 20 },
      ),
      step(
        {
          el: 'Καθάρισε τις πατάτες, το καρότο και τα αυγά και κόψε τα σε μικρούς κύβους.',
          en: 'Peel the potatoes, carrot and eggs, and cut them into small cubes.',
          ru: 'Очисти картофель, морковь и яйца и нарежь мелкими кубиками.',
        },
        {
          a: {
            el: 'Κόψε το ζαμπόν και τα αγγουράκια σε κύβους και ψιλόκοψε τα κρεμμυδάκια.',
            en: 'Dice the ham and pickles and chop the spring onions.',
            ru: 'Нарежь кубиками ветчину и огурцы и измельчи зелёный лук.',
          },
        },
      ),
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
    cuisine: 'ukrainian',
    name: {
      el: 'Μεντίβνικ (κέικ με μέλι)',
      en: 'Medivnyk (honey cake)',
      ru: 'Медивнык (медовый кекс)',
    },
    image: 'dishes/medivnyk.svg',
    minutes: 80,
    note: { el: 'ένα κέικ για οκτώ', en: 'one loaf for eight', ru: 'один кекс на восьмерых' },
    meat: false,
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
      step(
        {
          el: 'Λιώσε το βούτυρο με το μέλι σε χαμηλή φωτιά και άφησέ τα να κρυώσουν λίγο.',
          en: 'Melt the butter with the honey over low heat and let it cool a little.',
          ru: 'Растопи масло с мёдом на слабом огне и дай немного остыть.',
        },
        {
          a: {
            el: 'Άναψε τον φούρνο στους 170° και στρώσε μια μακρόστενη φόρμα με λαδόκολλα.',
            en: 'Heat the oven to 170° and line a loaf tin with baking paper.',
            ru: 'Разогрей духовку до 170° и выстели прямоугольную форму бумагой для выпечки.',
          },
        },
      ),
      step(
        {
          el: 'Χτύπα τα αυγά με τη ζάχαρη μέχρι να αφρίσουν. Βάλε το μέλι με το βούτυρο και την ξινή κρέμα.',
          en: 'Beat the eggs with the sugar until foamy. Add the honey butter and the sour cream.',
          ru: 'Взбей яйца с сахаром до пены. Добавь мёд с маслом и сметану.',
        },
        {
          b: { el: 'Χοντροκόψε τα καρύδια.', en: 'Chop the walnuts.', ru: 'Поруби грецкие орехи.' },
        },
      ),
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
];
