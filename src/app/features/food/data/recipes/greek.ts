import { INGREDIENTS } from '../ingredients';
import type { RecipeDetails } from '../recipe';
import { atHome, step, toBuy } from '../recipe-parts';

/** Greek dishes. */
export const GREEK_RECIPES: readonly RecipeDetails[] = [
  {
    id: 'spetzofai',
    cuisine: 'greek',
    name: { el: 'Σπετσοφάι', en: 'Spetzofai', ru: 'Спецофаи' },
    image: 'dishes/spetzofai.svg',
    minutes: 55,
    note: { el: 'ένα τηγάνι', en: 'one pan', ru: 'одна сковорода' },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.sausage, 150, 'gram'),
      toBuy(INGREDIENTS.peppers, 2),
      toBuy(INGREDIENTS.onion, 0.5),
      atHome(INGREDIENTS.garlic, 1, 'clove'),
      toBuy(INGREDIENTS.tomatoes, 200, 'gram'),
      toBuy(INGREDIENTS.redWine, 50, 'milliliter'),
      atHome(INGREDIENTS.oliveOil, 1, 'tablespoon'),
      atHome(INGREDIENTS.oregano, 0.5, 'teaspoon'),
    ],
    steps: [
      step(
        {
          el: 'Κόψε το λουκάνικο σε χοντρές ροδέλες.',
          en: 'Cut the sausage into thick coins.',
          ru: 'Нарежь колбасу толстыми кружками.',
        },
        {
          b: {
            el: 'Κόψε τις πιπεριές σε φαρδιές λωρίδες.',
            en: 'Cut the peppers into wide strips.',
            ru: 'Нарежь перец широкими полосками.',
          },
        },
      ),
      step(
        {
          el: 'Ρόδισε το λουκάνικο σε φαρδύ τηγάνι, βγάλ’ το και κράτησε το λίπος.',
          en: 'Brown the sausage in a wide pan, then lift it out and keep the fat.',
          ru: 'Обжарь колбасу в широкой сковороде, затем вынь её и оставь жир.',
        },
        {
          minutes: 6,
          b: {
            el: 'Κόψε το κρεμμύδι σε φέτες και ψιλόκοψε το σκόρδο.',
            en: 'Slice the onion and chop the garlic.',
            ru: 'Нарежь лук и измельчи чеснок.',
          },
        },
      ),
      step(
        {
          el: 'Μαλάκωσε τις πιπεριές και το κρεμμύδι στο ίδιο τηγάνι με το ελαιόλαδο.',
          en: 'Soften the peppers and onion in the same pan with the olive oil.',
          ru: 'Туши перец и лук до мягкости в той же сковороде с оливковым маслом.',
        },
        {
          minutes: 10,
          a: {
            el: 'Άνοιξε τις ντομάτες και μέτρησε το κρασί.',
            en: 'Open the tomatoes and measure the wine.',
            ru: 'Открой помидоры и отмерь вино.',
          },
        },
      ),
      step(
        {
          el: 'Ρίξε το σκόρδο και το κρασί και άφησέ τα να πάρουν βράση.',
          en: 'Stir in the garlic, pour in the wine and let it bubble.',
          ru: 'Добавь чеснок, влей вино и дай ему покипеть.',
        },
        { minutes: 2 },
      ),
      step(
        {
          el: 'Ρίξε τις ντομάτες, τη ρίγανη και το λουκάνικο. Σιγόβρασε μέχρι να δέσει η σάλτσα και να ψηθεί καλά το λουκάνικο.',
          en: 'Add the tomatoes, oregano and sausage. Simmer until thick and the sausage is cooked through.',
          ru: 'Добавь помидоры, орегано и колбасу. Туши, пока соус не загустеет, а колбаса полностью не приготовится.',
        },
        {
          minutes: 25,
          b: {
            el: 'Κόψε ψωμί και στρώσε το τραπέζι.',
            en: 'Cut the bread and set the table.',
            ru: 'Нарежь хлеб и накрой на стол.',
          },
        },
      ),
      step({
        el: 'Δοκίμασε, βάλε αλάτι αν χρειάζεται και σέρβιρε.',
        en: 'Taste, add salt if it needs it, and serve.',
        ru: 'Попробуй, посоли, если нужно, и подавай.',
      }),
    ],
  },
  {
    id: 'greek-salad',
    cuisine: 'greek',
    name: { el: 'Ελληνική σαλάτα', en: 'Greek salad', ru: 'Греческий салат' },
    image: 'dishes/greek-salad.svg',
    minutes: 10,
    note: { el: 'χωρίς μαγείρεμα', en: 'no cooking', ru: 'без готовки' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.freshTomatoes, 1.5),
      toBuy(INGREDIENTS.cucumber, 0.5),
      toBuy(INGREDIENTS.greenPepper, 0.5),
      toBuy(INGREDIENTS.onion, 0.25),
      toBuy(INGREDIENTS.feta, 100, 'gram'),
      toBuy(INGREDIENTS.olives, 6),
      atHome(INGREDIENTS.oliveOil, 1.5, 'tablespoon'),
      atHome(INGREDIENTS.oregano, 0.5, 'teaspoon'),
    ],
    steps: [
      step(
        {
          el: 'Κόψε τις ντομάτες σε φέτες.',
          en: 'Cut the tomatoes into wedges.',
          ru: 'Нарежь помидоры дольками.',
        },
        {
          b: {
            el: 'Κόψε το αγγούρι και την πιπεριά σε ροδέλες.',
            en: 'Slice the cucumber and the pepper.',
            ru: 'Нарежь огурец и перец кружками.',
          },
        },
      ),
      step(
        {
          el: 'Κόψε το κρεμμύδι όσο πιο λεπτά μπορείς.',
          en: 'Slice the onion as thin as you can.',
          ru: 'Нарежь лук как можно тоньше.',
        },
        { b: { el: 'Κόψε ψωμί.', en: 'Cut the bread.', ru: 'Нарежь хлеб.' } },
      ),
      step({
        el: 'Βάλε τα όλα σε μπολ με τις ελιές και λίγο αλάτι.',
        en: 'Put everything in a bowl with the olives and a little salt.',
        ru: 'Сложи всё в миску с оливками и немного посоли.',
      }),
      step({
        el: 'Βάλε από πάνω τη φέτα, το ελαιόλαδο και τη ρίγανη.',
        en: 'Lay the feta on top. Finish with the olive oil and oregano.',
        ru: 'Положи сверху фету, полей маслом и посыпь орегано.',
      }),
    ],
  },
  {
    id: 'shrimp-saganaki',
    cuisine: 'greek',
    name: { el: 'Γαρίδες σαγανάκι', en: 'Shrimp saganaki', ru: 'Креветки саганаки' },
    image: 'dishes/shrimp-saganaki.svg',
    minutes: 30,
    note: { el: 'ένα τηγάνι', en: 'one pan', ru: 'одна сковорода' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.shrimp, 200, 'gram'),
      toBuy(INGREDIENTS.tomatoes, 200, 'gram'),
      toBuy(INGREDIENTS.feta, 75, 'gram'),
      toBuy(INGREDIENTS.onion, 0.5),
      atHome(INGREDIENTS.garlic, 1, 'clove'),
      toBuy(INGREDIENTS.whiteWine, 50, 'milliliter'),
      atHome(INGREDIENTS.oliveOil, 1, 'tablespoon'),
    ],
    steps: [
      step(
        {
          el: 'Ψιλόκοψε το κρεμμύδι και μαλάκωσέ το στο ελαιόλαδο.',
          en: 'Chop the onion and soften it in the olive oil.',
          ru: 'Измельчи лук и туши его в оливковом масле до мягкости.',
        },
        {
          minutes: 6,
          b: {
            el: 'Ψιλόκοψε το σκόρδο και στέγνωσε τις γαρίδες.',
            en: 'Chop the garlic and pat the shrimp dry.',
            ru: 'Измельчи чеснок и обсуши креветки.',
          },
        },
      ),
      step(
        {
          el: 'Ρίξε το σκόρδο και το κρασί και άφησέ τα να πάρουν βράση.',
          en: 'Stir in the garlic, pour in the wine and let it bubble.',
          ru: 'Добавь чеснок, влей вино и дай ему покипеть.',
        },
        { minutes: 2 },
      ),
      step(
        {
          el: 'Ρίξε τις ντομάτες και σιγόβρασε μέχρι να δέσει η σάλτσα.',
          en: 'Add the tomatoes and simmer until thick.',
          ru: 'Добавь помидоры и туши, пока соус не загустеет.',
        },
        {
          minutes: 12,
          b: {
            el: 'Τρίψε τη φέτα και κόψε ψωμί.',
            en: 'Crumble the feta and cut the bread.',
            ru: 'Раскроши фету и нарежь хлеб.',
          },
        },
      ),
      step(
        {
          el: 'Ρίξε τις γαρίδες και μαγείρεψέ τες μέχρι να γίνουν ροζ και να ψηθούν καλά.',
          en: 'Add the shrimp and cook until they are pink all the way through.',
          ru: 'Добавь креветки и готовь, пока они полностью не станут розовыми.',
        },
        { minutes: 5 },
      ),
      step(
        {
          el: 'Ρίξε από πάνω τη φέτα, σκέπασε για ένα λεπτό και σέρβιρε.',
          en: 'Scatter the feta on top, cover for a minute and serve.',
          ru: 'Посыпь фетой, накрой на минуту и подавай.',
        },
        { minutes: 1 },
      ),
    ],
  },
  {
    id: 'fasolada',
    cuisine: 'greek',
    name: { el: 'Φασολάδα', en: 'Fasolada', ru: 'Фасолада' },
    image: 'dishes/fasolada.svg',
    minutes: 90,
    note: {
      el: 'αφού μουλιάσουν τα φασόλια όλη νύχτα',
      en: 'after soaking the beans overnight',
      ru: 'после замачивания фасоли на ночь',
    },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.beans, 100, 'gram'),
      toBuy(INGREDIENTS.carrot, 1),
      toBuy(INGREDIENTS.celery, 1),
      toBuy(INGREDIENTS.onion, 0.5),
      toBuy(INGREDIENTS.tomatoes, 100, 'gram'),
      atHome(INGREDIENTS.oliveOil, 2, 'tablespoon'),
    ],
    steps: [
      step(
        {
          el: 'Στράγγισε τα μουλιασμένα φασόλια, σκέπασέ τα με καθαρό νερό και βράσε τα δυνατά.',
          en: 'Drain the soaked beans, cover them with fresh water and boil them hard.',
          ru: 'Слей замоченную фасоль, залей свежей водой и дай ей сильно покипеть.',
        },
        {
          minutes: 10,
          b: {
            el: 'Ψιλόκοψε τα καρότα, το σέλερι και το κρεμμύδι.',
            en: 'Chop the carrots, celery and onion.',
            ru: 'Нарежь морковь, сельдерей и лук.',
          },
        },
      ),
      step(
        {
          el: 'Στράγγισε ξανά τα φασόλια, σκέπασέ τα με καθαρό νερό και σιγόβρασέ τα.',
          en: 'Drain the beans again, cover them with fresh water and simmer.',
          ru: 'Снова слей воду, залей фасоль свежей и вари на слабом огне.',
        },
        { minutes: 30 },
      ),
      step(
        {
          el: 'Ρίξε τα λαχανικά, τις ντομάτες και το μισό ελαιόλαδο. Σιγόβρασε μέχρι να μαλακώσουν τα φασόλια.',
          en: 'Add the vegetables, the tomatoes and half the olive oil. Simmer until the beans are soft.',
          ru: 'Добавь овощи, помидоры и половину масла. Вари, пока фасоль не станет мягкой.',
        },
        {
          minutes: 45,
          a: {
            el: 'Κόψε ψωμί και στρώσε το τραπέζι.',
            en: 'Cut the bread and set the table.',
            ru: 'Нарежь хлеб и накрой на стол.',
          },
        },
      ),
      step({
        el: 'Βάλε αλάτι και το υπόλοιπο ελαιόλαδο και σέρβιρε.',
        en: 'Add salt and the rest of the olive oil, and serve.',
        ru: 'Посоли, добавь оставшееся масло и подавай.',
      }),
    ],
  },
  {
    id: 'avgolemono',
    cuisine: 'greek',
    name: { el: 'Σούπα αυγολέμονο', en: 'Avgolemono soup', ru: 'Суп авголемоно' },
    image: 'dishes/avgolemono.svg',
    minutes: 50,
    note: { el: 'μία κατσαρόλα', en: 'one pot', ru: 'одна кастрюля' },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.chicken, 200, 'gram'),
      toBuy(INGREDIENTS.rice, 40, 'gram'),
      toBuy(INGREDIENTS.eggs, 1),
      toBuy(INGREDIENTS.lemon, 0.5),
      toBuy(INGREDIENTS.carrot, 0.5),
      toBuy(INGREDIENTS.onion, 0.5),
    ],
    steps: [
      step(
        {
          el: 'Σκέπασε με νερό το κοτόπουλο, το καρότο και το κρεμμύδι. Σιγόβρασε μέχρι να ψηθεί καλά το κοτόπουλο.',
          en: 'Cover the chicken, carrot and onion with water. Simmer until the chicken is cooked through.',
          ru: 'Залей водой курицу, морковь и лук. Вари на слабом огне, пока курица полностью не приготовится.',
        },
        {
          minutes: 30,
          b: { el: 'Στύψε τα λεμόνια.', en: 'Squeeze the lemons.', ru: 'Выжми сок из лимонов.' },
        },
      ),
      step(
        {
          el: 'Βγάλε το κοτόπουλο και τα λαχανικά και βράσε το ρύζι στον ζωμό.',
          en: 'Lift out the chicken and vegetables, then cook the rice in the broth.',
          ru: 'Вынь курицу и овощи и свари рис в бульоне.',
        },
        {
          minutes: 15,
          b: {
            el: 'Ξεψάχνισε το κοτόπουλο.',
            en: 'Shred the chicken.',
            ru: 'Разбери курицу на волокна.',
          },
        },
      ),
      step({
        el: 'Βγάλε την κατσαρόλα από τη φωτιά. Χτύπησε τα αυγά με τον χυμό λεμονιού σε ένα μπολ.',
        en: 'Take the pot off the heat. Whisk the eggs with the lemon juice in a bowl.',
        ru: 'Сними кастрюлю с огня. Взбей яйца с лимонным соком в миске.',
      }),
      step({
        el: 'Ρίξε σιγά σιγά μια κουτάλα ζεστό ζωμό στα αυγά χτυπώντας, και μετά ρίξ’ τα όλα στην κατσαρόλα.',
        en: 'Slowly whisk a ladle of hot broth into the eggs, then stir it all back into the pot.',
        ru: 'Медленно влей в яйца половник горячего бульона, взбивая, и верни всё в кастрюлю.',
      }),
      step(
        {
          el: 'Ρίξε το κοτόπουλο και ζέστανε σε χαμηλή φωτιά χωρίς να βράσει. Βάλε αλάτι και σέρβιρε.',
          en: 'Add the chicken and warm gently without boiling. Add salt and serve.',
          ru: 'Добавь курицу и прогрей на слабом огне, не доводя до кипения. Посоли и подавай.',
        },
        { minutes: 3 },
      ),
    ],
  },
  {
    id: 'moussaka',
    cuisine: 'greek',
    name: { el: 'Μουσακάς', en: 'Moussaka', ru: 'Мусака' },
    image: 'dishes/moussaka.svg',
    minutes: 150,
    note: {
      el: 'αξίζει για τέσσερις',
      en: 'worth making for four',
      ru: 'лучше готовить на четверых',
    },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.eggplant, 250, 'gram'),
      toBuy(INGREDIENTS.potatoes, 150, 'gram'),
      toBuy(INGREDIENTS.groundBeef, 125, 'gram'),
      toBuy(INGREDIENTS.onion, 0.25),
      toBuy(INGREDIENTS.tomatoes, 100, 'gram'),
      toBuy(INGREDIENTS.redWine, 30, 'milliliter'),
      toBuy(INGREDIENTS.milk, 200, 'milliliter'),
      toBuy(INGREDIENTS.butter, 20, 'gram'),
      toBuy(INGREDIENTS.eggs, 0.5),
      toBuy(INGREDIENTS.hardCheese, 25, 'gram'),
      atHome(INGREDIENTS.flour, 20, 'gram'),
      atHome(INGREDIENTS.oliveOil, 2, 'tablespoon'),
      atHome(INGREDIENTS.cinnamon, 0.25, 'teaspoon'),
    ],
    steps: [
      step(
        {
          el: 'Κόψε τις μελιτζάνες και τις πατάτες σε φέτες ενός εκατοστού. Λάδωσε και αλάτισέ τες και ψήσε τες στους 200° μέχρι να μαλακώσουν.',
          en: 'Cut the eggplant and potatoes into slices one centimetre thick. Oil and salt them, then roast at 200° until soft.',
          ru: 'Нарежь баклажаны и картофель кружками толщиной в сантиметр. Смажь маслом, посоли и запекай при 200° до мягкости.',
        },
        {
          minutes: 30,
          b: {
            el: 'Ψιλόκοψε το κρεμμύδι και τρίψε το τυρί.',
            en: 'Chop the onion and grate the cheese.',
            ru: 'Измельчи лук и натри сыр.',
          },
        },
      ),
      step(
        {
          el: 'Τσιγάρισε τον κιμά με το κρεμμύδι σε δυνατή φωτιά μέχρι να ροδίσει.',
          en: 'Fry the beef with the onion over high heat until browned.',
          ru: 'Обжарь фарш с луком на сильном огне до румяного цвета.',
        },
        { minutes: 10 },
      ),
      step(
        {
          el: 'Ρίξε το κρασί, τις ντομάτες και την κανέλα. Σιγόβρασε μέχρι να φύγουν τα υγρά και αλάτισε.',
          en: 'Add the wine, tomatoes and cinnamon. Simmer until almost dry, then salt it.',
          ru: 'Добавь вино, помидоры и корицу. Туши, пока жидкость почти не выпарится, и посоли.',
        },
        {
          minutes: 20,
          a: {
            el: 'Μέτρησε το γάλα, το βούτυρο και το αλεύρι για την μπεσαμέλ.',
            en: 'Measure the milk, butter and flour for the white sauce.',
            ru: 'Отмерь молоко, масло и муку для бешамеля.',
          },
        },
      ),
      step(
        {
          el: 'Λιώσε το βούτυρο και ανακάτεψε μέσα το αλεύρι. Πρόσθεσε το γάλα λίγο λίγο, χτυπώντας, μέχρι να πήξει.',
          en: 'Melt the butter and stir in the flour. Whisk in the milk little by little until it thickens.',
          ru: 'Растопи масло и вмешай муку. Понемногу вливай молоко, взбивая, пока соус не загустеет.',
        },
        { minutes: 10 },
      ),
      step({
        el: 'Βγάλε την μπεσαμέλ από τη φωτιά, περίμενε δύο λεπτά και χτύπα μέσα τα αυγά και το μισό τυρί.',
        en: 'Take the sauce off the heat and wait two minutes. Whisk in the eggs and half the cheese.',
        ru: 'Сними соус с огня и подожди две минуты. Вбей яйца и половину сыра.',
      }),
      step(
        {
          el: 'Στρώσε σε ταψί πατάτες, μελιτζάνες, κιμά και από πάνω την μπεσαμέλ. Πασπάλισε με το υπόλοιπο τυρί και ψήσε στους 180° μέχρι να ροδίσει.',
          en: 'Layer potatoes, eggplant and beef in a deep dish and pour the sauce on top. Add the rest of the cheese and bake at 180° until golden.',
          ru: 'Выложи в форму слоями картофель, баклажаны и фарш, сверху залей соусом. Посыпь оставшимся сыром и запекай при 180° до золотистой корочки.',
        },
        { minutes: 45, b: { el: 'Φτιάξε μια σαλάτα.', en: 'Make a salad.', ru: 'Сделай салат.' } },
      ),
      step(
        {
          el: 'Άφησέ τον να σταθεί πριν τον κόψεις, αλλιώς θα διαλυθεί.',
          en: 'Let it rest before cutting, or it will fall apart.',
          ru: 'Дай мусаке постоять, прежде чем резать, иначе она развалится.',
        },
        { minutes: 20 },
      ),
    ],
  },
  {
    id: 'pastitsio',
    cuisine: 'greek',
    name: { el: 'Παστίτσιο', en: 'Pastitsio', ru: 'Пастицио' },
    image: 'dishes/pastitsio.svg',
    minutes: 130,
    note: {
      el: 'αξίζει για τέσσερις',
      en: 'worth making for four',
      ru: 'лучше готовить на четверых',
    },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.tubePasta, 90, 'gram'),
      toBuy(INGREDIENTS.groundBeef, 125, 'gram'),
      toBuy(INGREDIENTS.onion, 0.25),
      toBuy(INGREDIENTS.tomatoes, 100, 'gram'),
      toBuy(INGREDIENTS.redWine, 30, 'milliliter'),
      toBuy(INGREDIENTS.milk, 225, 'milliliter'),
      toBuy(INGREDIENTS.butter, 20, 'gram'),
      toBuy(INGREDIENTS.eggs, 0.5),
      toBuy(INGREDIENTS.hardCheese, 30, 'gram'),
      atHome(INGREDIENTS.flour, 20, 'gram'),
      atHome(INGREDIENTS.oliveOil, 0.5, 'tablespoon'),
      atHome(INGREDIENTS.cinnamon, 0.25, 'teaspoon'),
    ],
    steps: [
      step(
        {
          el: 'Τσιγάρισε τον κιμά με το ψιλοκομμένο κρεμμύδι στο ελαιόλαδο μέχρι να ροδίσει.',
          en: 'Fry the beef with the chopped onion in the olive oil until browned.',
          ru: 'Обжарь фарш с измельчённым луком на оливковом масле до румяного цвета.',
        },
        {
          minutes: 10,
          a: {
            el: 'Τρίψε το τυρί και βάλε νερό να βράσει για τα μακαρόνια.',
            en: 'Grate the cheese and put on water for the pasta.',
            ru: 'Натри сыр и поставь воду для макарон.',
          },
        },
      ),
      step(
        {
          el: 'Ρίξε το κρασί, τις ντομάτες και την κανέλα. Σιγόβρασε μέχρι να φύγουν τα υγρά και αλάτισε.',
          en: 'Add the wine, tomatoes and cinnamon. Simmer until almost dry, then salt it.',
          ru: 'Добавь вино, помидоры и корицу. Туши, пока жидкость почти не выпарится, и посоли.',
        },
        { minutes: 20 },
      ),
      step(
        {
          el: 'Βράσε τα μακαρόνια σε αλατισμένο νερό, δύο λεπτά λιγότερο από όσο γράφει το πακέτο. Στράγγισέ τα.',
          en: 'Boil the pasta in salted water for two minutes less than the packet says. Drain it.',
          ru: 'Отвари макароны в подсоленной воде на две минуты меньше, чем указано на пачке. Слей воду.',
        },
        {
          minutes: 8,
          b: {
            el: 'Μέτρησε το γάλα, το βούτυρο και το αλεύρι.',
            en: 'Measure the milk, butter and flour.',
            ru: 'Отмерь молоко, масло и муку.',
          },
        },
      ),
      step(
        {
          el: 'Λιώσε το βούτυρο και ανακάτεψε μέσα το αλεύρι. Πρόσθεσε το γάλα λίγο λίγο, χτυπώντας, μέχρι να πήξει.',
          en: 'Melt the butter and stir in the flour. Whisk in the milk little by little until it thickens.',
          ru: 'Растопи масло и вмешай муку. Понемногу вливай молоко, взбивая, пока соус не загустеет.',
        },
        { minutes: 10 },
      ),
      step({
        el: 'Βγάλε την κρέμα από τη φωτιά, περίμενε δύο λεπτά και χτύπα μέσα τα αυγά.',
        en: 'Take the sauce off the heat, wait two minutes and whisk in the eggs.',
        ru: 'Сними соус с огня, подожди две минуты и вбей яйца.',
      }),
      step(
        {
          el: 'Στρώσε σε ταψί τα μακαρόνια με το μισό τυρί, μετά τον κιμά και την κρέμα. Πασπάλισε με το υπόλοιπο τυρί και ψήσε στους 180° μέχρι να ροδίσει.',
          en: 'Layer the pasta with half the cheese, then the beef and the sauce. Add the rest of the cheese and bake at 180° until golden.',
          ru: 'Выложи в форму макароны с половиной сыра, затем фарш и соус. Посыпь оставшимся сыром и запекай при 180° до золотистой корочки.',
        },
        { minutes: 45, b: { el: 'Φτιάξε μια σαλάτα.', en: 'Make a salad.', ru: 'Сделай салат.' } },
      ),
      step(
        {
          el: 'Άφησέ το να σταθεί πριν το κόψεις.',
          en: 'Let it rest before cutting.',
          ru: 'Дай постоять, прежде чем резать.',
        },
        { minutes: 20 },
      ),
    ],
  },
  {
    id: 'gemista',
    cuisine: 'greek',
    name: {
      el: 'Γεμιστά',
      en: 'Gemista (stuffed vegetables)',
      ru: 'Гемиста (фаршированные овощи)',
    },
    image: 'dishes/gemista.svg',
    minutes: 135,
    note: { el: 'ένα ταψί', en: 'one tray', ru: 'один противень' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.freshTomatoes, 2),
      toBuy(INGREDIENTS.greenPepper, 1),
      toBuy(INGREDIENTS.potatoes, 150, 'gram'),
      toBuy(INGREDIENTS.rice, 70, 'gram'),
      toBuy(INGREDIENTS.onion, 0.5),
      toBuy(INGREDIENTS.parsley, 0.25),
      toBuy(INGREDIENTS.mint, 0.25),
      atHome(INGREDIENTS.oliveOil, 3, 'tablespoon'),
    ],
    steps: [
      step(
        {
          el: 'Κόψε ένα καπάκι από τις ντομάτες και τις πιπεριές. Άδειασε τις ντομάτες με ένα κουτάλι και κράτησε τη σάρκα.',
          en: 'Cut the tops off the tomatoes and peppers. Scoop out the tomatoes with a spoon and keep the flesh.',
          ru: 'Срежь верхушки у помидоров и перцев. Вынь мякоть помидоров ложкой и сохрани её.',
        },
        {
          b: {
            el: 'Ψιλόκοψε το κρεμμύδι και τα μυρωδικά.',
            en: 'Chop the onion and the herbs.',
            ru: 'Измельчи лук и зелень.',
          },
        },
      ),
      step(
        {
          el: 'Μαλάκωσε το κρεμμύδι στο μισό ελαιόλαδο.',
          en: 'Soften the onion in half of the olive oil.',
          ru: 'Потуши лук в половине оливкового масла до мягкости.',
        },
        {
          minutes: 6,
          b: {
            el: 'Ψιλόκοψε τη σάρκα της ντομάτας.',
            en: 'Chop the tomato flesh.',
            ru: 'Измельчи мякоть помидоров.',
          },
        },
      ),
      step(
        {
          el: 'Ρίξε το ρύζι και τη μισή ντομάτα και σιγόβρασε. Βγάλε από τη φωτιά, βάλε τα μυρωδικά και αλάτισε.',
          en: 'Add the rice and half of the tomato flesh and simmer. Take off the heat, stir in the herbs and salt it.',
          ru: 'Добавь рис и половину мякоти и потуши. Сними с огня, вмешай зелень и посоли.',
        },
        {
          minutes: 5,
          b: {
            el: 'Κόψε τις πατάτες σε κυδωνάτες.',
            en: 'Cut the potatoes into wedges.',
            ru: 'Нарежь картофель дольками.',
          },
        },
      ),
      step({
        el: 'Γέμισε τα λαχανικά ως τα τρία τέταρτα, γιατί το ρύζι φουσκώνει, και βάλε τα καπάκια. Στρώσε γύρω τις πατάτες.',
        en: 'Fill the vegetables three quarters full, because the rice swells, and put the tops back. Tuck the potatoes around them.',
        ru: 'Наполни овощи на три четверти, потому что рис разбухнет, и накрой верхушками. Разложи вокруг картофель.',
      }),
      step(
        {
          el: 'Ρίξε την υπόλοιπη ντομάτα και το λάδι, ένα ποτήρι νερό και αλάτι. Σκέπασε και ψήσε στους 180°.',
          en: 'Pour over the rest of the tomato and oil, a glass of water and some salt. Cover and bake at 180°.',
          ru: 'Полей оставшимися помидорами и маслом, влей стакан воды и посоли. Накрой и запекай при 180°.',
        },
        { minutes: 60 },
      ),
      step(
        {
          el: 'Ξεσκέπασε και ψήσε μέχρι να ροδίσουν και να μαλακώσει το ρύζι. Βάλε λίγο νερό αν στεγνώσει το ταψί.',
          en: 'Uncover and bake until browned and the rice is soft. Add a little water if the tray dries out.',
          ru: 'Сними крышку и запекай, пока овощи не подрумянятся, а рис не станет мягким. Подлей воды, если противень пересох.',
        },
        {
          minutes: 35,
          a: {
            el: 'Κόψε φέτα και ψωμί.',
            en: 'Cut some feta and bread.',
            ru: 'Нарежь фету и хлеб.',
          },
        },
      ),
      step(
        {
          el: 'Άφησέ τα να σταθούν και σέρβιρέ τα χλιαρά.',
          en: 'Let them rest and serve warm, not hot.',
          ru: 'Дай постоять и подавай тёплыми.',
        },
        { minutes: 10 },
      ),
    ],
  },
  {
    id: 'chicken-souvlaki',
    cuisine: 'greek',
    name: {
      el: 'Σουβλάκι κοτόπουλο με τζατζίκι',
      en: 'Chicken souvlaki with tzatziki',
      ru: 'Сувлаки из курицы с дзадзики',
    },
    image: 'dishes/chicken-souvlaki.svg',
    minutes: 65,
    note: { el: 'μαζί με τη μαρινάδα', en: 'including the marinade', ru: 'вместе с маринованием' },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.bonelessChicken, 180, 'gram'),
      toBuy(INGREDIENTS.pita, 2),
      toBuy(INGREDIENTS.yogurt, 100, 'gram'),
      toBuy(INGREDIENTS.cucumber, 0.25),
      toBuy(INGREDIENTS.freshTomatoes, 0.5),
      toBuy(INGREDIENTS.onion, 0.25),
      toBuy(INGREDIENTS.lemon, 0.5),
      atHome(INGREDIENTS.garlic, 0.5, 'clove'),
      atHome(INGREDIENTS.oliveOil, 1.5, 'tablespoon'),
      atHome(INGREDIENTS.oregano, 0.5, 'teaspoon'),
    ],
    steps: [
      step(
        {
          el: 'Κόψε το κοτόπουλο σε κύβους τριών εκατοστών. Ανακάτεψέ το με το λεμόνι, τη ρίγανη, αλάτι και το περισσότερο λάδι και άφησέ το στο ψυγείο.',
          en: 'Cut the chicken into three-centimetre cubes. Mix with the lemon juice, oregano, salt and most of the oil, and leave in the fridge.',
          ru: 'Нарежь курицу кубиками по три сантиметра. Смешай с лимонным соком, орегано, солью и большей частью масла и убери в холодильник.',
        },
        {
          minutes: 30,
          b: {
            el: 'Μούλιασε τα ξύλινα καλαμάκια σε νερό. Κόψε την ντομάτα και το κρεμμύδι.',
            en: 'Soak wooden skewers in water. Slice the tomato and onion.',
            ru: 'Замочи деревянные шпажки в воде. Нарежь помидор и лук.',
          },
        },
      ),
      step(
        {
          el: 'Τρίψε το αγγούρι, αλάτισέ το και στύψε το καλά. Ανακάτεψέ το με το γιαούρτι, το λιωμένο σκόρδο και το υπόλοιπο λάδι.',
          en: 'Grate the cucumber, salt it and squeeze it well. Mix with the yogurt, crushed garlic and the rest of the oil.',
          ru: 'Натри огурец, посоли и хорошо отожми. Смешай с йогуртом, давленым чесноком и оставшимся маслом.',
        },
        {
          b: {
            el: 'Πέρασε το κοτόπουλο στα καλαμάκια και πλύνε καλά τα χέρια σου.',
            en: 'Thread the chicken onto the skewers, then wash your hands well.',
            ru: 'Нанижи курицу на шпажки и хорошо вымой руки.',
          },
        },
      ),
      step(
        {
          el: 'Ψήσε τα σουβλάκια σε καυτό γκριλ ή τηγάνι, γυρίζοντάς τα, μέχρι να μην είναι ροζ στη μέση.',
          en: 'Cook the skewers on a hot grill or in a hot pan, turning them, until no longer pink in the middle.',
          ru: 'Жарь шашлычки на горячем гриле или сковороде, переворачивая, пока мясо внутри не перестанет быть розовым.',
        },
        {
          minutes: 12,
          a: { el: 'Στρώσε το τραπέζι.', en: 'Set the table.', ru: 'Накрой на стол.' },
        },
      ),
      step(
        {
          el: 'Ζέστανε τις πίτες για ένα λεπτό από κάθε πλευρά.',
          en: 'Warm the pitas for a minute on each side.',
          ru: 'Подогрей питы по минуте с каждой стороны.',
        },
        { minutes: 2 },
      ),
      step({
        el: 'Τύλιξε το κοτόπουλο στις πίτες με τζατζίκι, ντομάτα και κρεμμύδι.',
        en: 'Wrap the chicken in the pitas with tzatziki, tomato and onion.',
        ru: 'Заверни курицу в питы с дзадзики, помидором и луком.',
      }),
    ],
  },
  {
    id: 'spanakopita',
    cuisine: 'greek',
    name: {
      el: 'Σπανακόπιτα',
      en: 'Spanakopita (spinach pie)',
      ru: 'Спанакопита (пирог со шпинатом)',
    },
    image: 'dishes/spanakopita.svg',
    minutes: 95,
    note: { el: 'και κρύα είναι ωραία', en: 'good cold too', ru: 'вкусно и холодной' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.spinach, 200, 'gram'),
      toBuy(INGREDIENTS.feta, 75, 'gram'),
      toBuy(INGREDIENTS.phyllo, 90, 'gram'),
      toBuy(INGREDIENTS.springOnions, 2),
      toBuy(INGREDIENTS.dill, 0.25),
      toBuy(INGREDIENTS.eggs, 0.5),
      atHome(INGREDIENTS.oliveOil, 2.5, 'tablespoon'),
    ],
    steps: [
      step(
        {
          el: 'Μάρανε το σπανάκι σε μεγάλη κατσαρόλα. Στράγγισέ το, άφησέ το να κρυώσει και στύψε το πολύ καλά.',
          en: 'Wilt the spinach in a large pot. Drain it, let it cool and squeeze it very dry.',
          ru: 'Припусти шпинат в большой кастрюле. Откинь, дай остыть и очень хорошо отожми.',
        },
        {
          minutes: 5,
          b: {
            el: 'Ψιλόκοψε τα κρεμμυδάκια και τον άνηθο.',
            en: 'Chop the spring onions and the dill.',
            ru: 'Измельчи зелёный лук и укроп.',
          },
        },
      ),
      step(
        {
          el: 'Μαλάκωσε τα κρεμμυδάκια σε λίγο από το λάδι.',
          en: 'Soften the spring onions in a little of the oil.',
          ru: 'Потуши зелёный лук в небольшом количестве масла.',
        },
        {
          minutes: 4,
          b: {
            el: 'Θρυμμάτισε τη φέτα και χτύπα τα αυγά.',
            en: 'Crumble the feta and beat the eggs.',
            ru: 'Раскроши фету и взбей яйца.',
          },
        },
      ),
      step({
        el: 'Ανακάτεψε σπανάκι, κρεμμυδάκια, άνηθο, φέτα και αυγά. Βάλε πιπέρι και μόνο λίγο αλάτι, γιατί η φέτα είναι αλμυρή.',
        en: 'Mix the spinach, spring onions, dill, feta and eggs. Add pepper but only a little salt, because feta is salty.',
        ru: 'Смешай шпинат, лук, укроп, фету и яйца. Поперчи и лишь немного посоли, потому что фета солёная.',
      }),
      step(
        {
          el: 'Στρώσε τα μισά φύλλα σε λαδωμένο ταψί, λαδώνοντας το καθένα. Άπλωσε τη γέμιση και σκέπασε με τα υπόλοιπα λαδωμένα φύλλα.',
          en: 'Lay half the phyllo in an oiled tin, brushing each sheet with oil. Spread the filling and cover with the rest, oiled too.',
          ru: 'Выложи половину листов фило в смазанную форму, смазывая каждый маслом. Распредели начинку и накрой остальными листами, тоже смазывая.',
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
          el: 'Χάραξε το πάνω φύλλο σε κομμάτια και ψήσε στους 180° μέχρι να γίνει χρυσαφένια και τραγανή.',
          en: 'Score the top into pieces and bake at 180° until golden and crisp.',
          ru: 'Надрежь верх на порции и выпекай при 180° до золотистой хрустящей корочки.',
        },
        { minutes: 45 },
      ),
      step(
        {
          el: 'Άφησέ τη να σταθεί για να μείνει τραγανή από κάτω.',
          en: 'Let it rest, so that the bottom stays crisp.',
          ru: 'Дай постоять, чтобы низ остался хрустящим.',
        },
        { minutes: 15 },
      ),
    ],
  },
  {
    id: 'keftedes',
    cuisine: 'greek',
    name: {
      el: 'Κεφτεδάκια',
      en: 'Keftedes (Greek meatballs)',
      ru: 'Кефтедес (греческие тефтели)',
    },
    image: 'dishes/keftedes.svg',
    minutes: 55,
    note: { el: 'ένα τηγάνι', en: 'one pan', ru: 'одна сковорода' },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.groundBeef, 140, 'gram'),
      toBuy(INGREDIENTS.bread, 30, 'gram'),
      toBuy(INGREDIENTS.onion, 0.25),
      toBuy(INGREDIENTS.eggs, 0.5),
      toBuy(INGREDIENTS.mint, 0.25),
      atHome(INGREDIENTS.oregano, 0.25, 'teaspoon'),
      atHome(INGREDIENTS.vinegar, 1, 'teaspoon'),
      atHome(INGREDIENTS.flour, 1, 'tablespoon'),
      atHome(INGREDIENTS.oliveOil, 2, 'tablespoon'),
    ],
    steps: [
      step(
        {
          el: 'Μούλιασε το ψωμί σε νερό, στύψε το και τρίψε το σε μπολ.',
          en: 'Soak the bread in water, squeeze it dry and crumble it into a bowl.',
          ru: 'Замочи хлеб в воде, отожми и раскроши в миску.',
        },
        {
          b: {
            el: 'Τρίψε το κρεμμύδι και ψιλόκοψε τον δυόσμο.',
            en: 'Grate the onion and chop the mint.',
            ru: 'Натри лук и измельчи мяту.',
          },
        },
      ),
      step(
        {
          el: 'Ζύμωσε το ψωμί με τον κιμά, το κρεμμύδι, το αυγό, τον δυόσμο, τη ρίγανη, το ξίδι και αλάτι. Βάλε το στο ψυγείο.',
          en: 'Knead the bread with the beef, onion, egg, mint, oregano, vinegar and salt. Put it in the fridge.',
          ru: 'Вымеси хлеб с фаршем, луком, яйцом, мятой, орегано, уксусом и солью. Убери в холодильник.',
        },
        { minutes: 20, a: { el: 'Φτιάξε μια σαλάτα.', en: 'Make a salad.', ru: 'Сделай салат.' } },
      ),
      step(
        {
          el: 'Πλάσε μπαλάκια σαν καρύδια και αλεύρωσέ τα ελαφρά.',
          en: 'Shape balls the size of a walnut and dust them with flour.',
          ru: 'Скатай шарики размером с грецкий орех и слегка обваляй в муке.',
        },
        {
          b: {
            el: 'Ζέστανε το λάδι σε φαρδύ τηγάνι.',
            en: 'Heat the oil in a wide pan.',
            ru: 'Разогрей масло в широкой сковороде.',
          },
        },
      ),
      step(
        {
          el: 'Τηγάνισέ τα σε μέτρια φωτιά, γυρίζοντάς τα, μέχρι να ροδίσουν και να μην είναι ροζ μέσα.',
          en: 'Fry over medium heat, turning them, until browned and no longer pink inside.',
          ru: 'Жарь на среднем огне, переворачивая, пока они не подрумянятся и не перестанут быть розовыми внутри.',
        },
        { minutes: 10 },
      ),
      step({
        el: 'Άφησέ τα σε χαρτί κουζίνας και σέρβιρέ τα ζεστά ή κρύα.',
        en: 'Drain on kitchen paper and serve hot or cold.',
        ru: 'Выложи на бумажное полотенце и подавай горячими или холодными.',
      }),
    ],
  },
  {
    id: 'giouvetsi',
    cuisine: 'greek',
    name: {
      el: 'Γιουβέτσι με μοσχάρι',
      en: 'Giouvetsi (beef with orzo)',
      ru: 'Юветси (говядина с орзо)',
    },
    image: 'dishes/giouvetsi.svg',
    minutes: 150,
    note: { el: 'κυρίως μόνο του', en: 'mostly by itself', ru: 'в основном само' },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.beef, 200, 'gram'),
      toBuy(INGREDIENTS.orzo, 90, 'gram'),
      toBuy(INGREDIENTS.onion, 0.5),
      toBuy(INGREDIENTS.tomatoes, 150, 'gram'),
      toBuy(INGREDIENTS.redWine, 40, 'milliliter'),
      toBuy(INGREDIENTS.hardCheese, 20, 'gram'),
      atHome(INGREDIENTS.garlic, 1, 'clove'),
      atHome(INGREDIENTS.cinnamonStick, 0.25),
      atHome(INGREDIENTS.oliveOil, 1, 'tablespoon'),
    ],
    steps: [
      step(
        {
          el: 'Κόψε το μοσχάρι σε μεγάλους κύβους, αλάτισέ το και ρόδισέ το στο λάδι από όλες τις πλευρές.',
          en: 'Cut the beef into large cubes, salt it and brown it in the oil on all sides.',
          ru: 'Нарежь говядину крупными кубиками, посоли и обжарь в масле со всех сторон.',
        },
        {
          minutes: 8,
          b: {
            el: 'Ψιλόκοψε το κρεμμύδι και το σκόρδο.',
            en: 'Chop the onion and garlic.',
            ru: 'Измельчи лук и чеснок.',
          },
        },
      ),
      step(
        {
          el: 'Πρόσθεσε το κρεμμύδι και το σκόρδο και μαλάκωσέ τα.',
          en: 'Add the onion and garlic and soften them.',
          ru: 'Добавь лук и чеснок и потуши до мягкости.',
        },
        { minutes: 5 },
      ),
      step(
        {
          el: 'Ρίξε το κρασί, τις ντομάτες, την κανέλα και ζεστό νερό μέχρι να σκεπαστεί το κρέας. Σκέπασε και σιγόβρασε μέχρι να μαλακώσει.',
          en: 'Add the wine, tomatoes, cinnamon and enough hot water to cover the meat. Cover and simmer gently until tender.',
          ru: 'Влей вино, добавь помидоры, корицу и горячую воду, чтобы она покрыла мясо. Накрой и туши на слабом огне до мягкости.',
        },
        { minutes: 90 },
      ),
      step(
        {
          el: 'Άδειασέ το σε ταψί με το κριθαράκι. Το υγρό πρέπει να το σκεπάζει κατά δύο εκατοστά, αλλιώς βάλε ζεστό νερό.',
          en: 'Tip it into an oven dish with the orzo. The liquid should cover it by two centimetres, so add hot water if needed.',
          ru: 'Переложи в форму вместе с орзо. Жидкость должна покрывать пасту на два сантиметра, при необходимости подлей горячей воды.',
        },
        { b: { el: 'Τρίψε το τυρί.', en: 'Grate the cheese.', ru: 'Натри сыр.' } },
      ),
      step(
        {
          el: 'Ψήσε στους 180°, ανακατεύοντας μία φορά στη μέση, μέχρι να μαλακώσει το κριθαράκι.',
          en: 'Bake at 180°, stirring once halfway, until the orzo is soft.',
          ru: 'Запекай при 180°, один раз перемешав в середине, пока орзо не станет мягкой.',
        },
        {
          minutes: 25,
          a: { el: 'Στρώσε το τραπέζι.', en: 'Set the table.', ru: 'Накрой на стол.' },
        },
      ),
      step(
        {
          el: 'Πασπάλισε με το τυρί και άφησέ το να σταθεί.',
          en: 'Scatter the cheese on top and let it rest.',
          ru: 'Посыпь сыром и дай постоять.',
        },
        { minutes: 5 },
      ),
    ],
  },
  {
    id: 'briam',
    cuisine: 'greek',
    name: { el: 'Μπριάμ', en: 'Briam (roasted vegetables)', ru: 'Бриам (запечённые овощи)' },
    image: 'dishes/briam.svg',
    minutes: 100,
    note: { el: 'ένα ταψί', en: 'one tray', ru: 'один противень' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.potatoes, 200, 'gram'),
      toBuy(INGREDIENTS.eggplant, 150, 'gram'),
      toBuy(INGREDIENTS.zucchini, 1),
      toBuy(INGREDIENTS.freshTomatoes, 1.5),
      toBuy(INGREDIENTS.onion, 0.5),
      toBuy(INGREDIENTS.parsley, 0.25),
      toBuy(INGREDIENTS.feta, 50, 'gram'),
      atHome(INGREDIENTS.garlic, 1, 'clove'),
      atHome(INGREDIENTS.oliveOil, 3, 'tablespoon'),
      atHome(INGREDIENTS.oregano, 0.5, 'teaspoon'),
    ],
    steps: [
      step(
        {
          el: 'Κόψε τις πατάτες σε λεπτές φέτες και τη μελιτζάνα και το κολοκύθι σε πιο χοντρές. Άναψε τον φούρνο στους 200°.',
          en: 'Slice the potatoes thinly and the eggplant and zucchini a little thicker. Heat the oven to 200°.',
          ru: 'Нарежь картофель тонкими кружками, а баклажан и кабачок чуть толще. Разогрей духовку до 200°.',
        },
        {
          b: {
            el: 'Τρίψε τις ντομάτες και κόψε το κρεμμύδι, το σκόρδο και τον μαϊντανό.',
            en: 'Grate the tomatoes and chop the onion, garlic and parsley.',
            ru: 'Натри помидоры и нарежь лук, чеснок и петрушку.',
          },
        },
      ),
      step({
        el: 'Ανακάτεψέ τα όλα σε μεγάλο ταψί με το λάδι, τη ρίγανη και αλάτι. Άπλωσέ τα σε λεπτή στρώση.',
        en: 'Mix everything in a large tray with the oil, oregano and salt. Spread it out in a thin layer.',
        ru: 'Смешай всё на большом противне с маслом, орегано и солью. Разложи тонким слоем.',
      }),
      step(
        {
          el: 'Ψήσε στους 200° σκεπασμένο.',
          en: 'Bake at 200°, covered.',
          ru: 'Запекай при 200° под крышкой или фольгой.',
        },
        { minutes: 40 },
      ),
      step(
        {
          el: 'Ξεσκέπασε, ανακάτεψε και ψήσε μέχρι να ροδίσουν και να μείνουν με το λάδι τους.',
          en: 'Uncover, stir and bake until browned and the juices are mostly gone.',
          ru: 'Сними крышку, перемешай и запекай, пока овощи не подрумянятся, а сок почти не выпарится.',
        },
        {
          minutes: 35,
          a: {
            el: 'Κόψε φέτα και ψωμί.',
            en: 'Cut the feta and some bread.',
            ru: 'Нарежь фету и хлеб.',
          },
        },
      ),
      step({
        el: 'Σέρβιρέ το ζεστό ή χλιαρό με τη φέτα.',
        en: 'Serve hot or warm with the feta.',
        ru: 'Подавай горячим или тёплым с фетой.',
      }),
    ],
  },
  {
    id: 'fakes',
    cuisine: 'greek',
    name: { el: 'Φακές', en: 'Fakes (lentil soup)', ru: 'Факес (чечевичный суп)' },
    image: 'dishes/fakes.svg',
    minutes: 60,
    note: { el: 'μία κατσαρόλα', en: 'one pot', ru: 'одна кастрюля' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.lentils, 80, 'gram'),
      toBuy(INGREDIENTS.onion, 0.5),
      toBuy(INGREDIENTS.carrot, 0.5),
      atHome(INGREDIENTS.garlic, 1, 'clove'),
      atHome(INGREDIENTS.tomatoPaste, 1, 'tablespoon'),
      atHome(INGREDIENTS.bayLeaf, 0.5),
      atHome(INGREDIENTS.vinegar, 1, 'tablespoon'),
      atHome(INGREDIENTS.oliveOil, 1.5, 'tablespoon'),
    ],
    steps: [
      step(
        {
          el: 'Ξέπλυνε τις φακές, βράσε τες σε νερό και στράγγισέ τες.',
          en: 'Rinse the lentils, boil them in water and drain them.',
          ru: 'Промой чечевицу, прокипяти в воде и слей воду.',
        },
        {
          minutes: 5,
          b: {
            el: 'Ψιλόκοψε το κρεμμύδι, το σκόρδο και το καρότο.',
            en: 'Chop the onion, garlic and carrot.',
            ru: 'Измельчи лук, чеснок и морковь.',
          },
        },
      ),
      step(
        {
          el: 'Μαλάκωσε τα λαχανικά στην ίδια κατσαρόλα με το μισό λάδι.',
          en: 'Soften the vegetables in the same pot with half of the oil.',
          ru: 'Потуши овощи в той же кастрюле с половиной масла.',
        },
        { minutes: 6 },
      ),
      step(
        {
          el: 'Ρίξε τις φακές, τον πελτέ, τη δάφνη και νερό, τέσσερα εκατοστά πάνω από τις φακές. Σιγόβρασε μέχρι να μαλακώσουν.',
          en: 'Add the lentils, tomato paste, bay leaf and water to four centimetres above the lentils. Simmer until soft.',
          ru: 'Добавь чечевицу, томатную пасту, лавровый лист и воду на четыре сантиметра выше чечевицы. Вари до мягкости.',
        },
        {
          minutes: 35,
          a: {
            el: 'Κόψε ψωμί και βγάλε ελιές ή φέτα.',
            en: 'Cut some bread and put out olives or feta.',
            ru: 'Нарежь хлеб и достань оливки или фету.',
          },
        },
      ),
      step({
        el: 'Βγάλε τη δάφνη. Αλάτισε και ρίξε το ξίδι και το υπόλοιπο λάδι.',
        en: 'Take out the bay leaf. Salt the soup and stir in the vinegar and the rest of the oil.',
        ru: 'Вынь лавровый лист. Посоли, добавь уксус и оставшееся масло.',
      }),
    ],
  },
  {
    id: 'lemon-chicken',
    cuisine: 'greek',
    name: {
      el: 'Κοτόπουλο λεμονάτο με πατάτες',
      en: 'Lemon chicken with potatoes',
      ru: 'Лимонная курица с картофелем',
    },
    image: 'dishes/lemon-chicken.svg',
    minutes: 90,
    note: { el: 'ένα ταψί', en: 'one tray', ru: 'один противень' },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.chicken, 250, 'gram'),
      toBuy(INGREDIENTS.potatoes, 300, 'gram'),
      toBuy(INGREDIENTS.lemon, 0.5),
      atHome(INGREDIENTS.garlic, 2, 'clove'),
      atHome(INGREDIENTS.oregano, 1, 'teaspoon'),
      atHome(INGREDIENTS.oliveOil, 2, 'tablespoon'),
    ],
    steps: [
      step(
        {
          el: 'Άναψε τον φούρνο στους 200°. Κόψε τις πατάτες σε κυδωνάτες.',
          en: 'Heat the oven to 200°. Cut the potatoes into wedges.',
          ru: 'Разогрей духовку до 200°. Нарежь картофель дольками.',
        },
        {
          b: {
            el: 'Στύψε το λεμόνι και λιώσε το σκόρδο.',
            en: 'Squeeze the lemon and crush the garlic.',
            ru: 'Выжми лимон и раздави чеснок.',
          },
        },
      ),
      step({
        el: 'Ανακάτεψε στο ταψί πατάτες και κοτόπουλο με λεμόνι, σκόρδο, ρίγανη, λάδι και αλάτι. Ρίξε μισό ποτήρι νερό στις πατάτες.',
        en: 'In a tray, mix the potatoes and chicken with the lemon juice, garlic, oregano, oil and salt. Pour half a glass of water over the potatoes.',
        ru: 'Смешай на противне картофель и курицу с лимонным соком, чесноком, орегано, маслом и солью. Влей к картофелю полстакана воды.',
      }),
      step(
        {
          el: 'Βάλε το κοτόπουλο με την πέτσα προς τα πάνω και ψήσε στους 200°.',
          en: 'Turn the chicken skin side up and roast at 200°.',
          ru: 'Положи курицу кожей вверх и запекай при 200°.',
        },
        { minutes: 35 },
      ),
      step(
        {
          el: 'Γύρισε τις πατάτες και περίχυσε με τους χυμούς. Ψήσε μέχρι να ροδίσουν και το κοτόπουλο να φτάσει τους 74° δίπλα στο κόκαλο.',
          en: 'Turn the potatoes and spoon the juices over. Roast until golden and the chicken reaches 74° next to the bone.',
          ru: 'Переверни картофель и полей соком. Запекай до румяности, пока курица у кости не прогреется до 74°.',
        },
        {
          minutes: 30,
          a: {
            el: 'Φτιάξε μια πράσινη σαλάτα.',
            en: 'Make a green salad.',
            ru: 'Сделай зелёный салат.',
          },
        },
      ),
      step(
        {
          el: 'Άφησέ το να ξεκουραστεί και σέρβιρε με τους χυμούς του ταψιού.',
          en: 'Let it rest, then serve with the juices from the tray.',
          ru: 'Дай постоять и подавай с соком с противня.',
        },
        { minutes: 5 },
      ),
    ],
  },
  {
    id: 'strapatsada',
    cuisine: 'greek',
    name: {
      el: 'Στραπατσάδα',
      en: 'Strapatsada (eggs with tomato)',
      ru: 'Страпацада (яичница с помидорами)',
    },
    image: 'dishes/strapatsada.svg',
    minutes: 20,
    note: { el: 'ένα τηγάνι', en: 'one pan', ru: 'одна сковорода' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.eggs, 2),
      toBuy(INGREDIENTS.freshTomatoes, 1.5),
      toBuy(INGREDIENTS.feta, 40, 'gram'),
      atHome(INGREDIENTS.oliveOil, 1, 'tablespoon'),
      atHome(INGREDIENTS.oregano, 0.25, 'teaspoon'),
    ],
    steps: [
      step(
        {
          el: 'Τρίψε τις ντομάτες στον τρίφτη και πέτα τη φλούδα.',
          en: 'Grate the tomatoes and throw away the skins.',
          ru: 'Натри помидоры на тёрке и выбрось кожицу.',
        },
        {
          b: {
            el: 'Χτύπα τα αυγά και θρυμμάτισε τη φέτα.',
            en: 'Beat the eggs and crumble the feta.',
            ru: 'Взбей яйца и раскроши фету.',
          },
        },
      ),
      step(
        {
          el: 'Βράσε την ντομάτα με το λάδι μέχρι να φύγουν τα υγρά της.',
          en: 'Cook the tomato with the oil until its juice is gone.',
          ru: 'Туши помидоры с маслом, пока не выпарится сок.',
        },
        { minutes: 8, b: { el: 'Φρυγάνισε ψωμί.', en: 'Toast some bread.', ru: 'Поджарь хлеб.' } },
      ),
      step(
        {
          el: 'Χαμήλωσε τη φωτιά, ρίξε τα αυγά και ανακάτευε αργά μέχρι να πήξουν.',
          en: 'Turn the heat down, pour in the eggs and stir slowly until set.',
          ru: 'Убавь огонь, влей яйца и медленно помешивай, пока они не схватятся.',
        },
        { minutes: 3 },
      ),
      step({
        el: 'Βάλε τη φέτα και τη ρίγανη. Δοκίμασε πριν βάλεις αλάτι.',
        en: 'Stir in the feta and oregano. Taste before adding salt.',
        ru: 'Добавь фету и орегано. Попробуй, прежде чем солить.',
      }),
    ],
  },
  {
    id: 'stifado',
    cuisine: 'greek',
    name: { el: 'Μοσχάρι στιφάδο', en: 'Beef stifado', ru: 'Стифадо из говядины' },
    image: 'dishes/stifado.svg',
    minutes: 160,
    note: { el: 'μία κατσαρόλα', en: 'one pot', ru: 'одна кастрюля' },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.beef, 220, 'gram'),
      toBuy(INGREDIENTS.shallots, 200, 'gram'),
      toBuy(INGREDIENTS.tomatoes, 100, 'gram'),
      toBuy(INGREDIENTS.redWine, 75, 'milliliter'),
      atHome(INGREDIENTS.vinegar, 0.5, 'tablespoon'),
      atHome(INGREDIENTS.garlic, 1, 'clove'),
      atHome(INGREDIENTS.cinnamonStick, 0.25),
      atHome(INGREDIENTS.bayLeaf, 0.5),
      atHome(INGREDIENTS.oliveOil, 1.5, 'tablespoon'),
    ],
    steps: [
      step(
        {
          el: 'Κόψε το μοσχάρι σε μεγάλους κύβους, αλάτισέ το και ρόδισέ το καλά στο μισό λάδι.',
          en: 'Cut the beef into large cubes, salt it and brown it well in half of the oil.',
          ru: 'Нарежь говядину крупными кубиками, посоли и хорошо обжарь в половине масла.',
        },
        {
          minutes: 10,
          b: {
            el: 'Βάλε τα κρεμμυδάκια σε βραστό νερό για δύο λεπτά και καθάρισέ τα.',
            en: 'Leave the shallots in boiling water for two minutes, then peel them.',
            ru: 'Опусти шалот на две минуты в кипяток, затем очисти.',
          },
        },
      ),
      step(
        {
          el: 'Ρίξε το σκόρδο, το κρασί και το ξίδι και άφησέ τα να πάρουν βράση.',
          en: 'Add the garlic, wine and vinegar and let it bubble.',
          ru: 'Добавь чеснок, вино и уксус и дай покипеть.',
        },
        { minutes: 3 },
      ),
      step(
        {
          el: 'Βάλε τις ντομάτες, την κανέλα, τη δάφνη και νερό μέχρι να σκεπαστεί το κρέας. Σκέπασε και σιγόβρασε.',
          en: 'Add the tomatoes, cinnamon, bay leaf and enough water to cover the meat. Cover and simmer gently.',
          ru: 'Добавь помидоры, корицу, лавровый лист и воду, чтобы она покрыла мясо. Накрой и туши на слабом огне.',
        },
        { minutes: 75 },
      ),
      step(
        {
          el: 'Ρόδισε τα κρεμμυδάκια ολόκληρα στο υπόλοιπο λάδι.',
          en: 'Brown the whole shallots in the rest of the oil.',
          ru: 'Обжарь целый шалот в оставшемся масле.',
        },
        { minutes: 8 },
      ),
      step(
        {
          el: 'Βάλε τα κρεμμυδάκια στην κατσαρόλα και σιγόβρασε μέχρι να λιώνει το κρέας. Κούνα την κατσαρόλα αντί να ανακατεύεις.',
          en: 'Add them to the pot and simmer until the meat is very tender. Shake the pot instead of stirring.',
          ru: 'Положи лук в кастрюлю и туши, пока мясо не станет очень мягким. Встряхивай кастрюлю, а не мешай.',
        },
        {
          minutes: 45,
          a: {
            el: 'Βράσε ρύζι ή κόψε ψωμί.',
            en: 'Cook some rice or cut some bread.',
            ru: 'Свари рис или нарежь хлеб.',
          },
        },
      ),
      step({
        el: 'Βγάλε την κανέλα και τη δάφνη και σέρβιρε.',
        en: 'Take out the cinnamon and bay leaf, and serve.',
        ru: 'Вынь корицу и лавровый лист и подавай.',
      }),
    ],
  },
  {
    id: 'dolmadakia',
    cuisine: 'greek',
    name: {
      el: 'Ντολμαδάκια',
      en: 'Dolmadakia (stuffed vine leaves)',
      ru: 'Долмадакья (рис в виноградных листьях)',
    },
    image: 'dishes/dolmadakia.svg',
    minutes: 95,
    note: { el: 'τρώγονται κρύα', en: 'eaten cold', ru: 'едят холодными' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.vineLeaves, 10),
      toBuy(INGREDIENTS.rice, 50, 'gram'),
      toBuy(INGREDIENTS.onion, 0.5),
      toBuy(INGREDIENTS.springOnions, 1),
      toBuy(INGREDIENTS.dill, 0.25),
      toBuy(INGREDIENTS.mint, 0.25),
      toBuy(INGREDIENTS.lemon, 0.5),
      toBuy(INGREDIENTS.yogurt, 50, 'gram'),
      atHome(INGREDIENTS.oliveOil, 2.5, 'tablespoon'),
    ],
    steps: [
      step(
        {
          el: 'Ξέπλυνε τα αμπελόφυλλα, σκέπασέ τα με βραστό νερό και μετά στράγγισέ τα.',
          en: 'Rinse the vine leaves, cover them with boiling water, then drain.',
          ru: 'Промой виноградные листья, залей кипятком, затем откинь.',
        },
        {
          minutes: 5,
          b: {
            el: 'Ψιλόκοψε το κρεμμύδι, τα φρέσκα κρεμμυδάκια και τα μυρωδικά.',
            en: 'Chop the onion, spring onions and herbs.',
            ru: 'Измельчи репчатый и зелёный лук и зелень.',
          },
        },
      ),
      step(
        {
          el: 'Μαλάκωσε το ξερό και τα φρέσκα κρεμμύδια στο μισό λάδι.',
          en: 'Soften the onion and spring onions in half of the oil.',
          ru: 'Потуши репчатый и зелёный лук в половине масла.',
        },
        { minutes: 8 },
      ),
      step(
        {
          el: 'Βάλε το ρύζι και λίγο νερό και ανακάτευε μέχρι να το πιει. Κατέβασέ το από τη φωτιά και βάλε τα μυρωδικά, αλάτι και πιπέρι.',
          en: 'Stir in the rice and a splash of water until it is absorbed. Take off the heat and add the herbs, salt and pepper.',
          ru: 'Всыпь рис, влей немного воды и мешай, пока она не впитается. Сними с огня, добавь зелень, соль и перец.',
        },
        { minutes: 3 },
      ),
      step(
        {
          el: 'Βάλε ένα κουταλάκι γέμιση στη θαμπή πλευρά κάθε φύλλου, δίπλωσε τα πλάγια και τύλιξέ το χαλαρά, γιατί το ρύζι φουσκώνει.',
          en: 'Put a teaspoon of filling on the dull side of each leaf, fold in the sides and roll it loosely, because the rice swells.',
          ru: 'Клади чайную ложку начинки на матовую сторону листа, подверни края и сверни неплотно, потому что рис разбухает.',
        },
        {
          a: {
            el: 'Στρώσε την κατσαρόλα με τα σκισμένα φύλλα και βάλε τα ντολμαδάκια σφιχτά, με την ένωση κάτω.',
            en: 'Line the pot with torn leaves and pack the rolls in snugly, seam down.',
            ru: 'Выстели кастрюлю порванными листьями и плотно уложи рулетики швом вниз.',
          },
        },
      ),
      step(
        {
          el: 'Ρίξε το υπόλοιπο λάδι, τον χυμό λεμονιού και νερό μέχρι να σκεπαστούν. Βάλε ένα πιάτο από πάνω, σκέπασε και σιγόβρασε.',
          en: 'Add the rest of the oil, the lemon juice and water to just cover. Put a plate on top, cover and simmer.',
          ru: 'Влей оставшееся масло, лимонный сок и воду, чтобы только покрыть. Прижми тарелкой, накрой и вари на слабом огне.',
        },
        { minutes: 40 },
      ),
      step(
        {
          el: 'Άφησέ τα να κρυώσουν μέσα στην κατσαρόλα.',
          en: 'Let them cool in the pot.',
          ru: 'Дай остыть прямо в кастрюле.',
        },
        { minutes: 15 },
      ),
      step({ el: 'Σέρβιρέ τα με γιαούρτι.', en: 'Serve with yogurt.', ru: 'Подавай с йогуртом.' }),
    ],
  },
  {
    id: 'gigantes',
    cuisine: 'greek',
    name: {
      el: 'Γίγαντες πλακί',
      en: 'Gigantes (baked giant beans)',
      ru: 'Гигантес (запечённая фасоль)',
    },
    image: 'dishes/gigantes.svg',
    minutes: 145,
    note: {
      el: 'αφού μουλιάσουν οι γίγαντες όλη νύχτα',
      en: 'after soaking the beans overnight',
      ru: 'после замачивания фасоли на ночь',
    },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.giantBeans, 110, 'gram'),
      toBuy(INGREDIENTS.tomatoes, 150, 'gram'),
      toBuy(INGREDIENTS.onion, 0.5),
      toBuy(INGREDIENTS.carrot, 0.5),
      toBuy(INGREDIENTS.celery, 0.5),
      toBuy(INGREDIENTS.parsley, 0.25),
      atHome(INGREDIENTS.oliveOil, 3, 'tablespoon'),
      atHome(INGREDIENTS.garlic, 1, 'clove'),
      atHome(INGREDIENTS.tomatoPaste, 0.5, 'tablespoon'),
      atHome(INGREDIENTS.honey, 0.5, 'teaspoon'),
      atHome(INGREDIENTS.oregano, 0.5, 'teaspoon'),
    ],
    steps: [
      step(
        {
          el: 'Στράγγισε τους μουλιασμένους γίγαντες και βράσε τους σε καθαρό νερό μέχρι σχεδόν να μαλακώσουν.',
          en: 'Drain the soaked beans and boil them in fresh water until almost tender.',
          ru: 'Слей воду с замоченной фасоли и вари в свежей воде почти до мягкости.',
        },
        {
          minutes: 50,
          a: {
            el: 'Ψιλόκοψε το κρεμμύδι, το καρότο, το σέλερι, το σκόρδο και τον μαϊντανό.',
            en: 'Chop the onion, carrot, celery, garlic and parsley.',
            ru: 'Измельчи лук, морковь, сельдерей, чеснок и петрушку.',
          },
        },
      ),
      step(
        {
          el: 'Μαλάκωσε το κρεμμύδι, το καρότο και το σέλερι στο μισό λάδι. Βάλε το σκόρδο στο τέλος.',
          en: 'Soften the onion, carrot and celery in half of the oil. Add the garlic at the end.',
          ru: 'Потуши лук, морковь и сельдерей в половине масла. В конце добавь чеснок.',
        },
        {
          minutes: 8,
          b: {
            el: 'Άναψε τον φούρνο στους 180°.',
            en: 'Heat the oven to 180°.',
            ru: 'Разогрей духовку до 180°.',
          },
        },
      ),
      step({
        el: 'Βάλε την ντομάτα, τον πελτέ, το μέλι, τη ρίγανη, αλάτι και πιπέρι και άφησέ τα να πάρουν βράση.',
        en: 'Add the tomatoes, tomato paste, honey, oregano, salt and pepper, and bring to the boil.',
        ru: 'Добавь помидоры, томатную пасту, мёд, орегано, соль и перец и доведи до кипения.',
      }),
      step({
        el: 'Στράγγισε τους γίγαντες, αλλά κράτα λίγο ζουμί. Ανακάτεψέ τους σε ταψί με τη σάλτσα, τον μαϊντανό, το υπόλοιπο λάδι και μια κουτάλα ζουμί.',
        en: 'Drain the beans but keep some of the water. Mix them in a tin with the sauce, parsley, the rest of the oil and a ladle of the water.',
        ru: 'Откинь фасоль, оставив немного отвара. Смешай её в форме с соусом, петрушкой, оставшимся маслом и половником отвара.',
      }),
      step(
        {
          el: 'Ψήσε στους 180° μέχρι να μαλακώσουν τελείως και να δέσει η σάλτσα. Αν στεγνώσουν, βάλε λίγο ζουμί.',
          en: 'Bake at 180° until completely soft and the sauce is thick. If they dry out, add a little of the water.',
          ru: 'Запекай при 180° до полной мягкости, пока соус не загустеет. Если подсыхает, добавь немного отвара.',
        },
        { minutes: 60 },
      ),
      step(
        {
          el: 'Άφησέ τους να σταθούν πριν τους σερβίρεις.',
          en: 'Let them rest before serving.',
          ru: 'Дай постоять перед подачей.',
        },
        { minutes: 10 },
      ),
    ],
  },
  {
    id: 'soutzoukakia',
    cuisine: 'greek',
    name: {
      el: 'Σουτζουκάκια',
      en: 'Soutzoukakia (meatballs with cumin)',
      ru: 'Сузукакья (котлетки с кумином)',
    },
    image: 'dishes/soutzoukakia.svg',
    minutes: 60,
    note: { el: 'με ρύζι', en: 'with rice', ru: 'с рисом' },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.groundBeef, 150, 'gram'),
      toBuy(INGREDIENTS.bread, 25, 'gram'),
      toBuy(INGREDIENTS.tomatoes, 200, 'gram'),
      toBuy(INGREDIENTS.rice, 75, 'gram'),
      toBuy(INGREDIENTS.eggs, 0.25),
      atHome(INGREDIENTS.redWine, 3, 'tablespoon'),
      atHome(INGREDIENTS.oliveOil, 1.5, 'tablespoon'),
      atHome(INGREDIENTS.garlic, 1, 'clove'),
      atHome(INGREDIENTS.cumin, 0.5, 'teaspoon'),
      atHome(INGREDIENTS.cinnamonStick, 0.25),
    ],
    steps: [
      step(
        {
          el: 'Μούλιασε το ψωμί στο μισό κρασί και μετά στύψε το.',
          en: 'Soak the bread in half of the wine, then squeeze it out.',
          ru: 'Замочи хлеб в половине вина, затем отожми.',
        },
        {
          minutes: 5,
          a: { el: 'Λιώσε το σκόρδο.', en: 'Crush the garlic.', ru: 'Раздави чеснок.' },
        },
      ),
      step({
        el: 'Ζύμωσε τον κιμά με το ψωμί, το αυγό, το μισό σκόρδο, το κύμινο, αλάτι και πιπέρι.',
        en: 'Knead the beef with the bread, egg, half of the garlic, the cumin, salt and pepper.',
        ru: 'Вымеси фарш с хлебом, яйцом, половиной чеснока, кумином, солью и перцем.',
      }),
      step(
        {
          el: 'Πλάσε μακρόστενα σουτζουκάκια με βρεγμένα χέρια.',
          en: 'Shape long oval meatballs with wet hands.',
          ru: 'Мокрыми руками слепи продолговатые котлетки.',
        },
        {
          b: {
            el: 'Ζέστανε το λάδι σε μεγάλο τηγάνι.',
            en: 'Heat the oil in a wide pan.',
            ru: 'Разогрей масло в широкой сковороде.',
          },
        },
      ),
      step(
        {
          el: 'Ρόδισέ τα από όλες τις πλευρές και βγάλε τα σε πιάτο.',
          en: 'Brown them on all sides and lift them onto a plate.',
          ru: 'Обжарь со всех сторон и переложи на тарелку.',
        },
        { minutes: 8 },
      ),
      step(
        {
          el: 'Στο ίδιο τηγάνι βάλε το υπόλοιπο σκόρδο, το υπόλοιπο κρασί, την ντομάτα και την κανέλα. Άφησε τη σάλτσα να δέσει λίγο.',
          en: 'In the same pan add the rest of the garlic and wine, the tomatoes and the cinnamon. Let the sauce thicken a little.',
          ru: 'В ту же сковороду добавь оставшиеся чеснок и вино, помидоры и корицу. Дай соусу немного загустеть.',
        },
        { minutes: 8 },
      ),
      step(
        {
          el: 'Βάλε τα σουτζουκάκια στη σάλτσα, σκέπασε και σιγόβρασε μέχρι να ψηθούν και μέσα.',
          en: 'Return the meatballs to the sauce, cover and simmer until cooked through.',
          ru: 'Верни котлетки в соус, накрой и туши до полной готовности.',
        },
        { minutes: 20, b: { el: 'Βράσε το ρύζι.', en: 'Cook the rice.', ru: 'Отвари рис.' } },
      ),
      step({
        el: 'Βγάλε την κανέλα και σέρβιρέ τα με το ρύζι.',
        en: 'Take out the cinnamon and serve with the rice.',
        ru: 'Вынь корицу и подавай с рисом.',
      }),
    ],
  },
  {
    id: 'tyropita',
    cuisine: 'greek',
    name: { el: 'Τυρόπιτα', en: 'Tyropita (cheese pie)', ru: 'Тиропита (пирог с сыром)' },
    image: 'dishes/tyropita.svg',
    minutes: 80,
    note: { el: 'και κρύα είναι ωραία', en: 'good cold too', ru: 'вкусно и холодной' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.phyllo, 90, 'gram'),
      toBuy(INGREDIENTS.feta, 90, 'gram'),
      toBuy(INGREDIENTS.farmerCheese, 60, 'gram'),
      toBuy(INGREDIENTS.eggs, 0.5),
      toBuy(INGREDIENTS.milk, 50, 'milliliter'),
      toBuy(INGREDIENTS.mint, 0.25),
      atHome(INGREDIENTS.oliveOil, 2, 'tablespoon'),
    ],
    steps: [
      step(
        {
          el: 'Λιώσε τη φέτα με ένα πιρούνι και ανακάτεψέ τη με το μαλακό τυρί.',
          en: 'Mash the feta with a fork and mix it with the soft cheese.',
          ru: 'Разомни фету вилкой и смешай с мягким сыром.',
        },
        {
          b: {
            el: 'Άναψε τον φούρνο στους 180° και ψιλόκοψε τον δυόσμο.',
            en: 'Heat the oven to 180° and chop the mint.',
            ru: 'Разогрей духовку до 180° и измельчи мяту.',
          },
        },
      ),
      step({
        el: 'Χτύπα τα αυγά με το μισό γάλα και ανακάτεψέ τα με τα τυριά, τον δυόσμο και πιπέρι. Δεν θέλει αλάτι.',
        en: 'Beat the eggs with half of the milk and stir them into the cheeses with the mint and pepper. It needs no salt.',
        ru: 'Взбей яйца с половиной молока и смешай с сырами, мятой и перцем. Соль не нужна.',
      }),
      step({
        el: 'Στρώσε τα μισά φύλλα σε λαδωμένο ταψί, λαδώνοντας το καθένα.',
        en: 'Lay half of the phyllo in an oiled tin, brushing each sheet with oil.',
        ru: 'Выложи половину листов фило в смазанную форму, смазывая каждый маслом.',
      }),
      step({
        el: 'Άπλωσε τη γέμιση και σκέπασε με τα υπόλοιπα λαδωμένα φύλλα.',
        en: 'Spread the filling and cover with the rest of the phyllo, oiled too.',
        ru: 'Распредели начинку и накрой остальными листами, тоже смазывая.',
      }),
      step({
        el: 'Χάραξε το πάνω φύλλο σε κομμάτια και περίχυσε με το υπόλοιπο γάλα.',
        en: 'Score the top into pieces and pour over the rest of the milk.',
        ru: 'Надрежь верх на порции и полей оставшимся молоком.',
      }),
      step(
        {
          el: 'Ψήσε στους 180° μέχρι να φουσκώσει και να γίνει χρυσαφένια.',
          en: 'Bake at 180° until puffed and golden.',
          ru: 'Выпекай при 180°, пока пирог не поднимется и не зарумянится.',
        },
        { minutes: 45 },
      ),
      step(
        {
          el: 'Άφησέ τη να σταθεί πριν την κόψεις.',
          en: 'Let it rest before cutting.',
          ru: 'Дай постоять, прежде чем резать.',
        },
        { minutes: 10 },
      ),
    ],
  },
  {
    id: 'kolokithokeftedes',
    cuisine: 'greek',
    name: {
      el: 'Κολοκυθοκεφτέδες',
      en: 'Kolokithokeftedes (zucchini fritters)',
      ru: 'Колокитокефтедес (оладьи из кабачков)',
    },
    image: 'dishes/kolokithokeftedes.svg',
    minutes: 55,
    note: { el: 'ένα τηγάνι', en: 'one pan', ru: 'одна сковорода' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.zucchini, 1),
      toBuy(INGREDIENTS.feta, 50, 'gram'),
      toBuy(INGREDIENTS.eggs, 0.5),
      toBuy(INGREDIENTS.springOnions, 1),
      toBuy(INGREDIENTS.dill, 0.25),
      toBuy(INGREDIENTS.mint, 0.25),
      toBuy(INGREDIENTS.yogurt, 50, 'gram'),
      atHome(INGREDIENTS.flour, 35, 'gram'),
      atHome(INGREDIENTS.vegetableOil, 2, 'tablespoon'),
    ],
    steps: [
      step(
        {
          el: 'Τρίψε το κολοκύθι στον χοντρό τρίφτη, αλάτισέ το και άφησέ το σε σουρωτήρι.',
          en: 'Grate the zucchini coarsely, salt it and leave it in a colander.',
          ru: 'Натри кабачок на крупной тёрке, посоли и оставь в дуршлаге.',
        },
        {
          minutes: 20,
          a: {
            el: 'Ψιλόκοψε τα κρεμμυδάκια, τον άνηθο και τον δυόσμο και θρυμμάτισε τη φέτα.',
            en: 'Chop the spring onions, dill and mint, and crumble the feta.',
            ru: 'Измельчи зелёный лук, укроп и мяту и раскроши фету.',
          },
        },
      ),
      step({
        el: 'Στύψε το κολοκύθι πολύ καλά μέσα σε καθαρή πετσέτα. Αυτό τους κρατάει τραγανούς.',
        en: 'Squeeze the zucchini very dry in a clean towel. This keeps them crisp.',
        ru: 'Очень хорошо отожми кабачок в чистом полотенце. Так оладьи будут хрустящими.',
      }),
      step(
        {
          el: 'Ανακάτεψε το κολοκύθι με τη φέτα, τα μυρωδικά, το αυγό, το αλεύρι και πιπέρι.',
          en: 'Mix the zucchini with the feta, herbs, egg, flour and pepper.',
          ru: 'Смешай кабачок с фетой, зеленью, яйцом, мукой и перцем.',
        },
        {
          b: {
            el: 'Ζέστανε το λάδι σε μεγάλο τηγάνι.',
            en: 'Heat the oil in a wide pan.',
            ru: 'Разогрей масло в широкой сковороде.',
          },
        },
      ),
      step(
        {
          el: 'Ρίξε κουταλιές στο λάδι, πάτησέ τες λίγο και τηγάνισέ τες μέχρι να ροδίσουν, περίπου τέσσερα λεπτά από κάθε πλευρά.',
          en: 'Drop spoonfuls into the oil, flatten them a little and fry until golden, about four minutes on each side.',
          ru: 'Выкладывай ложкой в масло, слегка приплющи и жарь до румяности, около четырёх минут с каждой стороны.',
        },
        { minutes: 8 },
      ),
      step({
        el: 'Στράγγισέ τους σε χαρτί και σέρβιρέ τους με γιαούρτι.',
        en: 'Drain on paper and serve with yogurt.',
        ru: 'Обсуши на бумаге и подавай с йогуртом.',
      }),
    ],
  },
  {
    id: 'psari-plaki',
    cuisine: 'greek',
    name: { el: 'Ψάρι πλακί', en: 'Psari plaki (baked fish)', ru: 'Псари плаки (запечённая рыба)' },
    image: 'dishes/psari-plaki.svg',
    minutes: 80,
    note: { el: 'ένα ταψί', en: 'one tray', ru: 'один противень' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.whiteFish, 200, 'gram'),
      toBuy(INGREDIENTS.potatoes, 200, 'gram'),
      toBuy(INGREDIENTS.tomatoes, 150, 'gram'),
      toBuy(INGREDIENTS.onion, 0.5),
      toBuy(INGREDIENTS.parsley, 0.25),
      toBuy(INGREDIENTS.lemon, 0.25),
      atHome(INGREDIENTS.whiteWine, 2, 'tablespoon'),
      atHome(INGREDIENTS.oliveOil, 2.5, 'tablespoon'),
      atHome(INGREDIENTS.garlic, 1, 'clove'),
      atHome(INGREDIENTS.oregano, 0.5, 'teaspoon'),
    ],
    steps: [
      step(
        {
          el: 'Κόψε τις πατάτες σε λεπτές φέτες.',
          en: 'Slice the potatoes thinly.',
          ru: 'Нарежь картофель тонкими ломтиками.',
        },
        {
          a: {
            el: 'Κόψε το κρεμμύδι σε φέτες και ψιλόκοψε το σκόρδο και τον μαϊντανό. Άναψε τον φούρνο στους 190°.',
            en: 'Slice the onion and chop the garlic and parsley. Heat the oven to 190°.',
            ru: 'Нарежь лук и измельчи чеснок и петрушку. Разогрей духовку до 190°.',
          },
        },
      ),
      step(
        {
          el: 'Μαλάκωσε το κρεμμύδι στο μισό λάδι.',
          en: 'Soften the onion in half of the oil.',
          ru: 'Потуши лук в половине масла.',
        },
        { minutes: 8 },
      ),
      step(
        {
          el: 'Βάλε το σκόρδο, το κρασί, την ντομάτα, τη ρίγανη, αλάτι και πιπέρι και σιγόβρασε.',
          en: 'Add the garlic, wine, tomatoes, oregano, salt and pepper, and simmer.',
          ru: 'Добавь чеснок, вино, помидоры, орегано, соль и перец и потуши.',
        },
        { minutes: 5 },
      ),
      step(
        {
          el: 'Ανακάτεψε τις πατάτες σε ταψί με τη σάλτσα και το υπόλοιπο λάδι. Σκέπασε και ψήσε στους 190° μέχρι σχεδόν να μαλακώσουν.',
          en: 'Mix the potatoes with the sauce and the rest of the oil in a tray. Cover and bake at 190° until almost tender.',
          ru: 'Смешай в форме картофель с соусом и оставшимся маслом. Накрой и запекай при 190° почти до мягкости.',
        },
        { minutes: 35 },
      ),
      step(
        {
          el: 'Βάλε το ψάρι από πάνω, αλάτισέ το και περίχυσέ το με λίγη σάλτσα. Ψήσε το ξεσκέπαστο μέχρι να χωρίζει εύκολα με το πιρούνι.',
          en: 'Lay the fish on top, salt it and spoon over some sauce. Bake uncovered until it flakes easily.',
          ru: 'Выложи сверху рыбу, посоли и полей соусом. Запекай без крышки, пока она не будет легко расслаиваться.',
        },
        { minutes: 18 },
      ),
      step({
        el: 'Βάλε τον μαϊντανό και σέρβιρέ το με λεμόνι.',
        en: 'Add the parsley and serve with lemon.',
        ru: 'Посыпь петрушкой и подавай с лимоном.',
      }),
    ],
  },
  {
    id: 'revithada',
    cuisine: 'greek',
    name: { el: 'Ρεβιθάδα', en: 'Revithada (chickpea stew)', ru: 'Ревитада (рагу из нута)' },
    image: 'dishes/revithada.svg',
    minutes: 190,
    note: {
      el: 'αφού μουλιάσουν τα ρεβίθια όλη νύχτα',
      en: 'after soaking the chickpeas overnight',
      ru: 'после замачивания нута на ночь',
    },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.chickpeas, 100, 'gram'),
      toBuy(INGREDIENTS.onion, 0.5),
      toBuy(INGREDIENTS.lemon, 0.5),
      atHome(INGREDIENTS.oliveOil, 2.5, 'tablespoon'),
      atHome(INGREDIENTS.bayLeaf, 0.5),
      atHome(INGREDIENTS.oregano, 0.25, 'teaspoon'),
    ],
    steps: [
      step(
        {
          el: 'Στράγγισε τα μουλιασμένα ρεβίθια, σκέπασέ τα με καθαρό νερό και βράσε τα. Ξάφρισε.',
          en: 'Drain the soaked chickpeas, cover with fresh water and boil. Skim off the foam.',
          ru: 'Слей воду с замоченного нута, залей свежей и вари. Снимай пену.',
        },
        {
          minutes: 10,
          b: {
            el: 'Κόψε τα κρεμμύδια σε χοντρές φέτες και άναψε τον φούρνο στους 160°.',
            en: 'Slice the onions thickly and heat the oven to 160°.',
            ru: 'Нарежь лук толстыми кольцами и разогрей духовку до 160°.',
          },
        },
      ),
      step({
        el: 'Βάλε σε γάστρα τα ρεβίθια με το κρεμμύδι, τη δάφνη, τη ρίγανη, το λάδι και αλάτι. Ρίξε από το ζουμί μέχρι δύο δάχτυλα πάνω από τα ρεβίθια.',
        en: 'Put the chickpeas in a lidded oven pot with the onion, bay leaf, oregano, oil and salt. Add their water to two fingers above the chickpeas.',
        ru: 'Сложи нут в жаропрочную кастрюлю с крышкой, добавь лук, лавровый лист, орегано, масло и соль. Влей отвар на два пальца выше нута.',
      }),
      step(
        {
          el: 'Σκέπασε και ψήσε στους 160° μέχρι να λιώνουν τα ρεβίθια. Κοίτα στη μέση μήπως θέλουν ζεστό νερό.',
          en: 'Cover and bake at 160° until the chickpeas are meltingly soft. Check halfway whether they need hot water.',
          ru: 'Накрой и запекай при 160°, пока нут не станет совсем мягким. В середине проверь, не нужна ли горячая вода.',
        },
        { minutes: 150 },
      ),
      step(
        {
          el: 'Βγάλε τη δάφνη, ρίξε τον χυμό λεμονιού και άφησέ τα να σταθούν.',
          en: 'Take out the bay leaf, add the lemon juice and let it rest.',
          ru: 'Вынь лавровый лист, влей лимонный сок и дай постоять.',
        },
        { minutes: 10 },
      ),
    ],
  },
  {
    id: 'loukoumades',
    cuisine: 'greek',
    name: {
      el: 'Λουκουμάδες',
      en: 'Loukoumades (honey doughnuts)',
      ru: 'Лукумадес (пончики с мёдом)',
    },
    image: 'dishes/loukoumades.svg',
    minutes: 95,
    note: { el: 'μαζί με το φούσκωμα', en: 'including the rising', ru: 'вместе с подъёмом теста' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.walnuts, 15, 'gram'),
      { ...toBuy(INGREDIENTS.vegetableOil, 150, 'milliliter'), eatenShare: 0.15 },
      atHome(INGREDIENTS.flour, 80, 'gram'),
      atHome(INGREDIENTS.honey, 2, 'tablespoon'),
      atHome(INGREDIENTS.yeast, 0.5, 'teaspoon'),
      atHome(INGREDIENTS.sugar, 0.5, 'teaspoon'),
      atHome(INGREDIENTS.cinnamon, 0.25, 'teaspoon'),
    ],
    steps: [
      step({
        el: 'Ανακάτεψε το αλεύρι, τη μαγιά, τη ζάχαρη και λίγο αλάτι. Ρίξε χλιαρό νερό, όσο ζυγίζει το αλεύρι, και χτύπα μέχρι να γίνει λείος, κολλώδης χυλός.',
        en: 'Mix the flour, yeast, sugar and a little salt. Add lukewarm water, the same weight as the flour, and beat to a smooth, sticky batter.',
        ru: 'Смешай муку, дрожжи, сахар и щепотку соли. Влей тёплую воду, по весу столько же, сколько муки, и взбей гладкое липкое тесто.',
      }),
      step(
        {
          el: 'Σκέπασε τον χυλό και άφησέ τον σε ζεστό μέρος μέχρι να διπλασιαστεί.',
          en: 'Cover the batter and leave it somewhere warm until doubled.',
          ru: 'Накрой тесто и оставь в тепле, пока оно не увеличится вдвое.',
        },
        {
          minutes: 60,
          a: { el: 'Χοντροκόψε τα καρύδια.', en: 'Chop the walnuts.', ru: 'Поруби грецкие орехи.' },
        },
      ),
      step({
        el: 'Ζέστανε το λάδι στους 170° σε μικρή, βαθιά κατσαρόλα, γεμάτη το πολύ ως τη μέση. Μην το αφήσεις στιγμή μόνο του.',
        en: 'Heat the oil to 170° in a small, deep pot, at most half full. Don’t leave it alone for a moment.',
        ru: 'Разогрей масло до 170° в маленькой глубокой кастрюле, заполненной не больше чем наполовину. Не оставляй его ни на минуту.',
      }),
      step(
        {
          el: 'Ρίξε τον χυλό με βρεγμένο κουταλάκι, λίγους λουκουμάδες κάθε φορά. Γύριζέ τους μέχρι να ροδίσουν.',
          en: 'Drop in the batter with a wet teaspoon, a few at a time. Turn them until golden all over.',
          ru: 'Опускай тесто мокрой чайной ложкой, по несколько штук. Переворачивай до румяности.',
        },
        {
          minutes: 4,
          b: {
            el: 'Ζέστανε λίγο το μέλι.',
            en: 'Warm the honey a little.',
            ru: 'Слегка подогрей мёд.',
          },
        },
      ),
      step({
        el: 'Στράγγισέ τους σε χαρτί. Περίχυσέ τους με το μέλι και βάλε κανέλα και καρύδια.',
        en: 'Drain on paper. Pour over the honey and add the cinnamon and walnuts.',
        ru: 'Обсуши на бумаге. Полей мёдом, посыпь корицей и орехами.',
      }),
    ],
  },
];
