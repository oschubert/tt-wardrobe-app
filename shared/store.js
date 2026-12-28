// Local-first storage for app data.
//
// Rules that the whole portal follows:
//   1. The local IndexedDB is the source of truth for the UI. The app works
//      fully offline and fully without sign-in.
//   2. Every record carries `updatedAt` (ms). Merge is last-write-wins per
//      record, never "whoever synced last wins".
//   3. A deletion is a tombstone: { id, deleted: true, updatedAt }. Without it
//      a record deleted on the phone comes back from the laptop.
//   4. Each store belongs to exactly one Google account. If a different
//      account signs in on the same browser, the app must ask before mixing.
//
//   import { createStore } from '/shared/store.js';
//   const store = await createStore({ appId: 'wardrobe-app' }).init();

const SCHEMA_VERSION = 1;
const TOMBSTONE_TTL = 90 * 24 * 60 * 60 * 1000; // 90 days

export function createStore({ appId, dbName, version = SCHEMA_VERSION } = {}) {
  const name = dbName || 'portal-' + appId;
  let db = null;

  function open() {
    if (db) return Promise.resolve(db);
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(name, version);
      req.onupgradeneeded = () => {
        const d = req.result;
        if (!d.objectStoreNames.contains('items')) d.createObjectStore('items', { keyPath: 'id' });
        if (!d.objectStoreNames.contains('meta')) d.createObjectStore('meta');
      };
      req.onsuccess = () => { db = req.result; resolve(db); };
      req.onerror = () => reject(req.error);
    });
  }

  function tx(storeName, mode, fn) {
    return open().then(d => new Promise((resolve, reject) => {
      const t = d.transaction(storeName, mode);
      const s = t.objectStore(storeName);
      let out;
      try { out = fn(s); } catch (e) { reject(e); return; }
      t.oncomplete = () => {
        if (out && typeof out === 'object' && 'result' in out) resolve(out.result);
        else resolve(out);
      };
      t.onerror = t.onabort = () => reject(t.error);
    }));
  }

  const metaGet = key => tx('meta', 'readonly', s => s.get(key));
  const metaSet = (key, value) => tx('meta', 'readwrite', s => s.put(value, key));

  async function all() {
    const items = await tx('items', 'readonly', s => s.getAll());
    return items || [];
  }

  const live = async () => (await all()).filter(x => !x.deleted);
  const get = id => tx('items', 'readonly', s => s.get(id));

  async function put(item) {
    const now = Date.now();
    const record = { ...item, updatedAt: item.updatedAt || now };
    if (!record.id) record.id = crypto.randomUUID ? crypto.randomUUID() : String(now) + Math.random().toString(36).slice(2);
    if (!record.createdAt) record.createdAt = now;
    await tx('items', 'readwrite', s => s.put(record));
    return record;
  }

  async function del(id) {
    const existing = await get(id);
    const tomb = { ...(existing || { id }), deleted: true, updatedAt: Date.now() };
    delete tomb.blob; // keep the tombstone tiny
    await tx('items', 'readwrite', s => s.put(tomb));
    return tomb;
  }

  // Last-write-wins merge of the remote snapshot into the local one.
  // Returns what changed in both directions so the caller can push back.
  async function merge(remoteItems) {
    const local = await all();
    const byId = new Map(local.map(x => [x.id, x]));
    const pulled = [];
    const toPush = [];

    for (const remote of remoteItems) {
      if (!remote || !remote.id) continue;
      const mine = byId.get(remote.id);
      if (!mine) {
        await tx('items', 'readwrite', s => s.put(remote));
        pulled.push(remote.id);
        continue;
      }
      if ((remote.updatedAt || 0) > (mine.updatedAt || 0)) {
        await tx('items', 'readwrite', s => s.put({ ...remote }));
        pulled.push(remote.id);
      } else if ((mine.updatedAt || 0) > (remote.updatedAt || 0)) {
        toPush.push(mine);
      }
    }

    const remoteIds = new Set(remoteItems.map(x => x.id));
    for (const mine of local) {
      if (!remoteIds.has(mine.id)) toPush.push(mine);
    }
    return { pulled, toPush };
  }

  async function purgeTombstones(maxAge = TOMBSTONE_TTL) {
    const cutoff = Date.now() - maxAge;
    const items = await all();
    const old = items.filter(x => x.deleted && (x.updatedAt || 0) < cutoff);
    for (const x of old) await tx('items', 'readwrite', s => s.delete(x.id));
    return old.length;
  }

  async function exportJSON() {
    return {
      app: appId,
      schemaVersion: SCHEMA_VERSION,
      exportedAt: new Date().toISOString(),
      account: (await metaGet('accountId')) || null,
      items: await all(),
    };
  }

  async function importJSON(payload, { replace = false } = {}) {
    if (!payload || !Array.isArray(payload.items)) throw new Error('bad import payload');
    if (replace) await clear();
    for (const item of payload.items) await tx('items', 'readwrite', s => s.put(item));
    return payload.items.length;
  }

  async function clear() {
    await tx('items', 'readwrite', s => s.clear());
  }

  async function init() {
    await open();
    const v = await metaGet('schemaVersion');
    if (v !== SCHEMA_VERSION) await metaSet('schemaVersion', SCHEMA_VERSION);
    await purgeTombstones();
    return api;
  }

  const api = {
    appId,
    schemaVersion: SCHEMA_VERSION,
    init,
    all,
    live,
    get,
    put,
    del,
    merge,
    clear,
    exportJSON,
    importJSON,
    async accountId() { return (await metaGet('accountId')) || null; },
    async setAccountId(sub) { return metaSet('accountId', sub); },
    async lastSync() { return (await metaGet('lastSync')) || 0; },
    async markSynced() { return metaSet('lastSync', Date.now()); },
  };
  return api;
}
