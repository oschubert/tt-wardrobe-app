const I18N = {
  ru: {
    removedFromOutfit:'Убрано из образа', outfitDeleted:'Образ удалён', removeTag:'Удалить тег', 
    favAdded:'Добавлено в избранное', favRemoved:'Убрано из избранного', wornAdded:'Отмечено: надевала', wornRemoved:'Отметка «надевала» снята', 
    appName:'WardrobeApp', addItem:'Добавить вещь', all:'Все', favorites:'Избранное',
    colorFilter:'Цвет', seasonsTags:'Сезон и теги', clearFilters:'Сбросить фильтры', noColorsInCat:'В этой категории пока нет цветов',
    searchPh:'Поиск: название, тег, категория', searchOutfitsPh:'Поиск по названию образа', noColorSel:'Цвет не выбран',
    outfit:'Мои образы', outfitTitle:'Образ', clearOutfit:'Очистить образ', outfitName:'Название образа', saveOutfit:'Сохранить образ', savedEmpty:'Здесь появятся сохранённые образы.', noOutfitsFilter:'Нет образов с такими вещами', outfitSaved:'Образ сохранён в «Мои образы»', outfitDefault:n=>`Образ ${n}`, deleteOutfit:'Удалить', confirmDeleteOutfit:'Удалить образ?', yes:'Да', no:'Нет', addOutfit:'Добавить образ', newOutfit:'Новый образ', editOutfit:'Редактировать образ', editOutfitBtn:'Редактировать', saveChanges:'Сохранить изменения', outfitUpdated:'Образ обновлён', discardChanges:'Закрыть без сохранения?', addItemsShort:'добавить', pickTitle:'Добавить вещи', pickSearchPh:'Поиск по названию, категории, тегу', pickEmpty:'Ничего не найдено', pickNone:'В гардеробе пока нет вещей', pickDone:'Готово', inOutfitCount:n=>`В образе: ${n}`, pickScope:'Раздел образа', seasons:'Сезон', outfitWornMark:'Отметить: образ надет', outfitWornUnmark:'Снять отметку «надет»', outfitWornAdded:'Образ помечен как надетый', outfitWornRemoved:'Образ помечен как ненадетый', selectOutfits:'Выбрать образы', selectAll:'Выбрать все', deselectAll:'Снять выбор', deleteSelected:n=>n ? `Удалить (${n})` : 'Удалить', confirmDeleteOutfits:n=>`Удалить образов: ${n}?`, outfitsDeleted:n=>`Удалено образов: ${n}`, filters:'Фильтры', addToOutfitBtn:'Добавить в образ', clearAndSave:'Очистить и сохранить образ', wornMark:'Отметить: надевала', wornUnmark:'Снять отметку «надевала»', wearLabel:'Ношение', wornOnly:'Надевала', unwornOnly:'Не надевала', clearShort:'Очистить', slotShoesSocks:'Обувь и носки',
    slotOuter:'Верхняя', slotTop:'Верх', slotBottom:'Низ', slotSocks:'Носки', slotShoes:'Обувь', slotAcc:'Аксессуары', slotEmpty:'пусто',
    addedToOutfit:'Добавлено в образ', fav:'В избранное', unfav:'Убрать из избранного', removeFromOutfit:'Убрать из образа',
    shown:(n,t)=>`Показано: ${n} из ${t}`,
    empty:'Пока пусто. Нажмите «Добавить вещь».', noFav:'В избранном пока ничего нет.', noMatch:'Ничего не найдено. Сбросьте фильтры.',
    editTitle:'Редактирование', newTitle:'Новая вещь', name:'Название', category:'Категория',
    catNone:'Ничего не найдено', catOpen:'Открыть список', catSearchPh:'Начните писать, например «блуз»', chooseCat:'— выберите —', colorLabel:'Цвет', noColor:'— не указан —', tags:'Теги', tagsPh:'Тег и Enter, например работа',
    delete:'Удалить', cancel:'Отмена', save:'Сохранить', original:'Оригинал', cutout:'Без фона', replacePhoto:'Заменить фото', driveIn:'Войти в Google', driveOut:'Выйти из Google', driveSyncing:'Синхронизирую с Google Drive…', driveSynced:'Вещи синхронизированы с Google Drive', driveNoId:'Не задан ID клиента Google', driveNoLib:'Не загрузилась библиотека входа Google', driveNeedSignIn:'Войдите в Google заново', welcomeTitle:'Сохраните свои вещи', welcomeText:'Вещи пока хранятся только на этом телефоне. Войдите в Google, чтобы они сохранялись в вашем Диске и не пропали.', welcomeIn:'Войти в Google', welcomeLater:'Позже',
    processing:'Подготовка фото…', suggested:(n,p)=>`Предложено: ${n} (${p}%). Можно поменять.`,
    manual:'Категорию выберите вручную.', saved:'Сохранено', deleted:'Вещь удалена',
    confirmDelete:'Удалить вещь?', dbError:'Не удалось открыть хранилище', openCard:n=>`Открыть: ${n}`,
    untitled:'Без названия', themeDark:'Тёмная тема', themeLight:'Светлая тема',
    privacy:'Datenschutz', imprint:'Impressum', driveInDone:'Вы вошли в Google', driveOutDone:'Вы вышли из Google', photoNone:'Фото не выбрано', photoGot:'Фото получено, обрабатываю', addError:'Ошибка при добавлении: ', searchAria:'Поиск', categories:'Категории', subcategories:'Подкатегории', close:'Закрыть', tagsAria:'Теги', langLabel:'Язык',
  },
  en: {
    removedFromOutfit:'Removed from outfit', outfitDeleted:'Outfit deleted', removeTag:'Remove tag', 
    favAdded:'Added to favorites', favRemoved:'Removed from favorites', wornAdded:'Marked as worn', wornRemoved:'Worn mark removed', 
    appName:'WardrobeApp', addItem:'Add item', all:'All', favorites:'Favorites',
    colorFilter:'Color', seasonsTags:'Season & tags', clearFilters:'Clear filters', noColorsInCat:'No colors in this category yet',
    searchPh:'Search: name, tag, category', searchOutfitsPh:'Search by outfit name', noColorSel:'No color selected',
    outfit:'My outfits', outfitTitle:'Outfit', clearOutfit:'Clear outfit', outfitName:'Outfit name', saveOutfit:'Save outfit', savedEmpty:'Saved outfits will appear here.', noOutfitsFilter:'No outfits with matching items', outfitSaved:'Outfit saved to My outfits', outfitDefault:n=>`Outfit ${n}`, deleteOutfit:'Delete', confirmDeleteOutfit:'Delete this outfit?', yes:'Yes', no:'No', addOutfit:'Add outfit', newOutfit:'New outfit', editOutfit:'Edit outfit', editOutfitBtn:'Edit', saveChanges:'Save changes', outfitUpdated:'Outfit updated', discardChanges:'Close without saving?', addItemsShort:'add', pickTitle:'Add items', pickSearchPh:'Search by name, category, tag', pickEmpty:'Nothing found', pickNone:'Add items to your wardrobe first', pickDone:'Done', inOutfitCount:n=>`In outfit: ${n}`, pickScope:'Outfit section', seasons:'Season', outfitWornMark:'Mark outfit as worn', outfitWornUnmark:'Unmark outfit as worn', outfitWornAdded:'Outfit marked as worn', outfitWornRemoved:'Outfit marked as not worn', selectOutfits:'Select outfits', selectAll:'Select all', deselectAll:'Deselect all', deleteSelected:n=>n ? `Delete (${n})` : 'Delete', confirmDeleteOutfits:n=>`Delete ${n} outfits?`, outfitsDeleted:n=>`Outfits deleted: ${n}`, filters:'Filters', addToOutfitBtn:'Add to outfit', clearAndSave:'Clear and save outfit', wornMark:'Mark as worn', wornUnmark:'Unmark as worn', wearLabel:'Worn', wornOnly:'Worn', unwornOnly:'Not worn', clearShort:'Clear', slotShoesSocks:'Shoes & socks',
    slotOuter:'Outerwear', slotTop:'Top', slotBottom:'Bottom', slotSocks:'Socks', slotShoes:'Shoes', slotAcc:'Accessories', slotEmpty:'empty',
    addedToOutfit:'Added to outfit', fav:'Add to favorites', unfav:'Remove from favorites', removeFromOutfit:'Remove from outfit',
    shown:(n,t)=>`Showing: ${n} of ${t}`,
    empty:'Nothing here yet. Tap “Add item”.', noFav:'No favorites yet.', noMatch:'Nothing found. Clear the filters.',
    editTitle:'Edit item', newTitle:'New item', name:'Name', category:'Category',
    catNone:'Nothing found', catOpen:'Open list', catSearchPh:'Start typing, e.g. "blouse"', chooseCat:'— choose —', colorLabel:'Color', noColor:'— not set —', tags:'Tags', tagsPh:'Type a tag and press Enter',
    delete:'Delete', cancel:'Cancel', save:'Save', original:'Original', cutout:'Background removed', replacePhoto:'Replace photo', driveIn:'Sign in with Google', driveOut:'Sign out of Google', driveSyncing:'Syncing with Google Drive…', driveSynced:'Items synced with Google Drive', driveNoId:'Google client ID is missing', driveNoLib:'Google sign-in library did not load', driveNeedSignIn:'Please sign in to Google again', welcomeTitle:'Save your items', welcomeText:'Items are only stored on this phone for now. Sign in with Google so they are saved to your Drive and not lost.', welcomeIn:'Sign in with Google', welcomeLater:'Later',
    processing:'Preparing photo…', suggested:(n,p)=>`Suggested: ${n} (${p}%). You can change it.`,
    manual:'Please choose a category.', saved:'Saved', deleted:'Item deleted',
    confirmDelete:'Delete this item?', dbError:'Could not open storage', openCard:n=>`Open: ${n}`,
    untitled:'Untitled', themeDark:'Dark theme', themeLight:'Light theme',
    privacy:'Privacy policy', imprint:'Legal notice', driveInDone:'You are signed in to Google', driveOutDone:'You signed out of Google', photoNone:'No photo selected', photoGot:'Photo received, processing', addError:'Error while adding: ', searchAria:'Search', categories:'Categories', subcategories:'Subcategories', close:'Close', tagsAria:'Tags', langLabel:'Language',
  },
  de: {
    removedFromOutfit:'Aus dem Outfit entfernt', outfitDeleted:'Outfit gelöscht', removeTag:'Tag entfernen', 
    favAdded:'Zu Favoriten hinzugefügt', favRemoved:'Aus Favoriten entfernt', wornAdded:'Als getragen markiert', wornRemoved:'Markierung „getragen“ entfernt', 
    appName:'WardrobeApp', addItem:'Artikel hinzufügen', all:'Alle', favorites:'Favoriten',
    colorFilter:'Farbe', seasonsTags:'Saison & Tags', clearFilters:'Filter zurücksetzen', noColorsInCat:'In dieser Kategorie gibt es noch keine Farben',
    searchPh:'Suche: Name, Tag, Kategorie', searchOutfitsPh:'Suche nach Outfit-Namen', noColorSel:'Keine Farbe gewählt',
    outfit:'Meine Outfits', outfitTitle:'Outfit', clearOutfit:'Outfit leeren', outfitName:'Name des Outfits', saveOutfit:'Outfit speichern', savedEmpty:'Gespeicherte Outfits erscheinen hier.', noOutfitsFilter:'Keine Outfits mit passenden Teilen', outfitSaved:'Outfit unter „Meine Outfits“ gespeichert', outfitDefault:n=>`Outfit ${n}`, deleteOutfit:'Löschen', confirmDeleteOutfit:'Dieses Outfit löschen?', yes:'Ja', no:'Nein', addOutfit:'Outfit hinzufügen', newOutfit:'Neues Outfit', editOutfit:'Outfit bearbeiten', editOutfitBtn:'Bearbeiten', saveChanges:'Änderungen speichern', outfitUpdated:'Outfit aktualisiert', discardChanges:'Ohne Speichern schließen?', addItemsShort:'hinzufügen', pickTitle:'Teile hinzufügen', pickSearchPh:'Suche nach Name, Kategorie, Tag', pickEmpty:'Nichts gefunden', pickNone:'Zuerst Teile zum Schrank hinzufügen', pickDone:'Fertig', inOutfitCount:n=>`Im Outfit: ${n}`, pickScope:'Outfit-Bereich', seasons:'Saison', outfitWornMark:'Outfit als getragen markieren', outfitWornUnmark:'Markierung „getragen“ entfernen', outfitWornAdded:'Outfit als getragen markiert', outfitWornRemoved:'Outfit als nicht getragen markiert', selectOutfits:'Outfits auswählen', selectAll:'Alle auswählen', deselectAll:'Auswahl aufheben', deleteSelected:n=>n ? `Löschen (${n})` : 'Löschen', confirmDeleteOutfits:n=>`${n} Outfits löschen?`, outfitsDeleted:n=>`Outfits gelöscht: ${n}`, filters:'Filter', addToOutfitBtn:'Zum Outfit hinzufügen', clearAndSave:'Leeren und Outfit speichern', wornMark:'Als getragen markieren', wornUnmark:'Markierung „getragen“ entfernen', wearLabel:'Getragen', wornOnly:'Getragen', unwornOnly:'Nicht getragen', clearShort:'Leeren', slotShoesSocks:'Schuhe & Socken',
    slotOuter:'Oberbekleidung', slotTop:'Oberteil', slotBottom:'Unterteil', slotSocks:'Socken', slotShoes:'Schuhe', slotAcc:'Accessoires', slotEmpty:'leer',
    addedToOutfit:'Dem Outfit hinzugefügt', fav:'Zu Favoriten', unfav:'Aus Favoriten entfernen', removeFromOutfit:'Aus dem Outfit entfernen',
    shown:(n,t)=>`Angezeigt: ${n} von ${t}`,
    empty:'Noch leer. Tippen Sie auf „Artikel hinzufügen“.', noFav:'Noch keine Favoriten.', noMatch:'Nichts gefunden. Setzen Sie die Filter zurück.',
    editTitle:'Artikel bearbeiten', newTitle:'Neuer Artikel', name:'Name', category:'Kategorie',
    catNone:'Nichts gefunden', catOpen:'Liste öffnen', catSearchPh:'Tippen Sie, z. B. „Bluse“', chooseCat:'— auswählen —', colorLabel:'Farbe', noColor:'— nicht angegeben —', tags:'Tags', tagsPh:'Tag eingeben und Enter drücken',
    delete:'Löschen', cancel:'Abbrechen', save:'Speichern', original:'Original', cutout:'Ohne Hintergrund', replacePhoto:'Foto ersetzen', driveIn:'Mit Google anmelden', driveOut:'Von Google abmelden', driveSyncing:'Synchronisiere mit Google Drive…', driveSynced:'Artikel mit Google Drive synchronisiert', driveNoId:'Google-Client-ID fehlt', driveNoLib:'Google-Anmeldebibliothek wurde nicht geladen', driveNeedSignIn:'Bitte erneut bei Google anmelden', welcomeTitle:'Artikel sichern', welcomeText:'Artikel werden vorerst nur auf diesem Telefon gespeichert. Melden Sie sich mit Google an, damit sie in Ihrem Drive gesichert werden und nicht verloren gehen.', welcomeIn:'Mit Google anmelden', welcomeLater:'Später',
    processing:'Foto wird vorbereitet…', suggested:(n,p)=>`Vorschlag: ${n} (${p}%). Sie können es ändern.`,
    manual:'Bitte wählen Sie eine Kategorie.', saved:'Gespeichert', deleted:'Artikel gelöscht',
    confirmDelete:'Diesen Artikel löschen?', dbError:'Speicher konnte nicht geöffnet werden', openCard:n=>`Öffnen: ${n}`,
    untitled:'Ohne Titel', themeDark:'Dunkles Design', themeLight:'Helles Design',
    privacy:'Datenschutz', imprint:'Impressum', driveInDone:'Sie sind bei Google angemeldet', driveOutDone:'Sie wurden von Google abgemeldet', photoNone:'Kein Foto ausgewählt', photoGot:'Foto erhalten, wird verarbeitet', addError:'Fehler beim Hinzufügen: ', searchAria:'Suche', categories:'Kategorien', subcategories:'Unterkategorien', close:'Schließen', tagsAria:'Schlagwörter', langLabel:'Sprache',
  },
};

