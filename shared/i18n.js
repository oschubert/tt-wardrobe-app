// Shared i18n for apps. The landing page has its own dictionary (EN/DE) and
// does not import this file.
//
//   import { createI18n } from '/shared/i18n.js';
//   const i18n = createI18n({ dict: { en: {...}, de: {...}, ru: {...} } });
//   i18n.t('save')                       -> 'Save'
//   i18n.t('shown', { n: 3, total: 9 })  -> 'Showing: 3 of 9'
//   i18n.setLang('de');
//   i18n.applyStaticTexts();             // <button data-i18n="save">
//
// Every app keeps its own dictionary. Only the mechanism is shared, so a
// translation key can never be missing in one app because another app changed it.

export const LANGS = ['en', 'de', 'ru'];
export const LANG_LABEL = { en: 'EN', de: 'DE', ru: 'RU' };
const STORE_KEY = 'portal-lang';

export function storedLang(supported = LANGS, fallback = 'en') {
  let raw = '';
  try { raw = localStorage.getItem(STORE_KEY) || ''; } catch (e) {}
  if (raw && supported.includes(raw)) return raw;
  const nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
  return supported.includes(nav) ? nav : fallback;
}

export function createI18n({ dict, fallback = 'en', lang, onChange } = {}) {
  const supported = Object.keys(dict || {});
  const fb = supported.includes(fallback) ? fallback : supported[0];
  let current = supported.includes(lang) ? lang : storedLang(supported, fb);
  const listeners = new Set();
  if (onChange) listeners.add(onChange);

  function raw(key, l) {
    const table = dict[l] || {};
    return table[key] ?? (dict[fb] || {})[key];
  }

  function t(key, vars) {
    let s = raw(key, current);
    if (s == null) return key;
    if (typeof s === 'function') return s(vars || {});
    if (vars) s = String(s).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
    return s;
  }

  function setLang(l) {
    if (!supported.includes(l) || l === current) return;
    current = l;
    try { localStorage.setItem(STORE_KEY, l); } catch (e) {}
    applyStaticTexts();
    listeners.forEach(fn => fn(l));
    document.dispatchEvent(new CustomEvent('portal:lang', { detail: { lang: l } }));
  }

  function applyStaticTexts(root = document) {
    root.documentElement?.setAttribute('lang', current);
    root.querySelectorAll('[data-i18n]').forEach(el => {
      el.textContent = t(el.dataset.i18n);
    });
    root.querySelectorAll('[data-i18n-ph]').forEach(el => {
      el.placeholder = t(el.dataset.i18nPh);
    });
    root.querySelectorAll('[data-i18n-aria]').forEach(el => {
      el.setAttribute('aria-label', t(el.dataset.i18nAria));
    });
    root.querySelectorAll('[data-i18n-title]').forEach(el => {
      el.title = t(el.dataset.i18nTitle);
    });
    /* data-i18n-attr="aria-label:key,title:key2" — same syntax as the landing */
    root.querySelectorAll('[data-i18n-attr]').forEach(el => {
      el.dataset.i18nAttr.split(',').forEach(pair => {
        const parts = pair.split(':');
        if (parts.length === 2) el.setAttribute(parts[0].trim(), t(parts[1].trim()));
      });
    });
    root.querySelectorAll('[data-lang]').forEach(b => {
      b.setAttribute('aria-pressed', String(b.dataset.lang === current));
    });
  }

  return {
    t,
    get lang() { return current; },
    setLang,
    applyStaticTexts,
    onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    pick(obj) {
      // { en: 'Wardrobe', de: 'Kleiderschrank' } -> value for the current language
      if (obj == null) return '';
      if (typeof obj === 'string') return obj;
      return obj[current] ?? obj[fb] ?? Object.values(obj)[0] ?? '';
    },
  };
}
