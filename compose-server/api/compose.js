// GET /api/compose?k=<base64url của {"u":[link ảnh...],"f":"id_khung"}>
// Trả về ảnh JPEG đã ghép vào khung.
const { compose } = require("../lib/compose");

const FRAME_BASES = (process.env.FRAME_BASES ||
  "https://raw.githubusercontent.com/carrotcoder04/CarrotLocket/refs/heads/main/photobooth," +
  "https://raw.githubusercontent.com/camt39/LocketGold/main/images")
  .split(",").map(s => s.trim().replace(/\/+$/, "")).filter(Boolean);

// Chỉ tải ảnh từ máy chủ lưu trữ của Locket, để API này không bị dùng tải link tuỳ ý.
const PHOTO_HOSTS = (process.env.ALLOWED_PHOTO_HOSTS ||
  "firebasestorage.googleapis.com,storage.googleapis.com,*.locketcamera.com,*.locket.camera")
  .split(",").map(s => s.trim().toLowerCase()).filter(Boolean);

const MAX_PHOTOS = 8;
const MAX_BYTES = 15 * 1024 * 1024;
const FETCH_TIMEOUT_MS = 15000;

class HttpError extends Error {
  constructor(status, code) { super(code); this.status = status; this.code = code; }
}

function hostAllowed(host) {
  host = host.toLowerCase();
  return PHOTO_HOSTS.some(p => p.startsWith("*.") ? host.endsWith(p.slice(1)) : host === p);
}

function decodeKey(k) {
  if (!k) throw new HttpError(400, "missing k");
  let payload;
  try {
    const b64 = k.replace(/-/g, "+").replace(/_/g, "/");
    payload = JSON.parse(Buffer.from(b64, "base64").toString("utf8"));
  } catch (e) { throw new HttpError(400, "bad k"); }
  const f = String(payload && payload.f || "");
  if (!/^[A-Za-z0-9_-]{1,100}$/.test(f)) throw new HttpError(400, "bad frame");
  const u = Array.isArray(payload.u) ? payload.u : [payload.u];
  if (!u.length || u.length > MAX_PHOTOS) throw new HttpError(400, "bad photo");
  const urls = u.map(s => {
    let url;
    try { url = new URL(String(s)); } catch (e) { throw new HttpError(400, "bad photo"); }
    if (url.protocol !== "https:" || !hostAllowed(url.hostname)) throw new HttpError(400, "bad host");
    return url.href;
  });
  // p=1: xem trước nhỏ cho thông báo; p=2: xem trước cỡ đầy đủ cho Locket. Ô chưa chụp để xám.
  const p = Number(payload.p) || 0;
  return { f, urls, preview: p };
}

async function download(url) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS);
  try {
    const r = await fetch(url, { signal: ctrl.signal, redirect: "error" });
    if (!r.ok) return null;
    const len = Number(r.headers.get("content-length") || 0);
    if (len > MAX_BYTES) return null;
    const buf = Buffer.from(await r.arrayBuffer());
    return buf.length > MAX_BYTES ? null : buf;
  } catch (e) {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function loadFrame(id) {
  for (const base of FRAME_BASES) {
    const url = base + "/" + id + ".png";
    const buf = await download(url);
    if (buf) return { buf, url };
  }
  throw new HttpError(404, "bad frame");
}

module.exports = async function handler(req, res) {
  try {
    const k = new URL(req.url, "http://x").searchParams.get("k");
    const { f, urls, preview } = decodeKey(k);
    const [frame, photos] = await Promise.all([loadFrame(f), Promise.all(urls.map(download))]);
    if (photos.some(p => !p)) throw new HttpError(502, "photo download failed");
    const jpeg = await compose(frame.buf, photos,
      preview === 1 ? { cacheKey: frame.url, partial: true, maxWidth: 540, quality: 80 }
      : preview === 2 ? { cacheKey: frame.url, partial: true }
      : { cacheKey: frame.url });
    res.statusCode = 200;
    res.setHeader("Content-Type", "image/jpeg");
    res.setHeader("Cache-Control", "public, max-age=31536000, s-maxage=31536000, immutable");
    res.end(jpeg);
  } catch (e) {
    const status = e instanceof HttpError ? e.status : (e.code === "bad frame" ? 422 : 500);
    res.statusCode = status;
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    res.end("error: " + (e.code || "compose failed"));
  }
};

module.exports.decodeKey = decodeKey;
