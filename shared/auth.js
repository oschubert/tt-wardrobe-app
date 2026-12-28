// Google sign-in for the whole portal.
//
// One OAuth client ID, one scope (drive.file), every app on oschubertt.com.
// Add a new app = add nothing here. New *domain* = one line in Google Cloud
// (Authorized JavaScript origins).
//
//   <script src="https://accounts.google.com/gsi/client" async></script>
//   import { createAuth } from '/shared/auth.js';
//   const auth = createAuth({ onChange: () => renderButton() });
//   await auth.signIn();            // user gesture -> popup
//   await auth.trySilentSignIn();   // on page load, no popup, resolves false if not possible
//   auth.getToken();                // current access token or null
//   auth.account();                 // { sub, email, name } of the last sign-in
//
// Access tokens live ~1 hour and are kept in memory only. The *account* is
// persisted so that a second Google account on the same device is detected
// instead of silently mixing data (see drive.js: AccountMismatchError).

export const PORTAL_CLIENT_ID = '625194071268-jjriu70c3ojaogm22a9r7tt62mc4bv3m.apps.googleusercontent.com';
export const PORTAL_SCOPE = 'https://www.googleapis.com/auth/drive.file';

const ACCOUNT_KEY = 'portal-account';
const DRIVE_ABOUT = 'https://www.googleapis.com/drive/v3/about?fields=user(displayName,emailAddress,permissionId)';

export class AuthError extends Error {
  constructor(code, message) { super(message || code); this.name = 'AuthError'; this.code = code; }
}

function readAccount() {
  try { return JSON.parse(localStorage.getItem(ACCOUNT_KEY) || 'null'); } catch (e) { return null; }
}
function writeAccount(value) {
  try {
    if (value) localStorage.setItem(ACCOUNT_KEY, JSON.stringify(value));
    else localStorage.removeItem(ACCOUNT_KEY);
  } catch (e) {}
}

function waitForGis(timeout = 8000) {
  return new Promise((resolve, reject) => {
    const started = Date.now();
    (function poll() {
      if (window.google?.accounts?.oauth2) return resolve(window.google.accounts.oauth2);
      if (Date.now() - started > timeout) return reject(new AuthError('no_gis', 'Google sign-in library did not load'));
      setTimeout(poll, 120);
    })();
  });
}

export function createAuth({ clientId = PORTAL_CLIENT_ID, scope = PORTAL_SCOPE, onChange, onError } = {}) {
  let token = null;
  let tokenExpiresAt = 0;
  let account = readAccount();
  let tokenClient = null;
  let pending = null;

  const notify = () => { try { onChange?.(state()); } catch (e) { console.warn(e); } };

  function state() {
    return { signedIn: !!token, account, tokenExpiresAt };
  }

  function clearToken() {
    token = null;
    tokenExpiresAt = 0;
  }

  async function fetchAccount(accessToken) {
    const res = await fetch(DRIVE_ABOUT, { headers: { Authorization: 'Bearer ' + accessToken } });
    if (!res.ok) throw new AuthError('about_failed', 'Drive ' + res.status);
    const data = await res.json();
    const user = data.user || {};
    return {
      sub: user.permissionId || user.emailAddress || 'unknown',
      email: user.emailAddress || '',
      name: user.displayName || '',
    };
  }

  async function ensureClient() {
    if (tokenClient) return tokenClient;
    const oauth2 = await waitForGis();
    tokenClient = oauth2.initTokenClient({
      client_id: clientId,
      scope,
      callback: () => {}, // replaced per request below
    });
    return tokenClient;
  }

  function requestToken({ prompt = '' } = {}) {
    // GIS allows one in-flight request; keep a single promise.
    if (pending) return pending;
    pending = (async () => {
      const tc = await ensureClient();
      return new Promise((resolve, reject) => {
        tc.callback = resp => {
          if (resp.error) {
            reject(new AuthError(resp.error, resp.error_description || resp.error));
            return;
          }
          token = resp.access_token;
          // expires_in is in seconds; keep a 60s safety margin
          tokenExpiresAt = Date.now() + Math.max(0, (Number(resp.expires_in) || 3600) - 60) * 1000;
          resolve(token);
        };
        try {
          tc.requestAccessToken({ prompt });
        } catch (e) {
          reject(new AuthError('request_failed', e.message));
        }
      });
    })().finally(() => { pending = null; });
    return pending;
  }

  async function signIn() {
    try {
      const accessToken = await requestToken({ prompt: '' });
      const previous = account;
      const fresh = await fetchAccount(accessToken);
      const changed = !!(previous && previous.sub && fresh.sub && previous.sub !== fresh.sub);
      account = fresh;
      writeAccount(account);
      notify();
      return { token: accessToken, account, accountChanged: changed, previousAccount: changed ? previous : null };
    } catch (e) {
      onError?.(e);
      throw e;
    }
  }

  async function trySilentSignIn() {
    if (!account) return false;
    if (token && Date.now() < tokenExpiresAt) return true;
    try {
      await requestToken({ prompt: '' });
      // A token alone does not tell us *who* signed in: the browser may be
      // logged into a different Google account than last time. Sync silently
      // only when the identity matches, otherwise fall back to an explicit
      // sign-in so the app can ask before mixing data.
      const fresh = await fetchAccount(token);
      if (account && account.sub && fresh.sub && account.sub !== fresh.sub) {
        clearToken();
        return false;
      }
      account = fresh;
      writeAccount(account);
      notify();
      return true;
    } catch (e) {
      clearToken();
      return false;
    }
  }

  function signOut() {
    const t = token;
    clearToken();
    try {
      if (t && window.google?.accounts?.oauth2) window.google.accounts.oauth2.revoke(t, () => {});
    } catch (e) {}
    notify();
  }

  function getToken() {
    if (token && Date.now() >= tokenExpiresAt) {
      clearToken();
      notify();
    }
    return token;
  }

  function rememberAccount(next) {
    account = next;
    writeAccount(account);
    notify();
  }

  return {
    state,
    signIn,
    trySilentSignIn,
    signOut,
    getToken,
    account: () => account,
    rememberAccount,
    invalidate: () => { clearToken(); notify(); },
    clientId,
    scope,
  };
}