let lang = (() => { try { return localStorage.getItem('wardrobe-lang') || 'ru'; } catch { return 'ru'; } })();
const T = k => I18N[lang][k] ?? I18N.ru[k] ?? k;

const SEASONS = [
  { id:'зима', name:{ru:'зима',en:'winter',de:'Winter'} },
  { id:'весна', name:{ru:'весна',en:'spring',de:'Frühling'} },
  { id:'лето', name:{ru:'лето',en:'summer',de:'Sommer'} },
  { id:'осень', name:{ru:'осень',en:'autumn',de:'Herbst'} },
];
const seasonLabel = s => SEASONS.find(x => x.id === s)?.name[lang] ?? s;
const SEASON_SVG = {
  'зима': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 2v20M3.3 7l17.4 10M3.3 17l17.4-10"/></svg>',
  'весна': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22v-10"/><path d="M12 12c0-4 2.5-6.5 7-6.5 0 4.5-2.5 6.5-7 6.5z"/><path d="M12 15c0-3-2-5-5.5-5 0 3 2 5 5.5 5z"/></svg>',
  'лето': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  'осень': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19C5 10 10 5 20 4c0 10-5 15-15 15z"/><path d="M5 19l8-8"/></svg>',
};
const iconNode = svg => { const t = document.createElement('template'); t.innerHTML = svg.trim(); return t.content.firstChild; };

