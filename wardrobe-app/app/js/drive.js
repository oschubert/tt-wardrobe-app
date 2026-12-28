// Google Drive sync for the wardrobe app.
//
// This used to be a 190-line copy of the sync engine. It is now a thin adapter:
// /shared/auth.js owns sign-in, /shared/drive.js owns the Drive protocol, and
// this file only translates the wardrobe's local store into the portal contract.
// Same public API as before, so app.js is untouched.

import { createAuth } from '/shared/auth.js';
import { createDrive as createPortalDrive } from '/shared/drive.js';

const APP_ID = 'wardrobe-app';       // = /shared Drive folder = /wardrobe-app/
const ACCOUNT_KEY = 'wardrobe-account';
const SYNC_KEY = 'wardrobe-last-sync';

const ls = {
  get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} },
};

export function createDrive({ t, toast, db, onChange, onSignedIn, dropUrl }) {
  const auth = createAuth({ onChange: () => onChange?.() });

  /* The wardrobe's own IndexedDB understands all/putLocal/delLocal. Wrap it into
     the store shape that /shared/drive.js expects (all / put / merge / meta). */
  const store = {
    all: async () => (await db.all()).filter(x => !x.deleted),
    put: item => db.putLocal(item),

    async merge(remote) {
      const locals = (await db.all()).filter(x => !x.deleted);
      const byId = new Map(locals.map(x => [x.id, x]));
      const pulled = [];
      const toPush = [];

      for (const rec of remote) {
        if (!rec || !rec.id) continue;
        if (rec.deleted) {
          await db.delLocal(rec.id);
          dropUrl?.(rec.id);
          pulled.push(rec.id);
          continue;
        }
        const mine = byId.get(rec.id);
        if (!mine || (rec.updatedAt || 0) > (mine.updatedAt || 0)) {
          await db.putLocal(rec);
          dropUrl?.(rec.id);   // blob changed -> drop the cached object URL
          pulled.push(rec.id);
        } else if ((mine.updatedAt || 0) > (rec.updatedAt || 0)) {
          toPush.push(mine);
        }
      }

      const remoteIds = new Set(remote.map(x => x.id));
      for (const mine of locals) if (!remoteIds.has(mine.id)) toPush.push(mine);
      return { pulled, toPush };
    },

    async accountId() { return ls.get(ACCOUNT_KEY); },
    async setAccountId(sub) { ls.set(ACCOUNT_KEY, sub); },
    async lastSync() { return Number(ls.get(SYNC_KEY) || 0); },
    async markSynced() { ls.set(SYNC_KEY, String(Date.now())); },
  };

  const drive = createPortalDrive({ appId: APP_ID, getToken: auth.getToken, store, t, toast });

  async function guardAccount(account) {
    const sub = account?.sub;
    if (!sub) return true;
    const stored = await store.accountId();
    if (!stored) { await store.setAccountId(sub); return true; }
    if (stored === sub) return true;

    const email = account?.email || sub;
    const ok = window.confirm(
      `В Google вошёл аккаунт ${email}.\n\n` +
      'Данные на этом устройстве были сохранены под другим аккаунтом Google.\n\n' +
      'OK — загрузить эти данные в новый аккаунт.\n' +
      'Отмена — ничего не синхронизировать (данные останутся только на устройстве).'
    );
    if (ok) { await store.setAccountId(sub); return true; }
    return false;
  }

  async function signIn() {
    let res;
    try {
      res = await auth.signIn();
    } catch (e) {
      toast('Google: ' + e.message, 'error');
      return;
    }
    onChange?.();
    if (await guardAccount(res.account)) await onSignedIn?.();
  }

  function signOut() {
    auth.signOut();
    onChange?.();
  }

  async function pushItem(item) {
    if (!auth.getToken()) return null;
    const record = { ...item, updatedAt: item.updatedAt || Date.now() };
    // persist updatedAt locally so the next merge compares like with like
    await db.putLocal(record);
    const saved = await drive.push(record);
    const imgName = saved?.imgName || record.imgName || null;
    // app.js updates its in-memory list from the returned imgName
    if (imgName && imgName !== item.imgName) await db.putLocal({ ...record, imgName });
    return imgName;
  }

  async function deleteItem(id) {
    if (!auth.getToken()) return;
    try { await drive.remove(id); } catch (e) { toast('Drive: ' + e.message, 'error'); }
  }

  /* Outfits: a separate file with per-outfit versions and tombstones.
     app.js keeps them in localStorage and hands over the whole list, so this
     adapter derives what changed: a changed outfit gets a new updatedAt, an id
     that disappeared becomes a tombstone. Without that, deleting an outfit on
     one device resurrects it on the next pull. */

  const OUTFITS = 'wardrobe-outfits';
  const OUTFIT_STAMP = 'wardrobe-outfit-stamps';      // { id: { ts, sig } }
  const OUTFIT_IDS = 'wardrobe-outfit-ids';           // last pushed ids
  const OUTFIT_TOMB = 'wardrobe-outfit-tombstones';   // { id: ts }
  const TOMB_TTL = 90 * 24 * 60 * 60 * 1000;

  const readLS = (k, fb) => {
    try { return JSON.parse(ls.get(k) || '') ?? fb; } catch (e) { return fb; }
  };
  const sigOf = o => JSON.stringify([o.name ?? '', o.slots ?? null, o.seasons ?? null]);

  let outfitChain = Promise.resolve();

  function pushOutfits(list) {
    if (!auth.getToken()) return Promise.resolve();
    outfitChain = outfitChain
      .then(async () => {
        const stamps = readLS(OUTFIT_STAMP, {});
        const tombstones = readLS(OUTFIT_TOMB, {});
        const prevIds = readLS(OUTFIT_IDS, []);
        const nowIds = list.map(o => o.id);
        const now = Date.now();

        const items = list.map(o => {
          const sig = sigOf(o);
          const prev = stamps[o.id];
          const ts = prev && prev.sig === sig ? prev.ts : now;
          stamps[o.id] = { ts, sig };
          delete tombstones[o.id];          // it exists again
          return { ...o, updatedAt: ts };
        });

        for (const id of prevIds) {
          if (!nowIds.includes(id)) tombstones[id] = now;
        }
        for (const [id, ts] of Object.entries(tombstones)) {
          if (now - ts > TOMB_TTL) delete tombstones[id];
        }

        // persist first: a failed upload must not lose the local version stamp
        ls.set(OUTFIT_STAMP, JSON.stringify(stamps));
        ls.set(OUTFIT_IDS, JSON.stringify(nowIds));
        ls.set(OUTFIT_TOMB, JSON.stringify(tombstones));

        await drive.writeJSON('outfits.json', {
          schemaVersion: 1,
          updatedAt: now,
          items,
          deleted: tombstones,
        });
      })
      .catch(e => toast('Drive: ' + e.message, 'error'));
    return outfitChain;
  }

  async function readOutfits() {
    if (!auth.getToken()) return null;
    const remote = await drive.readJSON('outfits.json');
    if (!remote) return null;

    // backwards compatible with the old plain-array file
    const items = Array.isArray(remote) ? remote : remote.items || [];
    const deleted = Array.isArray(remote) ? {} : remote.deleted || {};

    const stamps = readLS(OUTFIT_STAMP, {});
    const tombstones = readLS(OUTFIT_TOMB, {});
    const local = readLS(OUTFITS, []);
    const localById = new Map(local.map(o => [o.id, o]));
    const out = new Map();

    for (const [id, o] of localById) {
      const stamp = stamps[id]?.ts || 0;
      if (deleted[id] && deleted[id] >= stamp) { tombstones[id] = deleted[id]; continue; }
      out.set(id, o);
    }

    for (const o of items) {
      if (!o || !o.id) continue;
      const remoteTs = o.updatedAt || 0;
      if (deleted[o.id] && deleted[o.id] >= remoteTs) { tombstones[o.id] = deleted[o.id]; continue; }
      const localTs = stamps[o.id]?.ts || 0;
      if (!out.has(o.id) || remoteTs > localTs) {
        out.set(o.id, { ...o, updatedAt: remoteTs });
        stamps[o.id] = { ts: remoteTs, sig: sigOf(o) };
      }
    }

    ls.set(OUTFIT_STAMP, JSON.stringify(stamps));
    ls.set(OUTFIT_TOMB, JSON.stringify(tombstones));
    return Array.from(out.values());
  }

  async function pull() {
    if (!auth.getToken()) return;
    await drive.sync();
  }

  // Restore the session quietly on load so the first tap is not needed and the
  // data is fresh. Toast is expected here: it comes from onSignedIn in app.js.
  if (auth.account()) {
    setTimeout(async () => {
      const ok = await auth.trySilentSignIn();
      if (ok) { onChange?.(); await onSignedIn?.(); }
    }, 400);
  }

  return {
    signIn,
    signOut,
    signedIn: () => auth.state().signedIn,
    pushItem,
    deleteItem,
    pushOutfits,
    readOutfits,
    pull,
  };
}
