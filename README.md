# Creative Universe

Личный портал Ольги Шуберт: `oschubertt.com`.
GitHub Pages, один репозиторий, папка на приложение.

## Карта репозитория

```
creative-universe/
├── index.html              личная страница (EN): о себе, YouTube, Patreon, блок приложений
├── css/ js/ assets/        её стили, скрипты, фото и шрифт
├── datenschutz.html        Datenschutz
├── impressum.html          Impressum
├── apps/                   лаунчер «домашний экран» (start_url PWA)
├── apps.json               единственный список приложений: имя, путь, язык, акцент, статус
├── manifest.webmanifest    PWA-иконка портала
├── sw.js                   офлайн-оболочка лаунчера
├── icons/                  иконки из твоей картинки: 192, 512, maskable, apple-touch, favicon
├── shared/                 общий код: auth, drive, store, i18n, ui, shell, theme, brand, fonts
│   ├── auth.js drive.js store.js i18n.js ui.js shell.js theme.css brand.css
│   └── fonts/Manrope-VariableFont_wght.ttf
├── docs/                   STYLEGUIDE.md, DECISIONS.md, PROJECT-INSTRUCTIONS.md, KONTEXT.md
├── tools/                  make-icons.py
├── wardrobe-app/            проект «Гардероб»: витрина + app/ (на shared/)
└── .nojekyll
```

## Первый push из SourceTree

1. Создать на GitHub пустой публичный репозиторий **`creative-universe`** (без README).
2. Распаковать этот архив в локальную папку.
3. SourceTree → `New` → `Clone from URL` → URL репозитория → указать **эту** папку.
4. `Settings → Remote` уже будет `origin`. Перетащить файлы, `Stage All`, `Commit`, `Push`.
5. GitHub → `Settings → Pages` → Source: `Deploy from a branch`, Branch: `main`, folder: `/ (root)`.
   Custom domain: `oschubertt.com`, галочка **Enforce HTTPS**.
6. Первый пуш публикуется 1–2 минуты. Дальше — обычный цикл `Commit → Push`.

Дальнейшая работа — ветки: `feature/*` для правок, мерж в `main` = публикация.

## Что нужно заменить (плейсхолдеры)

- `apps.json` → `youtube` → `path: https://youtube.com/@yourchannel` — твой реальный канал.
- `index.html` (лендинг) → ссылки `https://youtube.com/@yourchannel` и `https://patreon.com/yourname`
  в шапке, в блоке видео и в блоке Patreon.
- Тексты тарифов Patreon и цитаты — как есть, если актуальны.

## Что готово и что дальше

Готово: структура репозитория, `shared/` (auth, drive, store, i18n, shell, theme), иконки и
манифест из твоей картинки, лаунчер `/apps/` (тёмный, типографический), `apps.json`,
лендинг подключён к `apps.json` и всегда открывается на английском, `sw.js`, документы для Kontext.

`wardrobe-app` переведён на `shared/auth.js` + `shared/drive.js`: его `js/drive.js` — теперь
тонкий адаптер вместо копии движка. Предметы синхронизируются по `updatedAt` с надгробиями,
образы — с версиями и надгробиями тоже. Корень в Drive: `Creative Universe/<app-id>/`. Данные уходят в `Creative Universe/wardrobe-app/`.
Старая папка `WardrobeApp` в Drive остаётся как есть — её можно удалить руками, локальные данные
перезапишутся в новую при первом входе.

Дальше:
1. Проверить вход и синк на живом Drive (это первое, что стоит протестировать после пуша).
2. Проектная инструкция в Anweisungen + `docs/` в Kontext.
3. В Google Cloud: origins += `https://oschubertt.com`, consent screen → Production, верификация.
4. Новые приложения — по одному в своём чате, сразу на `shared/`.