const CATEGORIES = [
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
const LEAVES = CATEGORIES.flatMap(t => t.children ? t.children : [t]);
const cname = c => c.name[lang] ?? c.name.ru;
const leafOf = id => LEAVES.find(l => l.id === id);
const groupOf = id => CATEGORIES.find(t => t.id === id || t.children?.some(c => c.id === id));
const leafPath = id => {
  const top = groupOf(id);
  const leaf = leafOf(id);
  if (!top || !leaf) return '';
  return top.id === id ? cname(top) : `${cname(top)} / ${cname(leaf)}`;
};

const COLORS = [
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
const colorName = id => COLORS.find(c => c.id === id)?.name[lang] ?? '';
const colorHex = id => COLORS.find(c => c.id === id)?.hex ?? 'transparent';

const SLOTS = ['outer', 'top', 'bottom', 'socks', 'shoes', 'acc'];
const SLOT_BY_LEAF = {
  blazers:'top', sweaters:'top', tshirts:'top', blouses:'top', shirts:'top', tops:'top', dresses:'top', jumpsuits:'top', sport_top:'top',
  pants:'bottom', skirts:'bottom', jeans:'bottom', shorts:'bottom', sport_bottom:'bottom',
  tights:'socks', stockings:'socks', socks:'socks',
  sport_shoes:'shoes',
};
function slotOf(it) {
  if (SLOT_BY_LEAF[it.catId]) return SLOT_BY_LEAF[it.catId];
  const g = groupOf(it.catId)?.id;
  if (g === 'outer') return 'outer';
  if (g === 'shoes') return 'shoes';
  return 'acc';
}
let outfit = { outer:[], top:[], bottom:[], socks:[], shoes:[], acc:[] };
let outfitOn = true;
let showSaved = false;
let editingId = null;   // id of the saved outfit being edited (null = new)
let editorPop = false;  // editor shown as a modal popup over the saved list
let pickGroup = 'all';  // active section filter in the item picker
let pickQ = '';
let outfitSeasons = [];      // season tags of the outfit being edited
let outfitSelect = false;    // multi-select mode in "My outfits"
const selOutfits = new Set();
const OUTFIT_KEY = 'wardrobe-outfits';
let savedOutfits = (() => { try { return JSON.parse(localStorage.getItem(OUTFIT_KEY)) || []; } catch { return []; } })();
function saveOutfits() {
  try { localStorage.setItem(OUTFIT_KEY, JSON.stringify(savedOutfits)); } catch {}
  Drive.pushOutfits(savedOutfits);
}
const X_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const inOutfit = id => SLOTS.some(s => outfit[s].includes(id));
const PLUS_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5V19M5 12H19"/></svg>';
const CHECKBOX_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/></svg>';
const CHECKBOX_ON_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M8 12.4l2.8 2.8L16.4 9"/></svg>';
const TRASH_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>';
const WORN_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const PENCIL_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>';

const DB = (() => {
  let p = null;
  const open = () => p ??= new Promise((res, rej) => {
    const r = indexedDB.open('wardrobe', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('items', { keyPath:'id' });
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
  const run = async (mode, fn) => {
    const db = await open();
    return new Promise((res, rej) => {
      const tx = db.transaction('items', mode);
      const req = fn(tx.objectStore('items'));
      tx.oncomplete = () => res(req?.result);
      tx.onerror = tx.onabort = () => rej(tx.error);
    });
  };
  return {
    all: () => run('readonly', s => s.getAll()),
    putLocal: item => run('readwrite', s => s.put(item)),
    put: async item => { await run('readwrite', s => s.put(item)); Drive.push(item); },
    delLocal: id => run('readwrite', s => s.delete(id)),
    del: async id => { await run('readwrite', s => s.delete(id)); Drive.remove(id); },
  };
})();

const BG_LIB = 'https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.5.5/dist/index.mjs';
const TF_LIB = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.1.0';
let bgFn = null, clf = null;

const MAX_SIDE = 800;
async function shrinkBlob(blob) {
  try {
    const bmp = await createImageBitmap(blob);
    const k = Math.min(1, MAX_SIDE / Math.max(bmp.width, bmp.height));
    const w = Math.max(1, Math.round(bmp.width * k));
    const h = Math.max(1, Math.round(bmp.height * k));
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    c.getContext('2d').drawImage(bmp, 0, 0, w, h);
    bmp.close?.();
    let out = await new Promise(r => c.toBlob(r, 'image/webp', 0.85));
    if (!out || out.type !== 'image/webp') out = await new Promise(r => c.toBlob(r, 'image/png'));
    return out || blob;
  } catch (e) {
    console.warn('Не удалось уменьшить фото, сохраняю как есть', e);
    return blob;
  }
}

async function trimBlob(blob) {
  try {
    const small = await shrinkBlob(blob);
    const bmp = await createImageBitmap(small);
    const W = bmp.width, H = bmp.height;
    const src = document.createElement('canvas');
    src.width = W; src.height = H;
    const sctx = src.getContext('2d', { willReadFrequently: true });
    sctx.drawImage(bmp, 0, 0);
    bmp.close?.();
    const d = sctx.getImageData(0, 0, W, H).data;
    let minX = W, minY = H, maxX = -1, maxY = -1;
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        if (d[(y * W + x) * 4 + 3] > 10) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
    if (maxX < 0) return small;
    const pad = Math.round(Math.max(maxX - minX, maxY - minY) * 0.03);
    const x0 = Math.max(0, minX - pad), y0 = Math.max(0, minY - pad);
    const x1 = Math.min(W - 1, maxX + pad), y1 = Math.min(H - 1, maxY + pad);
    const w = x1 - x0 + 1, h = y1 - y0 + 1;
    if (w >= W * 0.98 && h >= H * 0.98) return small;
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    c.getContext('2d').drawImage(src, x0, y0, w, h, 0, 0, w, h);
    let out = await new Promise(r => c.toBlob(r, 'image/webp', 0.85));
    if (!out || out.type !== 'image/webp') out = await new Promise(r => c.toBlob(r, 'image/png'));
    return out || small;
  } catch (e) {
    console.warn('Не удалось обрезать фон, сохраняю как есть', e);
    return shrinkBlob(blob);
  }
}

async function removeBg(file) {
  try {
    bgFn ??= (await import(BG_LIB)).removeBackground;
    return await trimBlob(await bgFn(file));
  } catch (e) {
    console.warn('Удаление фона недоступно, сохраняю фото как есть', e);
    return shrinkBlob(file);
  }
}

function loadImg(src) {
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => res(img);
    img.onerror = rej;
    img.src = src;
  });
}

async function dominantColor(blob) {
  try {
    const url = URL.createObjectURL(blob);
    const img = await loadImg(url);
    URL.revokeObjectURL(url);
    const c = document.createElement('canvas');
    c.width = c.height = 48;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, 48, 48);
    const px = ctx.getImageData(0, 0, 48, 48).data;
    let r = 0, g = 0, b = 0, n = 0;
    for (let i = 0; i < px.length; i += 4) {
      if (px[i + 3] > 200) { r += px[i]; g += px[i + 1]; b += px[i + 2]; n++; }
    }
    if (!n) return '';
    const rgb = [r / n, g / n, b / n];
    let best = '', bestD = Infinity;
    for (const col of COLORS.filter(c => c.id !== 'multi')) {
      const v = [1, 3, 5].map(i => parseInt(col.hex.slice(i, i + 2), 16));
      const d = (rgb[0] - v[0]) ** 2 + (rgb[1] - v[1]) ** 2 + (rgb[2] - v[2]) ** 2;
      if (d < bestD) { bestD = d; best = col.id; }
    }
    return best;
  } catch { return ''; }
}

async function suggestCategory(blob) {
  try {
    clf ??= (async () => {
      const { pipeline, env } = await import(TF_LIB);
      env.allowLocalModels = false;
      return pipeline('zero-shot-image-classification', 'Xenova/clip-vit-base-patch32');
    })();
    const model = await clf;
    const url = URL.createObjectURL(blob);
    try {
      const labels = LEAVES.map(l => `a photo of ${l.hint}`);
      const out = await model(url, labels);
      const best = [...out].sort((a, b) => b.score - a.score)[0];
      const leaf = LEAVES.find(l => `a photo of ${l.hint}` === best.label);
      return { id: leaf?.id, score: best.score };
    } finally { URL.revokeObjectURL(url); }
  } catch { return null; }
}

const $ = id => document.getElementById(id);
const filters = { q: '', cat: null, subs: [], colors: [], tags: [], fav: false, worn: 'all' };
let items = [];
let current = null;
let titleKey = 'newTitle';
const urls = new Map();

const urlFor = it => {
  if (!urls.has(it.id)) urls.set(it.id, URL.createObjectURL(it.blob));
  return urls.get(it.id);
};
const dropUrl = id => { if (urls.has(id)) { URL.revokeObjectURL(urls.get(id)); urls.delete(id); } };
const itemById = id => items.find(x => x.id === id);

const CHECK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
function toast(msg, type = 'ok') {
  document.querySelectorAll('.toast:not(.toast-error)').forEach(t => t.remove());
  const el = document.createElement('div');
  el.className = 'toast' + (type === 'error' ? ' toast-error' : ' toast-ok');
  el.setAttribute('role', 'status');
  if (type !== 'error') el.insertAdjacentHTML('beforeend', CHECK_SVG);
  const span = document.createElement('span');
  span.textContent = msg;
  el.append(span);
  document.body.append(el);
  setTimeout(() => el.remove(), 2600);
}

function applyStaticTexts() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = T(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = T(el.dataset.i18nPh); });
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  $('dlgTitle').textContent = T(titleKey);
  document.title = T('appName');
  $('btnCancel').setAttribute('aria-label', T('cancel'));
  document.querySelectorAll('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', T(el.dataset.i18nAria)));
  document.querySelectorAll('[data-i18n-title]').forEach(el => { el.title = T(el.dataset.i18nTitle); });
}

function setLang(l) {
  lang = l;
  try { localStorage.setItem('wardrobe-lang', l); } catch {}
  applyStaticTexts();
  fillSelects();
  buildFilters();
  renderOutfit();
  render();
}

let dark = true;
try { const saved = localStorage.getItem('wardrobe-theme'); if (saved) dark = saved === 'dark'; } catch {}
function applyTheme() {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  $('iconMoon').hidden = dark;
  $('iconSun').hidden = !dark;
  const label = T(dark ? 'themeLight' : 'themeDark');
  $('btnTheme').setAttribute('aria-label', label);
  $('btnTheme').title = label;
}

function tab(label, active, onClick, cls = 'tab') {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = `${cls} ${active ? 'active' : ''}`.trim();
  b.textContent = label;
  b.setAttribute('aria-pressed', String(active));
  b.onclick = onClick;
  return b;
}

function buildTabs() {
  const tabs = $('tabs');
  tabs.innerHTML = '';
  tabs.append(tab(T('all'), !filters.cat && !filters.fav, () => setFilter({ cat: null, subs: [], fav: false })));
  const current = groupOf(filters.cat);
  for (const top of CATEGORIES) {
    tabs.append(tab(cname(top), current?.id === top.id, () => setFilter({ cat: top.id, subs: [], fav: false })));
  }

  const sub = $('subtabs');
  sub.innerHTML = '';
  if (current?.children) {
    sub.hidden = false;
    sub.append(tab(T('all'), !filters.subs.length, () => setFilter({ subs: [] }), 'chip'));
    for (const c of current.children) {
      const on = filters.subs.includes(c.id);
      sub.append(tab(cname(c), on, () => setFilter({ subs: on ? filters.subs.filter(x => x !== c.id) : [...filters.subs, c.id] }), 'chip'));
    }
  } else {
    sub.hidden = true;
  }
}

const matchCat = (it, cat) => !cat || it.catId === cat || groupOf(it.catId)?.id === cat;
const scopeItems = () => items.filter(it => matchCat(it, filters.cat));

