// UI strings for ru / en / de: one flat key space, one reader T().
// Arrow values are interpolation helpers, e.g. T('shown')(3, 12).

export const LANGS = ['en', 'de', 'ru'];

const I18N = {
  ru: {
    // shell
    appName: 'Wardrobe',
    addItem: 'Добавить вещь',
    all: 'Все',
    favorites: 'Избранное',
    searchPh: 'Поиск: название, тег, категория',
    searchOutfitsPh: 'Поиск по названию образа',
    searchAria: 'Поиск',
    categories: 'Категории',
    subcategories: 'Подкатегории',
    filters: 'Фильтры',
    close: 'Закрыть',
    tagsAria: 'Теги',
    langLabel: 'Язык',
    themeDark: 'Тёмная тема',
    themeLight: 'Светлая тема',
    privacy: 'Datenschutz',
    imprint: 'Impressum',
    nav_impressum: 'Impressum',
    nav_datenschutz: 'Datenschutz',
    footer_legal: 'Правовая информация',

    // filter bar
    colorFilter: 'Цвет',
    seasonsTags: 'Сезон и теги',
    clearFilters: 'Сбросить фильтры',
    wearLabel: 'Ношение',
    wornOnly: 'Надевала',
    unwornOnly: 'Не надевала',
    shown: (n,t)=>`Показано: ${n} из ${t}`,
    empty: 'Пока пусто. Нажмите «Добавить вещь».',
    noFav: 'В избранном пока ничего нет.',
    noMatch: 'Ничего не найдено. Сбросьте фильтры.',

    // item dialog
    newTitle: 'Новая вещь',
    editTitle: 'Редактирование',
    name: 'Название',
    category: 'Категория',
    catNone: 'Ничего не найдено',
    catOpen: 'Открыть список',
    catSearchPh: 'Начните писать, например «блуз»',
    chooseCat: '— выберите —',
    colorLabel: 'Цвет',
    tags: 'Теги',
    tagsPh: 'Тег и Enter, например работа',
    removeTag: 'Удалить тег',
    photoNone: 'Фото не выбрано',
    photoGot: 'Фото получено, обрабатываю',
    processing: 'Подготовка фото…',
    suggested: (n,p)=>`Предложено: ${n} (${p}%). Можно поменять.`,
    manual: 'Категорию выберите вручную.',
    replacePhoto: 'Заменить фото',
    save: 'Сохранить',
    delete: 'Удалить',
    saved: 'Сохранено',
    deleted: 'Вещь удалена',
    confirmDelete: 'Удалить вещь?',
    dbError: 'Не удалось открыть хранилище',
    openCard: n=>`Открыть: ${n}`,
    untitled: 'Без названия',
    addError: 'Ошибка при добавлении: ',

    // item card
    fav: 'В избранное',
    unfav: 'Убрать из избранного',
    favAdded: 'Добавлено в избранное',
    favRemoved: 'Убрано из избранного',
    wornMark: 'Отметить: надевала',
    wornUnmark: 'Снять отметку «надевала»',
    wornAdded: 'Отмечено: надевала',
    wornRemoved: 'Отметка «надевала» снята',

    // outfit editor
    outfit: 'Мои образы',
    outfitTitle: 'Образ',
    outfitName: 'Название образа',
    newOutfit: 'Новый образ',
    editOutfit: 'Редактировать образ',
    editOutfitBtn: 'Редактировать',
    saveOutfit: 'Сохранить образ',
    saveChanges: 'Сохранить изменения',
    outfitSaved: 'Образ сохранён в «Мои образы»',
    outfitUpdated: 'Образ обновлён',
    outfitDefault: n=>`Образ ${n}`,
    clearShort: 'Очистить',
    discardChanges: 'Закрыть без сохранения?',
    seasons: 'Сезон',
    addItemsShort: 'добавить',
    addToOutfitBtn: 'Добавить в образ',
    removeFromOutfit: 'Убрать из образа',
    addedToOutfit: 'Добавлено в образ',
    removedFromOutfit: 'Убрано из образа',
    outfitWornMark: 'Отметить: образ надет',
    outfitWornUnmark: 'Снять отметку «надет»',
    outfitWornAdded: 'Образ помечен как надетый',
    outfitWornRemoved: 'Образ помечен как ненадетый',
    slotOuter: 'Верхняя',
    slotTop: 'Верх',
    slotBottom: 'Низ',
    slotShoesSocks: 'Обувь и носки',
    slotAcc: 'Аксессуары',

    // saved outfits
    savedEmpty: 'Здесь появятся сохранённые образы.',
    noOutfitsFilter: 'Нет образов по этим фильтрам',
    addOutfit: 'Добавить образ',
    selectOutfits: 'Выбрать образы',
    selectAll: 'Выбрать все',
    deselectAll: 'Снять выбор',
    deleteSelected: n=>n ? `Удалить (${n})` : 'Удалить',
    confirmDeleteOutfits: n=>`Удалить образов: ${n}?`,
    outfitsDeleted: n=>`Удалено образов: ${n}`,
    deleteOutfit: 'Удалить',
    confirmDeleteOutfit: 'Удалить образ?',
    outfitDeleted: 'Образ удалён',

    // item picker
    pickTitle: 'Добавить вещи',
    pickSearchPh: 'Поиск по названию, категории, тегу',
    pickScope: 'Раздел образа',
    pickEmpty: 'Ничего не найдено',
    pickNone: 'В гардеробе пока нет вещей',
    pickDone: 'Готово',
    inOutfitCount: n=>`В образе: ${n}`,

    // google drive
    driveIn: 'Войти в Google',
    driveOut: 'Выйти из Google',
    driveInDone: 'Вы вошли в Google',
    driveOutDone: 'Вы вышли из Google',
    driveNoId: 'Не задан ID клиента Google',
    driveNoLib: 'Не загрузилась библиотека входа Google',
    driveNeedSignIn: 'Войдите в Google заново',
    welcomeTitle: 'Сохраните свои вещи',
    welcomeText: 'Вещи пока хранятся только на этом телефоне. Войдите в Google, чтобы они сохранялись в вашем Диске и не пропали.',
    welcomeIn: 'Войти в Google',
    welcomeLater: 'Позже',

    // answers
    yes: 'Да',
    no: 'Нет',
  },
  en: {
    // shell
    appName: 'Wardrobe',
    addItem: 'Add item',
    all: 'All',
    favorites: 'Favorites',
    searchPh: 'Search: name, tag, category',
    searchOutfitsPh: 'Search by outfit name',
    searchAria: 'Search',
    categories: 'Categories',
    subcategories: 'Subcategories',
    filters: 'Filters',
    close: 'Close',
    tagsAria: 'Tags',
    langLabel: 'Language',
    themeDark: 'Dark theme',
    themeLight: 'Light theme',
    privacy: 'Privacy policy',
    imprint: 'Legal notice',
    nav_impressum: 'Impressum',
    nav_datenschutz: 'Datenschutz',
    footer_legal: 'Legal',

    // filter bar
    colorFilter: 'Color',
    seasonsTags: 'Season & tags',
    clearFilters: 'Clear filters',
    wearLabel: 'Worn',
    wornOnly: 'Worn',
    unwornOnly: 'Not worn',
    shown: (n,t)=>`Showing: ${n} of ${t}`,
    empty: 'Nothing here yet. Tap “Add item”.',
    noFav: 'No favorites yet.',
    noMatch: 'Nothing found. Clear the filters.',

    // item dialog
    newTitle: 'New item',
    editTitle: 'Edit item',
    name: 'Name',
    category: 'Category',
    catNone: 'Nothing found',
    catOpen: 'Open list',
    catSearchPh: 'Start typing, e.g. "blouse"',
    chooseCat: '— choose —',
    colorLabel: 'Color',
    tags: 'Tags',
    tagsPh: 'Type a tag and press Enter',
    removeTag: 'Remove tag',
    photoNone: 'No photo selected',
    photoGot: 'Photo received, processing',
    processing: 'Preparing photo…',
    suggested: (n,p)=>`Suggested: ${n} (${p}%). You can change it.`,
    manual: 'Please choose a category.',
    replacePhoto: 'Replace photo',
    save: 'Save',
    delete: 'Delete',
    saved: 'Saved',
    deleted: 'Item deleted',
    confirmDelete: 'Delete this item?',
    dbError: 'Could not open storage',
    openCard: n=>`Open: ${n}`,
    untitled: 'Untitled',
    addError: 'Error while adding: ',

    // item card
    fav: 'Add to favorites',
    unfav: 'Remove from favorites',
    favAdded: 'Added to favorites',
    favRemoved: 'Removed from favorites',
    wornMark: 'Mark as worn',
    wornUnmark: 'Unmark as worn',
    wornAdded: 'Marked as worn',
    wornRemoved: 'Worn mark removed',

    // outfit editor
    outfit: 'My outfits',
    outfitTitle: 'Outfit',
    outfitName: 'Outfit name',
    newOutfit: 'New outfit',
    editOutfit: 'Edit outfit',
    editOutfitBtn: 'Edit',
    saveOutfit: 'Save outfit',
    saveChanges: 'Save changes',
    outfitSaved: 'Outfit saved to My outfits',
    outfitUpdated: 'Outfit updated',
    outfitDefault: n=>`Outfit ${n}`,
    clearShort: 'Clear',
    discardChanges: 'Close without saving?',
    seasons: 'Season',
    addItemsShort: 'add',
    addToOutfitBtn: 'Add to outfit',
    removeFromOutfit: 'Remove from outfit',
    addedToOutfit: 'Added to outfit',
    removedFromOutfit: 'Removed from outfit',
    outfitWornMark: 'Mark outfit as worn',
    outfitWornUnmark: 'Unmark outfit as worn',
    outfitWornAdded: 'Outfit marked as worn',
    outfitWornRemoved: 'Outfit marked as not worn',
    slotOuter: 'Outerwear',
    slotTop: 'Top',
    slotBottom: 'Bottom',
    slotShoesSocks: 'Shoes & socks',
    slotAcc: 'Accessories',

    // saved outfits
    savedEmpty: 'Saved outfits will appear here.',
    noOutfitsFilter: 'No outfits match the filters',
    addOutfit: 'Add outfit',
    selectOutfits: 'Select outfits',
    selectAll: 'Select all',
    deselectAll: 'Deselect all',
    deleteSelected: n=>n ? `Delete (${n})` : 'Delete',
    confirmDeleteOutfits: n=>`Delete ${n} outfits?`,
    outfitsDeleted: n=>`Outfits deleted: ${n}`,
    deleteOutfit: 'Delete',
    confirmDeleteOutfit: 'Delete this outfit?',
    outfitDeleted: 'Outfit deleted',

    // item picker
    pickTitle: 'Add items',
    pickSearchPh: 'Search by name, category, tag',
    pickScope: 'Outfit section',
    pickEmpty: 'Nothing found',
    pickNone: 'Add items to your wardrobe first',
    pickDone: 'Done',
    inOutfitCount: n=>`In outfit: ${n}`,

    // google drive
    driveIn: 'Sign in with Google',
    driveOut: 'Sign out of Google',
    driveInDone: 'You are signed in to Google',
    driveOutDone: 'You signed out of Google',
    driveNoId: 'Google client ID is missing',
    driveNoLib: 'Google sign-in library did not load',
    driveNeedSignIn: 'Please sign in to Google again',
    welcomeTitle: 'Save your items',
    welcomeText: 'Items are only stored on this phone for now. Sign in with Google so they are saved to your Drive and not lost.',
    welcomeIn: 'Sign in with Google',
    welcomeLater: 'Later',

    // answers
    yes: 'Yes',
    no: 'No',
  },
  de: {
    // shell
    appName: 'Wardrobe',
    addItem: 'Artikel hinzufügen',
    all: 'Alle',
    favorites: 'Favoriten',
    searchPh: 'Suche: Name, Tag, Kategorie',
    searchOutfitsPh: 'Suche nach Outfit-Namen',
    searchAria: 'Suche',
    categories: 'Kategorien',
    subcategories: 'Unterkategorien',
    filters: 'Filter',
    close: 'Schließen',
    tagsAria: 'Schlagwörter',
    langLabel: 'Sprache',
    themeDark: 'Dunkles Design',
    themeLight: 'Helles Design',
    privacy: 'Datenschutz',
    imprint: 'Impressum',
    nav_impressum: 'Impressum',
    nav_datenschutz: 'Datenschutz',
    footer_legal: 'Rechtliches',

    // filter bar
    colorFilter: 'Farbe',
    seasonsTags: 'Saison & Tags',
    clearFilters: 'Filter zurücksetzen',
    wearLabel: 'Getragen',
    wornOnly: 'Getragen',
    unwornOnly: 'Nicht getragen',
    shown: (n,t)=>`Angezeigt: ${n} von ${t}`,
    empty: 'Noch leer. Tippen Sie auf „Artikel hinzufügen“.',
    noFav: 'Noch keine Favoriten.',
    noMatch: 'Nichts gefunden. Setzen Sie die Filter zurück.',

    // item dialog
    newTitle: 'Neuer Artikel',
    editTitle: 'Artikel bearbeiten',
    name: 'Name',
    category: 'Kategorie',
    catNone: 'Nichts gefunden',
    catOpen: 'Liste öffnen',
    catSearchPh: 'Tippen Sie, z. B. „Bluse“',
    chooseCat: '— auswählen —',
    colorLabel: 'Farbe',
    tags: 'Tags',
    tagsPh: 'Tag eingeben und Enter drücken',
    removeTag: 'Tag entfernen',
    photoNone: 'Kein Foto ausgewählt',
    photoGot: 'Foto erhalten, wird verarbeitet',
    processing: 'Foto wird vorbereitet…',
    suggested: (n,p)=>`Vorschlag: ${n} (${p}%). Sie können es ändern.`,
    manual: 'Bitte wählen Sie eine Kategorie.',
    replacePhoto: 'Foto ersetzen',
    save: 'Speichern',
    delete: 'Löschen',
    saved: 'Gespeichert',
    deleted: 'Artikel gelöscht',
    confirmDelete: 'Diesen Artikel löschen?',
    dbError: 'Speicher konnte nicht geöffnet werden',
    openCard: n=>`Öffnen: ${n}`,
    untitled: 'Ohne Titel',
    addError: 'Fehler beim Hinzufügen: ',

    // item card
    fav: 'Zu Favoriten',
    unfav: 'Aus Favoriten entfernen',
    favAdded: 'Zu Favoriten hinzugefügt',
    favRemoved: 'Aus Favoriten entfernt',
    wornMark: 'Als getragen markieren',
    wornUnmark: 'Markierung „getragen“ entfernen',
    wornAdded: 'Als getragen markiert',
    wornRemoved: 'Als nicht getragen markiert',

    // outfit editor
    outfit: 'Meine Outfits',
    outfitTitle: 'Outfit',
    outfitName: 'Name des Outfits',
    newOutfit: 'Neues Outfit',
    editOutfit: 'Outfit bearbeiten',
    editOutfitBtn: 'Bearbeiten',
    saveOutfit: 'Outfit speichern',
    saveChanges: 'Änderungen speichern',
    outfitSaved: 'Outfit unter „Meine Outfits“ gespeichert',
    outfitUpdated: 'Outfit aktualisiert',
    outfitDefault: n=>`Outfit ${n}`,
    clearShort: 'Leeren',
    discardChanges: 'Ohne Speichern schließen?',
    seasons: 'Saison',
    addItemsShort: 'hinzufügen',
    addToOutfitBtn: 'Zum Outfit hinzufügen',
    removeFromOutfit: 'Aus dem Outfit entfernen',
    addedToOutfit: 'Dem Outfit hinzugefügt',
    removedFromOutfit: 'Aus dem Outfit entfernt',
    outfitWornMark: 'Outfit als getragen markieren',
    outfitWornUnmark: 'Markierung „getragen“ für das Outfit entfernen',
    outfitWornAdded: 'Outfit als getragen markiert',
    outfitWornRemoved: 'Outfit als nicht getragen markiert',
    slotOuter: 'Oberbekleidung',
    slotTop: 'Oberteil',
    slotBottom: 'Unterteil',
    slotShoesSocks: 'Schuhe & Socken',
    slotAcc: 'Accessoires',

    // saved outfits
    savedEmpty: 'Gespeicherte Outfits erscheinen hier.',
    noOutfitsFilter: 'Keine Outfits für diese Filter',
    addOutfit: 'Outfit hinzufügen',
    selectOutfits: 'Outfits auswählen',
    selectAll: 'Alle auswählen',
    deselectAll: 'Auswahl aufheben',
    deleteSelected: n=>n ? `Löschen (${n})` : 'Löschen',
    confirmDeleteOutfits: n=>`${n} Outfits löschen?`,
    outfitsDeleted: n=>`Outfits gelöscht: ${n}`,
    deleteOutfit: 'Löschen',
    confirmDeleteOutfit: 'Dieses Outfit löschen?',
    outfitDeleted: 'Outfit gelöscht',

    // item picker
    pickTitle: 'Teile hinzufügen',
    pickSearchPh: 'Suche nach Name, Kategorie, Tag',
    pickScope: 'Outfit-Bereich',
    pickEmpty: 'Nichts gefunden',
    pickNone: 'Zuerst Teile zum Schrank hinzufügen',
    pickDone: 'Fertig',
    inOutfitCount: n=>`Im Outfit: ${n}`,

    // google drive
    driveIn: 'Mit Google anmelden',
    driveOut: 'Von Google abmelden',
    driveInDone: 'Sie sind bei Google angemeldet',
    driveOutDone: 'Sie wurden von Google abgemeldet',
    driveNoId: 'Google-Client-ID fehlt',
    driveNoLib: 'Google-Anmeldebibliothek wurde nicht geladen',
    driveNeedSignIn: 'Bitte erneut bei Google anmelden',
    welcomeTitle: 'Artikel sichern',
    welcomeText: 'Artikel werden vorerst nur auf diesem Telefon gespeichert. Melden Sie sich mit Google an, damit sie in Ihrem Drive gesichert werden und nicht verloren gehen.',
    welcomeIn: 'Mit Google anmelden',
    welcomeLater: 'Später',

    // answers
    yes: 'Ja',
    no: 'Nein',
  },
};

