// Domain data: seasons, categories, colours and outfit slots.
// Pure data plus tiny lookups - no DOM, no i18n dependency:
// every label is a plain { ru, en, de } object.

export const SEASONS = [
  { id:'зима', name:{ru:'зима',en:'winter',de:'Winter'} },
  { id:'весна', name:{ru:'весна',en:'spring',de:'Frühling'} },
  { id:'лето', name:{ru:'лето',en:'summer',de:'Sommer'} },
  { id:'осень', name:{ru:'осень',en:'autumn',de:'Herbst'} },
];

export const SEASON_SVG = {
  'зима': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 2v20M3.3 7l17.4 10M3.3 17l17.4-10"/></svg>',
  'весна': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22v-10"/><path d="M12 12c0-4 2.5-6.5 7-6.5 0 4.5-2.5 6.5-7 6.5z"/><path d="M12 15c0-3-2-5-5.5-5 0 3 2 5 5.5 5z"/></svg>',
  'лето': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  'осень': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19C5 10 10 5 20 4c0 10-5 15-15 15z"/><path d="M5 19l8-8"/></svg>',
};

export const CATEGORIES = [
  { id:'casual', name:{ru:'Повседневная',en:'Casual',de:'Alltag'}, children:[
    { id:'blazers', name:{ru:'Пиджаки',en:'Blazers',de:'Blazer'}, hint:'blazer, suit jacket' },
    { id:'sweaters', name:{ru:'Свитера и кардиганы',en:'Sweaters & cardigans',de:'Pullover & Strickjacken'}, hint:'sweater, cardigan, knitwear' },
    { id:'tshirts', name:{ru:'Футболки',en:'T-shirts',de:'T-Shirts'}, hint:'t-shirt' },
    { id:'blouses', name:{ru:'Блузки',en:'Blouses',de:'Blusen'}, hint:'blouse' },
    { id:'shirts', name:{ru:'Рубашки',en:'Shirts',de:'Hemden'}, hint:'button-up shirt' },
    { id:'tops', name:{ru:'Топы и майки',en:'Tops & tanks',de:'Tops & Tanks'}, hint:'crop top, tank top' },
    { id:'dresses', name:{ru:'Платья',en:'Dresses',de:'Kleider'}, hint:'dress' },
    { id:'jumpsuits', name:{ru:'Комбинезоны',en:'Jumpsuits',de:'Overalls'}, hint:'jumpsuit' },
    { id:'pants', name:{ru:'Брюки',en:'Trousers',de:'Hosen'}, hint:'trousers' },
    { id:'skirts', name:{ru:'Юбки',en:'Skirts',de:'Röcke'}, hint:'skirt' },
    { id:'jeans', name:{ru:'Джинсы',en:'Jeans',de:'Jeans'}, hint:'jeans' },
    { id:'shorts', name:{ru:'Шорты',en:'Shorts',de:'Shorts'}, hint:'shorts' },
    { id:'casual_other', name:{ru:'Другое',en:'Other',de:'Sonstiges'}, hint:'casual clothing' },
  ]},
  { id:'outer', name:{ru:'Верхняя',en:'Outerwear',de:'Oberbekleidung'}, children:[
    { id:'jackets', name:{ru:'Куртки',en:'Jackets',de:'Jacken'}, hint:'jacket, bomber jacket' },
    { id:'coats', name:{ru:'Пальто',en:'Coats',de:'Mäntel'}, hint:'coat, overcoat' },
    { id:'trench', name:{ru:'Тренч',en:'Trench coat',de:'Trenchcoat'}, hint:'trench coat' },
    { id:'furs', name:{ru:'Шубы',en:'Fur coats',de:'Pelzmäntel'}, hint:'fur coat' },
    { id:'down', name:{ru:'Пуховики',en:'Down jackets',de:'Daunenjacken'}, hint:'down jacket, puffer jacket' },
    { id:'windbreakers', name:{ru:'Ветровки',en:'Windbreakers',de:'Windjacken'}, hint:'windbreaker' },
    { id:'raincoats', name:{ru:'Плащи',en:'Raincoats',de:'Regenmäntel'}, hint:'raincoat' },
    { id:'vests', name:{ru:'Жилеты',en:'Vests',de:'Westen'}, hint:'vest, gilet' },
    { id:'outer_other', name:{ru:'Другое',en:'Other',de:'Sonstiges'}, hint:'outerwear' },
  ]},
  { id:'shoes', name:{ru:'Обувь',en:'Shoes',de:'Schuhe'}, children:[
    { id:'pumps', name:{ru:'Туфли',en:'Pumps',de:'Pumps'}, hint:'pumps, high heels' },
    { id:'flats', name:{ru:'Балетки',en:'Ballet flats',de:'Ballerinas'}, hint:'ballet flats' },
    { id:'loafers', name:{ru:'Лоферы',en:'Loafers',de:'Loafer'}, hint:'loafers' },
    { id:'ankle_boots', name:{ru:'Ботинки',en:'Ankle boots',de:'Stiefeletten'}, hint:'ankle boots' },
    { id:'half_boots', name:{ru:'Полусапоги',en:'Half boots',de:'Halbstiefel'}, hint:'half boots' },
    { id:'boots', name:{ru:'Сапоги',en:'Boots',de:'Stiefel'}, hint:'knee-high boots' },
    { id:'sneakers', name:{ru:'Кроссовки',en:'Sneakers',de:'Sneaker'}, hint:'sneakers' },
    { id:'keds', name:{ru:'Кеды',en:'Canvas sneakers',de:'Canvas-Sneaker'}, hint:'canvas sneakers' },
    { id:'sandals', name:{ru:'Сандалии',en:'Sandals',de:'Sandalen'}, hint:'sandals' },
    { id:'slides', name:{ru:'Шлёпанцы и флип-флопы',en:'Flip-flops',de:'Flip-Flops'}, hint:'flip flops' },
    { id:'mules', name:{ru:'Мюли',en:'Mules',de:'Mules'}, hint:'mules' },
    { id:'espadrilles', name:{ru:'Эспадрильи',en:'Espadrilles',de:'Espadrilles'}, hint:'espadrilles' },
    { id:'shoes_other', name:{ru:'Другое',en:'Other',de:'Sonstiges'}, hint:'shoes' },
  ]},
  { id:'sleep', name:{ru:'Сон',en:'Sleepwear',de:'Schlafkleidung'}, children:[
    { id:'pajamas', name:{ru:'Пижамы',en:'Pajamas',de:'Schlafanzüge'}, hint:'pajamas' },
    { id:'nightgowns', name:{ru:'Ночнушки',en:'Nightgowns',de:'Nachthemden'}, hint:'nightgown' },
    { id:'robes', name:{ru:'Халаты',en:'Robes',de:'Bademäntel'}, hint:'bathrobe' },
    { id:'loungewear', name:{ru:'Домашние костюмы',en:'Loungewear',de:'Loungewear'}, hint:'loungewear set' },
    { id:'slippers', name:{ru:'Домашние тапочки',en:'Slippers',de:'Hausschuhe'}, hint:'slippers' },
    { id:'sleep_other', name:{ru:'Другое',en:'Other',de:'Sonstiges'}, hint:'nightwear' },
  ]},
  { id:'sport', name:{ru:'Спорт',en:'Sport',de:'Sport'}, children:[
    { id:'sport_top', name:{ru:'Верх',en:'Top',de:'Oberteil'}, hint:'sports top, athletic shirt, sports bra' },
    { id:'sport_bottom', name:{ru:'Низ',en:'Bottom',de:'Unterteil'}, hint:'leggings, sport shorts, track pants' },
    { id:'sport_shoes', name:{ru:'Обувь',en:'Shoes',de:'Schuhe'}, hint:'running shoes, sport sneakers' },
    { id:'sport_gear', name:{ru:'Инвентарь',en:'Equipment',de:'Ausrüstung'}, hint:'yoga mat, water bottle, gym bag' },
  ]},
  { id:'underwear', name:{ru:'Нижнее бельё',en:'Underwear',de:'Unterwäsche'}, children:[
    { id:'tights', name:{ru:'Колготки',en:'Tights',de:'Strumpfhosen'}, hint:'tights, pantyhose' },
    { id:'stockings', name:{ru:'Чулки',en:'Stockings',de:'Strümpfe'}, hint:'stockings' },
    { id:'socks', name:{ru:'Носки',en:'Socks',de:'Socken'}, hint:'socks' },
    { id:'panties', name:{ru:'Трусы',en:'Panties',de:'Slips'}, hint:'underwear briefs' },
    { id:'bras', name:{ru:'Лифчики',en:'Bras',de:'BHs'}, hint:'bra' },
    { id:'sets', name:{ru:'Комплекты',en:'Sets',de:'Sets'}, hint:'lingerie set' },
    { id:'bodysuits', name:{ru:'Боди',en:'Bodysuits',de:'Bodys'}, hint:'bodysuit' },
    { id:'corsets', name:{ru:'Корсеты',en:'Corsets',de:'Korsetts'}, hint:'corset' },
    { id:'underwear_other', name:{ru:'Другое',en:'Other',de:'Sonstiges'}, hint:'underwear' },
  ]},
  { id:'swim', name:{ru:'Купальник',en:'Swimwear',de:'Badebekleidung'}, children:[
    { id:'swim_split', name:{ru:'Раздельный',en:'Bikini',de:'Bikini'}, hint:'bikini' },
    { id:'swim_one', name:{ru:'Слитный',en:'One-piece',de:'Badeanzug'}, hint:'one-piece swimsuit' },
    { id:'swim_cover', name:{ru:'Пляжная одежда',en:'Beachwear',de:'Strandmode'}, hint:'beach cover-up, sarong' },
    { id:'swim_surf', name:{ru:'Костюм для серфинга',en:'Surf suit',de:'Surfanzug'}, hint:'wetsuit, surf suit' },
    { id:'swim_other', name:{ru:'Другое',en:'Other',de:'Sonstiges'}, hint:'swimwear' },
  ]},
  { id:'accessories', name:{ru:'Аксессуары',en:'Accessories',de:'Accessoires'}, children:[
    { id:'bags', name:{ru:'Сумки',en:'Bags',de:'Taschen'}, hint:'handbag' },
    { id:'belts', name:{ru:'Пояса',en:'Belts',de:'Gürtel'}, hint:'belt' },
    { id:'jewelry', name:{ru:'Украшения',en:'Jewelry',de:'Schmuck'}, hint:'necklace, earrings, ring' },
    { id:'scarves', name:{ru:'Шарфы',en:'Scarves',de:'Schals'}, hint:'scarf' },
    { id:'hats', name:{ru:'Головные уборы',en:'Hats',de:'Hüte'}, hint:'hat, beanie' },
    { id:'gloves', name:{ru:'Перчатки',en:'Gloves',de:'Handschuhe'}, hint:'gloves' },
    { id:'glasses', name:{ru:'Очки',en:'Sunglasses',de:'Brillen'}, hint:'sunglasses' },
    { id:'watches', name:{ru:'Часы',en:'Watches',de:'Uhren'}, hint:'wristwatch' },
    { id:'accessories_other', name:{ru:'Другое',en:'Other',de:'Sonstiges'}, hint:'accessory' },
  ]},
];
export const LEAVES = CATEGORIES.flatMap(t => t.children ? t.children : [t]);

