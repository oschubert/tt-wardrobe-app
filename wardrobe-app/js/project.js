// Project page: description, screens and the single way into the app itself.
// Text lives here, media in img/. To add a GIF: drop the file into img/ and add
// one line to MEDIA below — the page shows a placeholder until the file exists.

import { createI18n } from '/shared/i18n.js';

const dict = {
  en: {
    back: 'All apps',
    back_home: 'Creative Universe',
    nav_impressum: 'Impressum',
    nav_datenschutz: 'Datenschutz',
    footer_legal: 'Legal',
    kicker: 'App',
    lede: 'A closet that knows what you own. Photograph an item, get the background removed and a category suggested, then build outfits from clothes you actually have.',
    open: 'Open the app →',
    open2: 'Open Wardrobe →',
    all: 'All apps',
    m_status: 'Status', m_status_v: 'Live',
    m_platform: 'Platform', m_platform_v: 'Web, installable',
    m_data: 'Your data', m_data_v: 'Device + your Google Drive',
    m_lang: 'Languages',
    feat_h: 'What it does',
    f1_h: 'Photo becomes an item', f1_p: 'The background is cut out on your device and a category is suggested. Nothing is uploaded for that step.',
    f2_h: 'Real categories and filters', f2_p: 'Colours, seasons and your own tags — with search that understands categories.',
    f3_h: 'Outfits from what you own', f3_p: 'Build a look on a board, give it a name, keep it. Later you can see what you wore and what you never wear.',
    f4_h: 'Works without an account', f4_p: 'Everything is stored on the device. Signing in is only for syncing, and it is always your choice.',
    f5_h: 'Sync into your own Drive', f5_p: 'Your wardrobe is saved into a folder in your Google Drive. Not on my server — there is no server.',
    f6_h: 'Light, dark and three languages', f6_p: 'The whole app switches between light and dark, and speaks English, German and Russian. Your choice is remembered.',
    shots_h: 'Screens',
    shots_hint: 'Short GIFs of the real app — coming soon.',
    shot_empty: 'GIF soon',
    how_h: 'How it works',
    s1_h: 'Open the app', s1_p: 'No sign-up screen, no tutorial. The wardrobe is empty and waits for your first item.',
    s2_h: 'Add a few things you actually wear', s2_p: 'One photo each. Categories and colours get suggested, you can change everything.',
    s3_h: 'Sign in when you want a backup', s3_p: 'Google asks for access to files this app creates — nothing else in your Drive.',
    final_h: 'Try it', final_p: 'It runs in the browser and can be installed as an app on your phone.',
    shot1: 'Adding an item', shot2: 'Filters and tags', shot3: 'Outfit board',
  },
  de: {
    back: 'Alle Apps',
    back_home: 'Creative Universe',
    nav_impressum: 'Impressum',
    nav_datenschutz: 'Datenschutz',
    footer_legal: 'Rechtliches',
    kicker: 'App',
    lede: 'Ein Kleiderschrank, der weiß, was du besitzt. Ein Foto pro Teil, Hintergrund wird entfernt, Kategorie vorgeschlagen — danach stellst du Outfits aus dem zusammen, was wirklich da ist.',
    open: 'App öffnen →',
    open2: 'Wardrobe öffnen →',
    all: 'Alle Apps',
    m_status: 'Status', m_status_v: 'Verfügbar',
    m_platform: 'Plattform', m_platform_v: 'Web, installierbar',
    m_data: 'Deine Daten', m_data_v: 'Gerät + dein Google Drive',
    m_lang: 'Sprachen',
    feat_h: 'Was sie kann',
    f1_h: 'Foto wird ein Teil', f1_p: 'Der Hintergrund wird auf dem Gerät entfernt, eine Kategorie vorgeschlagen. Für diesen Schritt wird nichts hochgeladen.',
    f2_h: 'Echte Kategorien und Filter', f2_p: 'Farben, Saisons und eigene Tags — mit Suche, die Kategorien versteht.',
    f3_h: 'Outfits aus eigenen Sachen', f3_p: 'Ein Look auf dem Board zusammenstellen, benennen, speichern. Später siehst du, was du getragen hast und was nie.',
    f4_h: 'Funktioniert ohne Konto', f4_p: 'Alles liegt auf dem Gerät. Anmelden ist nur für die Synchronisierung — und immer deine Entscheidung.',
    f5_h: 'Sync in deinen eigenen Drive', f5_p: 'Der Kleiderschrank liegt in einem Ordner in deinem Google Drive. Nicht auf meinem Server — es gibt keinen.',
    f6_h: 'Hell, dunkel und drei Sprachen', f6_p: 'Die ganze App wechselt zwischen hell und dunkel und spricht Englisch, Deutsch und Russisch. Deine Wahl wird gespeichert.',
    shots_h: 'Screens',
    shots_hint: 'Kurze GIFs aus der echten App — bald.',
    shot_empty: 'GIF bald',
    how_h: 'So funktioniert es',
    s1_h: 'App öffnen', s1_p: 'Kein Registrieren, kein Tutorial. Der Schrank ist leer und wartet auf das erste Teil.',
    s2_h: 'Ein paar Sachen hinzufügen, die du wirklich trägst', s2_p: 'Ein Foto pro Teil. Kategorien und Farben werden vorgeschlagen, alles ist änderbar.',
    s3_h: 'Anmelden, wenn du ein Backup willst', s3_p: 'Google fragt nach Zugriff auf Dateien, die diese App anlegt — nichts anderes in deinem Drive.',
    final_h: 'Ausprobieren', final_p: 'Läuft im Browser und lässt sich als App auf dem Handy installieren.',
    shot1: 'Artikel hinzufügen', shot2: 'Filter und Tags', shot3: 'Outfit-Board',
  },
  ru: {
    back: 'Все приложения',
    back_home: 'Creative Universe',
    nav_impressum: 'Impressum',
    nav_datenschutz: 'Datenschutz',
    footer_legal: 'Правовая информация',
    kicker: 'Приложение',
    lede: 'Гардероб, который знает, что у тебя есть. Фотографируешь вещь — фон вырезается, категория предлагается, а потом собираешь образы из того, что действительно висит в шкафу.',
    open: 'Открыть приложение →',
    open2: 'Открыть Wardrobe →',
    all: 'Все приложения',
    m_status: 'Статус', m_status_v: 'Работает',
    m_platform: 'Платформа', m_platform_v: 'Веб, устанавливается',
    m_data: 'Твои данные', m_data_v: 'Устройство + твой Google Drive',
    m_lang: 'Языки',
    feat_h: 'Что умеет',
    f1_h: 'Фото становится вещью', f1_p: 'Фон вырезается прямо на устройстве, категория предлагается. Для этого шага ничего не загружается.',
    f2_h: 'Настоящие категории и фильтры', f2_p: 'Цвета, сезоны и свои теги — с поиском, который понимает категории.',
    f3_h: 'Образы из своих вещей', f3_p: 'Собираешь лук на доске, даёшь название, сохраняешь. Потом видно, что ты носила, а что нет.',
    f4_h: 'Работает без аккаунта', f4_p: 'Всё хранится на устройстве. Вход нужен только для синхронизации — и это всегда твой выбор.',
    f5_h: 'Синхронизация в твой Drive', f5_p: 'Гардероб сохраняется в папку в твоём Google Drive. Не на моём сервере — сервера нет.',
    f6_h: 'Светлая, тёмная и три языка', f6_p: 'Приложение переключается между светлой и тёмной темой и говорит на английском, немецком и русском. Выбор запоминается.',
    shots_h: 'Экраны',
    shots_hint: 'Короткие гифки из настоящего приложения — скоро.',
    shot_empty: 'Гифка скоро',
    how_h: 'Как это работает',
    s1_h: 'Открыть приложение', s1_p: 'Без регистрации и обучения. Гардероб пустой и ждёт первую вещь.',
    s2_h: 'Добавить несколько вещей, которые реально носишь', s2_p: 'По одному фото на вещь. Категория и цвет предлагаются, всё можно поменять.',
    s3_h: 'Войти, когда нужен бэкап', s3_p: 'Google спросит доступ только к файлам, которые создаёт приложение — и ничего больше.',
    final_h: 'Попробовать', final_p: 'Работает в браузере и ставится приложением на телефон.',
    shot1: 'Добавление вещи', shot2: 'Фильтры и теги', shot3: 'Доска образов',
  },
};

const MEDIA = [
  { src: 'img/01-add-item.gif', cap: 'shot1' },
  { src: 'img/02-filters.gif', cap: 'shot2' },
  { src: 'img/03-outfits.gif', cap: 'shot3' },
];

const i18n = createI18n({ dict, fallback: 'en' });

function renderGallery() {
  const box = document.getElementById('gallery');
  box.innerHTML = '';
  for (const item of MEDIA) {
    const fig = document.createElement('figure');
    fig.className = 'shot';

    const caption = document.createElement('figcaption');
    caption.textContent = i18n.t(item.cap);

    const img = document.createElement('img');
    img.loading = 'lazy';
    img.alt = i18n.t(item.cap);
    img.src = item.src;
    img.addEventListener('error', () => {
      fig.classList.add('is-empty');
      fig.dataset.empty = i18n.t('shot_empty');
      img.remove();
    });

    fig.append(img, caption);
    box.append(fig);
  }
}

document.addEventListener('click', e => {
  const btn = e.target.closest('[data-lang]');
  if (btn) i18n.setLang(btn.dataset.lang);
});

document.addEventListener('portal:lang', renderGallery);

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

i18n.applyStaticTexts();
renderGallery();
