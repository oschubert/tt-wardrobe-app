// Google Drive sync for every portal app (scope: drive.file).
//
// Layout in the user's Drive — one visible folder for the whole portal:
//   Creative Universe/
//     <appId>/
//       index.json          { schemaVersion, updatedAt, accountSub, items: { id: updatedAt } }
//       item-<id>.json      one record per file, always with updatedAt
//       img-<id>-<ts>.<ext> images that belong to a record
//       <anything>.json     extra app files through readJSON/writeJSON
//
// Why index.json: one small read tells us which records changed, so a sync of
// 300 items costs a handful of requests instead of one per item.
//
//   import { createDrive } from '/shared/drive.js';
//   const drive = createDrive({ appId: 'wardrobe-app', getToken: auth.getToken, store, t, toast });
//   await drive.sync();

export const DEFAULT_ROOT = 'Creative Universe';
const API = 'https://www.googleapis.com/drive/v3/files';
const UPLOAD = 'https://www.googleapis.com/upload/drive/v3/files';
const FOLDER_MIME = 'application/vnd.google-apps.folder';

export class DriveError extends Error {
  constructor(code, message) { super(message || code); this.name = 'DriveError'; this.code = code; }
}
export class AuthExpiredError extends DriveError {
  constructor() { super('auth_expired', 'Google session expired'); this.name = 'AuthExpiredError'; }
}
export class AccountMismatchError extends DriveError {
  constructor(remoteAccount, localAccount) {
    super('account_mismatch', 'Drive folder belongs to a different Google account');
    this.remoteAccount = remoteAccount;
    this.localAccount = localAccount;
  }
}