function buildFilterBar() {
  const scope = showSaved ? items : scopeItems();

  const colorsBox = $('fColors');
  colorsBox.innerHTML = '';
  for (const c of COLORS) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'swatch';
    b.style.background = c.hex;
    b.title = c.name[lang];
    b.setAttribute('aria-label', c.name[lang]);
    b.setAttribute('aria-pressed', String(filters.colors.includes(c.id)));
    b.onclick = () => setFilter({ colors: filters.colors.includes(c.id) ? filters.colors.filter(x => x !== c.id) : [...filters.colors, c.id] });
    colorsBox.append(b);
  }

  const tagsBox = $('fTags');
  tagsBox.innerHTML = '';
  const tagSet = new Set(SEASONS.map(s => s.id));
  if (showSaved) for (const o of savedOutfits) for (const t of (o.tags || [])) tagSet.add(t);
  else for (const it of scope) for (const t of it.tags) tagSet.add(t);
  for (const t of tagSet) {
    const active = filters.tags.includes(t);
    const label = SEASONS.some(s => s.id === t) ? seasonLabel(t) : t;
    const chip = tab(label, active, () => {
      const tags = active ? filters.tags.filter(x => x !== t) : [...filters.tags, t];
      setFilter({ tags });
    }, 'chip');
    if (SEASON_SVG[t]) chip.prepend(iconNode(SEASON_SVG[t]));
    tagsBox.append(chip);
  }

  const wornBox = $('fWorn');
  wornBox.innerHTML = '';
  for (const m of ['all', 'worn', 'unworn']) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = m === 'all' ? T('all') : T(m === 'worn' ? 'wornOnly' : 'unwornOnly');
    b.setAttribute('aria-pressed', String(filters.worn === m));
    b.onclick = () => setFilter({ worn: m });
    wornBox.append(b);
  }

  const hasFilters = filters.colors.length > 0 || filters.tags.length > 0 || filters.worn !== 'all';
  $('btnClearFilters').hidden = !hasFilters;
}

function setFilter(patch) {
  Object.assign(filters, patch);
  if ('cat' in patch || 'fav' in patch) {
    showSaved = false;
    outfitOn = true;
  }
  syncOutfitPanel();
  buildFilters();
  render();
}

function buildFilters() {
  buildTabs();
  buildFilterBar();
}

function passes(it, { cat = true, fav = true } = {}) {
  const q = filters.q.trim().toLowerCase();
  return (!cat || matchCat(it, filters.cat))
    && (!cat || !filters.subs.length || filters.subs.includes(it.catId))
    && (!filters.colors.length || filters.colors.includes(it.color))
    && (!filters.tags.length || filters.tags.some(t => it.tags.includes(t)))
    && (!fav || !filters.fav || it.fav)
    && (filters.worn === 'all' || (filters.worn === 'worn') === !!it.worn)
    && (!q || [it.name, leafPath(it.catId), colorName(it.color), ...it.tags].join(' ').toLowerCase().includes(q));
}

function isFiltered() {
  return !!filters.q.trim() || filters.colors.length > 0 || filters.tags.length > 0 || filters.worn !== 'all';
}

function outfitMatches(o) {
  const q = filters.q.trim().toLowerCase();
  const nameOk = !q || (o.name || '').toLowerCase().includes(q);
  const itemOk = !!q && !nameOk && SLOTS.some(s => (o.slots[s] || []).some(id => {
    const it = itemById(id);
    return it && passes(it, { cat: false, fav: false });
  }));
  const colorOk = !filters.colors.length || SLOTS.some(s => (o.slots[s] || []).some(id => filters.colors.includes(itemById(id)?.color)));
  const tagOk = !filters.tags.length || filters.tags.some(t => (o.tags || []).includes(t));
  const wornOk = filters.worn === 'all' || (filters.worn === 'worn') === !!o.worn;
  return (nameOk || itemOk) && colorOk && tagOk && wornOk;
}

function visible() {
  return items.filter(it => passes(it)).sort((a, b) => b.createdAt - a.createdAt);
}

async function toggleWorn(it) {
  it.worn = !it.worn;
  await DB.put(it);
  render();
  toast(T(it.worn ? 'wornAdded' : 'wornRemoved'));
}

async function toggleFav(it) {
  it.fav = !it.fav;
  await DB.put(it);
  render();
  toast(T(it.fav ? 'favAdded' : 'favRemoved'));
}

function syncToolbar() {
  const favOn = !showSaved && !!filters.fav;
  const outOn = showSaved;
  $('btnFav').setAttribute('aria-pressed', String(favOn));
  $('btnOutfit').setAttribute('aria-pressed', String(outOn));
  $('favCount').textContent = items.filter(it => it.fav).length;
  $('outfitsCount').textContent = savedOutfits.length;
  $('viewTitle').hidden = !favOn;
  $('viewTitle').textContent = T('favorites');
}

function render() {
  syncToolbar();
  $('search').placeholder = T(showSaved ? 'searchOutfitsPh' : 'searchPh');
  document.body.classList.toggle('saved-view', showSaved);
  document.body.classList.toggle('fav-view', !showSaved && filters.fav);
  $('grid').hidden = showSaved;
  $('saved').hidden = !showSaved;
  if (showSaved) {
    $('empty').hidden = true;
    renderSaved();
    return;
  }
  const grid = $('grid');
  const list = visible();
  grid.innerHTML = '';

  const emptyBox = $('empty');
  emptyBox.hidden = list.length > 0;
  if (list.length === 0) {
    emptyBox.querySelector('p').textContent = items.length === 0
      ? T('empty')
      : (filters.fav ? T('noFav') : T('noMatch'));
  }
  $('count').textContent = T('shown')(list.length, items.length);

  for (const it of list) {
    const name = it.name || T('untitled');
    const card = document.createElement('article');
    card.className = 'card' + (inOutfit(it.id) ? ' in-outfit' : '');
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', T('openCard')(name));

    const pic = document.createElement('div');
    pic.className = 'pic';
    const img = document.createElement('img');
    img.alt = name;
    img.loading = 'lazy';
    img.src = urlFor(it);
    pic.append(img);

    const fav = document.createElement('button');
    fav.type = 'button';
    fav.className = 'fav';
    fav.setAttribute('aria-pressed', String(!!it.fav));
    fav.setAttribute('aria-label', T(it.fav ? 'unfav' : 'fav'));
    fav.title = T(it.fav ? 'unfav' : 'fav');
    fav.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
    fav.onclick = e => { e.stopPropagation(); toggleFav(it); };

    const wornBtn = document.createElement('button');
    wornBtn.type = 'button';
    wornBtn.className = 'worn';
    wornBtn.setAttribute('aria-pressed', String(!!it.worn));
    wornBtn.setAttribute('aria-label', T(it.worn ? 'wornUnmark' : 'wornMark'));
    wornBtn.title = T(it.worn ? 'wornUnmark' : 'wornMark');
    wornBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    wornBtn.onclick = e => { e.stopPropagation(); toggleWorn(it); };

    const inBoard = inOutfit(it.id);
    const lookBtn = document.createElement('button');
    lookBtn.type = 'button';
    lookBtn.className = 'look';
    lookBtn.setAttribute('aria-pressed', String(inBoard));
    lookBtn.setAttribute('aria-label', T(inBoard ? 'removeFromOutfit' : 'addToOutfitBtn'));
    lookBtn.title = T(inBoard ? 'removeFromOutfit' : 'addToOutfitBtn');
    lookBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3 L3 6 L5 10 L7 9 V20 H17 V9 L19 10 L21 6 L16 3 C15.5 4.5 14 5.5 12 5.5 C10 5.5 8.5 4.5 8 3 Z"/></svg>';
    lookBtn.onclick = e => { e.stopPropagation(); toggleOutfitItem(it); };

    const info = document.createElement('div');
    info.className = 'info';
    const title = document.createElement('strong');
    title.textContent = name;
    const meta = document.createElement('span');
    meta.className = 'small muted';
    meta.textContent = leafPath(it.catId);
    info.append(title, meta);
    const row = document.createElement('div');
    row.className = 'tags';
    if (it.color) {
      const dot = document.createElement('span');
      dot.className = 'cdot';
      dot.style.background = colorHex(it.color);
      dot.title = colorName(it.color);
      dot.setAttribute('aria-label', colorName(it.color));
      row.append(dot);
    }
    const ordered = [...it.tags.filter(t => SEASONS.some(x => x.id === t)), ...it.tags.filter(t => !SEASONS.some(x => x.id === t))];
    for (const tg of ordered) {
      const s = document.createElement('span');
      s.className = 'tag';
      if (SEASONS.some(x => x.id === tg)) { s.title = seasonLabel(tg); s.setAttribute('aria-label', seasonLabel(tg)); s.append(iconNode(SEASON_SVG[tg])); }
      else s.textContent = tg;
      row.append(s);
    }
    if (row.childElementCount) info.append(row);

    const actions = document.createElement('div');
    actions.className = 'card-actions';
    actions.append(fav, lookBtn, wornBtn);
    card.append(actions, pic, info);
    card.onclick = () => openEditor(it);
    card.onkeydown = e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.click(); }
    };
    grid.append(card);
  }
}

function syncOutfitPanel() {
  $('outfit').hidden = !(outfitOn || editorPop);
  $('outfit').classList.toggle('pop', editorPop);
  $('layout').classList.toggle('outfit-on', outfitOn && !editorPop);
}
function showSavedView(on) {
  showSaved = on;
  if (!on) { outfitSelect = false; selOutfits.clear(); }
  if (on) filters.fav = false;
  outfitOn = !on;
  syncOutfitPanel();
  buildFilters();
  render();
}

function closeOutfitPop() {
  $('outfit').classList.remove('open');
  $('outfitToggle').setAttribute('aria-expanded', 'false');
  document.documentElement.classList.remove('pop-lock');
}

function ask(msg) {
  return new Promise(res => {
    const d = $('confirmDlg');
    $('confirmText').textContent = msg;
    let answered = false;
    const done = v => { if (answered) return; answered = true; d.close(); res(v); };
    $('btnConfirmYes').onclick = () => done(true);
    $('btnConfirmNo').onclick = () => done(false);
    d.onclose = () => done(false);
    d.showModal();
  });
}

function toggleOutfitWorn(o) {
  o.worn = !o.worn;
  o.updatedAt = Date.now();
  saveOutfits();
  renderSaved();
  toast(T(o.worn ? 'outfitWornAdded' : 'outfitWornRemoved'), 'ok');
}

function toggleSelOutfit(id) {
  if (selOutfits.has(id)) selOutfits.delete(id); else selOutfits.add(id);
  renderSaved();
}

