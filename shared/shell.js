// Shared top bar for every app: back to the portal, app title, sign-in, theme.
// No dependencies and no ES module on purpose, so any page can use it:
//   <script src="/shared/shell.js" defer></script>
//   <script>window.addEventListener('DOMContentLoaded', () => PortalShell.mount({
//     appId: 'wardrobe-app', title: 'Wardrobe', accent: '#111111'
//   }));</script>
//
// The bar is UI only. The sign-in button dispatches a `portal:signin` event and
// the app decides what to do with auth.js — shell.js never touches the token.
(function () {
  const ICON_MENU =
    '<svg class="p-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">'
    + '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/>'
    + '<rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>';
  const ICON_BACK =
    '<svg class="p-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
    + '<path d="M15 18l-6-6 6-6"/></svg>';
  const ICON_USER =
    '<svg class="p-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">'
    + '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/></svg>';
  const ICON_MOON =
    '<svg class="p-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
    + '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  const ICON_SUN =
    '<svg class="p-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">'
    + '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';

  const THEME_KEY = 'portal-theme';

  function currentTheme() {
    const stored = (() => { try { return localStorage.getItem(THEME_KEY); } catch (e) { return null; } })();
    if (stored) return stored;
    return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
  }

  function mount({ appId, title, accent, signedIn = false, showTheme = true, showSignIn = true, labels }) {
    const L = { signIn: 'Sign in', signedIn: 'Synced', ...(labels || {}) };
    if (accent) document.documentElement.style.setProperty('--p-accent', accent);
    applyTheme(currentTheme());

    const header = document.createElement('header');
    header.className = 'p-shell';
    header.innerHTML = [
      '<a class="p-shell__brand" href="/apps/" aria-label="All apps">',
      ICON_BACK,
      '</a>',
      `<h1 class="p-shell__title">${title || appId || 'App'}</h1>`,
      '<span class="p-shell__spacer"></span>',
      showSignIn
        ? `<button type="button" class="p-btn" id="pSignIn" aria-pressed="${signedIn}">${ICON_USER}<span></span></button>`
        : '',
      showTheme ? `<button type="button" class="p-icon-btn" id="pTheme" aria-label="Theme">${ICON_MOON}</button>` : '',
      `<a class="p-shell__menu" href="/apps/" aria-label="All apps">${ICON_MENU}</a>`,
    ].filter(Boolean).join('');

    const main = document.querySelector('main');
    if (main && main.parentNode) main.parentNode.insertBefore(header, main);
    else document.body.prepend(header);

    const themeBtn = header.querySelector('#pTheme');
    if (themeBtn) {
      const paint = () => {
        const dark = document.documentElement.dataset.theme === 'dark';
        themeBtn.innerHTML = dark ? ICON_SUN : ICON_MOON;
        themeBtn.setAttribute('aria-pressed', String(dark));
      };
      paint();
      themeBtn.addEventListener('click', () => {
        applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
        paint();
        document.dispatchEvent(new CustomEvent('portal:theme'));
      });
    }

    const signBtn = header.querySelector('#pSignIn');
    if (signBtn) {
      const setLabel = isIn => {
        signBtn.setAttribute('aria-pressed', String(isIn));
        signBtn.querySelector('span').textContent = isIn ? L.signedIn : L.signIn;
        signBtn.setAttribute('aria-label', isIn ? L.signedIn : L.signIn);
      };
      setLabel(signedIn);
      signBtn.addEventListener('click', () => {
        document.dispatchEvent(new CustomEvent('portal:signin', { detail: { appId } }));
      });
    }

    document.addEventListener('portal:auth', e => {
      if (signBtn) signBtn.setAttribute('aria-pressed', String(!!e.detail?.signedIn));
    });

    return header;
  }

  window.PortalShell = { mount, applyTheme, currentTheme };
})();