export function createDrive({ appId, getToken, store, t = k => k, toast, rootName = DEFAULT_ROOT, onChange } = {}) {
  if (!appId) throw new Error('createDrive: appId is required');
  let appFolderId = null;
  let fileMap = null;      // name -> { id }
  let indexData = null;    // last index.json read
  let busy = false;

  const notify = () => { try { onChange?.(); } catch (e) { console.warn(e); } };

  async function req(url, opts = {}) {
    const token = getToken?.();
    if (!token) throw new AuthExpiredError();
    const headers = { Authorization: 'Bearer ' + token, ...(opts.headers || {}) };
    const res = await fetch(url, { ...opts, headers });
    if (res.status === 401) throw new AuthExpiredError();
    if (!res.ok) throw new DriveError('http_' + res.status, 'Drive ' + res.status + ': ' + (await res.text()).slice(0, 200));
    return res;
  }

  async function listAll(query) {
    const out = [];
    let pageToken = '';
    do {
      const url = `${API}?q=${encodeURIComponent(query)}`
        + `&fields=${encodeURIComponent('nextPageToken,files(id,name,modifiedTime,size)')}`
        + '&pageSize=1000'
        + (pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : '');
      const data = await (await req(url)).json();
      out.push(...(data.files || []));
      pageToken = data.nextPageToken || '';
    } while (pageToken);
    return out;
  }

  async function ensureFolder(name, parentId) {
    const parentClause = parentId ? ` and '${parentId}' in parents` : '';
    const found = await listAll(`name='${name.replace(/'/g, "\\'")}' and mimeType='${FOLDER_MIME}'${parentClause} and trashed=false`);
    if (found.length) return found[0].id;
    const body = { name, mimeType: FOLDER_MIME };
    if (parentId) body.parents = [parentId];
    const res = await req(`${API}?fields=id`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    return (await res.json()).id;
  }

  async function ensureAppFolder() {
    if (appFolderId) return appFolderId;
    const rootId = await ensureFolder(rootName, null);
    appFolderId = await ensureFolder(appId, rootId);
    return appFolderId;
  }

  async function refreshFileMap() {
    const parent = await ensureAppFolder();
    const files = await listAll(`'${parent}' in parents and trashed=false`);
    fileMap = new Map(files.map(f => [f.name, { id: f.id, size: Number(f.size || 0) }]));
    return fileMap;
  }

  async function findFile(name) {
    if (!fileMap) await refreshFileMap();
    return fileMap.get(name) || null;
  }

  async function createFile(name, mime, body) {
    const parent = await ensureAppFolder();
    const boundary = 'portal' + Date.now().toString(36) + Math.random().toString(36).slice(2);
    const payload = new Blob([
      `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n`,
      JSON.stringify({ name, parents: [parent] }),
      `\r\n--${boundary}\r\nContent-Type: ${mime}\r\n\r\n`,
      body,
      `\r\n--${boundary}--`,
    ]);
    const res = await req(`${UPLOAD}?uploadType=multipart&fields=id`, {
      method: 'POST',
      headers: { 'Content-Type': `multipart/related; boundary=${boundary}` },
      body: payload,
    });
    const id = (await res.json()).id;
    fileMap?.set(name, { id });
    return id;
  }

  async function updateMedia(fileId, mime, body) {
    await req(`${UPLOAD}/${fileId}?uploadType=media`, {
      method: 'PATCH',
      headers: { 'Content-Type': mime },
      body,
    });
  }

  async function putFile(name, mime, body) {
    const existing = await findFile(name);
    if (existing) await updateMedia(existing.id, mime, body);
    else await createFile(name, mime, body);
  }

  async function deleteFileByName(name) {
    const existing = await findFile(name);
    if (!existing) return;
    await req(`${API}/${existing.id}`, { method: 'DELETE' });
    fileMap?.delete(name);
  }

  async function readJSON(name) {
    const existing = await findFile(name);
    if (!existing) return null;
    return await (await req(`${API}/${existing.id}?alt=media`)).json();
  }

  const writeJSON = (name, value) => putFile(name, 'application/json', JSON.stringify(value));

  const itemFile = id => `item-${id}.json`;

  async function readIndex() {
    if (indexData) return indexData;
    indexData = (await readJSON('index.json')) || null;
    return indexData;
  }

  async function writeIndex(items, accountSub) {
    const payload = {
      schemaVersion: 1,
      updatedAt: Date.now(),
      accountSub: accountSub || indexData?.accountSub || null,
      items,
    };
    indexData = payload;
    await writeJSON('index.json', payload);
    return payload;
  }

  async function uploadImage(item) {
    const mime = item.blob?.type || 'image/webp';
    const ext = (mime.split('/')[1] || 'webp').replace('jpeg', 'jpg');
    const name = `img-${item.id}-${Date.now()}.${ext}`;
    await createFile(name, mime, item.blob);
    // drop older images of the same record
    for (const key of Array.from(fileMap.keys())) {
      if (key !== name && key.startsWith(`img-${item.id}-`)) await deleteFileByName(key);
    }
    return name;
  }

  async function push(item) {
    if (!getToken()) return null;
    await ensureAppFolder();
    if (!fileMap) await refreshFileMap();

    const record = { ...item };
    const blob = record.blob;
    delete record.blob;
    if (!record.updatedAt) record.updatedAt = Date.now();

    // Re-upload when the image is missing in *this* folder. This also covers the
    // case of an app that moved to a new folder (or a fresh device): the record
    // already has imgName, but the file itself still has to exist here.
    if (blob && (!record.imgName || !fileMap.has(record.imgName))) {
      record.imgName = await uploadImage({ id: record.id, blob });
    }

    await writeJSON(itemFile(record.id), record);

    const idx = (await readIndex()) || { items: {}, accountSub: await store?.accountId?.() };
    idx.items = { ...(idx.items || {}), [record.id]: record.updatedAt };
    await writeIndex(idx.items, idx.accountSub);

    if (record.imgName && record.imgName !== item.imgName && store) {
      await store.put({ ...item, imgName: record.imgName });
    }
    return record;
  }

  async function remove(id, updatedAt = Date.now()) {
    if (!getToken()) return;
    await ensureAppFolder();
    if (!fileMap) await refreshFileMap();
    // Tombstone stays in the folder so other devices learn about the deletion.
    await writeJSON(itemFile(id), { id, deleted: true, updatedAt });
    for (const key of Array.from(fileMap.keys())) {
      if (key.startsWith(`img-${id}-`)) await deleteFileByName(key);
    }
    const idx = (await readIndex());
    if (idx) {
      idx.items = { ...(idx.items || {}), [id]: updatedAt };
      await writeIndex(idx.items, idx.accountSub);
    }
  }

  async function downloadRecord(id, remoteUpdatedAt) {
    const record = await readJSON(itemFile(id));
    if (!record) return null;
    if (record.imgName) {
      const file = await findFile(record.imgName);
      if (file) {
        const blob = await (await req(`${API}/${file.id}?alt=media`)).blob();
        record.blob = blob;
      }
    }
    record.updatedAt = record.updatedAt || remoteUpdatedAt || Date.now();
    return record;
  }

  async function sync() {
    if (busy) return { skipped: true };
    if (!getToken()) throw new AuthExpiredError();
    busy = true;
    notify();
    try {
      await ensureAppFolder();
      await refreshFileMap();

      const localAccount = await store?.accountId?.();
      const remote = await readIndex();
      if (remote?.accountSub && localAccount && remote.accountSub !== localAccount) {
        throw new AccountMismatchError(remote.accountSub, localAccount);
      }

      const remoteItems = remote?.items || {};
      const localItems = (await store.all());
      const localMap = new Map(localItems.map(x => [x.id, x]));

      const toDownload = Object.entries(remoteItems)
        .filter(([id, ts]) => {
          const mine = localMap.get(id);
          return !mine || (ts || 0) > (mine.updatedAt || 0);
        })
        .map(([id, ts]) => ({ id, ts }));

      const downloaded = [];
      for (const { id, ts } of toDownload) {
        const record = await downloadRecord(id, ts);
        if (record) downloaded.push(record);
      }

      const merged = await store.merge(downloaded);

      for (const item of merged.toPush) {
        if (item.deleted) await remove(item.id, item.updatedAt);
        else await push(item);
      }

      // Re-read after pushes: image uploads can rewrite a record's imgName.
      const finalIndex = { ...remoteItems };
      for (const item of await store.all()) {
        finalIndex[item.id] = Math.max(finalIndex[item.id] || 0, item.updatedAt || 0);
      }
      await writeIndex(finalIndex, localAccount || remote?.accountSub);
      await store?.markSynced?.();
      return { pulled: merged.pulled.length, pushed: merged.toPush.length, downloaded: downloaded.length };
    } finally {
      busy = false;
      notify();
    }
  }

  return {
    sync,
    push,
    remove,
    readJSON,
    writeJSON,
    async status() {
      return {
        busy,
        hasToken: !!getToken?.(),
        folderId: appFolderId,
        files: fileMap ? fileMap.size : null,
        lastSync: (await store?.lastSync?.()) || 0,
      };
    },
    reset() { appFolderId = null; fileMap = null; indexData = null; },
  };
}