function renderSelBar(shown) {
  const list = shown || savedOutfits.filter(outfitMatches);
  $('outfitSelBar').hidden = !outfitSelect;
  $('btnNewOutfit').hidden = outfitSelect;
  $('btnSelectOutfits').hidden = !savedOutfits.length;
  $('btnSelectOutfits').setAttribute('aria-pressed', String(outfitSelect));
  const all = list.length > 0 && list.every(o => selOutfits.has(o.id));
  const allLabel = T(all ? 'deselectAll' : 'selectAll');
  const allBtn = $('btnSelAll');
  allBtn.disabled = !list.length;
  allBtn.innerHTML = (all ? CHECKBOX_ON_SVG : CHECKBOX_SVG) + `<span>${allLabel}</span>`;
  allBtn.setAttribute('aria-label', allLabel);
  allBtn.setAttribute('aria-pressed', String(all));
  const delLabel = T('deleteSelected')(selOutfits.size);
  const del = $('btnSelDelete');
  del.disabled = selOutfits.size === 0;
  del.innerHTML = TRASH_SVG + `<span>${delLabel}</span>`;
  del.setAttribute('aria-label', delLabel);
}

function outfitMetaNode(o) {
  const meta = document.createElement('div');
  meta.className = 'saved-meta';
  for (const t of (o.tags || [])) {
    if (!SEASON_SVG[t]) continue;
    const sp = document.createElement('span');
    sp.className = 'tag';
    sp.title = seasonLabel(t);
    sp.setAttribute('aria-label', seasonLabel(t));
    sp.append(iconNode(SEASON_SVG[t]));
    meta.append(sp);
  }
  return meta;
}

function renderSaved() {
  const box = $('savedList');
  box.innerHTML = '';
  const shown = savedOutfits.filter(outfitMatches);
  if (!shown.length) {
    const p = document.createElement('p');
    p.className = 'empty';
    p.textContent = savedOutfits.length ? T('noOutfitsFilter') : T('savedEmpty');
    box.append(p);
    renderSelBar(shown);
    return;
  }
  for (const o of shown) {
    const picked = selOutfits.has(o.id);
    const card = document.createElement('article');
    card.className = 'saved-card' + (outfitSelect ? ' selectable' : '') + (outfitSelect && picked ? ' selected' : '');
    const head = document.createElement('div');
    head.className = 'saved-head';
    if (outfitSelect) {
      const chk = document.createElement('span');
      chk.className = 'sel-check';
      chk.setAttribute('aria-hidden', 'true');
      chk.innerHTML = CHECK_SVG;
      head.append(chk);
      card.setAttribute('role', 'checkbox');
      card.setAttribute('aria-checked', String(picked));
      card.tabIndex = 0;
      card.onclick = () => toggleSelOutfit(o.id);
      card.onkeydown = e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleSelOutfit(o.id); }
      };
    }
    const h = document.createElement('h3');
    h.textContent = o.name;
    head.append(h);
    if (!outfitSelect) {
      const acts = document.createElement('div');
      acts.className = 'saved-actions';
      const worn = document.createElement('button');
      worn.type = 'button';
      worn.className = 'saved-worn';
      worn.setAttribute('aria-pressed', String(!!o.worn));
      worn.title = T(o.worn ? 'outfitWornUnmark' : 'outfitWornMark');
      worn.setAttribute('aria-label', `${o.name}. ${T(o.worn ? 'outfitWornUnmark' : 'outfitWornMark')}`);
      worn.innerHTML = WORN_SVG;
      worn.onclick = () => toggleOutfitWorn(o);
      const edit = document.createElement('button');
      edit.type = 'button';
      edit.className = 'saved-edit';
      edit.title = T('editOutfitBtn');
      edit.setAttribute('aria-label', `${o.name}. ${T('editOutfitBtn')}`);
      edit.innerHTML = PENCIL_SVG;
      edit.onclick = () => startEditOutfit(o);
      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'danger del-btn';
      del.title = T('deleteOutfit');
      del.setAttribute('aria-label', T('deleteOutfit'));
      del.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>';
      del.onclick = async () => {
        if (!(await ask(T('confirmDeleteOutfit')))) return;
        savedOutfits = savedOutfits.filter(x => x !== o);
        saveOutfits();
        if (editingId === o.id) { editingId = null; for (const sc of SLOTS) outfit[sc] = []; }
        closeEditorPop(true);
        buildFilters();
        render();
        toast(T('outfitDeleted'), 'ok');
      };
      acts.append(worn, edit, del);
      head.append(acts);
    }
    card.append(head);
    const meta = outfitMetaNode(o);
    if (meta.childElementCount) card.append(meta);
    const row = document.createElement('div');
    row.className = 'thumbs';
    for (const s of SLOTS) for (const id of (o.slots[s] || [])) {
      const it = itemById(id);
      if (!it) continue;
      const pic = document.createElement('div');
      pic.className = 'thumb-pic';
      const img = document.createElement('img');
      img.alt = it.name;
      img.src = urlFor(it);
      pic.append(img);
      row.append(pic);
    }
    if (row.childElementCount) card.append(row);
    box.append(card);
  }
  renderSelBar(shown);
}

function toggleOutfitItem(it, quiet) {
  const s = slotOf(it);
  if (outfit[s].includes(it.id)) {
    outfit[s] = outfit[s].filter(x => x !== it.id);
    if (!quiet) toast(T('removedFromOutfit'));
  } else {
    outfit[s] = [...outfit[s], it.id];
    if (!quiet) toast(T('addedToOutfit'));
  }
  renderOutfit();
  render();
}

const BOARD_GROUPS = [
  { id: 'top', label: 'slotTop', slots: ['top'] },
  { id: 'bottom', label: 'slotBottom', slots: ['bottom'] },
  { id: 'shoes_socks', label: 'slotShoesSocks', slots: ['shoes', 'socks'] },
  { id: 'outer', label: 'slotOuter', slots: ['outer'] },
  { id: 'acc', label: 'slotAcc', slots: ['acc'] },
];

function renderOutfitMeta() {
  const box = $('outfitSeasons');
  box.innerHTML = '';
  for (const s of SEASONS) {
    const on = outfitSeasons.includes(s.id);
    const b = tab(seasonLabel(s.id), on, () => {
      outfitSeasons = on ? outfitSeasons.filter(x => x !== s.id) : [...outfitSeasons, s.id];
      renderOutfitMeta();
    }, 'chip');
    b.prepend(iconNode(SEASON_SVG[s.id]));
    box.append(b);
  }
}

function renderOutfit() {
  for (const s of SLOTS) outfit[s] = outfit[s].filter(id => itemById(id));

  const box = $('slots');
  box.innerHTML = '';
  for (const g of BOARD_GROUPS) {
    const row = document.createElement('div');
    row.className = 'board-row';
    const lbl = document.createElement('span');
    lbl.className = 'lbl';
    lbl.textContent = T(g.label);
    const thumbs = document.createElement('div');
    thumbs.className = 'thumbs';
    const ids = g.slots.flatMap(s => outfit[s].map(id => ({ s, id })));
    for (const { s, id } of ids) {
      const it = itemById(id);
      const wrap = document.createElement('div');
      wrap.className = 'thumb-wrap';
      const pic = document.createElement('div');
      pic.className = 'thumb-pic';
      const img = document.createElement('img');
      img.alt = it.name;
      img.src = urlFor(it);
      pic.append(img);
      const x = document.createElement('button');
      x.type = 'button';
      x.className = 'thumb-x';
      x.title = T('removeFromOutfit');
      x.setAttribute('aria-label', `${it.name}. ${T('removeFromOutfit')}`);
      x.innerHTML = X_SVG;
      x.onclick = () => {
        outfit[s] = outfit[s].filter(v => v !== id);
        renderOutfit();
        render();
      };
      wrap.append(pic, x);
      thumbs.append(wrap);
    }
    const add = document.createElement('button');
    add.type = 'button';
    add.className = ids.length ? 'thumb-add' : 'slot-add';
    add.innerHTML = PLUS_SVG + (ids.length ? '' : `<span>${T('addItemsShort')}</span>`);
    add.title = T('pickTitle');
    add.setAttribute('aria-label', `${T('addItemsShort')}: ${T(g.label)}`);
    add.onclick = () => openPicker(g.id);
    thumbs.append(add);
    row.append(lbl, thumbs);
    box.append(row);
  }
  const any = SLOTS.some(s => outfit[s].length);
  $('btnSaveOutfit').disabled = !any;
  $('btnClearOutfit').disabled = !any;
  $('outfitCount').textContent = '· ' + SLOTS.reduce((n, s) => n + outfit[s].length, 0);
  renderOutfitMeta();
  syncEditorChrome();
}

/* ---------- item picker ---------- */
function pickMatches(it) {
  if (pickGroup !== 'all') {
    const g = BOARD_GROUPS.find(x => x.id === pickGroup);
    if (!g || !g.slots.includes(slotOf(it))) return false;
  }
  const q = pickQ.trim().toLowerCase();
  if (!q) return true;
  return [it.name, leafPath(it.catId), colorName(it.color), ...it.tags].join(' ').toLowerCase().includes(q);
}

function buildPickGroups() {
  const box = $('pickGroups');
  box.innerHTML = '';
  box.append(tab(T('all'), pickGroup === 'all', () => { pickGroup = 'all'; buildPickGroups(); renderPicker(); }, 'chip'));
  for (const g of BOARD_GROUPS) {
    box.append(tab(T(g.label), pickGroup === g.id, () => { pickGroup = g.id; buildPickGroups(); renderPicker(); }, 'chip'));
  }
}

function updatePickCount() {
  $('pickCount').textContent = T('inOutfitCount')(SLOTS.reduce((n, s) => n + outfit[s].length, 0));
}

function renderPicker() {
  const grid = $('pickGrid');
  grid.innerHTML = '';
  const list = items.filter(pickMatches).sort((a, b) => b.createdAt - a.createdAt);
  for (const it of list) {
    const name = it.name || T('untitled');
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'pick-tile';
    const pic = document.createElement('span');
    pic.className = 'pick-pic';
    const img = document.createElement('img');
    img.src = urlFor(it);
    img.alt = '';
    img.loading = 'lazy';
    pic.append(img);
    const nm = document.createElement('span');
    nm.className = 'pick-name';
    nm.textContent = name;
    const meta = document.createElement('span');
    meta.className = 'pick-meta';
    meta.textContent = leafPath(it.catId);
    const chk = document.createElement('span');
    chk.className = 'pick-check';
    chk.innerHTML = CHECK_SVG;
    const paint = () => {
      const on = inOutfit(it.id);
      tile.setAttribute('aria-pressed', String(on));
      tile.setAttribute('aria-label', `${name}. ${T(on ? 'removeFromOutfit' : 'addToOutfitBtn')}`);
    };
    paint();
    tile.onclick = () => { toggleOutfitItem(it, true); paint(); updatePickCount(); };
    tile.append(chk, pic, nm, meta);
    grid.append(tile);
  }
  const empty = $('pickEmpty');
  empty.hidden = list.length > 0;
  empty.textContent = items.length ? T('pickEmpty') : T('pickNone');
  updatePickCount();
}