export const leafOf = id => LEAVES.find(l => l.id === id);
export const groupOf = id => CATEGORIES.find(t => t.id === id || t.children?.some(c => c.id === id));

export const COLORS = [
  { id:'black', hex:'#141414', name:{ru:'черный',en:'black',de:'schwarz'} },
  { id:'white', hex:'#f5f5f5', name:{ru:'белый',en:'white',de:'weiß'} },
  { id:'gray', hex:'#808080', name:{ru:'серый',en:'grey',de:'grau'} },
  { id:'beige', hex:'#d2bea0', name:{ru:'бежевый',en:'beige',de:'beige'} },
  { id:'brown', hex:'#6e4628', name:{ru:'коричневый',en:'brown',de:'braun'} },
  { id:'red', hex:'#c81e28', name:{ru:'красный',en:'red',de:'rot'} },
  { id:'yellow', hex:'#f0d228', name:{ru:'желтый',en:'yellow',de:'gelb'} },
  { id:'orange', hex:'#f08200', name:{ru:'оранжевый',en:'orange',de:'orange'} },
  { id:'green', hex:'#288c46', name:{ru:'зеленый',en:'green',de:'grün'} },
  { id:'blue', hex:'#1e3ca0', name:{ru:'синий',en:'blue',de:'blau'} },
  { id:'pink', hex:'#f096b4', name:{ru:'розовый',en:'pink',de:'rosa'} },
  { id:'multi', hex:'conic-gradient(#c81e28, #f0d228, #288c46, #1e3ca0, #783ca0, #c81e28)', name:{ru:'многоцветный',en:'multicolor',de:'mehrfarbig'} },
];

export const SLOTS = ['outer', 'top', 'bottom', 'socks', 'shoes', 'acc'];
const SLOT_BY_LEAF = {
  blazers:'top', sweaters:'top', tshirts:'top', blouses:'top', shirts:'top', tops:'top', dresses:'top', jumpsuits:'top', sport_top:'top',
  pants:'bottom', skirts:'bottom', jeans:'bottom', shorts:'bottom', sport_bottom:'bottom',
  tights:'socks', stockings:'socks', socks:'socks',
  sport_shoes:'shoes',
};
export function slotOf(it) {
  if (SLOT_BY_LEAF[it.catId]) return SLOT_BY_LEAF[it.catId];
  const g = groupOf(it.catId)?.id;
  if (g === 'outer') return 'outer';
  if (g === 'shoes') return 'shoes';
  return 'acc';
}
