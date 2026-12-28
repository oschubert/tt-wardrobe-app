# Стиль и структура портала

Правила обязательны для всех приложений. Цель — чтобы новый проект нельзя было отличить
от старого по качеству и чтобы ни один блок кода не существовал в двух копиях.

## 1. Структура приложения

Каждое приложение — папка `<name>-app` в корне репозитория. Внутри всегда одно и то же:

```
<name>-app/
├── index.html               витрина проекта: описание, скриншоты, кнопка «открыть»
├── css/
│   └── project.css          стили витрины (палитра из /shared/brand.css)
├── js/
│   └── project.js           тексты витрины + галерея скриншотов
├── img/                     скриншоты и гифки проекта
├── icons/
│   ├── icon-192.png
│   ├── icon-512.png
│   └── apple-touch-icon.png
├── manifest.webmanifest     start_url: "./app/", scope: "./"
└── app/                     само приложение
    ├── index.html
    ├── css/
    │   └── styles.css       сначала /shared/theme.css
    └── js/
        ├── app.js           entry: const APP = {...}, UI, обработчики
        ├── data.js          справочники и константы (если есть)
        └── i18n.js          словарь en/de/ru этого приложения
```

Два уровня на проект:

1. **Витрина** `<name>-app/` — сюда ведёт карточка на лендинге. Здесь описание, гифки,
   кнопка «открыть». Это страница, а не приложение: без аккаунта, без хранилища.
2. **Приложение** `<name>-app/app/` — сюда ведёт плитка в лаунчере и кнопка на витрине.

Обязательно:
- имена фиксированные: `index.html`, `css/project.css`, `js/project.js`,
  `app/index.html`, `app/css/styles.css`, `app/js/app.js`;
- никакого `main.js`, `script.js`, `style.css`, `index2.html`;
- скриншоты и гифки — только в `img/`, JSON-данные — в `app/data/`;
- **никакого** собственного `app/js/drive.js`: синхронизация берётся из `/shared/drive.js`.
  Единственное исключение — `wardrobe-app/app/js/drive.js`, временный адаптер под старую базу.

## 2. Именование

| Что | Как | Пример |
| --- | --- | --- |
| Папки, файлы | kebab-case | `wardrobe-app`, `styles.css` |
| Переменные, функции JS | camelCase | `savedOutfits`, `renderOutfit()` |
| Константы | UPPER_SNAKE | `MAX_SIDE`, `OUTFIT_KEY` |
| Модули JS | default-подобные фабрики | `createStore`, `createDrive`, `createAuth` |
| `id` в HTML | camelCase | `btnDrive`, `fName` |
| CSS-классы | kebab-case | `.card-actions`, `.saved-head` |
| CSS-переменные портала | `--p-*` | `--p-accent`, `--p-line` |
| CSS-переменные приложения | `--<app>-*` | `--wardrobe-accent` |
| Ключи i18n | camelCase, без вложенности | `btnSave`, `outfitSaved`, `driveOut` |
| Файлы в Drive | kebab + префикс | `index.json`, `item-<id>.json`, `img-<id>-<ts>.webp` |

Запрещено: `d`, `el2`, `tmp`, транслитерация в именах (`nazvanie`), смешение `_` и `-`
в одном имени, русские имена файлов.

## 3. CSS

Шапка страниц (витрина проекта, Impressum, Datenschutz) — одна на весь портал:
`.brand-bar` + `.brand-wrap.brand-bar-in` + `.brand-back` + `.brand-lang` из
`/shared/brand.css`. Не заводить свой `header` с отдельным переключателем языка.

- Сначала `/shared/theme.css`, потом свой `css/styles.css`.
- Все цвета, радиусы, отступы — только через токены `--p-*`. Хардкод `#fff` допустим лишь
  для семантических состояний (избранное/выбрано), и это должно быть в комментарии.
- Один акцент: `--p-accent`. Приложение не заводит второй брендовый цвет.
- Мобильный-first, брейкпоинты: `560px`, `760px`, `960px`.
- Обязательно `@media (prefers-reduced-motion: reduce)`.
- Никаких `!important`, кроме `[hidden]`.

## 4. Шрифт

Один шрифт на весь портал: **Manrope**, локально, `shared/fonts/Manrope-VariableFont_wght.ttf`
(+ `OFL.txt`). Подключение только так:

```css
@font-face{
  font-family:'Manrope';
  src:url('/shared/fonts/Manrope-VariableFont_wght.ttf') format('truetype');
  font-weight:200 800;font-style:normal;font-display:swap;
}
```

Никаких Google Fonts, никаких копий файла шрифта в папках приложений.

## 5. Языки

- Три языка всегда: `en` (по умолчанию), `de`, `ru`.
- Свой словарь на приложение через `createI18n({ dict })` из `/shared/i18n.js`.
- Ключ, добавленный в один язык, обязан существовать во всех трёх — иначе `t()` вернёт ключ.
- Разметка: `data-i18n`, `data-i18n-ph`, `data-i18n-aria`, `data-i18n-title`.
- Переключатель: кнопки с `data-lang="en|de|ru"` и `aria-pressed`.
- Исключение — лендинг в корне: он на английском, немецкий по кнопке. Это осознанно.

## 6. Темы

- Тема ставится на `<html data-theme="light|dark">`.
- `light` и `dark` — оба обязательны. Ни одного цвета мимо токенов.
- Хранит и переключает `shell.js` (ключ `portal-theme`), приложение не заводит свой.
- Уважать `prefers-color-scheme` при первом визите.

## 7. Иконки и manifest