function openPicker(groupId) {
  pickGroup = groupId || 'all';
  pickQ = '';
  $('pickSearch').value = '';
  buildPickGroups();
  renderPicker();
  $('pickDlg').showModal();
  if (window.matchMedia('(min-width:761px)').matches) setTimeout(() => $('pickSearch').focus(), 0);
}

/* ---------- outfit editor: new + existing ---------- */
function syncEditorChrome() {
  const o = editingId ? savedOutfits.find(x => x.id === editingId) : null;
  $('outfitTitle').textContent = o ? T('editOutfit') : (editorPop ? T('newOutfit') : T('outfitTitle'));
  $('btnSaveOutfit').textContent = o ? T('saveChanges') : T('saveOutfit');
}

function editorChanged() {
  const o = editingId ? savedOutfits.find(x => x.id === editingId) : null;
  if (!o) return true;
  if (($('outfitName').value.trim() || '') !== (o.name || '')) return true;
  if ([...(o.tags || [])].sort().join('|') !== [...outfitSeasons].sort().join('|')) return true;
  return SLOTS.some(s => [...outfit[s]].sort().join('|') !== [...(o.slots[s] || [])].sort().join('|'));
}

function openEditorPop() {
  editorPop = true;
  $('scrim').hidden = false;
  $('outfit').classList.add('pop', 'open');
  $('outfitToggle').setAttribute('aria-expanded', 'true');
  document.documentElement.classList.add('pop-lock');
  syncOutfitPanel();
  renderOutfit();
}

function closeEditorPop(force) {
  if (!editorPop) return Promise.resolve(true);
  const dirty = editingId ? editorChanged() : (SLOTS.some(s => outfit[s].length) || outfitSeasons.length > 0);
  const go = () => {
    editorPop = false;
    $('outfit').classList.remove('pop', 'open');
    $('outfitToggle').setAttribute('aria-expanded', 'false');
    document.documentElement.classList.remove('pop-lock');
    $('scrim').hidden = true;
    editingId = null;
    outfitSeasons = [];
    for (const s of SLOTS) outfit[s] = [];
    $('outfitName').value = '';
    syncOutfitPanel();
    buildFilters();
    renderOutfit();
    render();
    return true;
  };
  if (!force && dirty) return ask(T('discardChanges')).then(ok => (ok ? go() : false));
  return Promise.resolve(go());
}

function startEditOutfit(o) {
  editingId = o ? o.id : null;
  outfitSeasons = o ? [...(o.tags || [])] : [];
  for (const s of SLOTS) outfit[s] = o ? [...(o.slots[s] || [])] : [];
  $('outfitName').value = o ? o.name : '';
  renderOutfit();
  openEditorPop();
}

function saveEditor() {
  if (!SLOTS.some(s => outfit[s].length)) return;
  const o = editingId ? savedOutfits.find(x => x.id === editingId) : null;
  const slots = Object.fromEntries(SLOTS.map(s => [s, [...outfit[s]]]));
  const name = $('outfitName').value.trim() || o?.name || T('outfitDefault')(savedOutfits.length + 1);
  const data = { name, slots, tags: [...outfitSeasons], updatedAt: Date.now() };
  if (o) Object.assign(o, data);
  else savedOutfits.push({ id: `o${Date.now()}${savedOutfits.length}`, worn: false, ...data });
  saveOutfits();
  toast(T(o ? 'outfitUpdated' : 'outfitSaved'), 'ok');
  if (editorPop) { closeEditorPop(true); return; }
  editingId = null;
  outfitSeasons = [];
  for (const s of SLOTS) outfit[s] = [];
  $('outfitName').value = '';
  closeOutfitPop();
  buildFilters();
  renderOutfit();
  render();
}

function fillSelects() {
  const sel = $('fCat');
  const keep = sel.value;
  sel.innerHTML = `<option value="">${T('chooseCat')}</option>`;
  for (const top of CATEGORIES) {
    if (top.children) {
      const g = document.createElement('optgroup');
      g.label = cname(top);
      for (const c of top.children) g.append(new Option(cname(c), c.id));
      sel.append(g);
    } else sel.append(new Option(cname(top), top.id));
  }
  sel.value = keep;

  CAT_LIST.length = 0;
  CAT_LABEL.clear();
  const shortCount = new Map();
  for (const top of CATEGORIES) for (const c of (top.children || [top])) shortCount.set(cname(c), (shortCount.get(cname(c)) || 0) + 1);
  const add = (c, parent) => {
    const full = parent ? `${cname(c)} · ${cname(parent)}` : cname(c);
    const short = shortCount.get(cname(c)) > 1 && parent ? full : cname(c);
    CAT_LIST.push({ id: c.id, label: full, lower: full.toLowerCase() });
    CAT_LABEL.set(c.id, short);
  };
  for (const top of CATEGORIES) {
    if (top.children) for (const c of top.children) add(c, top);
    else add(top, null);
  }
  setCatValue(sel.value);

  buildDialogColors();
}

const CAT_LABEL = new Map();
const CAT_LIST = [];
let catActive = -1;

const catInput = () => $('fCatSearch');
const catUl = () => $('catList');

function updateCatClear() { $('catClear').hidden = !catInput().value; }

function setCatValue(id) {
  $('fCat').value = id || '';
  catInput().value = CAT_LABEL.get(id) || '';
  updateCatClear();
}

function openCat(query = '') {
  const q = query.trim().toLowerCase();
  const ul = catUl();
  ul.innerHTML = '';
  catActive = -1;
  const list = CAT_LIST.filter(c => !q || c.lower.includes(q));
  if (!list.length) {
    const li = document.createElement('li');
    li.className = 'cat-none';
    li.textContent = T('catNone');
    ul.append(li);
  }
  for (const c of list) {
    const li = document.createElement('li');
    li.role = 'option';
    li.id = 'cat-' + c.id;
    li.dataset.id = c.id;
    li.textContent = c.label;
    li.setAttribute('aria-selected', 'false');
    li.addEventListener('mousedown', ev => { ev.preventDefault(); pickCat(c.id); });
    ul.append(li);
  }
  ul.hidden = false;
  catInput().setAttribute('aria-expanded', 'true');
}

function closeCat() {
  catUl().hidden = true;
  catInput().setAttribute('aria-expanded', 'false');
  catActive = -1;
}

function pickCat(id) {
  setCatValue(id);
  closeCat();
}

function moveCat(step) {
  const items = [...catUl().querySelectorAll('li[data-id]')];
  if (!items.length) return;
  catActive = (catActive + step + items.length) % items.length;
  items.forEach((li, i) => li.setAttribute('aria-selected', String(i === catActive)));
  catInput().setAttribute('aria-activedescendant', items[catActive].id);
  items[catActive].scrollIntoView({ block: 'nearest' });
}

let dlgSeasons = [];
function buildDialogColors() {
  const box = $('fColorPick');
  box.innerHTML = '';
  for (const c of COLORS) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'swatch';
    b.dataset.id = c.id;
    b.style.background = c.hex;
    b.title = c.name[lang];
    b.setAttribute('aria-label', c.name[lang]);
    b.onclick = () => setColor($('fColor').value === c.id ? '' : c.id);
    box.append(b);
  }
  setColor($('fColor').value);
}
function setColor(id) {
  $('fColor').value = id || '';
  document.querySelectorAll('#fColorPick .swatch').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.id === id)));
}
function buildDialogSeasons() {
  const box = $('fSeasons');
  box.innerHTML = '';
  for (const s of SEASONS) {
    const chip = tab(seasonLabel(s.id), dlgSeasons.includes(s.id), () => {
      dlgSeasons = dlgSeasons.includes(s.id) ? dlgSeasons.filter(x => x !== s.id) : [...dlgSeasons, s.id];
      buildDialogSeasons();
    }, 'chip');
    chip.prepend(iconNode(SEASON_SVG[s.id]));
    box.append(chip);
  }
}

let formTags = [];
let tagSuggestions = [];
let tagSuggestIndex = -1;

function isSeason(t) {
  return SEASONS.some(s => s.id === t);
}

