// Launcher: renders /apps.json into a plain typographic grid.
// No icons, no decoration — the same card language as the landing page.
(function () {
  const KEY = 'portal-lang';
  const LANGS = ['en', 'de', 'ru'];
  const FB = 'en';

  const UI = {
    en: {
      kicker: 'My personal',
      lede: 'Small apps for everyday life. Pick one — nothing to install, your data stays in your own Google Drive.',
      about: 'About me',
      nav_impressum: 'Impressum',
      nav_datenschutz: 'Datenschutz',
      footer_legal: 'Legal',
      empty: 'Could not load the app list. If you opened this file directly, serve it over http:// — absolute paths do not work from file://',
      soon: 'soon',
    },
    de: {
      kicker: 'Mein persönliches',
      lede: 'Kleine Apps für den Alltag. Such dir eine aus — nichts zu installieren, deine Daten bleiben in deinem eigenen Google Drive.',
      about: 'Über mich',
      nav_impressum: 'Impressum',
      nav_datenschutz: 'Datenschutz',
      footer_legal: 'Rechtliches',
      empty: 'Die App-Liste konnte nicht geladen werden. Wenn du die Datei direkt geöffnet hast: über http:// ausliefern — absolute Pfade funktionieren unter file:// nicht',
      soon: 'bald',
    },
    ru: {
      kicker: 'Моё личное',
      lede: 'Маленькие приложения на каждый день. Выбери любое — ничего устанавливать не нужно, данные остаются в твоём Google Drive.',
      about: 'Обо мне',
      nav_impressum: 'Impressum',
      nav_datenschutz: 'Datenschutz',
      footer_legal: 'Правовая информация',
      empty: 'Не удалось загрузить список приложений. Если ты открыла файл напрямую — нужен http://, абсолютные пути из file:// не работают',
      soon: 'скоро',
    },
  };

  let lang = FB;
  try {
    const stored = localStorage.getItem(KEY);
    if (LANGS.includes(stored)) lang = stored;
  } catch (e) {}

  const pick = obj => (obj == null ? '' : typeof obj === 'string' ? obj : obj[lang] ?? obj[FB] ?? Object.values(obj)[0] ?? '');

  function applyStatic() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const value = UI[lang][el.dataset.i18n];
      if (value) el.textContent = value;
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(el => {
      el.dataset.i18nAttr.split(',').forEach(pair => {
        const parts = pair.split(':');
        if (parts.length === 2) el.setAttribute(parts[0].trim(), UI[lang][parts[1].trim()] || '');
      });
    });
    document.querySelectorAll('[data-lang]').forEach(b => {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
  }

  function render(apps) {
    const grid = document.getElementById('grid');
    grid.innerHTML = '';
    for (const app of apps) {
      const soon = app.status === 'soon';
      const external = !!app.external;
      const el = document.createElement(soon ? 'div' : 'a');
      el.className = 'app' + (soon ? ' is-soon' : '');

      if (!soon) {
        el.href = app.path;
        if (external) {
          el.target = '_blank';
          el.rel = 'noopener';
        }
      } else {
        el.setAttribute('aria-disabled', 'true');
      }

      const title = pick(app.title);
      const parts = [pick(app.kind), title, soon ? UI[lang].soon : ''].filter(Boolean);
      el.setAttribute('aria-label', parts.join(' — '));

      el.innerHTML = [
        `<span class="k">${pick(app.kind)}</span>`,
        `<span class="t">${title}</span>`,
        `<span class="desc">${pick(app.desc)}</span>`,
        `<span class="go">${soon ? UI[lang].soon : pick(app.cta) + ' \u2192'}</span>`,
      ].join('');

      const li = document.createElement('li');
      li.appendChild(el);
      grid.appendChild(li);
    }
  }

  function setLang(next) {
    if (!LANGS.includes(next) || next === lang) return;
    lang = next;
    try { localStorage.setItem(KEY, next); } catch (e) {}
    applyStatic();
    load();
  }

  async function load() {
    const empty = document.getElementById('empty');
    try {
      const res = await fetch('/apps.json', { cache: 'no-cache' });
      if (!res.ok) throw new Error(res.status);
      const data = await res.json();
      render(Array.isArray(data) ? data : data.apps || []);
      empty.hidden = true;
    } catch (e) {
      empty.hidden = false;
    }
  }

  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-lang]');
    if (btn) setLang(btn.dataset.lang);
  });

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  applyStatic();
  load();

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
  }
})();
