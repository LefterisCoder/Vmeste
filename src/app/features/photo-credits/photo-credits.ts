export interface PhotoCredit {
  readonly author: string;
  readonly license: string;
  /** Null for the public domain. */
  readonly licenseUrl: string | null;
  readonly source: string;
}

export const MAP_CREDITS = [
  { name: '© OpenStreetMap contributors', url: 'https://www.openstreetmap.org/copyright' },
  { name: 'Overture Maps Foundation', url: 'https://docs.overturemaps.org/attribution/' },
  {
    name: 'Terrain Tiles by Mapzen, with data from SRTM, EU-DEM (Copernicus) and others',
    url: 'https://github.com/tilezen/joerd/blob/master/docs/attribution.md',
  },
];

/** The photos in `public/dishes`, by recipe id. All are cropped and made smaller. */
export const PHOTO_CREDITS: Readonly<Record<string, PhotoCredit>> = {
  avgolemono: {
    author: 'Missvain',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Avgolemono_-_Sarah_Stierch.jpg',
  },
  'baked-salmon': {
    author: 'Pastorius',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    source: 'https://commons.wikimedia.org/wiki/File:Losos_s_bramorem.jpg',
  },
  'banana-bread': {
    author: 'Conny',
    license: 'CC BY 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/3.0',
    source: 'https://commons.wikimedia.org/wiki/File:Schoko-Bananen_R%C3%BChrkuchen.JPG',
  },
  banosh: {
    author: 'Trzewik',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source:
      'https://commons.wikimedia.org/wiki/File:Banusz_(banosz)_w_restauracji-piwowarni_%22Kumpel%22_we_Lwowie.jpg',
  },
  borscht: {
    author: 'Evil linnka',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Ukrainian_borshch_03.jpg',
  },
  briam: {
    author: 'Christin568',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source:
      'https://commons.wikimedia.org/wiki/File:Greek_Briam_%E2%80%93_Traditional_Oven-Roasted_Vegetables.jpg',
  },
  'buckwheat-mushrooms': {
    author: 'Samurai2593',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source:
      'https://commons.wikimedia.org/wiki/File:%D0%9A%D0%B0%D1%88%D0%B0_%D1%96%D0%B7_%D0%B7%D0%B5%D0%BB%D0%B5%D0%BD%D0%BE%D1%97_%D0%B3%D1%80%D0%B5%D1%87%D0%BA%D0%B8.jpg',
  },
  burgers: {
    author: 'Robin Stickel',
    license: 'CC0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
    source: 'https://commons.wikimedia.org/wiki/File:Gros_hamburger.jpg',
  },
  carbonara: {
    author: 'Luca Nebuloni',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    source: 'https://commons.wikimedia.org/wiki/File:Spaghetti_alla_carbonara_(32998643591).jpg',
  },
  'chicken-curry': {
    author: 'Schnobby',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:H%C3%A4hnchen-Curry_1.jpg',
  },
  'chicken-kyiv': {
    author: 'N509FZ',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source:
      'https://commons.wikimedia.org/wiki/File:Chicken_Kiev_at_Pushkin_Literature_Restaurant,_Zhong_Guan_Cun_No.1_(20210802191933).jpg',
  },
  'chicken-souvlaki': {
    author: 'Miyagawa',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Souvlaki_in_Athens.JPG',
  },
  'chicken-tacos': {
    author: 'Another Believer',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source:
      'https://commons.wikimedia.org/wiki/File:Portland,_Oregon,_U.S.,_December_2024_-_58.jpg',
  },
  chili: {
    author: 'jeffreyw',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    source: 'https://commons.wikimedia.org/wiki/File:Mmm..._beer_chili_(6782419772).jpg',
  },
  deruny: {
    author: 'Kagor at Ukrainian Wikipedia',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Ukrainian_potato_pancakes.jpg',
  },
  dolmadakia: {
    author: 'Geoff Peters from Vancouver, BC, Canada',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    source: 'https://commons.wikimedia.org/wiki/File:Dolmades_with_Tomato_Wedges_(5045977233).jpg',
  },
  'egg-fried-rice': {
    author: 'Peachyeung316',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Fried_rice_in_home.jpg',
  },
  fakes: {
    author: 'Andy Li',
    license: 'CC0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
    source: 'https://commons.wikimedia.org/wiki/File:Fakes_-_Kouzina_2025-06-02.jpg',
  },
  fasolada: {
    author: 'Gordon Joly',
    license: 'CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
    source: 'https://commons.wikimedia.org/wiki/File:Fasolada,_2006.jpg',
  },
  gemista: {
    author: 'Urek Meniashvili',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    source: 'https://commons.wikimedia.org/wiki/File:Azerbaijani_Bad%C4%B1mcan_dolmas%C4%B1_3.JPG',
  },
  gigantes: {
    author: 'Hevesli',
    license: 'Public domain',
    licenseUrl: null,
    source: 'https://commons.wikimedia.org/wiki/File:Gigandes_plaki.jpg',
  },
  giouvetsi: {
    author: 'Αλεξανδρής Αλέξης',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source:
      'https://commons.wikimedia.org/wiki/File:DSC_0164_%CE%93%CE%B9%CE%BF%CF%85%CE%B2%CE%AD%CF%84%CF%83%CE%B9.jpg',
  },
  'greek-salad': {
    author: 'Scudsvlad',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Horiatiki_salad.jpg',
  },
  'green-borscht': {
    author: 'Pannet',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source:
      'https://commons.wikimedia.org/wiki/File:%D0%97%D0%B5%D0%BB%D0%B5%D0%BD%D1%8B%D0%B9_%D1%81%D1%83%D0%BF.jpg',
  },
  holubtsi: {
    author: 'Чакаровска',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source:
      'https://commons.wikimedia.org/wiki/File:%D0%A1%D0%B0%D1%80%D0%BC%D0%B8_%D0%BE%D0%B4_%D0%B7%D0%B5%D0%BB%D0%BA%D0%B0.jpg',
  },
  kapusniak: {
    author: 'Silar',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source:
      'https://commons.wikimedia.org/wiki/File:02024_0002_Soupe_aux_choux_(v%C3%A9g%C3%A9talien,_vegan).jpg',
  },
  keftedes: {
    author: 'ArticCynda',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Tomato_keftedes.jpg',
  },
  kolokithokeftedes: {
    author: 'William Neuheisel from DC, US',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    source:
      'https://commons.wikimedia.org/wiki/File:Zucchini_Fritters_-_Lunch_at_Yanyali_Fehmi_Lokantasi_(6421047753).jpg',
  },
  kulish: {
    author: 'Lisenok111',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source:
      'https://commons.wikimedia.org/wiki/File:%D0%9A%D1%83%D0%BB%D1%96%D1%88_%D0%BA%D0%BE%D0%B7%D0%B0%D1%86%D1%8C%D0%BA%D0%B8%D0%B9.jpg',
  },
  lasagne: {
    author: 'Gordana Adzieva',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
    source:
      'https://commons.wikimedia.org/wiki/File:%D0%94%D0%BE%D0%BC%D0%B0%D1%88%D0%BD%D0%B0_%D0%BB%D0%B0%D0%B7%D0%B0%D1%9A%D0%B0.jpg',
  },
  'lazy-varenyky': {
    author: 'Dieta Trening Suplementacja',
    license: 'CC BY 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/3.0',
    source: 'https://commons.wikimedia.org/wiki/File:Pierogi_leniwe_with_yogurt.jpg',
  },
  'lemon-chicken': {
    author: 'Biser Todorov',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Chicken_and_potatoes.jpg',
  },
  'lemon-pasta': {
    author: 'Luca Nebuloni from Milan, Italy',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    source: 'https://commons.wikimedia.org/wiki/File:Lemon_Spaghetti_(14179778117).jpg',
  },
  loukoumades: {
    author: 'avlxyz',
    license: 'CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
    source: 'https://commons.wikimedia.org/wiki/File:Loukoumades.jpg',
  },
  medivnyk: {
    author: 'Edinburgh blog',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    source: 'https://commons.wikimedia.org/wiki/File:Medovik.jpg',
  },
  mlyntsi: {
    author: 'Hugo.arg at Lithuanian Wikipedia',
    license: 'Public domain',
    licenseUrl: null,
    source: 'https://commons.wikimedia.org/wiki/File:Blini_Tanya.jpg',
  },
  moussaka: {
    author: 'JIP',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Moussaka_at_Taverna_Zorbas.jpg',
  },
  'mushroom-risotto': {
    author: 'Katrin Gilger',
    license: 'CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
    source: 'https://commons.wikimedia.org/wiki/File:Mushroom_Risotto_(4790048714).jpg',
  },
  nalysnyky: {
    author: 'Kagor',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Nalysnyky_043.jpg',
  },
  olivier: {
    author: 'Pannet',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source:
      'https://commons.wikimedia.org/wiki/File:%D0%A1%D0%B0%D0%BB%D0%B0%D1%82_%D0%9E%D0%BB%D0%B8%D0%B2%D1%8C%D0%B5_02.jpg',
  },
  'pad-thai': {
    author: 'Miguel Discart from Bruxelles, Belgique',
    license: 'CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
    source:
      'https://commons.wikimedia.org/wiki/File:2021-01-31_19-05-03_ILCE-7C_DSC02421_DxO_(50996420296).jpg',
  },
  pampushky: {
    author: 'MOs810',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    source: 'https://commons.wikimedia.org/wiki/File:Pampuchy_Donetsk.JPG',
  },
  pancakes: {
    author: 'Theo Crazzolara',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    source: 'https://commons.wikimedia.org/wiki/File:Cinnamon_Pancake_(41403460402).jpg',
  },
  pastitsio: {
    author: 'Robert Kindermann',
    license: 'CC BY-SA 2.5',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.5',
    source: 'https://commons.wikimedia.org/wiki/File:Pastitsio.jpg',
  },
  pechenia: {
    author: 'Alpha',
    license: 'CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
    source:
      'https://commons.wikimedia.org/wiki/File:Beef_Ragu_with_Gnocchi_-_Lower_House,_Federation_Square.jpg',
  },
  'psari-plaki': {
    author: 'MOs810',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Cod_in_tomato_sauce_(Oslo).jpg',
  },
  revithada: {
    author: 'Juan Emilio Prades Bel',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Guiso_de_garbanzos.jpg',
  },
  shakshuka: {
    author: 'HaJunkiyada',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source:
      'https://commons.wikimedia.org/wiki/File:Liat_Portal_for_Foodie_Disorder_-_Shakshuka_with_Mozzarella.jpg',
  },
  'shrimp-saganaki': {
    author: 'C messier',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source:
      'https://commons.wikimedia.org/wiki/File:%CE%93%CE%B1%CF%81%CE%AF%CE%B4%CE%B5%CF%82_%CF%83%CE%B1%CE%B3%CE%B1%CE%BD%CE%AC%CE%BA%CE%B9_IMG_20230425_212334.jpg',
  },
  soutzoukakia: {
    author: 'Gamluca',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    source: 'https://commons.wikimedia.org/wiki/File:Soutzoukakia_Smyrneika.jpg',
  },
  spanakopita: {
    author: 'Gatimetradicionale',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Gatimetradicionale.jpg',
  },
  spetzofai: {
    author: 'Badseed',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Spetsofai.jpg',
  },
  stifado: {
    author: 'Anagoria',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source:
      'https://commons.wikimedia.org/wiki/File:20240503_Stifado_Restaurant_MeGusto_anagoria.jpg',
  },
  strapatsada: {
    author: 'Saintfevrier',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    source: 'https://commons.wikimedia.org/wiki/File:Strapatsada.jpg',
  },
  syrnyky: {
    author: 'Lisenok111',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source:
      'https://commons.wikimedia.org/wiki/File:%D0%A1%D0%B8%D1%80%D0%BD%D0%B8%D0%BA%D0%B8_%D0%B7_%D0%B2%D0%B0%D1%80%D0%B5%D0%BD%D0%BD%D1%8F%D0%BC_%D1%82%D0%B0_%D1%81%D0%BC%D0%B5%D1%82%D0%B0%D0%BD%D0%BE%D1%8E.jpg',
  },
  'tuna-pasta': {
    author: 'Adry0104',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Spaghetti_with_tuna.jpg',
  },
  tyropita: {
    author: 'Antonio Fajardo i López (Fajardoalacant)',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    source: 'https://commons.wikimedia.org/wiki/File:Strifti_tiropita.JPG',
  },
  varenyky: {
    author: 'Kagor',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    source: 'https://commons.wikimedia.org/wiki/File:Warenyky1.jpg',
  },
  vinehret: {
    author: 'Loyna, processed by Off-shell',
    license: 'CC BY-SA 2.5',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.5',
    source: 'https://commons.wikimedia.org/wiki/File:Vinegret_cleaned.jpg',
  },
};