function normTag(raw) {
  const t = String(raw).trim().replace(/^#+/, '').trim();
  return t ? '#' + t : '';
}

function bareTag(t) {
  return t.replace(/^#+/, '').toLowerCase();
}

function addFormTag(raw) {
  const t = normTag(raw);
  if (!t || formTags.some(x => bareTag(x) === bareTag(t))) return false;
  formTags = [...formTags, t];
  return true;
}

function renderTagBadges() {
  const box = $('dTagList');
  box.replaceChildren(...formTags.map(t => {
    const badge = document.createElement('span');
    badge.className = 'tag-badge';
    const label = document.createElement('span');
    label.textContent = t;
    const x = document.createElement('button');
    x.type = 'button';
    x.className = 'tag-badge-x';
    x.title = T('removeTag');
    x.setAttribute('aria-label', `${T('removeTag')}: ${t}`);
    x.textContent = '×';
    x.onclick = () => {
      formTags = formTags.filter(v => v !== t);
      renderTagBadges();
      $('dTags').focus();
    };
    badge.append(label, x);
    return badge;
  }));
  box.hidden = !formTags.length;
}

function commitTagInput() {
  const input = $('dTags');
  const added = addFormTag(input.value);
  input.value = '';
  hideTagSuggestions();
  if (added) renderTagBadges();
}

function hideTagSuggestions() {
  const list = $('tagSuggest');
  list.hidden = true;
  list.replaceChildren();
  tagSuggestions = [];
  tagSuggestIndex = -1;
  $('dTags').setAttribute('aria-expanded', 'false');
  $('dTags').removeAttribute('aria-activedescendant');
}

function highlightTagSuggestion(index) {
  tagSuggestIndex = index;
  const opts = $('tagSuggest').children;
  [...opts].forEach((li, i) => li.setAttribute('aria-selected', String(i === index)));
  if (opts[index]) $('dTags').setAttribute('aria-activedescendant', opts[index].id);
  else $('dTags').removeAttribute('aria-activedescendant');
}

function showTagSuggestions() {
  const q = bareTag($('dTags').value.trim());
  const have = new Set(formTags.map(bareTag));
  const known = new Map();
  for (const it of items) for (const t of it.tags) if (!isSeason(t)) known.set(bareTag(t), t);
  tagSuggestions = [...known.entries()]
    .filter(([key]) => !have.has(key) && (!q || key.includes(q)))
    .map(([, tag]) => tag)
    .slice(0, 6);
  const list = $('tagSuggest');
  list.replaceChildren(...tagSuggestions.map((t, i) => {
    const li = document.createElement('li');
    li.id = `tagOpt${i}`;
    li.setAttribute('role', 'option');
    li.textContent = t;
    li.addEventListener('mousedown', e => {
      e.preventDefault();
      addFormTag(t);
      $('dTags').value = '';
      hideTagSuggestions();
      renderTagBadges();
    });
    return li;
  }));
  list.hidden = !tagSuggestions.length;
  $('dTags').setAttribute('aria-expanded', String(!list.hidden));
  highlightTagSuggestion(-1);
}

function setForm(v) {
  $('fName').value = v.name || '';
  setCatValue(v.catId || '');
  setColor(v.color || '');
  const all = v.tags || [];
  dlgSeasons = all.filter(isSeason);
  formTags = all.filter(t => !isSeason(t)).map(normTag);
  $('dTags').value = '';
  renderTagBadges();
  hideTagSuggestions();
  buildDialogSeasons();
}

function setBusy(busy, msg = '') {
  const st = $('fStatus');
  st.replaceChildren();
  if (msg) {
    const sp = document.createElement('span');
    sp.className = 'spin';
    sp.setAttribute('aria-hidden', 'true');
    st.append(sp, ' ', msg);
  }
  st.hidden = !msg;
  $('btnSave').disabled = busy;
  $('form').querySelectorAll('input, select').forEach(el => el.disabled = busy);
}

function openEditor(it) {
  current = { ...it };
  titleKey = 'editTitle';
  $('dlgTitle').textContent = T(titleKey);
  $('pvCut').src = urlFor(it);
  $('fHint').textContent = '';
  $('btnDelete').hidden = false;
  setForm(current);
  setBusy(false);
  $('dlg').showModal();
}

async function startNew(file) {
  const draft = { id: null, name: '', catId: '', color: '', tags: [], fav: false };
  current = draft;
  titleKey = 'newTitle';
  $('dlgTitle').textContent = T(titleKey);
  $('pvCut').removeAttribute('src');
  $('fHint').textContent = '';
  $('btnDelete').hidden = true;
  setForm(draft);
  setBusy(true);
  showPhotoBusy(true);
  $('dlg').showModal();

  let blob;
  try { blob = await removeBg(file); } finally { showPhotoBusy(false); }
  if (current !== draft) return;
  draft.blob = blob;
  $('pvCut').src = URL.createObjectURL(blob);

  draft.color = await dominantColor(blob);
  const s = await suggestCategory(blob);
  if (current !== draft) return;
  if (s?.id) {
    draft.catId = s.id;
    draft.name = cname(leafOf(s.id));
    $('fHint').textContent = T('suggested')(leafPath(s.id), Math.round(s.score * 100));
  } else {
    $('fHint').textContent = T('manual');
  }
  setForm(draft);
  setBusy(false);
}

function showPhotoBusy(on) {
  $('pvBusy').hidden = !on;
  document.querySelector('.pv-wrap').classList.toggle('busy', on);
  if (on) $('pvBusyText').textContent = T('processing');
}

async function replacePhoto(f, target) {
  toast(T('photoGot'));
  showPhotoBusy(true);
  setBusy(true);
  showPhotoBusy(true);
  try {
    const blob = await removeBg(f);
    if (current !== target) return;
    target.blob = blob;
    target.imgChanged = true;
    $('pvCut').src = URL.createObjectURL(blob);
  } catch (err) {
    toast(T('addError') + err.message, 'error');
  } finally {
    showPhotoBusy(false);
    setBusy(false);
  }
}

const GDRIVE = {
  clientId: '625194071268-jjriu70c3ojaogm22a9r7tt62mc4bv3m.apps.googleusercontent.com',
  folder: 'WardrobeApp',
  scope: 'https://www.googleapis.com/auth/drive.file',
};

const Drive = (() => {
  const API = 'https://www.googleapis.com/drive/v3/files';
  const UPLOAD = 'https://www.googleapis.com/upload/drive/v3/files';
  let token = null;
  let tokenClient = null;
  let folderId = null;

  const configured = () => !!GDRIVE.clientId && !GDRIVE.clientId.startsWith('PASTE_');
  const signedIn = () => !!token;

  function setButton() {
    const b = $('btnDrive');
    if (!b) return;
    b.classList.toggle('is-on', signedIn());
    const sp = b.querySelector('span');
    sp.dataset.i18n = signedIn() ? 'driveOut' : 'driveIn';
    sp.textContent = T(sp.dataset.i18n);
  }

  function ensureClient() {
    if (tokenClient) return true;
    if (!configured()) { toast(T('driveNoId'), 'error'); return false; }
    if (!window.google?.accounts?.oauth2) { toast(T('driveNoLib'), 'error'); return false; }
    tokenClient = google.accounts.oauth2.initTokenClient({
      client_id: GDRIVE.clientId,
      scope: GDRIVE.scope,
      callback: async resp => {
        if (resp.error) { toast('Google: ' + resp.error, 'error'); return; }
        token = resp.access_token;
        setButton();
        toast(T('driveInDone'), 'ok');
        try { await syncFromDrive(); }
        catch (e) { toast('Drive: ' + e.message, 'error'); }
      },
    });
    return true;
  }

  function signIn() { if (ensureClient()) tokenClient.requestAccessToken(); }

  function signOut() {
    token = null;
    folderId = null;
    setButton();
  }

  async function req(url, opts = {}) {
    if (!token) throw new Error(T('driveNeedSignIn'));
    const res = await fetch(url, { ...opts, headers: { Authorization: 'Bearer ' + token, ...(opts.headers || {}) } });
    if (res.status === 401) { signOut(); throw new Error(T('driveNeedSignIn')); }
    if (!res.ok) throw new Error('Drive ' + res.status + ': ' + (await res.text()).slice(0, 200));
    return res;
  }

  async function list(query) {
    let out = [], pt = '';
    do {
      const url = `${API}?q=${encodeURIComponent(query)}&fields=${encodeURIComponent('nextPageToken,files(id,name)')}&pageSize=1000`
        + (pt ? `&pageToken=${encodeURIComponent(pt)}` : '');
      const r = await (await req(url)).json();
      out = out.concat(r.files || []);
      pt = r.nextPageToken || '';
    } while (pt);
    return out;
  }

  async function folder() {
    if (folderId) return folderId;
    const found = await list(`name='${GDRIVE.folder}' and mimeType='application/vnd.google-apps.folder' and trashed=false`);
    if (found.length) return (folderId = found[0].id);
    const r = await req(`${API}?fields=id`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: GDRIVE.folder, mimeType: 'application/vnd.google-apps.folder' }),
    });
    return (folderId = (await r.json()).id);
  }

  async function findByName(name) {
    const fid = await folder();
    const r = await list(`name='${name}' and '${fid}' in parents and trashed=false`);
    return r[0];
  }

  async function createFile(name, mime, body) {
    const fid = await folder();
    const boundary = 'wd' + Date.now().toString(36) + Math.random().toString(36).slice(2);
    const payload = new Blob([
      `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n`,
      JSON.stringify({ name, parents: [fid] }),
      `\r\n--${boundary}\r\nContent-Type: ${mime}\r\n\r\n`,
      body,
      `\r\n--${boundary}--`,
    ]);
    const r = await req(`${UPLOAD}?uploadType=multipart&fields=id`, {
      method: 'POST',
      headers: { 'Content-Type': `multipart/related; boundary=${boundary}` },
      body: payload,
    });
    return (await r.json()).id;
  }

  async function updateFile(fileId, mime, body) {
    await req(`${UPLOAD}/${fileId}?uploadType=media`, { method: 'PATCH', headers: { 'Content-Type': mime }, body });
  }

  async function readOutfits() {
    const f = await findByName('outfits.json');
    if (!f) return null;
    return await (await req(`${API}/${f.id}?alt=media`)).json();
  }

  async function writeOutfits(list) {
    const body = JSON.stringify(list);
    const existing = await findByName('outfits.json');
    if (existing) await updateFile(existing.id, 'application/json', body);
    else await createFile('outfits.json', 'application/json', body);
  }

  let outfitChain = Promise.resolve();
  function pushOutfits(list) {
    if (!signedIn()) return Promise.resolve();
    outfitChain = outfitChain
      .then(() => writeOutfits(list))
      .catch(e => toast('Drive: ' + e.message, 'error'));
    return outfitChain;
  }

  async function push(item) {
    if (!signedIn()) return;
    try {
      const fid = await folder();
      let imgName = item.imgName;
      if (!imgName) {
        imgName = `img-${item.id}-${Date.now()}`;
        const old = await list(`name contains 'img-${item.id}-' and '${fid}' in parents and trashed=false`);
        await createFile(imgName, item.blob.type || 'image/jpeg', item.blob);
        for (const f of old) await req(`${API}/${f.id}`, { method: 'DELETE' });
      }
      const meta = { ...item, imgName };
      delete meta.blob;
      const body = JSON.stringify(meta);
      const existing = await findByName(`${item.id}.json`);
      if (existing) await updateFile(existing.id, 'application/json', body);
      else await createFile(`${item.id}.json`, 'application/json', body);
      if (imgName !== item.imgName) {
        await DB.putLocal({ ...item, imgName });
        const i = items.findIndex(x => x.id === item.id);
        if (i >= 0) items[i] = { ...items[i], imgName };
      }
    } catch (e) { toast('Drive: ' + e.message, 'error'); }
  }

  async function remove(id) {
    if (!signedIn()) return;
    try {
      const fid = await folder();
      const files = await list(`(name='${id}.json' or name contains 'img-${id}-') and '${fid}' in parents and trashed=false`);
      for (const f of files) await req(`${API}/${f.id}`, { method: 'DELETE' });
    } catch (e) { toast('Drive: ' + e.message, 'error'); }
  }

  async function pull() {
    const fid = await folder();
    const files = await list(`'${fid}' in parents and trashed=false`);
    const remote = [];
    for (const m of files.filter(f => f.name.endsWith('.json') && f.name !== 'outfits.json')) {
      const data = await (await req(`${API}/${m.id}?alt=media`)).json();
      const imgFile = files.find(f => f.name === data.imgName);
      if (imgFile) remote.push({ data, imgFile });
    }
    const ids = new Set(remote.map(r => r.data.id));
    const locals = await DB.all();
    for (const it of locals) {
      if (!ids.has(it.id)) await push({ ...it });
    }
    for (const { data, imgFile } of remote) {
      const local = locals.find(x => x.id === data.id);
      if (local && local.imgName === data.imgName) {
        await DB.putLocal({ ...local, ...data, blob: local.blob });
      } else {
        const blob = await (await req(`${API}/${imgFile.id}?alt=media`)).blob();
        await DB.putLocal({ ...data, blob });
        dropUrl(data.id);
      }
    }
  }

  async function syncFromDrive() {
    await pull();
    items = await DB.all();
    const remote = (await readOutfits()) || [];
    const ids = new Set(remote.map(o => o.id));
    savedOutfits = [...remote, ...savedOutfits.filter(o => !ids.has(o.id))];
    saveOutfits();
    buildFilters();
    renderOutfit();
    render();
    if (showSaved) renderSaved();
  }

  setButton();
  return { signIn, signOut, signedIn, push, remove, pushOutfits, pullOutfits: readOutfits };
})();

