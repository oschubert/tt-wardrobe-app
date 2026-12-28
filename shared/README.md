# /shared — общий код портала

Один origin, один OAuth-клиент, один формат данных. Приложение подключает эти файлы и
не пишет свою авторизацию, свой Drive и свой формат хранения.

```
shared/
├── auth.js      вход в Google, один client ID, silent re-auth, определение аккаунта
├── drive.js     синхронизация с папкой приложения в Google Drive пользователя
├── store.js     локальное хранилище (IndexedDB), слияние, экспорт
├── i18n.js      механизм переводов (словари — свои у каждого приложения)
├── ui.js        toast() и confirmDialog() — единственные сообщения на портале
├── shell.js     общая шапка: назад в лаунчер, вход, тема (без ES-модулей)
├── theme.css    дизайн-токены и примитивы; приложение меняет только --p-accent
└── fonts/       Manrope (variable) + OFL — единственная копия на портале
```

## Минимальный скелет приложения

```html
<link rel="stylesheet" href="/shared/theme.css">
<link rel="stylesheet" href="css/styles.css">
<script src="https://accounts.google.com/gsi/client" async></script>
<script src="/shared/shell.js" defer></script>

<main>...</main>

<script type="module">
import { createAuth } from '/shared/auth.js';
import { createStore } from '/shared/store.js';
import { createDrive, AccountMismatchError } from '/shared/drive.js';
import { createI18n } from '/shared/i18n.js';

export const APP = { id: 'plants-app', title: 'Растения', accent: '#4f9a6a' };

const i18n = createI18n({ dict, fallback: 'en' });
const store = await createStore({ appId: APP.id }).init();
const auth = createAuth({ onChange: renderAccount });
const drive = createDrive({ appId: APP.id, getToken: auth.getToken, store, t: i18n.t });

document.addEventListener('portal:signin', () => auth.signIn().then(() => drive.sync()));
if (auth.account()) auth.trySilentSignIn().then(ok => ok && drive.sync());
</script>
```

## Контракт

### `auth.js`
| | |
| --- | --- |
| `createAuth({ onChange })` | фабрика |
| `signIn()` | попап по жесту пользователя → `{ token, account, accountChanged, previousAccount }` |
| `trySilentSignIn()` | при загрузке страницы, без попапа → `boolean` |
| `getToken()` | access token или `null` (живёт ~1 час, только в памяти) |
| `account()` | `{ sub, email, name }` последнего входа |
| `signOut()` / `invalidate()` | выход / сброс протухшего токена |

`sub` — это `permissionId` из Drive `about`, поэтому `openid`/`email` скоупы не нужны.
Скоуп ровно один: `https://www.googleapis.com/auth/drive.file`.

### `store.js`
| | |
| --- | --- |
| `createStore({ appId }).init()` | БД `portal-<appId>`, сторы `items` и `meta` |
| `all()` / `live()` / `get(id)` | чтение (включая надгробия / без них) |
| `put(item)` | сохранить; `updatedAt` ставится сам, `id` генерируется сам |
| `del(id)` | мягкое удаление: `{ id, deleted: true, updatedAt }` |
| `merge(remoteItems)` | слияние LWW → `{ pulled, toPush }` |
| `exportJSON()` / `importJSON(obj)` | «скачать мои данные» и восстановление |
| `accountId()` / `setAccountId(sub)` | какому аккаунту принадлежат данные |

Надгробия живут 90 дней, потом чистятся автоматически.

### `ui.js`
| | |
| --- | --- |
| `toast(msg, { type })` | сообщение внизу экрана; `type: 'error'` для ошибок |
| `confirmDialog({ message, confirmText, cancelText, danger })` | модальное подтверждение, `Promise<boolean>` |

### `drive.js`
| | |
| --- | --- |
| `createDrive({ appId, getToken, store, t })` | фабрика |
| `sync()` | двусторонняя: индекс → изменённые записи → push → индекс |
| `push(item)` / `remove(id)` | точечная запись / надгробие + удаление картинок |
| `readJSON(name)` / `writeJSON(name, obj)` | произвольные файлы приложения (например `outfits.json`) |
| `AccountMismatchError` | папка в Drive принадлежит другому аккаунту — спросить пользователя |

### Структура в Google Drive

```
Creative Universe/                 ← одна видимая папка на весь портал
└── <appId>/
    ├── index.json                { schemaVersion, updatedAt, accountSub, items: { id: updatedAt } }
    ├── item-<id>.json            одна запись = один файл, всегда с updatedAt
    ├── img-<id>-<ts>.webp        картинки записи
    └── любые ваши .json
```

`index.json` существует ради экономии запросов: одна маленькая выборка говорит, какие
записи изменились, и синхронизация 300 записей стоит несколько запросов, а не 300.

Почему папка **видимая**, а не `appDataFolder`: человек должен видеть свои данные,
скачивать их и пережить удаление приложения.

## Правила, которые нельзя нарушать

1. **Локально — источник правды.** Сначала запись в `store`, потом `drive.push()`. Никогда наоборот.
2. **`updatedAt` обязателен.** Слияние идёт по нему, а не по «кто последний синхронизировался».
3. **Удаление — только надгробие**, иначе запись воскресает с другого устройства.
4. **Смена аккаунта не смешивает данные.** `store.accountId()` пишется при первом входе; если
   пришёл другой `sub` — не мержить, а спросить пользователя.
5. **Никаких секретов.** Client ID публичный и лежит в коде; client secret в браузере не существует.
6. **Скоуп один.** Если понадобится больше — это новая верификация Google, а не строчка в коде.

## Что осталось нерешённым на уровне портала

- `wardrobe-app` пока не использует `shared/shell.js` и `shared/theme.css`: у него свой хедер
  и своя монохромная тема. Это осознанно, чтобы не ломать готовый дизайн; новые приложения
  начинают сразу с `shell.js` + `theme.css`.
- UI-диалог для смены аккаунта: в гардеробе сейчас `window.confirm`, в новых приложениях — нормальный диалог.
- Кнопка «скачать мои данные» есть только как `store.exportJSON()` — интерфейс появится в новых приложениях.
- `wardrobe-app/js/drive.js` — временный адаптер. Новые приложения НЕ копируют его:
  они используют `shared/store.js` напрямую.
- В гардеробе образы (`outfits.json`) версионируются и получают надгробия, но через отдельный адаптер;
  в новых приложениях это должно быть сразу частью модели данных.
- Очистка старых надгробий и в Drive, а не только локально.
