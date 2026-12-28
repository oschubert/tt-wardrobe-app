// Photo pipeline for new wardrobe items.
//
// Everything here is plain canvas/Blob work except two optional helpers that are
// downloaded from a CDN the first time a photo is processed (browser-cached after
// that, never shipped in the repo):
//   BG_LIB - @imgly/background-removal, cuts the garment out of the photo
//   TF_LIB - @huggingface/transformers + CLIP, guesses the category
// Both fail soft: if the CDN is blocked or the device is offline the photo is saved
// as-is (only downscaled) and the category is picked by hand.

const BG_LIB = 'https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.5.5/dist/index.mjs';
const TF_LIB = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.1.0';
let bgFn = null, clf = null;

const MAX_SIDE = 800;
async function shrinkBlob(blob) {
  try {
    const bmp = await createImageBitmap(blob);
    const k = Math.min(1, MAX_SIDE / Math.max(bmp.width, bmp.height));
    const w = Math.max(1, Math.round(bmp.width * k));
    const h = Math.max(1, Math.round(bmp.height * k));
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    c.getContext('2d').drawImage(bmp, 0, 0, w, h);
    bmp.close?.();
    let out = await new Promise(r => c.toBlob(r, 'image/webp', 0.85));
    if (!out || out.type !== 'image/webp') out = await new Promise(r => c.toBlob(r, 'image/png'));
    return out || blob;
  } catch (e) {
    console.warn('Не удалось уменьшить фото, сохраняю как есть', e);
    return blob;
  }
}

async function trimBlob(blob) {
  try {
    const small = await shrinkBlob(blob);
    const bmp = await createImageBitmap(small);
    const W = bmp.width, H = bmp.height;
    const src = document.createElement('canvas');
    src.width = W; src.height = H;
    const sctx = src.getContext('2d', { willReadFrequently: true });
    sctx.drawImage(bmp, 0, 0);
    bmp.close?.();
    const d = sctx.getImageData(0, 0, W, H).data;
    let minX = W, minY = H, maxX = -1, maxY = -1;
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        if (d[(y * W + x) * 4 + 3] > 10) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
    if (maxX < 0) return small;
    const pad = Math.round(Math.max(maxX - minX, maxY - minY) * 0.03);
    const x0 = Math.max(0, minX - pad), y0 = Math.max(0, minY - pad);
    const x1 = Math.min(W - 1, maxX + pad), y1 = Math.min(H - 1, maxY + pad);
    const w = x1 - x0 + 1, h = y1 - y0 + 1;
    if (w >= W * 0.98 && h >= H * 0.98) return small;
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    c.getContext('2d').drawImage(src, x0, y0, w, h, 0, 0, w, h);
    let out = await new Promise(r => c.toBlob(r, 'image/webp', 0.85));
    if (!out || out.type !== 'image/webp') out = await new Promise(r => c.toBlob(r, 'image/png'));
    return out || small;
  } catch (e) {
    console.warn('Не удалось обрезать фон, сохраняю как есть', e);
    return shrinkBlob(blob);
  }
}

export async function removeBg(file) {
  try {
    bgFn ??= (await import(BG_LIB)).removeBackground;
    return await trimBlob(await bgFn(file));
  } catch (e) {
    console.warn('Удаление фона недоступно, сохраняю фото как есть', e);
    return shrinkBlob(file);
  }
}

function loadImg(src) {
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => res(img);
    img.onerror = rej;
    img.src = src;
  });
}

export async function dominantColor(blob) {
  try {
    const url = URL.createObjectURL(blob);
    const img = await loadImg(url);
    URL.revokeObjectURL(url);
    const c = document.createElement('canvas');
    c.width = c.height = 48;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, 48, 48);
    const px = ctx.getImageData(0, 0, 48, 48).data;
    let r = 0, g = 0, b = 0, n = 0;
    for (let i = 0; i < px.length; i += 4) {
      if (px[i + 3] > 200) { r += px[i]; g += px[i + 1]; b += px[i + 2]; n++; }
    }
    if (!n) return '';
    const rgb = [r / n, g / n, b / n];
    let best = '', bestD = Infinity;
    for (const col of COLORS.filter(c => c.id !== 'multi')) {
      const v = [1, 3, 5].map(i => parseInt(col.hex.slice(i, i + 2), 16));
      const d = (rgb[0] - v[0]) ** 2 + (rgb[1] - v[1]) ** 2 + (rgb[2] - v[2]) ** 2;
      if (d < bestD) { bestD = d; best = col.id; }
    }
    return best;
  } catch { return ''; }
}

export async function suggestCategory(blob, leaves = []) {
  try {
    clf ??= (async () => {
      const { pipeline, env } = await import(TF_LIB);
      env.allowLocalModels = false;
      return pipeline('zero-shot-image-classification', 'Xenova/clip-vit-base-patch32');
    })();
    const model = await clf;
    const url = URL.createObjectURL(blob);
    try {
      const labels = leaves.map(l => `a photo of ${l.hint}`);
      const out = await model(url, labels);
      const best = [...out].sort((a, b) => b.score - a.score)[0];
      const leaf = leaves.find(l => `a photo of ${l.hint}` === best.label);
      return { id: leaf?.id, score: best.score };
    } finally { URL.revokeObjectURL(url); }
  } catch { return null; }
}
