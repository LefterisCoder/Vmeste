import { WalkRoute } from './walk-route';

/** The designed routes. Add one here and it joins the rotation of its country. */
export const WALK_ROUTES: readonly WalkRoute[] = [
  {
    id: 'samaria-gorge',
    country: 'greece',
    name: { el: 'Φαράγγι Σαμαριάς', en: 'Samaria Gorge', ru: 'Самарийское ущелье' },
    land: 'M0 0H390V320H0Z',
    water: 'M0 302C120 288 260 290 390 304V320H0Z',
    hills: 'M284 70L306 40L328 70M300 190L322 160L344 190M40 90L62 60L84 90',
    stops: [
      {
        x: 130,
        y: 48,
        label: { name: { el: 'Ξυλόσκαλο', en: 'Xyloskalo', ru: 'Ксилоскало' }, placement: 'above' },
      },
      {
        x: 200,
        y: 88,
        label: {
          name: { el: 'Άγιος Νικόλαος', en: 'Agios Nikolaos', ru: 'Айос-Николаос' },
          placement: 'right',
        },
      },
      {
        x: 236,
        y: 145,
        label: { name: { el: 'Σαμαριά', en: 'Samaria', ru: 'Самария' }, placement: 'right' },
      },
      {
        x: 250,
        y: 208,
        label: {
          name: { el: 'Πόρτες', en: 'Iron Gates', ru: 'Железные ворота' },
          placement: 'right',
        },
      },
      {
        x: 226,
        y: 268,
        label: {
          name: { el: 'Αγία Ρουμέλη', en: 'Agia Roumeli', ru: 'Айя-Румели' },
          placement: 'right',
        },
      },
    ],
  },
  {
    id: 'kyiv-old-town',
    country: 'ukraine',
    name: { el: 'Παλιά πόλη Κιέβου', en: 'Kyiv old town', ru: 'Старый Киев' },
    land: 'M0 0H390V320H0Z',
    water: 'M268 0C300 40 340 60 352 110C362 170 372 240 390 270V0Z',
    hills: null,
    stops: [
      {
        x: 104,
        y: 284,
        label: {
          name: { el: 'Χρυσή Πύλη', en: 'Golden Gate', ru: 'Золотые ворота' },
          placement: 'below',
        },
      },
      {
        x: 200,
        y: 250,
        label: {
          name: { el: 'Αγία Σοφία', en: 'St Sophia', ru: 'Святая София' },
          placement: 'right',
        },
      },
      {
        x: 236,
        y: 196,
        label: {
          name: { el: 'Άγιος Μιχαήλ', en: 'St Michael’s', ru: 'Михайловский' },
          placement: 'right',
        },
      },
      {
        x: 232,
        y: 130,
        label: {
          name: { el: 'Οδός Αντρίιβσκι', en: 'Andriivskyi Descent', ru: 'Андреевский спуск' },
          placement: 'right',
        },
      },
      {
        x: 190,
        y: 64,
        label: { name: { el: 'Ποντίλ', en: 'Podil', ru: 'Подол' }, placement: 'left' },
      },
    ],
  },
  {
    id: 'thessaloniki-seafront',
    country: 'greece',
    name: { el: 'Παραλία Θεσσαλονίκης', en: 'Thessaloniki seafront', ru: 'Набережная Салоник' },
    land: 'M0 0H390V320H244C246 258 226 196 194 142C162 104 110 84 0 80Z',
    water: null,
    hills: 'M296 200L318 170L340 200M314 150L332 126L350 150',
    stops: [
      {
        x: 104,
        y: 58,
        label: { name: { el: 'Λιμάνι', en: 'Port', ru: 'Порт' }, placement: 'left' },
      },
      {
        x: 168,
        y: 86,
        label: {
          name: { el: 'Αριστοτέλους', en: 'Aristotelous Square', ru: 'Пл. Аристотеля' },
          placement: 'right',
        },
      },
      {
        x: 214,
        y: 126,
        label: {
          name: { el: 'Λευκός Πύργος', en: 'White Tower', ru: 'Белая башня' },
          placement: 'right',
        },
      },
      {
        x: 248,
        y: 190,
        label: {
          name: { el: 'Μέγαρο Μουσικής', en: 'Concert Hall', ru: 'Концертный зал' },
          placement: 'right',
        },
      },
      {
        x: 264,
        y: 262,
        label: { name: { el: 'Καλαμαριά', en: 'Kalamaria', ru: 'Каламария' }, placement: 'right' },
      },
    ],
  },
  {
    id: 'odesa-by-the-sea',
    country: 'ukraine',
    name: { el: 'Παραλία Οδησσού', en: 'Odesa by the sea', ru: 'Одесса у моря' },
    land: 'M0 0H232C262 40 282 80 278 130C274 200 266 250 240 320H0Z',
    water: null,
    hills: null,
    stops: [
      {
        x: 130,
        y: 62,
        label: { name: { el: 'Όπερα', en: 'Opera', ru: 'Опера' }, placement: 'left' },
      },
      {
        x: 204,
        y: 48,
        label: {
          name: { el: 'Σκάλες Ποτέμκιν', en: 'Potemkin Stairs', ru: 'Потёмкинская' },
          placement: 'above',
        },
      },
      {
        x: 258,
        y: 110,
        label: { name: { el: 'Λανζερόν', en: 'Lanzheron', ru: 'Ланжерон' }, placement: 'right' },
      },
      {
        x: 258,
        y: 184,
        label: { name: { el: 'Οτράντα', en: 'Otrada', ru: 'Отрада' }, placement: 'right' },
      },
      {
        x: 236,
        y: 268,
        label: { name: { el: 'Αρκάντια', en: 'Arcadia', ru: 'Аркадия' }, placement: 'right' },
      },
    ],
  },
  {
    id: 'santorini-fira-to-oia',
    country: 'greece',
    name: { el: 'Σαντορίνη, Φηρά–Οία', en: 'Santorini, Fira to Oia', ru: 'Санторини, Фира – Ия' },
    land: 'M112 34C200 14 280 60 312 130C346 200 340 270 300 320H214C240 262 242 200 214 136C190 100 150 90 112 84C98 70 98 48 112 34Z',
    water: null,
    hills: null,
    stops: [
      {
        x: 250,
        y: 276,
        label: { name: { el: 'Φηρά', en: 'Fira', ru: 'Фира' }, placement: 'right' },
      },
      {
        x: 262,
        y: 218,
        label: {
          name: { el: 'Φηροστεφάνι', en: 'Firostefani', ru: 'Фиростефани' },
          placement: 'right',
        },
      },
      {
        x: 248,
        y: 158,
        label: {
          name: { el: 'Ημεροβίγλι', en: 'Imerovigli', ru: 'Имеровигли' },
          placement: 'right',
        },
      },
      { x: 220, y: 100, label: null },
      { x: 136, y: 58, label: { name: { el: 'Οία', en: 'Oia', ru: 'Ия' }, placement: 'left' } },
    ],
  },
  {
    id: 'volos-to-trikeri',
    country: 'greece',
    name: { el: 'Βόλος – Τρίκερι', en: 'Volos to Trikeri', ru: 'Волос – Трикери' },
    land: 'M0 0H286C300 40 330 70 338 118C346 160 362 190 352 232C344 272 306 300 250 302C210 304 168 304 142 290C132 280 140 264 158 262C196 258 232 258 246 244C254 226 236 196 226 172C214 140 186 116 156 96C126 76 60 78 0 66Z',
    water: null,
    hills: 'M206 34L228 8L250 34M242 60L268 28L294 60M276 104L296 78L316 104',
    stops: [
      {
        x: 112,
        y: 50,
        label: { name: { el: 'Βόλος', en: 'Volos', ru: 'Волос' }, placement: 'left' },
      },
      {
        x: 170,
        y: 80,
        label: { name: { el: 'Αγριά', en: 'Agria', ru: 'Агрия' }, placement: 'right' },
      },
      {
        x: 222,
        y: 120,
        label: { name: { el: 'Καλά Νερά', en: 'Kala Nera', ru: 'Кала-Нера' }, placement: 'right' },
      },
      {
        x: 244,
        y: 165,
        label: { name: { el: 'Άφησσος', en: 'Afissos', ru: 'Афисос' }, placement: 'right' },
      },
      {
        x: 276,
        y: 222,
        label: { name: { el: 'Μηλίνα', en: 'Milina', ru: 'Милина' }, placement: 'right' },
      },
      { x: 262, y: 262, label: null },
      {
        x: 160,
        y: 276,
        label: { name: { el: 'Τρίκερι', en: 'Trikeri', ru: 'Трикери' }, placement: 'left' },
      },
    ],
  },
  {
    id: 'carpathian-ridge',
    country: 'ukraine',
    name: { el: 'Κορυφές Καρπαθίων', en: 'Carpathian ridge', ru: 'Карпатский хребет' },
    land: 'M0 0H390V320H0Z',
    water: null,
    hills: 'M290 90L318 50L346 90M50 90L74 56L98 90M306 290L328 260L350 290',
    stops: [
      {
        x: 120,
        y: 48,
        label: { name: { el: 'Γκοβέρλα', en: 'Hoverla', ru: 'Говерла' }, placement: 'left' },
      },
      {
        x: 178,
        y: 82,
        label: { name: { el: 'Μπρέσκουλ', en: 'Breskul', ru: 'Брескул' }, placement: 'right' },
      },
      {
        x: 222,
        y: 130,
        label: {
          name: { el: 'Ποζιζέβσκα', en: 'Pozhyzhevska', ru: 'Пожижевская' },
          placement: 'right',
        },
      },
      {
        x: 248,
        y: 190,
        label: { name: { el: 'Ντάντσιζ', en: 'Dantsyzh', ru: 'Данциж' }, placement: 'right' },
      },
      {
        x: 262,
        y: 256,
        label: { name: { el: 'Τουρκούλ', en: 'Turkul', ru: 'Туркул' }, placement: 'right' },
      },
    ],
  },
];
