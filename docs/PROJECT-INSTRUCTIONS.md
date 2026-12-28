# Текст для Anweisungen (проектная инструкция)

Копировать целиком в проект «Mini Web-Apps» → Anweisungen.

---

Я делаю портал мини-приложений на oschubertt.com. Это GitHub Pages: **один репозиторий
`creative-universe`**, внутри — папка на каждое приложение (`wardrobe-app/`, `recipes-app/`,
`cycle-app/`, `selfcare-app/`, `planner-app/`, `plants-app/`, `songs-app/`, `books-app/`).
Корень — личная страница, `/apps/` — лаунчер. Сабдоменов нет.

Стек: чистый HTML/CSS/JS, ES-модули, без фреймворков и сборщиков.

ОБЯЗАТЕЛЬНО:
- Подключай общий код: `/shared/auth.js`, `/shared/drive.js`, `/shared/store.js`,
  `/shared/i18n.js`, `/shared/ui.js`, `/shared/shell.js`, `/shared/theme.css`.
  НЕ переписывай логику авторизации и Drive и не создавай свою.
- В начале `app.js`:
  const APP = { id: 'wardrobe-app', title: 'Гардероб', accent: '#111111' };
  `APP.id` = имя папки = имя папки в Google Drive.
- Хранение: local-first, IndexedDB через `shared/store.js`. Работает без входа в Google.
  При входе — синк в Drive пользователя: `Oschubert Portal/<APP.id>/`.
- Формат: `index.json` + `item-<id>.json` + `img-<id>-<ts>`; у каждой записи `updatedAt`;
  удаления — надгробия `{deleted:true, updatedAt}`; слияние по `updatedAt`.
- Скоуп ровно один: `https://www.googleapis.com/auth/drive.file`. Client ID уже есть,
  новый не создавать, секретов в коде не держать.
- Языки: `en` / `de` / `ru` через `shared/i18n.js`, свои словари у приложения, функция `t()`.
- Дизайн: только токены из `shared/theme.css`; переопределяется один `--p-accent`.
  Шрифт — Manrope. Светлая и тёмная темы.
- Доступность: aria-атрибуты, клавиатура, `alt`, `prefers-reduced-motion`.
- Проект = два уровня: витрина `<name>-app/` (`index.html`, `css/project.css`,
  `js/project.js`, `img/`) и приложение `<name>-app/app/` (`index.html`, `css/styles.css`,
  `js/app.js`, `js/data.js`, `js/i18n.js`). Плюс `icons/` и `manifest.webmanifest`
  с `start_url: "./app/"`. Обязательно `docs/STYLEGUIDE.md`: kebab-case для файлов,
  camelCase для JS, токены `--p-*`, один шрифт из `/shared/fonts/`.
- Сообщения — только `toast()` и `confirmDialog()` из `/shared/ui.js`.
- Отвечай по-русски. Код, имена переменных и файлов — на английском.

НЕ делай: сабдомены, фреймворки, сборщики, серверный код, новые OAuth-клиенты,
пользовательские данные в репозитории.
