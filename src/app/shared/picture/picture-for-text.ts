import { simplifyText } from '../../core/i18n/simplify-text';
import { PictureName } from './picture-names';

/**
 * Words in what people type, in any of our languages, and their picture. The first match counts.
 * A word may go on, so that "καθαρισ" finds "καθαρισμός", unless it ends with "_".
 */
// prettier-ignore
const WORDS: readonly (readonly [PictureName, string])[] = [
  ['cat', 'cat_ cats_ kitten γατ кот_ кош коту кота'],
  ['dog', 'dog_ dogs_ puppy σκυλ собак щен'],
  ['baby', 'baby babies μωρ малыш ребен'],
  ['pill', 'pill_ pills_ medicin pharmac vitamin φαρμακ χαπι βιταμιν лекарств аптек таблетк витамин'],
  ['stethoscope', 'doctor hospital clinic γιατρ νοσοκομ εξετασ врач больниц доктор анализ клиник'],
  ['tooth', 'dentist teeth οδοντ δοντι стоматолог зуб дантист'],
  ['glasses', 'glasses optician γυαλια οπτικ очки очков оптик'],
  ['sunglasses', 'sunglasses солнцезащ'],
  ['wrapped-gift', 'gift present δωρ подар'],
  ['birthday-cake', 'birthday γενεθλ день_рожд рождени'],
  ['christmas-tree', 'christmas χριστουγ рождеств новый_год новогод елк'],
  ['high-voltage', 'electric power_ ρευμα δεη ηλεκτρικ электрич свет_'],
  ['wrench', 'plumb repair fix_ boiler υδραυλικ επισκευ φτιαξ καλοριφερ сантех ремонт почин'],
  ['potted-plant', 'plant flower garden φυτα φυτο λουλουδ κηπ ποτισ цвет растен сад_ полить'],
  ['droplet', 'water νερο_ νερου υδρευσ вода_ воду_ водоснаб'],
  ['receipt', 'bill_ bills_ invoice receipt tax rent_ pay_ λογαριασμ ενοικι εφορια φορο αποδειξ πληρω счет налог квитанц аренд оплат заплат'],
  ['bank', 'bank τραπεζ банк'],
  ['identification-card', 'passport visa_ document διαβατηρ βιζα εγγραφ ταυτοτητ паспорт виза_ визу_ документ'],
  ['package', 'package parcel delivery courier δεμα_ δεματα πακετο κουριερ παραγγελι посылк доставк курьер заказ'],
  ['envelope', 'letter mail_ email post_ γραμμα ταχυδρομ письм почт'],
  ['mobile-phone', 'mobile iphone smartphone κινητο мобильн смартфон айфон'],
  ['telephone-receiver', 'call phone τηλεφων καλεσ παρε_τηλ позвон звон телефон'],
  ['automobile', 'car_ garage service_ kteo αυτοκινητ αμαξι συνεργει κτεο машин авто_ автомоб гараж'],
  ['fuel-pump', 'petrol gasoline fuel βενζιν заправ бензин'],
  ['bicycle', 'bike bicycle ποδηλατ велосипед'],
  ['broom', 'clean tidy vacuum καθαρισ σκουπ συμμαζ убор убра пылесос подмет'],
  ['t-shirt', 'laundry wash_clothes shirt ρουχ μπλουζ πουκαμισ πλυντηρι стир бель одежд футбол рубаш'],
  ['wastebasket', 'trash garbage rubbish σκουπιδ мусор recycl ανακυκλ'],
  ['scissors', 'hair barber haircut κουρεμα κουρει μαλλι κομμωτ стриж парикмах волос'],
  ['flexed-biceps', 'gym_ workout training γυμναστ προπον спортзал трениров'],
  ['key', 'key_ keys_ κλειδι ключ'],
  ['bed', 'bed_ mattress pillow sheets κρεβατ στρωμα μαξιλαρ σεντον кроват матрас подуш постель'],
  ['couch-and-lamp', 'sofa couch armchair furniture shelf καναπ πολυθρον επιπλ ραφι диван кресл мебел полк'],
  ['light-bulb', 'lamp light φωτιστικ λαμπ φως_ ламп светильник'],
  ['television', 'tv_ television τηλεορασ телевизор'],
  ['laptop', 'laptop computer macbook ipad tablet_ υπολογιστ λαπτοπ ταμπλετ ноутбук компьютер планшет'],
  ['camera', 'camera καμερα φωτογραφικ камер фотоаппарат'],
  ['headphone', 'headphone earphone airpods ακουστικ наушник'],
  ['speaker-high-volume', 'speaker ηχειο ηχεια колонк'],
  ['video-game', 'playstation xbox nintendo game_ console κονσολ παιχνιδι приставк игра_ игру_'],
  ['ticket', 'ticket concert theatre cinema εισιτηρι συναυλι θεατρ σινεμα билет концерт театр кино film_ movie ταινια фильм'],
  ['watch', 'wristwatch smartwatch watch_ ρολοι часы_'],
  ['ring', 'ring_ jewel necklace earring bracelet δαχτυλιδ σκουλαρικ κοσμημ κολιε βραχιολ кольц серьг украшен ожерел браслет'],
  ['handbag', 'handbag bag_ purse wallet τσαντ πορτοφολ сумк кошел'],
  ['backpack', 'backpack σακιδι рюкзак'],
  ['hiking-boot', 'hiking boots_ πεζοπορι μποτ поход трекк ботин'],
  ['running-shoe', 'shoe sneaker trainers παπουτσ αθλητικα обув кроссов туфл'],
  ['dress', 'dress skirt φορεμα φουστα плать юбк'],
  ['coat', 'coat jacket παλτο μπουφαν пальто куртк'],
  ['jeans', 'jeans trousers pants τζιν παντελον джинс брюк штан'],
  ['scarf', 'scarf κασκολ шарф'],
  ['lotion-bottle', 'perfume cream_ shampoo αρωμα_ κρεμα σαμπουαν дух_ духи крем_ шампун'],
  ['hot-beverage', 'coffee espresso καφε кофе'],
  ['teapot', 'tea_ teapot τσαι чай'],
  ['cooking', 'pan_ fryer grill oven cooker τηγαν φριτεζ φουρν κουζιν γκριλ сковород аэрогрил фритюр духовк плит'],
  ['kitchen-knife', 'knife knives μαχαιρ нож'],
  ['pot-of-food', 'cook_ dinner lunch pot_ μαγειρ κατσαρολ φαγητο готов ужин обед кастрюл'],
  ['fork-and-knife-with-plate', 'restaurant tavern plates dishes εστιατορ ταβερν πιατ τραπεζι ресторан тарелк посуд'],
  ['books', 'book_ books_ library βιβλι книг библиотек'],
  ['soccer-ball', 'football soccer arsenal match_ ποδοσφ αρσεναλ αγωνα футбол арсенал матч'],
  ['beach-with-umbrella', 'beach island sea_ swim παραλι νησι θαλασσ μπανιο κρητη ναξο παροσ_ παρο_ σαντορινη ροδο κερκυρα μυκονο ζακυνθο μηλοσ_ σκιαθο кипр κυπρο crete naxos paros santorini rhodes corfu mykonos cyprus пляж остров море_ крит_ наксос парос санторини родос корфу'],
  ['snow-capped-mountain', 'mountain ski_ skiing βουνο ορο_ χιον σκι_ метеор μετεωρα meteora alps горы_ горн лыж снег альп'],
  ['tent', 'tent camping σκην καμπινγκ палат кемпинг'],
  ['airplane', 'flight airport fly_ πτηση αεροπορ αεροδρομ рейс самолет аэропорт полет'],
  ['train', 'train_ τρενο поезд'],
  ['ship', 'ferry ship_ boat πλοιο καραβι βαρκ паром корабл лодк'],
  ['hotel', 'hotel airbnb booking ξενοδοχ отель гостиниц брон'],
  ['house', 'house home_ flat_ apartment σπιτι διαμερισμ дом_ дома_ квартир'],
  ['classical-building', 'museum athens rome_ μουσει αθηνα ρωμη музей афин рим_'],
  ['cityscape', 'city paris london berlin prague vienna kyiv odesa πολη_ παρισι λονδιν βερολιν πραγα βιενν κιεβ θεσσαλονικ город париж лондон берлин праг вена_ вену_ вене_ киев одесс салоник'],
  ['shopping-cart', 'supermarket shopping groceries buy_ σουπερ ψωνι αγορασ αγορα купить супермаркет магазин продукт'],
];

const RULES = WORDS.map(([picture, words]) => ({
  picture,
  starts: words.split(' ').map((word) => ` ${simplifyText(word).replaceAll('_', ' ')}`),
}));

/** A picture for a task, a wish or a trip. Undefined when no word is known. */
export function pictureForText(text: string): PictureName | undefined {
  const words = ` ${simplifyText(text)
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()} `;
  return RULES.find(({ starts }) => starts.some((start) => words.includes(start)))?.picture;
}