document.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => setLang(b.dataset.lang));
$('btnTheme').onclick = () => {
  dark = !dark;
  try { localStorage.setItem('wardrobe-theme', dark ? 'dark' : 'light'); } catch {}
  applyTheme();
};
$('btnClearFilters').onclick = () => setFilter({ colors: [], tags: [], worn: 'all' });
$('btnFav').onclick = () => setFilter({ fav: !filters.fav });
$('btnOutfit').onclick = () => showSavedView(!showSaved);
$('btnFilters').onclick = () => {
  const open = document.body.classList.toggle('fx-open');
  $('btnFilters').setAttribute('aria-expanded', String(open));
};
$('outfitClose').onclick = () => { if (editorPop) closeEditorPop(); else closeOutfitPop(); };
$('btnNewOutfit').onclick = () => startEditOutfit(null);
$('btnSelectOutfits').onclick = () => {
  outfitSelect = !outfitSelect;
  selOutfits.clear();
  renderSaved();
};
$('btnSelAll').onclick = () => {
  const list = savedOutfits.filter(outfitMatches);
  const all = list.length > 0 && list.every(o => selOutfits.has(o.id));
  selOutfits.clear();
  if (!all) for (const o of list) selOutfits.add(o.id);
  renderSaved();
};
$('btnSelDelete').onclick = async () => {
  const n = selOutfits.size;
  if (!n) return;
  if (!(await ask(T('confirmDeleteOutfits')(n)))) return;
  savedOutfits = savedOutfits.filter(o => !selOutfits.has(o.id));
  selOutfits.clear();
  outfitSelect = false;
  saveOutfits();
  buildFilters();
  render();
  toast(T('outfitsDeleted')(n), 'ok');
};
$('scrim').onclick = () => closeEditorPop();
$('pickDone').onclick = () => $('pickDlg').close();
$('pickCloseX').onclick = () => $('pickDlg').close();
$('pickSearch').addEventListener('input', e => { pickQ = e.target.value; renderPicker(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && editorPop && !$('pickDlg').open) closeEditorPop();
});
$('outfitToggle').onclick = () => {
  if (editorPop) return;
  const open = $('outfit').classList.toggle('open');
  $('outfitToggle').setAttribute('aria-expanded', String(open));
  document.documentElement.classList.toggle('pop-lock', open);
};
$('btnSaveOutfit').onclick = () => saveEditor();
$('btnClearOutfit').onclick = () => {
  for (const s of SLOTS) outfit[s] = [];
  renderOutfit();
  render();
};
catInput().addEventListener('input', () => {
  $('fCat').value = '';
  updateCatClear();
  openCat(catInput().value);
});
catInput().addEventListener('focus', () => { if (catInput().value === '') openCat(''); });
catInput().addEventListener('keydown', e => {
  if (e.key === 'ArrowDown') { e.preventDefault(); if (catUl().hidden) openCat(catInput().value); moveCat(1); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); moveCat(-1); }
  else if (e.key === 'Enter' && !catUl().hidden && catActive >= 0) {
    e.preventDefault();
    const li = catUl().querySelectorAll('li[data-id]')[catActive];
    if (li) pickCat(li.dataset.id);
  }
  else if (e.key === 'Escape') { closeCat(); }
});
catInput().addEventListener('blur', () => {
  setTimeout(() => { closeCat(); setCatValue($('fCat').value); }, 150);
});
$('catClear').addEventListener('mousedown', e => e.preventDefault());
$('catClear').addEventListener('click', () => {
  setCatValue('');
  openCat('');
  catInput().focus();
});
$('catToggle').addEventListener('mousedown', e => e.preventDefault());
$('catToggle').addEventListener('click', () => {
  if (catUl().hidden) { catInput().focus(); openCat(''); }
  else closeCat();
});
$('form').onsubmit = async e => {
  e.preventDefault();
  if (!current) return;
  if (!$('fCat').value) {
    $('fCatSearch').focus();
    toast(T('chooseCat'), 'error');
    return;
  }
  const old = itemById(current.id);
  const blob = current.blob || old?.blob;
  if (!blob) return;
  commitTagInput();
  const item = {
    id: current.id || (crypto.randomUUID?.() ?? String(Date.now())),
    name: $('fName').value.trim(),
    catId: $('fCat').value,
    color: $('fColor').value,
    tags: [...dlgSeasons, ...formTags],
    blob,
    createdAt: current.createdAt || Date.now(),
    fav: old ? !!old.fav : !!current.fav,
    imgName: current.imgChanged ? undefined : old?.imgName,
  };
  await DB.put(item);
  const i = items.findIndex(x => x.id === item.id);
  dropUrl(item.id);
  if (i >= 0) items[i] = item; else items.push(item);
  current = null;
  $('dlg').close();
  buildFilters();
  renderOutfit();
  render();
  toast(T('saved'), 'ok');
};
$('btnDelete').onclick = async () => {
  if (!current?.id || !(await ask(T('confirmDelete')))) return;
  await DB.del(current.id);
  items = items.filter(x => x.id !== current.id);
  dropUrl(current.id);
  current = null;
  $('dlg').close();
  buildFilters();
  renderOutfit();
  render();
  toast(T('deleted'));
};
$('btnReplace').onclick = () => {
  const target = current;
  if (!target) return;
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*';
  input.onchange = () => {
    const f = input.files && input.files[0];
    if (f) replacePhoto(f, target);
  };
  input.click();
};
$('btnCancel').onclick = () => $('dlg').close();
$('dlg').addEventListener('close', () => { current = null; });
$('btnAdd').onclick = () => $('fileInput').click();
$('fileInput').onchange = e => {
  const f = e.target.files[0];
  e.target.value = '';
  if (!f) { toast(T('photoNone')); return; }
  toast(T('photoGot'));
  startNew(f).catch(err => toast(T('addError') + err.message, 'error'));
};
$('search').oninput = e => setFilter({ q: e.target.value });
$('btnDrive').onclick = () => {
  if (!Drive.signedIn()) return Drive.signIn();
  Drive.signOut();
  toast(T('driveOutDone'), 'ok');
};
$('welcomeIn').onclick = () => { $('welcomeDlg').close(); Drive.signIn(); };
$('welcomeLater').onclick = () => $('welcomeDlg').close();

$('dTags').addEventListener('input', showTagSuggestions);
$('dTags').addEventListener('blur', () => { commitTagInput(); });
$('dTags').addEventListener('keydown', e => {
  const input = $('dTags');
  const open = !$('tagSuggest').hidden;
  if (e.key === 'Enter' || e.key === ',') {
    e.preventDefault();
    if (open && tagSuggestIndex >= 0) {
      addFormTag(tagSuggestions[tagSuggestIndex]);
      input.value = '';
      hideTagSuggestions();
      renderTagBadges();
    } else {
      commitTagInput();
      renderTagBadges();
    }
  } else if (e.key === 'ArrowDown' && open) {
    e.preventDefault();
    highlightTagSuggestion((tagSuggestIndex + 1) % tagSuggestions.length);
  } else if (e.key === 'ArrowUp' && open) {
    e.preventDefault();
    highlightTagSuggestion((tagSuggestIndex - 1 + tagSuggestions.length) % tagSuggestions.length);
  } else if (e.key === 'Escape' && open) {
    e.preventDefault();
    hideTagSuggestions();
  } else if (e.key === 'Backspace' && !input.value && formTags.length) {
    formTags = formTags.slice(0, -1);
    renderTagBadges();
  }
});

applyTheme();
applyStaticTexts();
$('welcomeDlg').showModal();
fillSelects();
syncOutfitPanel();
buildFilters();
render();
renderOutfit();
DB.all()
  .then(async all => {
    const LEGACY = { outer:'outer_other', shoes:'shoes_other', sleep:'sleep_other', swim:'swim_other' };
    items = all.map(it => ({ ...it, catId: LEGACY[it.catId] || it.catId, tags: it.tags.map(t => (isSeason(t) ? t : normTag(t))) }));
    buildFilters();
    renderOutfit();
    render();
  })
  .catch(err => { console.error(err); toast(T('dbError')); });
