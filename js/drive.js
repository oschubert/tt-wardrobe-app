// Google Drive sync (scope: drive.file).
// One folder in the user's Drive holds <itemId>.json, the item images and outfits.json.
// Nothing in here touches the DOM: the caller passes the label helper, the toast
// helper, the local store and two hooks (onChange, onSignedIn).

const CONFIG = {
  clientId: '625194071268-jjriu70c3ojaogm22a9r7tt62mc4bv3m.apps.googleusercontent.com',
  folder: 'WardrobeApp', // folder inside the user's Drive that holds the JSON files
  scope: 'https://www.googleapis.com/auth/drive.file',
};

export function createDrive({ t, toast, db, onChange, onSignedIn, dropUrl }) {
  const API = 'https://www.googleapis.com/drive/v3/files';
  const UPLOAD = 'https://www.googleapis.com/upload/drive/v3/files';
  let token = null;
  let tokenClient = null;
  let folderId = null;

  const configured = () => !!CONFIG.clientId && !CONFIG.clientId.startsWith('PASTE_');
  const signedIn = () => !!token;

  function ensureClient() {
    if (tokenClient) return true;
    if (!configured()) { toast(t('driveNoId'), 'error'); return false; }
    if (!window.google?.accounts?.oauth2) { toast(t('driveNoLib'), 'error'); return false; }
    tokenClient = google.accounts.oauth2.initTokenClient({
      client_id: CONFIG.clientId,
      scope: CONFIG.scope,
      callback: async resp => {
        if (resp.error) { toast('Google: ' + resp.error, 'error'); return; }
        token = resp.access_token;
        onChange?.();
        try { await onSignedIn?.(); }
        catch (e) { toast('Drive: ' + e.message, 'error'); }
      },
    });
    return true;
  }

  function signIn() { if (ensureClient()) tokenClient.requestAccessToken(); }

  function signOut() {
    token = null;
    folderId = null;
    onChange?.();
  }

  async function req(url, opts = {}) {
    if (!token) throw new Error(t('driveNeedSignIn'));
    const res = await fetch(url, { ...opts, headers: { Authorization: 'Bearer ' + token, ...(opts.headers || {}) } });
    if (res.status === 401) { signOut(); throw new Error(t('driveNeedSignIn')); }
    if (!res.ok) throw new Error('Drive ' + res.status + ': ' + (await res.text()).slice(0, 200));
    return res;
  }

  async function list(query) {
    let out = [], pt = '';
    do {
      const url = `${API}?q=${encodeURIComponent(query)}&fields=${encodeURIComponent('nextPageToken,files(id,name)')}&pageSize=1000`
        + (pt ? `&pageToken=${encodeURIComponent(pt)}` : '');
      const r = await (await req(url)).json();
      out = out.concat(r.files || []);
      pt = r.nextPageToken || '';
    } while (pt);
    return out;
  }

  async function folder() {
    if (folderId) return folderId;
    const found = await list(`name='${CONFIG.folder}' and mimeType='application/vnd.google-apps.folder' and trashed=false`);
    if (found.length) return (folderId = found[0].id);
    const r = await req(`${API}?fields=id`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: CONFIG.folder, mimeType: 'application/vnd.google-apps.folder' }),
    });
    return (folderId = (await r.json()).id);
  }

  async function findByName(name) {
    const fid = await folder();
    const r = await list(`name='${name}' and '${fid}' in parents and trashed=false`);
    return r[0];
  }

  async function createFile(name, mime, body) {
    const fid = await folder();
    const boundary = 'wd' + Date.now().toString(36) + Math.random().toString(36).slice(2);
    const payload = new Blob([
      `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n`,
      JSON.stringify({ name, parents: [fid] }),
      `\r\n--${boundary}\r\nContent-Type: ${mime}\r\n\r\n`,
      body,
      `\r\n--${boundary}--`,
    ]);
    const r = await req(`${UPLOAD}?uploadType=multipart&fields=id`, {
      method: 'POST',
      headers: { 'Content-Type': `multipart/related; boundary=${boundary}` },
      body: payload,
    });
    return (await r.json()).id;
  }

  async function updateFile(fileId, mime, body) {
    await req(`${UPLOAD}/${fileId}?uploadType=media`, { method: 'PATCH', headers: { 'Content-Type': mime }, body });
  }

  async function readOutfits() {
    const f = await findByName('outfits.json');
    if (!f) return null;
    return await (await req(`${API}/${f.id}?alt=media`)).json();
  }

  async function writeOutfits(list) {
    const body = JSON.stringify(list);
    const existing = await findByName('outfits.json');
    if (existing) await updateFile(existing.id, 'application/json', body);
    else await createFile('outfits.json', 'application/json', body);
  }

  let outfitChain = Promise.resolve();
  function pushOutfits(list) {
    if (!signedIn()) return Promise.resolve();
    outfitChain = outfitChain
      .then(() => writeOutfits(list))
      .catch(e => toast('Drive: ' + e.message, 'error'));
    return outfitChain;
  }

  async function pushItem(item) {
    if (!signedIn()) return null;
    try {
      const fid = await folder();
      let imgName = item.imgName;
      if (!imgName) {
        imgName = `img-${item.id}-${Date.now()}`;
        const old = await list(`name contains 'img-${item.id}-' and '${fid}' in parents and trashed=false`);
        await createFile(imgName, item.blob.type || 'image/jpeg', item.blob);
        for (const f of old) await req(`${API}/${f.id}`, { method: 'DELETE' });
      }
      const meta = { ...item, imgName };
      delete meta.blob;
      const body = JSON.stringify(meta);
      const existing = await findByName(`${item.id}.json`);
      if (existing) await updateFile(existing.id, 'application/json', body);
      else await createFile(`${item.id}.json`, 'application/json', body);
      if (imgName !== item.imgName) await db.putLocal({ ...item, imgName });
      return imgName;
    } catch (e) { toast('Drive: ' + e.message, 'error'); return null; }
  }

  async function deleteItem(id) {
    if (!signedIn()) return;
    try {
      const fid = await folder();
      const files = await list(`(name='${id}.json' or name contains 'img-${id}-') and '${fid}' in parents and trashed=false`);
      for (const f of files) await req(`${API}/${f.id}`, { method: 'DELETE' });
    } catch (e) { toast('Drive: ' + e.message, 'error'); }
  }

  async function pull() {
    const fid = await folder();
    const files = await list(`'${fid}' in parents and trashed=false`);
    const remote = [];
    for (const m of files.filter(f => f.name.endsWith('.json') && f.name !== 'outfits.json')) {
      const data = await (await req(`${API}/${m.id}?alt=media`)).json();
      const imgFile = files.find(f => f.name === data.imgName);
      if (imgFile) remote.push({ data, imgFile });
    }
    const ids = new Set(remote.map(r => r.data.id));
    const locals = await db.all();
    for (const it of locals) {
      if (!ids.has(it.id)) await pushItem({ ...it });
    }
    for (const { data, imgFile } of remote) {
      const local = locals.find(x => x.id === data.id);
      if (local && local.imgName === data.imgName) {
        await db.putLocal({ ...local, ...data, blob: local.blob });
      } else {
        const blob = await (await req(`${API}/${imgFile.id}?alt=media`)).blob();
        await db.putLocal({ ...data, blob });
        dropUrl?.(data.id);
      }
    }
  }

  return { signIn, signOut, signedIn, pushItem, deleteItem, pushOutfits, readOutfits, pull };
}