const STORAGE_KEY = 'wardrobe-lang';

let lang = (() => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (LANGS.includes(stored)) return stored;
  } catch {}
  return 'ru';
})();

export const getLang = () => lang;

export const T = key => I18N[lang][key] ?? I18N.ru[key] ?? key;

export function setLang(next) {
  lang = LANGS.includes(next) ? next : 'ru';
  try { localStorage.setItem(STORAGE_KEY, lang); } catch {}
  document.documentElement.lang = lang;
}

// Fill every element that carries a data-i18n* attribute.
export function applyStaticTexts(root = document) {
  root.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = T(el.dataset.i18n); });
  root.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = T(el.dataset.i18nPh); });
  root.querySelectorAll('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', T(el.dataset.i18nAria)));
  root.querySelectorAll('[data-i18n-title]').forEach(el => { el.title = T(el.dataset.i18nTitle); });
  root.querySelectorAll('[data-i18n-alt]').forEach(el => { el.alt = T(el.dataset.i18nAlt); });
  root.querySelectorAll('[data-i18n-attr]').forEach(el => {
    el.dataset.i18nAttr.split(',').forEach(pair => {
      const parts = pair.split(':');
      if (parts.length === 2) el.setAttribute(parts[0].trim(), T(parts[1].trim()));
    });
  });
}
