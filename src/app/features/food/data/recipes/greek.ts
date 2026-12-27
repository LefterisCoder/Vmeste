import { INGREDIENTS } from '../ingredients';
import type { RecipeDetails } from '../recipe';
import { atHome, step, toBuy } from '../recipe-parts';

/** Greek dishes. */
export const GREEK_RECIPES: readonly RecipeDetails[] = [
  {
    id: 'spetzofai',
    picture: 'hot-pepper',
    cuisine: 'greek',
    name: { el: 'Σπετσοφάι', en: 'Spetzofai', ru: 'Спецофаи' },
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
      step({
        el: 'Κόψε το λουκάνικο σε χοντρές ροδέλες. Κόψε τις πιπεριές σε φαρδιές λωρίδες.',
        en: 'Cut the sausage into thick coins. Cut the peppers into wide strips.',
        ru: 'Нарежь колбасу толстыми кружками. Нарежь перец широкими полосками.',
      }),
      step(
        {
          el: 'Κόψε το κρεμμύδι σε φέτες και ψιλόκοψε το σκόρδο. Ρόδισε το λουκάνικο σε φαρδύ τηγάνι, βγάλ’ το και κράτησε το λίπος.',
          en: 'Slice the onion and chop the garlic. Brown the sausage in a wide pan, then lift it out and keep the fat.',
          ru: 'Нарежь лук и измельчи чеснок. Обжарь колбасу в широкой сковороде, затем вынь её и оставь жир.',
        },
        { minutes: 6 },
      ),
      step(
        {
          el: 'Μαλάκωσε τις πιπεριές και το κρεμμύδι στο ίδιο τηγάνι με το ελαιόλαδο.',
          en: 'Soften the peppers and onion in the same pan with the olive oil.',
          ru: 'Туши перец и лук до мягкости в той же сковороде с оливковым маслом.',
        },
        { minutes: 10 },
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
          el: 'Ρίξε τις ντομάτες, τη ρίγανη και το λουκάνικο. Σιγόβρασε μέχρι να δέσει η σάλτσα και να ψηθεί καλά το λουκάνικο. Στο μεταξύ, κόψε ψωμί.',
          en: 'Add the tomatoes, oregano and sausage. Simmer until thick and the sausage is cooked through. Meanwhile, cut the bread.',
          ru: 'Добавь помидоры, орегано и колбасу. Туши, пока соус не загустеет, а колбаса полностью не приготовится. Тем временем нарежь хлеб.',
        },
        { minutes: 25 },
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
    picture: 'green-salad',
    cuisine: 'greek',
    name: { el: 'Ελληνική σαλάτα', en: 'Greek salad', ru: 'Греческий салат' },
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
      step({
        el: 'Κόψε τις ντομάτες σε φέτες. Κόψε το αγγούρι και την πιπεριά σε ροδέλες.',
        en: 'Cut the tomatoes into wedges. Slice the cucumber and the pepper.',
        ru: 'Нарежь помидоры дольками. Нарежь огурец и перец кружками.',
      }),
      step({
        el: 'Κόψε το κρεμμύδι όσο πιο λεπτά μπορείς. Κόψε ψωμί.',
        en: 'Slice the onion as thin as you can. Cut the bread.',
        ru: 'Нарежь лук как можно тоньше. Нарежь хлеб.',
      }),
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
    picture: 'shrimp',
    cuisine: 'greek',
    name: { el: 'Γαρίδες σαγανάκι', en: 'Shrimp saganaki', ru: 'Креветки саганаки' },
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
          el: 'Ψιλόκοψε το σκόρδο και στέγνωσε τις γαρίδες. Ψιλόκοψε το κρεμμύδι και μαλάκωσέ το στο ελαιόλαδο.',
          en: 'Chop the garlic and pat the shrimp dry. Chop the onion and soften it in the olive oil.',
          ru: 'Измельчи чеснок и обсуши креветки. Измельчи лук и туши его в оливковом масле до мягкости.',
        },
        { minutes: 6 },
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
          el: 'Ρίξε τις ντομάτες και σιγόβρασε μέχρι να δέσει η σάλτσα. Στο μεταξύ, τρίψε τη φέτα και κόψε ψωμί.',
          en: 'Add the tomatoes and simmer until thick. Meanwhile, crumble the feta and cut the bread.',
          ru: 'Добавь помидоры и туши, пока соус не загустеет. Тем временем раскроши фету и нарежь хлеб.',
        },
        { minutes: 12 },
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
    picture: 'beans',
    cuisine: 'greek',
    name: { el: 'Φασολάδα', en: 'Fasolada', ru: 'Фасолада' },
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
          el: 'Στράγγισε τα μουλιασμένα φασόλια, σκέπασέ τα με καθαρό νερό και βράσε τα δυνατά. Στο μεταξύ, ψιλόκοψε τα καρότα, το σέλερι και το κρεμμύδι.',
          en: 'Drain the soaked beans, cover them with fresh water and boil them hard. Meanwhile, chop the carrots, celery and onion.',
          ru: 'Слей замоченную фасоль, залей свежей водой и дай ей сильно покипеть. Тем временем нарежь морковь, сельдерей и лук.',
        },
        { minutes: 10 },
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
          el: 'Ρίξε τα λαχανικά, τις ντομάτες και το μισό ελαιόλαδο. Σιγόβρασε μέχρι να μαλακώσουν τα φασόλια. Στο μεταξύ, κόψε ψωμί.',
          en: 'Add the vegetables, the tomatoes and half the olive oil. Simmer until the beans are soft. Meanwhile, cut the bread.',
          ru: 'Добавь овощи, помидоры и половину масла. Вари, пока фасоль не станет мягкой. Тем временем нарежь хлеб.',
        },
        { minutes: 45 },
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
    picture: 'lemon',
    cuisine: 'greek',
    name: { el: 'Σούπα αυγολέμονο', en: 'Avgolemono soup', ru: 'Суп авголемоно' },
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
          el: 'Σκέπασε με νερό το κοτόπουλο, το καρότο και το κρεμμύδι. Σιγόβρασε μέχρι να ψηθεί καλά το κοτόπουλο. Στο μεταξύ, στύψε τα λεμόνια.',
          en: 'Cover the chicken, carrot and onion with water. Simmer until the chicken is cooked through. Meanwhile, squeeze the lemons.',
          ru: 'Залей водой курицу, морковь и лук. Вари на слабом огне, пока курица полностью не приготовится. Тем временем выжми сок из лимонов.',
        },
        { minutes: 30 },
      ),
      step(
        {
          el: 'Βγάλε το κοτόπουλο και τα λαχανικά και βράσε το ρύζι στον ζωμό. Στο μεταξύ, ξεψάχνισε το κοτόπουλο.',
          en: 'Lift out the chicken and vegetables, then cook the rice in the broth. Meanwhile, shred the chicken.',
          ru: 'Вынь курицу и овощи и свари рис в бульоне. Тем временем разбери курицу на волокна.',
        },
        { minutes: 15 },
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
    picture: 'eggplant',
    cuisine: 'greek',
    name: { el: 'Μουσακάς', en: 'Moussaka', ru: 'Мусака' },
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
          el: 'Κόψε τις μελιτζάνες και τις πατάτες σε φέτες ενός εκατοστού. Λάδωσε και αλάτισέ τες και ψήσε τες στους 200° μέχρι να μαλακώσουν. Στο μεταξύ, ψιλόκοψε το κρεμμύδι και τρίψε το τυρί.',
          en: 'Cut the eggplant and potatoes into slices one centimetre thick. Oil and salt them, then roast at 200° until soft. Meanwhile, chop the onion and grate the cheese.',
          ru: 'Нарежь баклажаны и картофель кружками толщиной в сантиметр. Смажь маслом, посоли и запекай при 200° до мягкости. Тем временем измельчи лук и натри сыр.',
        },
        { minutes: 30 },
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
        { minutes: 20 },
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
        { minutes: 45 },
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
    picture: 'spaghetti',
    cuisine: 'greek',
    name: { el: 'Παστίτσιο', en: 'Pastitsio', ru: 'Пастицио' },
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
        { minutes: 10 },
      ),
      step(
        {
          el: 'Ρίξε το κρασί, τις ντομάτες και την κανέλα. Σιγόβρασε μέχρι να φύγουν τα υγρά και αλάτισε. Στο μεταξύ, τρίψε το τυρί και βάλε νερό να βράσει για τα μακαρόνια.',
          en: 'Add the wine, tomatoes and cinnamon. Simmer until almost dry, then salt it. Meanwhile, grate the cheese and put on water for the pasta.',
          ru: 'Добавь вино, помидоры и корицу. Туши, пока жидкость почти не выпарится, и посоли. Тем временем натри сыр и поставь воду для макарон.',
        },
        { minutes: 20 },
      ),
      step(
        {
          el: 'Βράσε τα μακαρόνια σε αλατισμένο νερό, δύο λεπτά λιγότερο από όσο γράφει το πακέτο. Στράγγισέ τα.',
          en: 'Boil the pasta in salted water for two minutes less than the packet says. Drain it.',
          ru: 'Отвари макароны в подсоленной воде на две минуты меньше, чем указано на пачке. Слей воду.',
        },
        { minutes: 8 },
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
        { minutes: 45 },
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
    picture: 'bell-pepper',
    cuisine: 'greek',
    name: {
      el: 'Γεμιστά',
      en: 'Gemista (stuffed vegetables)',
      ru: 'Гемиста (фаршированные овощи)',
    },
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
      step({
        el: 'Κόψε ένα καπάκι από τις ντομάτες και τις πιπεριές. Άδειασε τις ντομάτες με ένα κουτάλι και κράτησε τη σάρκα. Ψιλόκοψε το κρεμμύδι και τα μυρωδικά.',
        en: 'Cut the tops off the tomatoes and peppers. Scoop out the tomatoes with a spoon and keep the flesh. Chop the onion and the herbs.',
        ru: 'Срежь верхушки у помидоров и перцев. Вынь мякоть помидоров ложкой и сохрани её. Измельчи лук и зелень.',
      }),
      step(
        {
          el: 'Ψιλόκοψε τη σάρκα της ντομάτας. Μαλάκωσε το κρεμμύδι στο μισό ελαιόλαδο.',
          en: 'Chop the tomato flesh. Soften the onion in half of the olive oil.',
          ru: 'Измельчи мякоть помидоров. Потуши лук в половине оливкового масла до мягкости.',
        },
        { minutes: 6 },
      ),
      step(
        {
          el: 'Ρίξε το ρύζι και τη μισή ντομάτα και σιγόβρασε. Βγάλε από τη φωτιά, βάλε τα μυρωδικά και αλάτισε.',
          en: 'Add the rice and half of the tomato flesh and simmer. Take off the heat, stir in the herbs and salt it.',
          ru: 'Добавь рис и половину мякоти и потуши. Сними с огня, вмешай зелень и посоли.',
        },
        { minutes: 5 },
      ),
      step({
        el: 'Κόψε τις πατάτες σε κυδωνάτες. Γέμισε τα λαχανικά ως τα τρία τέταρτα, γιατί το ρύζι φουσκώνει, και βάλε τα καπάκια. Στρώσε γύρω τις πατάτες.',
        en: 'Cut the potatoes into wedges. Fill the vegetables three quarters full, because the rice swells, and put the tops back. Tuck the potatoes around them.',
        ru: 'Нарежь картофель дольками. Наполни овощи на три четверти, потому что рис разбухнет, и накрой верхушками. Разложи вокруг картофель.',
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
          el: 'Ξεσκέπασε και ψήσε μέχρι να ροδίσουν και να μαλακώσει το ρύζι. Βάλε λίγο νερό αν στεγνώσει το ταψί. Στο μεταξύ, κόψε φέτα και ψωμί.',
          en: 'Uncover and bake until browned and the rice is soft. Add a little water if the tray dries out. Meanwhile, cut some feta and bread.',
          ru: 'Сними крышку и запекай, пока овощи не подрумянятся, а рис не станет мягким. Подлей воды, если противень пересох. Тем временем нарежь фету и хлеб.',
        },
        { minutes: 35 },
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
    picture: 'stuffed-flatbread',
    cuisine: 'greek',
    name: {
      el: 'Σουβλάκι κοτόπουλο με τζατζίκι',
      en: 'Chicken souvlaki with tzatziki',
      ru: 'Сувлаки из курицы с дзадзики',
    },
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
          el: 'Μούλιασε τα ξύλινα καλαμάκια σε νερό. Κόψε την ντομάτα και το κρεμμύδι. Κόψε το κοτόπουλο σε κύβους τριών εκατοστών. Ανακάτεψέ το με το λεμόνι, τη ρίγανη, αλάτι και το περισσότερο λάδι και άφησέ το στο ψυγείο.',
          en: 'Soak wooden skewers in water. Slice the tomato and onion. Cut the chicken into three-centimetre cubes. Mix with the lemon juice, oregano, salt and most of the oil, and leave in the fridge.',
          ru: 'Замочи деревянные шпажки в воде. Нарежь помидор и лук. Нарежь курицу кубиками по три сантиметра. Смешай с лимонным соком, орегано, солью и большей частью масла и убери в холодильник.',
        },
        { minutes: 30 },
      ),
      step({
        el: 'Τρίψε το αγγούρι, αλάτισέ το και στύψε το καλά. Ανακάτεψέ το με το γιαούρτι, το λιωμένο σκόρδο και το υπόλοιπο λάδι. Πέρασε το κοτόπουλο στα καλαμάκια και πλύνε καλά τα χέρια σου.',
        en: 'Grate the cucumber, salt it and squeeze it well. Mix with the yogurt, crushed garlic and the rest of the oil. Thread the chicken onto the skewers, then wash your hands well.',
        ru: 'Натри огурец, посоли и хорошо отожми. Смешай с йогуртом, давленым чесноком и оставшимся маслом. Нанижи курицу на шпажки и хорошо вымой руки.',
      }),
      step(
        {
          el: 'Ψήσε τα σουβλάκια σε καυτό γκριλ ή τηγάνι, γυρίζοντάς τα, μέχρι να μην είναι ροζ στη μέση.',
          en: 'Cook the skewers on a hot grill or in a hot pan, turning them, until no longer pink in the middle.',
          ru: 'Жарь шашлычки на горячем гриле или сковороде, переворачивая, пока мясо внутри не перестанет быть розовым.',
        },
        { minutes: 12 },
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
    picture: 'pie',
    cuisine: 'greek',
    name: {
      el: 'Σπανακόπιτα',
      en: 'Spanakopita (spinach pie)',
      ru: 'Спанакопита (пирог со шпинатом)',
    },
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
          el: 'Μάρανε το σπανάκι σε μεγάλη κατσαρόλα. Στράγγισέ το, άφησέ το να κρυώσει και στύψε το πολύ καλά. Στο μεταξύ, ψιλόκοψε τα κρεμμυδάκια και τον άνηθο.',
          en: 'Wilt the spinach in a large pot. Drain it, let it cool and squeeze it very dry. Meanwhile, chop the spring onions and the dill.',
          ru: 'Припусти шпинат в большой кастрюле. Откинь, дай остыть и очень хорошо отожми. Тем временем измельчи зелёный лук и укроп.',
        },
        { minutes: 5 },
      ),
      step(
        {
          el: 'Μαλάκωσε τα κρεμμυδάκια σε λίγο από το λάδι.',
          en: 'Soften the spring onions in a little of the oil.',
          ru: 'Потуши зелёный лук в небольшом количестве масла.',
        },
        { minutes: 4 },
      ),
      step({
        el: 'Θρυμμάτισε τη φέτα και χτύπα τα αυγά. Ανακάτεψε σπανάκι, κρεμμυδάκια, άνηθο, φέτα και αυγά. Βάλε πιπέρι και μόνο λίγο αλάτι, γιατί η φέτα είναι αλμυρή.',
        en: 'Crumble the feta and beat the eggs. Mix the spinach, spring onions, dill, feta and eggs. Add pepper but only a little salt, because feta is salty.',
        ru: 'Раскроши фету и взбей яйца. Смешай шпинат, лук, укроп, фету и яйца. Поперчи и лишь немного посоли, потому что фета солёная.',
      }),
      step({
        el: 'Άναψε τον φούρνο στους 180°. Στρώσε τα μισά φύλλα σε λαδωμένο ταψί, λαδώνοντας το καθένα. Άπλωσε τη γέμιση και σκέπασε με τα υπόλοιπα λαδωμένα φύλλα.',
        en: 'Heat the oven to 180°. Lay half the phyllo in an oiled tin, brushing each sheet with oil. Spread the filling and cover with the rest, oiled too.',
        ru: 'Разогрей духовку до 180°. Выложи половину листов фило в смазанную форму, смазывая каждый маслом. Распредели начинку и накрой остальными листами, тоже смазывая.',
      }),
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
    picture: 'falafel',
    cuisine: 'greek',
    name: {
      el: 'Κεφτεδάκια',
      en: 'Keftedes (Greek meatballs)',
      ru: 'Кефтедес (греческие тефтели)',
    },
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
      step({
        el: 'Μούλιασε το ψωμί σε νερό, στύψε το και τρίψε το σε μπολ. Τρίψε το κρεμμύδι και ψιλόκοψε τον δυόσμο.',
        en: 'Soak the bread in water, squeeze it dry and crumble it into a bowl. Grate the onion and chop the mint.',
        ru: 'Замочи хлеб в воде, отожми и раскроши в миску. Натри лук и измельчи мяту.',
      }),
      step(
        {
          el: 'Ζύμωσε το ψωμί με τον κιμά, το κρεμμύδι, το αυγό, τον δυόσμο, τη ρίγανη, το ξίδι και αλάτι. Βάλε το στο ψυγείο.',
          en: 'Knead the bread with the beef, onion, egg, mint, oregano, vinegar and salt. Put it in the fridge.',
          ru: 'Вымеси хлеб с фаршем, луком, яйцом, мятой, орегано, уксусом и солью. Убери в холодильник.',
        },
        { minutes: 20 },
      ),
      step({
        el: 'Πλάσε μπαλάκια σαν καρύδια και αλεύρωσέ τα ελαφρά. Ζέστανε το λάδι σε φαρδύ τηγάνι.',
        en: 'Shape balls the size of a walnut and dust them with flour. Heat the oil in a wide pan.',
        ru: 'Скатай шарики размером с грецкий орех и слегка обваляй в муке. Разогрей масло в широкой сковороде.',
      }),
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
    picture: 'meat-on-bone',
    cuisine: 'greek',
    name: {
      el: 'Γιουβέτσι με μοσχάρι',
      en: 'Giouvetsi (beef with orzo)',
      ru: 'Юветси (говядина с орзо)',
    },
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
          el: 'Ψιλόκοψε το κρεμμύδι και το σκόρδο. Κόψε το μοσχάρι σε μεγάλους κύβους, αλάτισέ το και ρόδισέ το στο λάδι από όλες τις πλευρές.',
          en: 'Chop the onion and garlic. Cut the beef into large cubes, salt it and brown it in the oil on all sides.',
          ru: 'Измельчи лук и чеснок. Нарежь говядину крупными кубиками, посоли и обжарь в масле со всех сторон.',
        },
        { minutes: 8 },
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
      step({
        el: 'Άδειασέ το σε ταψί με το κριθαράκι. Το υγρό πρέπει να το σκεπάζει κατά δύο εκατοστά, αλλιώς βάλε ζεστό νερό. Τρίψε το τυρί.',
        en: 'Tip it into an oven dish with the orzo. The liquid should cover it by two centimetres, so add hot water if needed. Grate the cheese.',
        ru: 'Переложи в форму вместе с орзо. Жидкость должна покрывать пасту на два сантиметра, при необходимости подлей горячей воды. Натри сыр.',
      }),
      step(
        {
          el: 'Ψήσε στους 180°, ανακατεύοντας μία φορά στη μέση, μέχρι να μαλακώσει το κριθαράκι.',
          en: 'Bake at 180°, stirring once halfway, until the orzo is soft.',
          ru: 'Запекай при 180°, один раз перемешав в середине, пока орзо не станет мягкой.',
        },
        { minutes: 25 },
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
    picture: 'shallow-pan-of-food',
    cuisine: 'greek',
    name: { el: 'Μπριάμ', en: 'Briam (roasted vegetables)', ru: 'Бриам (запечённые овощи)' },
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
      step({
        el: 'Κόψε τις πατάτες σε λεπτές φέτες και τη μελιτζάνα και το κολοκύθι σε πιο χοντρές. Άναψε τον φούρνο στους 200°. Τρίψε τις ντομάτες και κόψε το κρεμμύδι, το σκόρδο και τον μαϊντανό.',
        en: 'Slice the potatoes thinly and the eggplant and zucchini a little thicker. Heat the oven to 200°. Grate the tomatoes and chop the onion, garlic and parsley.',
        ru: 'Нарежь картофель тонкими кружками, а баклажан и кабачок чуть толще. Разогрей духовку до 200°. Натри помидоры и нарежь лук, чеснок и петрушку.',
      }),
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
          el: 'Ξεσκέπασε, ανακάτεψε και ψήσε μέχρι να ροδίσουν και να μείνουν με το λάδι τους. Στο μεταξύ, κόψε φέτα και ψωμί.',
          en: 'Uncover, stir and bake until browned and the juices are mostly gone. Meanwhile, cut the feta and some bread.',
          ru: 'Сними крышку, перемешай и запекай, пока овощи не подрумянятся, а сок почти не выпарится. Тем временем нарежь фету и хлеб.',
        },
        { minutes: 35 },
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
    picture: 'bowl-with-spoon',
    cuisine: 'greek',
    name: { el: 'Φακές', en: 'Fakes (lentil soup)', ru: 'Факес (чечевичный суп)' },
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
          el: 'Ξέπλυνε τις φακές, βράσε τες σε νερό και στράγγισέ τες. Στο μεταξύ, ψιλόκοψε το κρεμμύδι, το σκόρδο και το καρότο.',
          en: 'Rinse the lentils, boil them in water and drain them. Meanwhile, chop the onion, garlic and carrot.',
          ru: 'Промой чечевицу, прокипяти в воде и слей воду. Тем временем измельчи лук, чеснок и морковь.',
        },
        { minutes: 5 },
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
          el: 'Ρίξε τις φακές, τον πελτέ, τη δάφνη και νερό, τέσσερα εκατοστά πάνω από τις φακές. Σιγόβρασε μέχρι να μαλακώσουν. Στο μεταξύ, κόψε ψωμί και βγάλε ελιές ή φέτα.',
          en: 'Add the lentils, tomato paste, bay leaf and water to four centimetres above the lentils. Simmer until soft. Meanwhile, cut some bread and put out olives or feta.',
          ru: 'Добавь чечевицу, томатную пасту, лавровый лист и воду на четыре сантиметра выше чечевицы. Вари до мягкости. Тем временем нарежь хлеб и достань оливки или фету.',
        },
        { minutes: 35 },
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
    picture: 'poultry-leg',
    cuisine: 'greek',
    name: {
      el: 'Κοτόπουλο λεμονάτο με πατάτες',
      en: 'Lemon chicken with potatoes',
      ru: 'Лимонная курица с картофелем',
    },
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
      step({
        el: 'Άναψε τον φούρνο στους 200°. Κόψε τις πατάτες σε κυδωνάτες. Στύψε το λεμόνι και λιώσε το σκόρδο.',
        en: 'Heat the oven to 200°. Cut the potatoes into wedges. Squeeze the lemon and crush the garlic.',
        ru: 'Разогрей духовку до 200°. Нарежь картофель дольками. Выжми лимон и раздави чеснок.',
      }),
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
        { minutes: 30 },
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
    picture: 'cooking',
    cuisine: 'greek',
    name: {
      el: 'Στραπατσάδα',
      en: 'Strapatsada (eggs with tomato)',
      ru: 'Страпацада (яичница с помидорами)',
    },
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
      step({
        el: 'Τρίψε τις ντομάτες στον τρίφτη και πέτα τη φλούδα. Χτύπα τα αυγά και θρυμμάτισε τη φέτα.',
        en: 'Grate the tomatoes and throw away the skins. Beat the eggs and crumble the feta.',
        ru: 'Натри помидоры на тёрке и выбрось кожицу. Взбей яйца и раскроши фету.',
      }),
      step(
        {
          el: 'Βράσε την ντομάτα με το λάδι μέχρι να φύγουν τα υγρά της. Στο μεταξύ, φρυγάνισε ψωμί.',
          en: 'Cook the tomato with the oil until its juice is gone. Meanwhile, toast some bread.',
          ru: 'Туши помидоры с маслом, пока не выпарится сок. Тем временем поджарь хлеб.',
        },
        { minutes: 8 },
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
    picture: 'onion',
    cuisine: 'greek',
    name: { el: 'Μοσχάρι στιφάδο', en: 'Beef stifado', ru: 'Стифадо из говядины' },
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
        { minutes: 10 },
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
          el: 'Βάλε τις ντομάτες, την κανέλα, τη δάφνη και νερό μέχρι να σκεπαστεί το κρέας. Σκέπασε και σιγόβρασε. Στο μεταξύ, βάλε τα κρεμμυδάκια σε βραστό νερό για δύο λεπτά και καθάρισέ τα.',
          en: 'Add the tomatoes, cinnamon, bay leaf and enough water to cover the meat. Cover and simmer gently. Meanwhile, leave the shallots in boiling water for two minutes, then peel them.',
          ru: 'Добавь помидоры, корицу, лавровый лист и воду, чтобы она покрыла мясо. Накрой и туши на слабом огне. Тем временем опусти шалот на две минуты в кипяток, затем очисти.',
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
          el: 'Βάλε τα κρεμμυδάκια στην κατσαρόλα και σιγόβρασε μέχρι να λιώνει το κρέας. Κούνα την κατσαρόλα αντί να ανακατεύεις. Στο μεταξύ, βράσε ρύζι ή κόψε ψωμί.',
          en: 'Add them to the pot and simmer until the meat is very tender. Shake the pot instead of stirring. Meanwhile, cook some rice or cut some bread.',
          ru: 'Положи лук в кастрюлю и туши, пока мясо не станет очень мягким. Встряхивай кастрюлю, а не мешай. Тем временем свари рис или нарежь хлеб.',
        },
        { minutes: 45 },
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
    picture: 'leafy-green',
    cuisine: 'greek',
    name: {
      el: 'Ντολμαδάκια',
      en: 'Dolmadakia (stuffed vine leaves)',
      ru: 'Долмадакья (рис в виноградных листьях)',
    },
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
          el: 'Ξέπλυνε τα αμπελόφυλλα, σκέπασέ τα με βραστό νερό και μετά στράγγισέ τα. Στο μεταξύ, ψιλόκοψε το κρεμμύδι, τα φρέσκα κρεμμυδάκια και τα μυρωδικά.',
          en: 'Rinse the vine leaves, cover them with boiling water, then drain. Meanwhile, chop the onion, spring onions and herbs.',
          ru: 'Промой виноградные листья, залей кипятком, затем откинь. Тем временем измельчи репчатый и зелёный лук и зелень.',
        },
        { minutes: 5 },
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
      step({
        el: 'Βάλε ένα κουταλάκι γέμιση στη θαμπή πλευρά κάθε φύλλου, δίπλωσε τα πλάγια και τύλιξέ το χαλαρά, γιατί το ρύζι φουσκώνει. Στρώσε την κατσαρόλα με τα σκισμένα φύλλα και βάλε τα ντολμαδάκια σφιχτά, με την ένωση κάτω.',
        en: 'Put a teaspoon of filling on the dull side of each leaf, fold in the sides and roll it loosely, because the rice swells. Line the pot with torn leaves and pack the rolls in snugly, seam down.',
        ru: 'Клади чайную ложку начинки на матовую сторону листа, подверни края и сверни неплотно, потому что рис разбухает. Выстели кастрюлю порванными листьями и плотно уложи рулетики швом вниз.',
      }),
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
    picture: 'beans',
    cuisine: 'greek',
    name: {
      el: 'Γίγαντες πλακί',
      en: 'Gigantes (baked giant beans)',
      ru: 'Гигантес (запечённая фасоль)',
    },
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
          el: 'Στράγγισε τους μουλιασμένους γίγαντες και βράσε τους σε καθαρό νερό μέχρι σχεδόν να μαλακώσουν. Στο μεταξύ, ψιλόκοψε το κρεμμύδι, το καρότο, το σέλερι, το σκόρδο και τον μαϊντανό.',
          en: 'Drain the soaked beans and boil them in fresh water until almost tender. Meanwhile, chop the onion, carrot, celery, garlic and parsley.',
          ru: 'Слей воду с замоченной фасоли и вари в свежей воде почти до мягкости. Тем временем измельчи лук, морковь, сельдерей, чеснок и петрушку.',
        },
        { minutes: 50 },
      ),
      step(
        {
          el: 'Άναψε τον φούρνο στους 180°. Μαλάκωσε το κρεμμύδι, το καρότο και το σέλερι στο μισό λάδι. Βάλε το σκόρδο στο τέλος.',
          en: 'Heat the oven to 180°. Soften the onion, carrot and celery in half of the oil. Add the garlic at the end.',
          ru: 'Разогрей духовку до 180°. Потуши лук, морковь и сельдерей в половине масла. В конце добавь чеснок.',
        },
        { minutes: 8 },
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
    picture: 'falafel',
    cuisine: 'greek',
    name: {
      el: 'Σουτζουκάκια',
      en: 'Soutzoukakia (meatballs with cumin)',
      ru: 'Сузукакья (котлетки с кумином)',
    },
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
          el: 'Μούλιασε το ψωμί στο μισό κρασί και μετά στύψε το. Στο μεταξύ, λιώσε το σκόρδο.',
          en: 'Soak the bread in half of the wine, then squeeze it out. Meanwhile, crush the garlic.',
          ru: 'Замочи хлеб в половине вина, затем отожми. Тем временем раздави чеснок.',
        },
        { minutes: 5 },
      ),
      step({
        el: 'Ζύμωσε τον κιμά με το ψωμί, το αυγό, το μισό σκόρδο, το κύμινο, αλάτι και πιπέρι.',
        en: 'Knead the beef with the bread, egg, half of the garlic, the cumin, salt and pepper.',
        ru: 'Вымеси фарш с хлебом, яйцом, половиной чеснока, кумином, солью и перцем.',
      }),
      step({
        el: 'Πλάσε μακρόστενα σουτζουκάκια με βρεγμένα χέρια. Ζέστανε το λάδι σε μεγάλο τηγάνι.',
        en: 'Shape long oval meatballs with wet hands. Heat the oil in a wide pan.',
        ru: 'Мокрыми руками слепи продолговатые котлетки. Разогрей масло в широкой сковороде.',
      }),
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
          el: 'Βάλε τα σουτζουκάκια στη σάλτσα, σκέπασε και σιγόβρασε μέχρι να ψηθούν και μέσα. Στο μεταξύ, βράσε το ρύζι.',
          en: 'Return the meatballs to the sauce, cover and simmer until cooked through. Meanwhile, cook the rice.',
          ru: 'Верни котлетки в соус, накрой и туши до полной готовности. Тем временем отвари рис.',
        },
        { minutes: 20 },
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
    picture: 'cheese-wedge',
    cuisine: 'greek',
    name: { el: 'Τυρόπιτα', en: 'Tyropita (cheese pie)', ru: 'Тиропита (пирог с сыром)' },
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
      step({
        el: 'Λιώσε τη φέτα με ένα πιρούνι και ανακάτεψέ τη με το μαλακό τυρί. Άναψε τον φούρνο στους 180° και ψιλόκοψε τον δυόσμο.',
        en: 'Mash the feta with a fork and mix it with the soft cheese. Heat the oven to 180° and chop the mint.',
        ru: 'Разомни фету вилкой и смешай с мягким сыром. Разогрей духовку до 180° и измельчи мяту.',
      }),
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
    picture: 'cucumber',
    cuisine: 'greek',
    name: {
      el: 'Κολοκυθοκεφτέδες',
      en: 'Kolokithokeftedes (zucchini fritters)',
      ru: 'Колокитокефтедес (оладьи из кабачков)',
    },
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
          el: 'Τρίψε το κολοκύθι στον χοντρό τρίφτη, αλάτισέ το και άφησέ το σε σουρωτήρι. Στο μεταξύ, ψιλόκοψε τα κρεμμυδάκια, τον άνηθο και τον δυόσμο και θρυμμάτισε τη φέτα.',
          en: 'Grate the zucchini coarsely, salt it and leave it in a colander. Meanwhile, chop the spring onions, dill and mint, and crumble the feta.',
          ru: 'Натри кабачок на крупной тёрке, посоли и оставь в дуршлаге. Тем временем измельчи зелёный лук, укроп и мяту и раскроши фету.',
        },
        { minutes: 20 },
      ),
      step({
        el: 'Στύψε το κολοκύθι πολύ καλά μέσα σε καθαρή πετσέτα. Αυτό τους κρατάει τραγανούς.',
        en: 'Squeeze the zucchini very dry in a clean towel. This keeps them crisp.',
        ru: 'Очень хорошо отожми кабачок в чистом полотенце. Так оладьи будут хрустящими.',
      }),
      step({
        el: 'Ανακάτεψε το κολοκύθι με τη φέτα, τα μυρωδικά, το αυγό, το αλεύρι και πιπέρι. Ζέστανε το λάδι σε μεγάλο τηγάνι.',
        en: 'Mix the zucchini with the feta, herbs, egg, flour and pepper. Heat the oil in a wide pan.',
        ru: 'Смешай кабачок с фетой, зеленью, яйцом, мукой и перцем. Разогрей масло в широкой сковороде.',
      }),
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
    picture: 'fish',
    cuisine: 'greek',
    name: { el: 'Ψάρι πλακί', en: 'Psari plaki (baked fish)', ru: 'Псари плаки (запечённая рыба)' },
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
      step({
        el: 'Κόψε τις πατάτες σε λεπτές φέτες. Κόψε το κρεμμύδι σε φέτες και ψιλόκοψε το σκόρδο και τον μαϊντανό. Άναψε τον φούρνο στους 190°.',
        en: 'Slice the potatoes thinly. Slice the onion and chop the garlic and parsley. Heat the oven to 190°.',
        ru: 'Нарежь картофель тонкими ломтиками. Нарежь лук и измельчи чеснок и петрушку. Разогрей духовку до 190°.',
      }),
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
    picture: 'pot-of-food',
    cuisine: 'greek',
    name: { el: 'Ρεβιθάδα', en: 'Revithada (chickpea stew)', ru: 'Ревитада (рагу из нута)' },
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
          el: 'Στράγγισε τα μουλιασμένα ρεβίθια, σκέπασέ τα με καθαρό νερό και βράσε τα. Ξάφρισε. Στο μεταξύ, κόψε τα κρεμμύδια σε χοντρές φέτες και άναψε τον φούρνο στους 160°.',
          en: 'Drain the soaked chickpeas, cover with fresh water and boil. Skim off the foam. Meanwhile, slice the onions thickly and heat the oven to 160°.',
          ru: 'Слей воду с замоченного нута, залей свежей и вари. Снимай пену. Тем временем нарежь лук толстыми кольцами и разогрей духовку до 160°.',
        },
        { minutes: 10 },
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
    picture: 'doughnut',
    cuisine: 'greek',
    name: {
      el: 'Λουκουμάδες',
      en: 'Loukoumades (honey doughnuts)',
      ru: 'Лукумадес (пончики с мёдом)',
    },
    minutes: 95,
    note: { el: 'μαζί με το φούσκωμα', en: 'including the rising', ru: 'вместе с подъёмом теста' },
    meat: false,
    sweet: true,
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
          el: 'Σκέπασε τον χυλό και άφησέ τον σε ζεστό μέρος μέχρι να διπλασιαστεί. Στο μεταξύ, χοντροκόψε τα καρύδια.',
          en: 'Cover the batter and leave it somewhere warm until doubled. Meanwhile, chop the walnuts.',
          ru: 'Накрой тесто и оставь в тепле, пока оно не увеличится вдвое. Тем временем поруби грецкие орехи.',
        },
        { minutes: 60 },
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
        { minutes: 4 },
      ),
      step({
        el: 'Στράγγισέ τους σε χαρτί και ζέστανε λίγο το μέλι. Περίχυσέ τους με το μέλι και βάλε κανέλα και καρύδια.',
        en: 'Drain on paper and warm the honey a little. Pour it over and add the cinnamon and walnuts.',
        ru: 'Обсуши на бумаге и слегка подогрей мёд. Полей мёдом, посыпь корицей и орехами.',
      }),
    ],
  },
  {
    id: 'spanakorizo',
    picture: 'cooked-rice',
    cuisine: 'greek',
    name: {
      el: 'Σπανακόρυζο',
      en: 'Spanakorizo (spinach rice)',
      ru: 'Спанакоризо (рис со шпинатом)',
    },
    minutes: 40,
    note: { el: 'μία κατσαρόλα', en: 'one pot', ru: 'одна кастрюля' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.spinach, 250, 'gram'),
      toBuy(INGREDIENTS.rice, 60, 'gram'),
      toBuy(INGREDIENTS.onion, 0.5),
      toBuy(INGREDIENTS.springOnions, 1),
      toBuy(INGREDIENTS.dill, 0.25),
      toBuy(INGREDIENTS.lemon, 0.5),
      toBuy(INGREDIENTS.feta, 40, 'gram'),
      atHome(INGREDIENTS.oliveOil, 2, 'tablespoon'),
    ],
    steps: [
      step({
        el: 'Πλύνε καλά το σπανάκι και χοντροκόψε το. Ψιλόκοψε το κρεμμύδι, τα κρεμμυδάκια και τον άνηθο.',
        en: 'Wash the spinach well and chop it roughly. Chop the onion, spring onions and dill.',
        ru: 'Хорошо промой шпинат и крупно нарежь. Измельчи репчатый лук, зелёный лук и укроп.',
      }),
      step(
        {
          el: 'Μαλάκωσε το κρεμμύδι και τα κρεμμυδάκια στο ελαιόλαδο σε μέτρια φωτιά.',
          en: 'Soften the onion and spring onions in the olive oil over medium heat.',
          ru: 'Потуши репчатый и зелёный лук в оливковом масле на среднем огне до мягкости.',
        },
        { minutes: 6 },
      ),
      step(
        {
          el: 'Ρίξε το σπανάκι λίγο λίγο και ανακάτευε μέχρι να μαραθεί.',
          en: 'Add the spinach a handful at a time and stir until it wilts.',
          ru: 'Добавляй шпинат горстями и помешивай, пока он не осядет.',
        },
        { minutes: 4 },
      ),
      step(
        {
          el: 'Ρίξε το ρύζι, αλάτι, πιπέρι και ζεστό νερό, τρεις φορές τον όγκο του ρυζιού. Σκέπασε και σιγόβρασε μέχρι να μαλακώσει το ρύζι.',
          en: 'Add the rice, salt, pepper and hot water, three times the volume of the rice. Cover and simmer until the rice is soft.',
          ru: 'Всыпь рис, посоли, поперчи и влей горячей воды втрое больше, чем риса по объёму. Накрой и вари на слабом огне до мягкости риса.',
        },
        { minutes: 18 },
      ),
      step(
        {
          el: 'Σβήσε τη φωτιά, ρίξε τον άνηθο και τον χυμό του λεμονιού και άφησέ το σκεπασμένο.',
          en: 'Turn off the heat, stir in the dill and lemon juice, and let it rest covered.',
          ru: 'Выключи огонь, вмешай укроп и лимонный сок и дай постоять под крышкой.',
        },
        { minutes: 5 },
      ),
      step({
        el: 'Σέρβιρέ το με τη φέτα από πάνω.',
        en: 'Serve with the feta on top.',
        ru: 'Подавай, посыпав фетой.',
      }),
    ],
  },
  {
    id: 'fasolakia',
    picture: 'pea-pod',
    cuisine: 'greek',
    name: {
      el: 'Φασολάκια λαδερά',
      en: 'Fasolakia (braised green beans)',
      ru: 'Фасолакья (тушёная стручковая фасоль)',
    },
    minutes: 65,
    note: {
      el: 'λαδερό της κατσαρόλας',
      en: 'braised in olive oil',
      ru: 'тушится в оливковом масле',
    },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.greenBeans, 300, 'gram'),
      toBuy(INGREDIENTS.potatoes, 150, 'gram'),
      toBuy(INGREDIENTS.tomatoes, 200, 'gram'),
      toBuy(INGREDIENTS.onion, 0.5),
      toBuy(INGREDIENTS.parsley, 0.25),
      toBuy(INGREDIENTS.feta, 40, 'gram'),
      atHome(INGREDIENTS.garlic, 1, 'clove'),
      atHome(INGREDIENTS.oliveOil, 2, 'tablespoon'),
    ],
    steps: [
      step({
        el: 'Καθάρισε τις άκρες από τα φασολάκια. Κόψε τις πατάτες σε κομμάτια και ψιλόκοψε το κρεμμύδι, το σκόρδο και τον μαϊντανό.',
        en: 'Trim the ends of the beans. Cut the potatoes into chunks and chop the onion, garlic and parsley.',
        ru: 'Срежь кончики фасоли. Нарежь картофель кусками, измельчи лук, чеснок и петрушку.',
      }),
      step(
        {
          el: 'Μαλάκωσε το κρεμμύδι στο ελαιόλαδο και ρίξε το σκόρδο στο τελευταίο λεπτό.',
          en: 'Soften the onion in the olive oil and add the garlic for the last minute.',
          ru: 'Потуши лук в оливковом масле до мягкости, в последнюю минуту добавь чеснок.',
        },
        { minutes: 6 },
      ),
      step({
        el: 'Ρίξε τα φασολάκια, τις πατάτες και την ντομάτα. Αλατοπιπέρωσε και πρόσθεσε νερό μέχρι τη μέση.',
        en: 'Add the beans, potatoes and tomatoes. Season, and add water to come halfway up.',
        ru: 'Добавь фасоль, картофель и помидоры. Посоли, поперчи и налей воды до половины высоты овощей.',
      }),
      step(
        {
          el: 'Σκέπασε και σιγόβρασε μέχρι να μαλακώσουν όλα. Κούνα την κατσαρόλα πού και πού.',
          en: 'Cover and simmer until everything is soft. Shake the pot now and then.',
          ru: 'Накрой и туши на слабом огне до мягкости. Время от времени встряхивай кастрюлю.',
        },
        { minutes: 40 },
      ),
      step(
        {
          el: 'Αν έχει πολύ ζουμί, βγάλε το καπάκι για λίγα λεπτά. Ρίξε τον μαϊντανό.',
          en: 'If there is a lot of liquid, take the lid off for a few minutes. Stir in the parsley.',
          ru: 'Если жидкости много, сними крышку на несколько минут. Добавь петрушку.',
        },
        { minutes: 5 },
      ),
      step({
        el: 'Σέρβιρέ τα ζεστά ή χλιαρά με τη φέτα.',
        en: 'Serve warm or at room temperature with the feta.',
        ru: 'Подавай тёплой или остывшей, с фетой.',
      }),
    ],
  },
  {
    id: 'arakas',
    picture: 'pea-pod',
    cuisine: 'greek',
    name: {
      el: 'Αρακάς με άνηθο',
      en: 'Arakas (braised peas with dill)',
      ru: 'Аракас (тушёный горошек с укропом)',
    },
    minutes: 50,
    note: { el: 'με λεμόνι', en: 'with lemon', ru: 'с лимоном' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.peas, 250, 'gram'),
      toBuy(INGREDIENTS.potatoes, 120, 'gram'),
      toBuy(INGREDIENTS.carrot, 0.5),
      toBuy(INGREDIENTS.springOnions, 2),
      toBuy(INGREDIENTS.dill, 0.25),
      toBuy(INGREDIENTS.lemon, 0.25),
      atHome(INGREDIENTS.oliveOil, 2, 'tablespoon'),
    ],
    steps: [
      step({
        el: 'Κόψε τις πατάτες σε κύβους και το καρότο σε ροδέλες. Ψιλόκοψε τα κρεμμυδάκια και τον άνηθο.',
        en: 'Cut the potatoes into cubes and the carrot into rounds. Chop the spring onions and dill.',
        ru: 'Нарежь картофель кубиками, а морковь кружками. Измельчи зелёный лук и укроп.',
      }),
      step(
        {
          el: 'Μαλάκωσε τα κρεμμυδάκια και το καρότο στο ελαιόλαδο.',
          en: 'Soften the spring onions and carrot in the olive oil.',
          ru: 'Потуши зелёный лук и морковь в оливковом масле до мягкости.',
        },
        { minutes: 5 },
      ),
      step(
        {
          el: 'Ρίξε τις πατάτες, αλάτι, πιπέρι και νερό μέχρι να σκεπαστούν. Σκέπασε και σιγόβρασε.',
          en: 'Add the potatoes, salt, pepper and enough water to cover. Put the lid on and simmer.',
          ru: 'Добавь картофель, соль, перец и воду, чтобы она его покрыла. Накрой и вари на слабом огне.',
        },
        { minutes: 10 },
      ),
      step(
        {
          el: 'Ρίξε τον αρακά και σιγόβρασε με μισάνοιχτο καπάκι μέχρι να μαλακώσουν οι πατάτες.',
          en: 'Add the peas and simmer with the lid ajar until the potatoes are soft.',
          ru: 'Добавь горошек и вари, приоткрыв крышку, пока картофель не станет мягким.',
        },
        { minutes: 18 },
      ),
      step({
        el: 'Ρίξε τον άνηθο και τον χυμό του λεμονιού. Άφησέ τον λίγο να σταθεί πριν τον σερβίρεις.',
        en: 'Stir in the dill and lemon juice. Let it stand a little before serving.',
        ru: 'Добавь укроп и лимонный сок. Дай немного постоять перед подачей.',
      }),
    ],
  },
  {
    id: 'youvarlakia',
    picture: 'pot-of-food',
    cuisine: 'greek',
    name: {
      el: 'Γιουβαρλάκια αυγολέμονο',
      en: 'Youvarlakia (meatball soup)',
      ru: 'Юварлакья (суп с фрикадельками)',
    },
    minutes: 60,
    note: { el: 'με αυγολέμονο', en: 'with egg and lemon', ru: 'с яйцом и лимоном' },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.groundBeef, 125, 'gram'),
      toBuy(INGREDIENTS.eggs, 1),
      toBuy(INGREDIENTS.lemon, 0.5),
      toBuy(INGREDIENTS.onion, 0.25),
      toBuy(INGREDIENTS.dill, 0.25),
      atHome(INGREDIENTS.rice, 25, 'gram'),
      atHome(INGREDIENTS.flour, 1, 'tablespoon'),
      atHome(INGREDIENTS.oliveOil, 1, 'tablespoon'),
    ],
    steps: [
      step({
        el: 'Τρίψε το κρεμμύδι και ψιλόκοψε τον άνηθο. Ζύμωσέ τα με τον κιμά, το ρύζι, αλάτι και πιπέρι.',
        en: 'Grate the onion and chop the dill. Knead them with the beef, rice, salt and pepper.',
        ru: 'Натри лук и измельчи укроп. Вымеси их с фаршем, рисом, солью и перцем.',
      }),
      step({
        el: 'Πλάσε μπαλάκια σαν καρύδια και αλεύρωσέ τα ελαφρά.',
        en: 'Roll into walnut-sized balls and dust them with the flour.',
        ru: 'Скатай шарики размером с грецкий орех и слегка обваляй в муке.',
      }),
      step(
        {
          el: 'Βράσε νερό με το ελαιόλαδο και αλάτι, όσο να σκεπάζει τα μπαλάκια. Ρίξε τα ένα ένα και σιγόβρασέ τα σκεπασμένα.',
          en: 'Boil salted water with the olive oil, enough to cover the meatballs. Drop them in one by one, cover and simmer.',
          ru: 'Вскипяти подсоленную воду с оливковым маслом, чтобы она покрыла фрикадельки. Опусти их по одной, накрой и вари на слабом огне.',
        },
        { minutes: 30 },
      ),
      step({
        el: 'Βγάλε την κατσαρόλα από τη φωτιά. Χτύπα τα αυγά με τον χυμό του λεμονιού και ρίξε σιγά σιγά μια κουτάλα ζεστό ζωμό, χτυπώντας συνέχεια.',
        en: 'Take the pot off the heat. Beat the eggs with the lemon juice, then slowly add a ladle of the hot broth, beating all the time.',
        ru: 'Сними кастрюлю с огня. Взбей яйца с лимонным соком и медленно влей половник горячего бульона, не переставая взбивать.',
      }),
      step(
        {
          el: 'Ρίξε το αυγολέμονο στην κατσαρόλα και ζέστανέ το σε πολύ χαμηλή φωτιά μέχρι να δέσει. Δεν πρέπει να βράσει.',
          en: 'Pour the mixture into the pot and warm over very low heat until it thickens. It must not boil.',
          ru: 'Влей смесь в кастрюлю и прогрей на очень слабом огне до загустения. Она не должна закипеть.',
        },
        { minutes: 3 },
      ),
      step({
        el: 'Σέρβιρέ τα με φρέσκο πιπέρι.',
        en: 'Serve with freshly ground pepper.',
        ru: 'Подавай со свежемолотым перцем.',
      }),
    ],
  },
  {
    id: 'makaronia-me-kima',
    picture: 'spaghetti',
    cuisine: 'greek',
    name: {
      el: 'Μακαρόνια με κιμά',
      en: 'Greek spaghetti with meat sauce',
      ru: 'Спагетти с фаршем по-гречески',
    },
    minutes: 55,
    note: { el: 'με λίγη κανέλα', en: 'with a little cinnamon', ru: 'с ноткой корицы' },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.spaghetti, 100, 'gram'),
      toBuy(INGREDIENTS.groundBeef, 120, 'gram'),
      toBuy(INGREDIENTS.tomatoes, 150, 'gram'),
      toBuy(INGREDIENTS.onion, 0.5),
      toBuy(INGREDIENTS.hardCheese, 20, 'gram'),
      toBuy(INGREDIENTS.redWine, 30, 'milliliter'),
      atHome(INGREDIENTS.garlic, 1, 'clove'),
      atHome(INGREDIENTS.tomatoPaste, 0.5, 'tablespoon'),
      atHome(INGREDIENTS.cinnamonStick, 0.25),
      atHome(INGREDIENTS.oliveOil, 1, 'tablespoon'),
    ],
    steps: [
      step({
        el: 'Ψιλόκοψε το κρεμμύδι και το σκόρδο. Τρίψε το τυρί.',
        en: 'Chop the onion and garlic. Grate the cheese.',
        ru: 'Измельчи лук и чеснок. Натри сыр.',
      }),
      step(
        {
          el: 'Ζέστανε το ελαιόλαδο σε δυνατή φωτιά και τσιγάρισε τον κιμά και το κρεμμύδι, σπάζοντας τους σβόλους, μέχρι να πάρουν χρώμα.',
          en: 'Heat the olive oil over high heat and fry the beef and onion, breaking up the lumps, until browned.',
          ru: 'Разогрей оливковое масло на сильном огне и обжарь фарш с луком до румяности, разбивая комки.',
        },
        { minutes: 8 },
      ),
      step(
        {
          el: 'Ρίξε το σκόρδο και τον πελτέ και μετά σβήσε με το κρασί.',
          en: 'Stir in the garlic and tomato paste, then pour in the wine.',
          ru: 'Добавь чеснок и томатную пасту, затем влей вино.',
        },
        { minutes: 1 },
      ),
      step(
        {
          el: 'Ρίξε την ντομάτα, την κανέλα, αλάτι, πιπέρι και λίγο νερό. Σιγόβρασε τη σάλτσα μέχρι να δέσει.',
          en: 'Add the tomatoes, cinnamon, salt, pepper and a little water. Simmer until the sauce is thick.',
          ru: 'Добавь помидоры, корицу, соль, перец и немного воды. Туши, пока соус не загустеет.',
        },
        { minutes: 25 },
      ),
      step(
        {
          el: 'Βράσε το σπαγγέτι σε αλατισμένο νερό και στράγγισέ το.',
          en: 'Cook the spaghetti in salted boiling water and drain it.',
          ru: 'Отвари спагетти в подсоленной воде и слей воду.',
        },
        { minutes: 9 },
      ),
      step({
        el: 'Βγάλε την κανέλα. Σέρβιρε το σπαγγέτι με τη σάλτσα και το τυρί από πάνω.',
        en: 'Take out the cinnamon. Serve the spaghetti with the sauce and cheese on top.',
        ru: 'Вынь корицу. Подавай спагетти с соусом и сыром.',
      }),
    ],
  },
  {
    id: 'kokkinisto',
    picture: 'cut-of-meat',
    cuisine: 'greek',
    name: {
      el: 'Μοσχαράκι κοκκινιστό',
      en: 'Kokkinisto (beef in tomato sauce)',
      ru: 'Коккинисто (говядина в томатном соусе)',
    },
    minutes: 130,
    note: { el: 'σιγοβράζει μόνο του', en: 'simmers by itself', ru: 'готовится само' },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.beef, 200, 'gram'),
      toBuy(INGREDIENTS.tomatoes, 200, 'gram'),
      toBuy(INGREDIENTS.onion, 0.5),
      toBuy(INGREDIENTS.tubePasta, 80, 'gram'),
      toBuy(INGREDIENTS.redWine, 50, 'milliliter'),
      toBuy(INGREDIENTS.hardCheese, 15, 'gram'),
      atHome(INGREDIENTS.garlic, 1, 'clove'),
      atHome(INGREDIENTS.tomatoPaste, 0.5, 'tablespoon'),
      atHome(INGREDIENTS.cinnamonStick, 0.25),
      atHome(INGREDIENTS.bayLeaf, 0.5),
      atHome(INGREDIENTS.oliveOil, 1, 'tablespoon'),
    ],
    steps: [
      step({
        el: 'Σκούπισε το κρέας με χαρτί και αλατοπιπέρωσέ το. Ψιλόκοψε το κρεμμύδι και το σκόρδο.',
        en: 'Pat the beef dry and season it. Chop the onion and garlic.',
        ru: 'Обсуши говядину, посоли и поперчи. Измельчи лук и чеснок.',
      }),
      step(
        {
          el: 'Ρόδισε το κρέας στο ελαιόλαδο σε δυνατή φωτιά, λίγα κομμάτια κάθε φορά. Βγάλε το σε ένα πιάτο.',
          en: 'Brown the beef in the olive oil over high heat, a few pieces at a time. Set it aside.',
          ru: 'Обжарь говядину в оливковом масле на сильном огне небольшими порциями до румяности. Отложи на тарелку.',
        },
        { minutes: 10 },
      ),
      step(
        {
          el: 'Μαλάκωσε το κρεμμύδι στην ίδια κατσαρόλα. Ρίξε το σκόρδο και τον πελτέ και σβήσε με το κρασί.',
          en: 'Soften the onion in the same pot. Add the garlic and tomato paste, then pour in the wine.',
          ru: 'В той же кастрюле потуши лук до мягкости. Добавь чеснок и томатную пасту, затем влей вино.',
        },
        { minutes: 5 },
      ),
      step(
        {
          el: 'Βάλε πίσω το κρέας με την ντομάτα, την κανέλα, τη δάφνη και νερό μέχρι να σκεπαστεί. Σκέπασε και σιγόβρασε μέχρι να λιώνει.',
          en: 'Return the beef with the tomatoes, cinnamon, bay leaf and enough water to cover. Put the lid on and simmer until very tender.',
          ru: 'Верни мясо, добавь помидоры, корицу, лавровый лист и воду, чтобы она его покрыла. Накрой и туши до полной мягкости.',
        },
        { minutes: 90 },
      ),
      step(
        {
          el: 'Βράσε τα μακαρόνια σε αλατισμένο νερό. Αν η σάλτσα είναι αραιή, βγάλε το καπάκι.',
          en: 'Cook the pasta in salted boiling water. If the sauce is thin, take the lid off.',
          ru: 'Отвари макароны в подсоленной воде. Если соус жидкий, сними крышку.',
        },
        { minutes: 10 },
      ),
      step({
        el: 'Βγάλε την κανέλα και τη δάφνη. Σέρβιρε το κρέας πάνω στα μακαρόνια με τριμμένο τυρί.',
        en: 'Take out the cinnamon and bay leaf. Serve the beef over the pasta with grated cheese.',
        ru: 'Вынь корицу и лавровый лист. Подавай мясо с макаронами и тёртым сыром.',
      }),
    ],
  },
  {
    id: 'fava',
    picture: 'bowl-with-spoon',
    cuisine: 'greek',
    name: {
      el: 'Φάβα Σαντορίνης',
      en: 'Fava (Santorini split pea purée)',
      ru: 'Фава (гороховое пюре с Санторини)',
    },
    minutes: 60,
    note: { el: 'μεζές ή κυρίως', en: 'a starter or a light meal', ru: 'закуска или лёгкий ужин' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.splitPeas, 100, 'gram'),
      toBuy(INGREDIENTS.onion, 0.5),
      toBuy(INGREDIENTS.lemon, 0.5),
      toBuy(INGREDIENTS.capers, 1, 'tablespoon'),
      toBuy(INGREDIENTS.freshBread, 50, 'gram'),
      atHome(INGREDIENTS.oliveOil, 2, 'tablespoon'),
    ],
    steps: [
      step({
        el: 'Ξέπλυνε τη φάβα μέχρι να βγαίνει καθαρό το νερό. Ψιλόκοψε το κρεμμύδι και κράτησε λίγο ωμό για το τέλος.',
        en: 'Rinse the split peas until the water runs clear. Chop the onion and keep a little raw for the end.',
        ru: 'Промой горох до прозрачной воды. Измельчи лук и оставь немного сырого для подачи.',
      }),
      step(
        {
          el: 'Μαλάκωσε το υπόλοιπο κρεμμύδι στο μισό ελαιόλαδο.',
          en: 'Soften the rest of the onion in half of the olive oil.',
          ru: 'Потуши остальной лук в половине оливкового масла до мягкости.',
        },
        { minutes: 4 },
      ),
      step(
        {
          el: 'Ρίξε τη φάβα και νερό, τρεις φορές τον όγκο της. Ξάφρισε και σιγόβρασε μέχρι να λιώσει, ανακατεύοντας πού και πού.',
          en: 'Add the peas and three times their volume of water. Skim off the foam and simmer until they fall apart, stirring now and then.',
          ru: 'Добавь горох и втрое больше воды по объёму. Сними пену и вари на слабом огне, пока он не разварится, иногда помешивая.',
        },
        { minutes: 45 },
      ),
      step({
        el: 'Αλάτισε, ρίξε τον χυμό του λεμονιού και πολτοποίησε. Θα πήξει κι άλλο όσο κρυώνει.',
        en: 'Add salt and the lemon juice and blend until smooth. It thickens as it cools.',
        ru: 'Посоли, влей лимонный сок и пюрируй до гладкости. Остывая, пюре загустеет.',
      }),
      step({
        el: 'Σέρβιρέ την με το ωμό κρεμμύδι, την κάπαρη, το υπόλοιπο ελαιόλαδο και το ψωμί.',
        en: 'Serve with the raw onion, capers, the rest of the olive oil and the bread.',
        ru: 'Подавай с сырым луком, каперсами, оставшимся маслом и хлебом.',
      }),
    ],
  },
  {
    id: 'dakos',
    picture: 'tomato',
    cuisine: 'greek',
    name: {
      el: 'Ντάκος',
      en: 'Dakos (Cretan rusk salad)',
      ru: 'Дакос (критский салат на сухарях)',
    },
    minutes: 10,
    note: { el: 'χωρίς μαγείρεμα', en: 'no cooking', ru: 'без готовки' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.barleyRusks, 80, 'gram'),
      toBuy(INGREDIENTS.freshTomatoes, 1.5),
      toBuy(INGREDIENTS.feta, 50, 'gram'),
      toBuy(INGREDIENTS.olives, 4),
      atHome(INGREDIENTS.capers, 1, 'teaspoon'),
      atHome(INGREDIENTS.oregano, 0.5, 'teaspoon'),
      atHome(INGREDIENTS.oliveOil, 1.5, 'tablespoon'),
    ],
    steps: [
      step({
        el: 'Βρέξε για λίγο τα παξιμάδια με νερό και βάλε τα σε πιάτα. Πρέπει να μείνουν λίγο τραγανά.',
        en: 'Wet the rusks briefly with water and put them on plates. They should stay a little crunchy.',
        ru: 'Быстро смочи сухари водой и разложи по тарелкам. Они должны остаться немного хрустящими.',
      }),
      step({
        el: 'Τρίψε τις ντομάτες στον χοντρό τρίφτη, αλάτισέ τες και στράγγισε λίγο από το ζουμί.',
        en: 'Grate the tomatoes coarsely, salt them and drain off some of the juice.',
        ru: 'Натри помидоры на крупной тёрке, посоли и слей часть сока.',
      }),
      step({
        el: 'Ρίξε λίγο ελαιόλαδο στα παξιμάδια και άπλωσε την ντομάτα.',
        en: 'Drizzle some olive oil over the rusks and spread the tomato on top.',
        ru: 'Сбрызни сухари оливковым маслом и выложи помидоры.',
      }),
      step({
        el: 'Θρυμμάτισε από πάνω τη φέτα. Βάλε τις ελιές, την κάπαρη, τη ρίγανη και το υπόλοιπο ελαιόλαδο.',
        en: 'Crumble the feta over it. Add the olives, capers, oregano and the rest of the olive oil.',
        ru: 'Раскроши сверху фету. Добавь оливки, каперсы, орегано и оставшееся масло.',
      }),
    ],
  },
  {
    id: 'baked-sardines',
    picture: 'fish',
    cuisine: 'greek',
    name: { el: 'Σαρδέλες στον φούρνο', en: 'Baked sardines', ru: 'Сардины в духовке' },
    minutes: 40,
    note: { el: 'ένα ταψί', en: 'one tray', ru: 'один противень' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.freshSardines, 250, 'gram'),
      toBuy(INGREDIENTS.freshTomatoes, 1),
      toBuy(INGREDIENTS.lemon, 0.5),
      toBuy(INGREDIENTS.parsley, 0.25),
      toBuy(INGREDIENTS.freshBread, 50, 'gram'),
      atHome(INGREDIENTS.garlic, 1, 'clove'),
      atHome(INGREDIENTS.oregano, 0.5, 'teaspoon'),
      atHome(INGREDIENTS.oliveOil, 1.5, 'tablespoon'),
    ],
    steps: [
      step({
        el: 'Προθέρμανε τον φούρνο στους 200°. Καθάρισε τις σαρδέλες, βγάλε τα κεφάλια και ξέπλυνέ τες.',
        en: 'Heat the oven to 200°. Clean the sardines, take off the heads and rinse them.',
        ru: 'Разогрей духовку до 200°. Почисти сардины, удали головы и промой.',
      }),
      step({
        el: 'Κόψε τις ντομάτες σε λεπτές φέτες και ψιλόκοψε το σκόρδο και τον μαϊντανό.',
        en: 'Slice the tomatoes thinly and chop the garlic and parsley.',
        ru: 'Тонко нарежь помидоры, измельчи чеснок и петрушку.',
      }),
      step({
        el: 'Στρώσε τις ντομάτες σε ταψί και βάλε τις σαρδέλες από πάνω. Ρίξε το σκόρδο, τη ρίγανη, αλάτι, το ελαιόλαδο και τον μισό χυμό του λεμονιού.',
        en: 'Lay the tomatoes in a tray and put the sardines on top. Add the garlic, oregano, salt, olive oil and half of the lemon juice.',
        ru: 'Выложи помидоры на противень, сверху сардины. Добавь чеснок, орегано, соль, оливковое масло и половину лимонного сока.',
      }),
      step(
        {
          el: 'Ψήσε μέχρι να ροδίσουν και να ξεκολλάει εύκολα η σάρκα από το κόκαλο.',
          en: 'Bake until golden and the flesh comes easily off the bone.',
          ru: 'Запекай до румяности, пока мясо не станет легко отходить от костей.',
        },
        { minutes: 20 },
      ),
      step({
        el: 'Ρίξε τον μαϊντανό και τον υπόλοιπο χυμό και σέρβιρε με το ψωμί.',
        en: 'Add the parsley and the rest of the lemon juice and serve with the bread.',
        ru: 'Посыпь петрушкой, полей оставшимся соком и подавай с хлебом.',
      }),
    ],
  },
  {
    id: 'shrimp-orzo',
    picture: 'shrimp',
    cuisine: 'greek',
    name: { el: 'Κριθαρότο με γαρίδες', en: 'Orzo with shrimp', ru: 'Орзо с креветками' },
    minutes: 35,
    note: { el: 'ένα τηγάνι', en: 'one pan', ru: 'одна сковорода' },
    meat: false,
    ingredients: [
      toBuy(INGREDIENTS.shrimp, 150, 'gram'),
      toBuy(INGREDIENTS.orzo, 90, 'gram'),
      toBuy(INGREDIENTS.tomatoes, 150, 'gram'),
      toBuy(INGREDIENTS.onion, 0.25),
      toBuy(INGREDIENTS.parsley, 0.25),
      toBuy(INGREDIENTS.whiteWine, 50, 'milliliter'),
      atHome(INGREDIENTS.garlic, 1, 'clove'),
      atHome(INGREDIENTS.oliveOil, 1.5, 'tablespoon'),
    ],
    steps: [
      step({
        el: 'Σκούπισε και αλάτισε τις γαρίδες. Ψιλόκοψε το κρεμμύδι, το σκόρδο και τον μαϊντανό.',
        en: 'Pat the shrimp dry and salt them. Chop the onion, garlic and parsley.',
        ru: 'Обсуши и посоли креветки. Измельчи лук, чеснок и петрушку.',
      }),
      step(
        {
          el: 'Σοτάρισε τις γαρίδες στο μισό ελαιόλαδο σε δυνατή φωτιά μέχρι να γίνουν ροζ. Βγάλε τες σε ένα πιάτο.',
          en: 'Fry the shrimp in half of the olive oil over high heat until pink. Set them aside.',
          ru: 'Обжарь креветки в половине оливкового масла на сильном огне, пока не порозовеют. Отложи на тарелку.',
        },
        { minutes: 3 },
      ),
      step(
        {
          el: 'Χαμήλωσε τη φωτιά και μαλάκωσε το κρεμμύδι στο υπόλοιπο ελαιόλαδο. Ρίξε το σκόρδο και το κριθαράκι και ανακάτεψε.',
          en: 'Lower the heat and soften the onion in the rest of the olive oil. Stir in the garlic and orzo.',
          ru: 'Убавь огонь и потуши лук в оставшемся масле до мягкости. Вмешай чеснок и орзо.',
        },
        { minutes: 4 },
      ),
      step(
        {
          el: 'Σβήσε με το κρασί και άφησέ το να εξατμιστεί.',
          en: 'Pour in the wine and let it bubble away.',
          ru: 'Влей вино и дай ему выпариться.',
        },
        { minutes: 2 },
      ),
      step(
        {
          el: 'Ρίξε την ντομάτα και ζεστό νερό λίγο λίγο. Ανακάτευε συχνά μέχρι να μαλακώσει το κριθαράκι και να γίνει κρεμώδες.',
          en: 'Add the tomatoes, then hot water a little at a time. Stir often until the orzo is soft and creamy.',
          ru: 'Добавь помидоры, затем понемногу горячую воду. Часто помешивай, пока орзо не станет мягким и кремовым.',
        },
        { minutes: 12 },
      ),
      step({
        el: 'Βάλε πίσω τις γαρίδες, ρίξε τον μαϊντανό και σέρβιρε αμέσως.',
        en: 'Return the shrimp, stir in the parsley and serve at once.',
        ru: 'Верни креветки, добавь петрушку и сразу подавай.',
      }),
    ],
  },
  {
    id: 'papoutsakia',
    picture: 'eggplant',
    cuisine: 'greek',
    name: {
      el: 'Μελιτζάνες παπουτσάκια',
      en: 'Papoutsakia (stuffed eggplant)',
      ru: 'Папуцакья (фаршированные баклажаны)',
    },
    minutes: 100,
    note: { el: 'με μπεσαμέλ', en: 'with a creamy topping', ru: 'под соусом бешамель' },
    meat: true,
    ingredients: [
      toBuy(INGREDIENTS.eggplant, 300, 'gram'),
      toBuy(INGREDIENTS.groundBeef, 100, 'gram'),
      toBuy(INGREDIENTS.tomatoes, 120, 'gram'),
      toBuy(INGREDIENTS.onion, 0.25),
      toBuy(INGREDIENTS.hardCheese, 20, 'gram'),
      toBuy(INGREDIENTS.milk, 100, 'milliliter'),
      toBuy(INGREDIENTS.butter, 10, 'gram'),
      atHome(INGREDIENTS.flour, 1.5, 'tablespoon'),
      atHome(INGREDIENTS.garlic, 1, 'clove'),
      atHome(INGREDIENTS.oliveOil, 1, 'tablespoon'),
    ],
    steps: [
      step({
        el: 'Προθέρμανε τον φούρνο στους 200°. Κόψε τις μελιτζάνες στη μέση κατά μήκος, χάραξε τη σάρκα και άλειψέ τες με το μισό ελαιόλαδο και αλάτι.',
        en: 'Heat the oven to 200°. Halve the eggplants lengthways, score the flesh and rub with half of the olive oil and salt.',
        ru: 'Разогрей духовку до 200°. Разрежь баклажаны вдоль пополам, надрежь мякоть и смажь половиной масла с солью.',
      }),
      step(
        {
          el: 'Ψήσε τις μελιτζάνες μέχρι να μαλακώσουν. Στο μεταξύ, ψιλόκοψε το κρεμμύδι και το σκόρδο και τρίψε το τυρί.',
          en: 'Roast the eggplants until soft. Meanwhile, chop the onion and garlic and grate the cheese.',
          ru: 'Запекай баклажаны до мягкости. Тем временем измельчи лук и чеснок и натри сыр.',
        },
        { minutes: 35 },
      ),
      step(
        {
          el: 'Τσιγάρισε τον κιμά με το κρεμμύδι και το σκόρδο στο υπόλοιπο ελαιόλαδο. Ρίξε την ντομάτα, αλάτι και πιπέρι και μαγείρεψε μέχρι να στεγνώσει.',
          en: 'Brown the beef with the onion and garlic in the rest of the olive oil. Add the tomatoes, salt and pepper and cook until almost dry.',
          ru: 'Обжарь фарш с луком и чесноком в оставшемся масле. Добавь помидоры, соль и перец и туши, пока жидкость почти не выпарится.',
        },
        { minutes: 18 },
      ),
      step(
        {
          el: 'Λιώσε το βούτυρο, ρίξε το αλεύρι και μετά σιγά σιγά το γάλα, ανακατεύοντας μέχρι να πήξει η κρέμα. Ρίξε το μισό τυρί.',
          en: 'Melt the butter, stir in the flour, then slowly add the milk, stirring until thick. Add half of the cheese.',
          ru: 'Растопи масло, вмешай муку, затем понемногу влей молоко, помешивая до загустения. Добавь половину сыра.',
        },
        { minutes: 5 },
      ),
      step({
        el: 'Πάτησε τη σάρκα της μελιτζάνας με ένα κουτάλι και γέμισε με τον κιμά. Βάλε από πάνω την κρέμα και το υπόλοιπο τυρί.',
        en: 'Press the eggplant flesh down with a spoon and fill with the beef. Top with the sauce and the rest of the cheese.',
        ru: 'Примни мякоть баклажанов ложкой и наполни фаршем. Сверху выложи соус и оставшийся сыр.',
      }),
      step(
        {
          el: 'Ψήσε ξανά στους 200° μέχρι να ροδίσουν.',
          en: 'Bake again at 200° until golden.',
          ru: 'Снова запекай при 200° до золотистой корочки.',
        },
        { minutes: 20 },
      ),
    ],
  },
  {
    id: 'rizogalo',
    picture: 'bowl-with-spoon',
    cuisine: 'greek',
    name: { el: 'Ρυζόγαλο', en: 'Rizogalo (rice pudding)', ru: 'Ризогало (рисовый пудинг)' },
    minutes: 45,
    note: { el: 'με κανέλα', en: 'with cinnamon', ru: 'с корицей' },
    meat: false,
    sweet: true,
    ingredients: [
      toBuy(INGREDIENTS.milk, 300, 'milliliter'),
      toBuy(INGREDIENTS.risottoRice, 40, 'gram'),
      atHome(INGREDIENTS.sugar, 1.5, 'tablespoon'),
      atHome(INGREDIENTS.cornstarch, 1, 'teaspoon'),
      atHome(INGREDIENTS.vanilla, 0.25, 'teaspoon'),
      atHome(INGREDIENTS.cinnamon, 0.25, 'teaspoon'),
    ],
    steps: [
      step(
        {
          el: 'Βάλε το ρύζι σε κατσαρόλα με νερό που μόλις το σκεπάζει. Σιγόβρασε μέχρι να το πιει.',
          en: 'Put the rice in a pot with just enough water to cover it. Simmer until it is absorbed.',
          ru: 'Положи рис в кастрюлю и залей водой, чтобы она едва его покрыла. Вари на слабом огне, пока вода не впитается.',
        },
        { minutes: 10 },
      ),
      step(
        {
          el: 'Κράτησε λίγο κρύο γάλα και ρίξε το υπόλοιπο στο ρύζι. Σιγόβρασε, ανακατεύοντας συχνά, μέχρι να μαλακώσει το ρύζι.',
          en: 'Keep a little cold milk aside and pour the rest over the rice. Simmer, stirring often, until the rice is soft.',
          ru: 'Отлей немного холодного молока, остальное влей к рису. Вари на слабом огне до мягкости, часто помешивая.',
        },
        { minutes: 25 },
      ),
      step(
        {
          el: 'Διάλυσε το κορν φλάουρ στο κρύο γάλα. Ρίξε το στην κατσαρόλα με τη ζάχαρη και τη βανίλια και ανακάτευε μέχρι να πήξει.',
          en: 'Dissolve the cornstarch in the cold milk. Add it to the pot with the sugar and vanilla and stir until thick.',
          ru: 'Разведи крахмал в холодном молоке. Влей в кастрюлю с сахаром и ванилью и мешай до загустения.',
        },
        { minutes: 3 },
      ),
      step({
        el: 'Μοίρασέ το σε μπολ. Θα πήξει κι άλλο όσο κρυώνει. Πασπάλισε με κανέλα.',
        en: 'Pour into bowls. It thickens as it cools. Dust with the cinnamon.',
        ru: 'Разлей по пиалам. Остывая, пудинг загустеет. Посыпь корицей.',
      }),
    ],
  },
  {
    id: 'portokalopita',
    picture: 'tangerine',
    cuisine: 'greek',
    name: {
      el: 'Πορτοκαλόπιτα',
      en: 'Portokalopita (orange syrup cake)',
      ru: 'Портокалопита (апельсиновый пирог)',
    },
    minutes: 90,
    note: {
      el: 'για έξι ή περισσότερους',
      en: 'best for six or more',
      ru: 'лучше на шестерых и больше',
    },
    meat: false,
    sweet: true,
    ingredients: [
      toBuy(INGREDIENTS.phyllo, 45, 'gram'),
      toBuy(INGREDIENTS.oranges, 0.25),
      toBuy(INGREDIENTS.eggs, 0.5),
      toBuy(INGREDIENTS.yogurt, 25, 'gram'),
      atHome(INGREDIENTS.vegetableOil, 20, 'milliliter'),
      atHome(INGREDIENTS.sugar, 45, 'gram'),
      atHome(INGREDIENTS.bakingPowder, 0.25, 'teaspoon'),
      atHome(INGREDIENTS.cinnamon, 0.25, 'teaspoon'),
    ],
    steps: [
      step(
        {
          el: 'Βράσε τη μισή ζάχαρη με ίση ποσότητα νερού και τον χυμό από τα μισά πορτοκάλια. Άφησε το σιρόπι να κρυώσει.',
          en: 'Boil half of the sugar with the same weight of water and the juice of half of the oranges. Let the syrup cool.',
          ru: 'Прокипяти половину сахара с равным по весу количеством воды и соком половины апельсинов. Дай сиропу остыть.',
        },
        { minutes: 5 },
      ),
      step(
        {
          el: 'Σκίσε το φύλλο σε λωρίδες, άπλωσέ το σε ταψί και στέγνωσέ το στον φούρνο στους 160° μέχρι να γίνει τραγανό.',
          en: 'Tear the phyllo into strips, spread it on a tray and dry it in the oven at 160° until crisp.',
          ru: 'Порви тесто фило на полоски, разложи на противне и подсуши в духовке при 160° до хруста.',
        },
        { minutes: 15 },
      ),
      step({
        el: 'Χτύπα τα αυγά με την υπόλοιπη ζάχαρη. Ρίξε το λάδι, το γιαούρτι, το μπέικιν πάουντερ, την κανέλα και το ξύσμα και τον χυμό από τα υπόλοιπα πορτοκάλια.',
        en: 'Beat the eggs with the rest of the sugar. Add the oil, yogurt, baking powder, cinnamon, and the zest and juice of the other oranges.',
        ru: 'Взбей яйца с оставшимся сахаром. Добавь масло, йогурт, разрыхлитель, корицу, цедру и сок остальных апельсинов.',
      }),
      step({
        el: 'Ρίξε μέσα το φύλλο λίγο λίγο και ανακάτεψε να μη μείνουν σβόλοι. Άδειασε το μείγμα σε λαδωμένο ταψί.',
        en: 'Stir in the phyllo a little at a time so that it doesn’t clump. Pour into an oiled baking dish.',
        ru: 'Понемногу вмешай фило, чтобы оно не слиплось. Перелей в смазанную маслом форму.',
      }),
      step(
        {
          el: 'Ψήσε στους 170° μέχρι να ροδίσει καλά.',
          en: 'Bake at 170° until deep golden.',
          ru: 'Выпекай при 170° до насыщенного золотистого цвета.',
        },
        { minutes: 40 },
      ),
      step({
        el: 'Περίχυσε τη ζεστή πίτα με το κρύο σιρόπι, σιγά σιγά. Άφησέ τη να το πιει πριν την κόψεις.',
        en: 'Slowly pour the cold syrup over the hot cake. Let it soak in before you cut it.',
        ru: 'Медленно полей горячий пирог холодным сиропом. Дай ему впитаться, прежде чем резать.',
      }),
    ],
  },
  {
    id: 'semolina-halva',
    picture: 'custard',
    cuisine: 'greek',
    name: { el: 'Χαλβάς σιμιγδαλένιος', en: 'Semolina halva', ru: 'Халва из манки' },
    minutes: 35,
    note: { el: 'νηστίσιμος', en: 'without eggs or dairy', ru: 'без яиц и молока' },
    meat: false,
    sweet: true,
    ingredients: [
      toBuy(INGREDIENTS.semolina, 35, 'gram'),
      toBuy(INGREDIENTS.walnuts, 10, 'gram'),
      atHome(INGREDIENTS.sugar, 45, 'gram'),
      atHome(INGREDIENTS.vegetableOil, 20, 'milliliter'),
      atHome(INGREDIENTS.cinnamonStick, 0.25),
      atHome(INGREDIENTS.cinnamon, 0.25, 'teaspoon'),
    ],
    steps: [
      step(
        {
          el: 'Βράσε τη ζάχαρη με το ξύλο κανέλας και νερό, λίγο περισσότερο από διπλάσιο σε βάρος από τη ζάχαρη. Κράτησε το σιρόπι ζεστό.',
          en: 'Boil the sugar with the cinnamon stick and a little more than twice its weight of water. Keep the syrup hot.',
          ru: 'Прокипяти сахар с палочкой корицы и водой, взяв её по весу чуть больше чем вдвое против сахара. Держи сироп горячим.',
        },
        { minutes: 5 },
      ),
      step(
        {
          el: 'Ζέστανε το λάδι σε βαθιά κατσαρόλα και καβούρδισε το σιμιγδάλι, ανακατεύοντας συνέχεια, μέχρι να πάρει χρυσαφί χρώμα.',
          en: 'Heat the oil in a deep pot and toast the semolina, stirring all the time, until golden.',
          ru: 'Разогрей масло в глубокой кастрюле и обжарь манку до золотистого цвета, постоянно помешивая.',
        },
        { minutes: 8 },
      ),
      step({
        el: 'Βγάλε την κατσαρόλα από τη φωτιά και το ξύλο κανέλας από το σιρόπι. Ρίξε το σιρόπι σιγά σιγά και με προσοχή, γιατί πετάγεται.',
        en: 'Take the pot off the heat and the cinnamon stick out of the syrup. Add the syrup slowly and carefully, because it spits.',
        ru: 'Сними кастрюлю с огня и вынь корицу из сиропа. Вливай сироп медленно и осторожно: он брызгается.',
      }),
      step(
        {
          el: 'Βάλε την κατσαρόλα πίσω σε χαμηλή φωτιά, ρίξε τα καρύδια και ανακάτευε μέχρι να ξεκολλάει από τα τοιχώματα.',
          en: 'Return the pot to low heat, add the walnuts and stir until it comes away from the sides.',
          ru: 'Верни кастрюлю на слабый огонь, добавь орехи и мешай, пока масса не начнёт отставать от стенок.',
        },
        { minutes: 3 },
      ),
      step(
        {
          el: 'Άδειασέ τον σε φόρμα, πίεσέ τον και άφησέ τον να σταθεί. Αναποδογύρισέ τον και πασπάλισε με κανέλα.',
          en: 'Press it into a mould and let it set. Turn it out and dust with the ground cinnamon.',
          ru: 'Выложи в форму, утрамбуй и дай застыть. Переверни на тарелку и посыпь молотой корицей.',
        },
        { minutes: 15 },
      ),
    ],
  },
];