- Портал: `manifest.webmanifest` в корне, `start_url: /apps/`, `scope: /`. Иконки в `/icons/`.
- Приложение: свой `manifest.webmanifest`, `start_url: "./"`, `scope: "./"`, иконки в `icons/`.
  Так приложение можно поставить отдельной иконкой, не ломая портал.
- Набор иконок одинаковый: `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`,
  у портала плюс `icon-maskable-512.png`.
- Favicon: у приложения — своя иконка, у страниц портала — `/icons/favicon-32.png`.
- Новое приложение обязательно попадает в `/apps.json`, иначе его нет в лаунчере.
  В записи два адреса: `path` (само приложение, для лаунчера) и `project` (витрина,
  для карточки на лендинге). Если `project` нет — лендинг ведёт на `path`.

## 8. Сообщения

Один механизм на весь портал — `/shared/ui.js`:

```js
import { toast, confirmDialog } from '/shared/ui.js';
toast('Образ сохранён');                                  // успех
toast('Drive 403: нет доступа', { type: 'error' });       // ошибка
if (await confirmDialog({ message: 'Удалить образ?', confirmText: 'Удалить', danger: true })) { … }
```

Правила:
- успех — короткая фраза в прошедшем времени, до 4 слов: «Вещь добавлена», «Образ сохранён»;
- ошибка — что случилось + код, если он есть: «Drive 429: слишком много запросов»;
- подтверждение нужно для **удаления** и для **смены аккаунта**; для сохранения — не нужно;
- `alert()` и `window.confirm()` запрещены, кроме временного исключения в гардеробе;
- тексты — только через `i18n.t()`, ни одной строки в JS-литерале.

## 9. Подвал

Подвал один на весь портал — тот же, что на Impressum: слева © с годом, справа две ссылки.
Разметка копируется дословно, свои варианты не заводим:

```html
<footer class="site-foot">
  <div class="site-foot-in">
    <div>© <span id="year"></span> Olga Schubert · oschubertt</div>
    <nav aria-label="Legal" data-i18n-attr="aria-label:footer_legal">
      <a href="/impressum.html" data-i18n="nav_impressum">Impressum</a>
      <a href="/datenschutz.html" data-i18n="nav_datenschutz">Datenschutz</a>
    </nav>
  </div>
</footer>
```

- геометрия (отступы, размер, порядок, выравнивание) — `.site-foot` в `/shared/brand.css`;
- подвал не считает поля сам: он берёт **тот же контейнер, что и текст страницы** —
  `class="wrap site-foot-in"` (или `brand-wrap`, если страница на нём). Одно правило на два
  элемента, поэтому края совпадают по построению, а не «примерно»;
- свою ширину и поля в `.site-foot-in` не добавляем: только `display:flex` и палитра через
  `--sf-line`, `--sf-muted`, `--sf-ink`. Приложение — исключение: у него нет `wrap`, поэтому
  там `.site-foot-in` задаёт `max-width: 1120px` и те же поля руками;
- все контейнеры страниц держим одинаковыми (1120 px, поля `clamp(1.25rem, 4vw, 2.5rem)`),
  иначе подвалы снова разъедутся;
- на `<html>` включён `scrollbar-gutter: stable`: без него центрированная колонка прыгает
  на полширины скроллбара при переходе между длинной и короткой страницей;
- `brand.css` подключается везде, включая лаунчер и приложение;
- год ставит скрипт страницы, руками не пишем;
- переключатель языка живёт в шапке, в подвале его нет.

## 10. Юридические страницы

Impressum и Datenschutz — **одни на весь портал**: `/impressum.html` и `/datenschutz.html`
в корне репозитория. Текст пишется один раз и покрывает все приложения.

- из приложения, витрины и лаунчера ссылки всегда абсолютные: `/datenschutz.html`, `/impressum.html`;
- в папке проекта не бывает своих копий этих страниц;
- в подвале приложения — только эти две ссылки, без своего текста о приватности.

## 11. Что нельзя дублировать

| Есть в `/shared/` | Не писать своё |
| --- | --- |
| `auth.js` | свой Google-логин, свой client ID, свой scope |
| `drive.js` | свой fetch к Drive, свою папку, свой merge |
| `store.js` | свою обёртку над IndexedDB |
| `i18n.js` | свой механизм переводов и `localStorage`-ключ языка |
| `ui.js` | свой toast, свой confirm |
| `shell.js` | свою шапку, свой переключатель темы |
| `theme.css` | свой набор цветов, свой шрифт |
| `fonts/` | копию Manrope |
| `/impressum.html`, `/datenschutz.html` | свою копию юридического текста |
| `.site-foot` | свой вариант подвала |

Исключения фиксируются в `docs/DECISIONS.md` с причиной и сроком.

## 12. Чек-лист нового приложения

- [ ] папка `<name>-app` с витриной (`index.html`, `css/project.css`, `js/project.js`)
- [ ] внутри `app/`: `index.html`, `css/styles.css`, `js/app.js`, `js/i18n.js`
- [ ] `const APP = { id, title, accent }` в начале `app.js`
- [ ] `/shared/theme.css` + `/shared/ui.js` + `/shared/shell.js` подключены
- [ ] три языка, все ключи переведены
- [ ] светлая и тёмная темы проверены
- [ ] иконки и `manifest.webmanifest` на месте
- [ ] запись в `/apps.json`
- [ ] работает без входа в Google, синк — только по кнопке
- [ ] удаление через `confirmDialog`, успех через `toast`
- [ ] клавиатура: Tab по всем действиям, Escape закрывает модалки
- [ ] подвал — дословно `.site-foot`: © + Impressum + Datenschutz, без своих ссылок и переключателя
- [ ] подвал использует контейнер страницы (`wrap site-foot-in`), края совпадают с текстом
- [ ] нет ни одного своего `drive.js`, своей авторизации и своей копии шрифта
