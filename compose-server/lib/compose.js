// Ghép ảnh vào khung photobooth.
// Khung là PNG có các ô trong suốt; mỗi ô được lấp bằng một ảnh (cắt kiểu "cover").
const sharp = require("sharp");

const ALPHA_HOLE = 16;       // alpha < giá trị này coi là trong suốt
const MIN_CELL_RATIO = 0.02; // ô phải chiếm ít nhất 2% diện tích khung

// Tìm các vùng trong suốt liền nhau (ô ảnh). Trả về [{x, y, w, h, area, touchesEdge}].
function findCells(alpha, width, height) {
  const label = new Int32Array(width * height);
  const stack = new Int32Array(width * height);
  const cells = [];
  let next = 0;
  for (let start = 0; start < alpha.length; start++) {
    if (label[start] || alpha[start] >= ALPHA_HOLE) continue;
    next++;
    let sp = 0, area = 0, minX = width, minY = height, maxX = 0, maxY = 0;
    stack[sp++] = start; label[start] = next;
    while (sp) {
      const p = stack[--sp];
      const x = p % width, y = (p - x) / width;
      area++;
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
      if (x > 0 && !label[p - 1] && alpha[p - 1] < ALPHA_HOLE) { label[p - 1] = next; stack[sp++] = p - 1; }
      if (x < width - 1 && !label[p + 1] && alpha[p + 1] < ALPHA_HOLE) { label[p + 1] = next; stack[sp++] = p + 1; }
      if (y > 0 && !label[p - width] && alpha[p - width] < ALPHA_HOLE) { label[p - width] = next; stack[sp++] = p - width; }
      if (y < height - 1 && !label[p + width] && alpha[p + width] < ALPHA_HOLE) { label[p + width] = next; stack[sp++] = p + width; }
    }
    cells.push({
      x: minX, y: minY, w: maxX - minX + 1, h: maxY - minY + 1, area,
      touchesEdge: minX === 0 || minY === 0 || maxX === width - 1 || maxY === height - 1
    });
  }
  const big = cells.filter(c => c.area >= width * height * MIN_CELL_RATIO);
  // Phần trong suốt quanh mép (góc bo tròn, nền) không phải ô ảnh, trừ khi khung chỉ có vậy.
  const inner = big.filter(c => !c.touchesEdge);
  const chosen = inner.length ? inner : big;
  // Sắp theo hàng (trên xuống), rồi theo cột (trái sang phải).
  const tol = height * 0.05;
  chosen.sort((a, b) => Math.abs(a.y - b.y) > tol ? a.y - b.y : a.x - b.x);
  return chosen.map(({ x, y, w, h }) => ({ x, y, w, h }));
}

const cellCache = new Map();

async function analyzeFrame(frameBuf, cacheKey) {
  if (cacheKey && cellCache.has(cacheKey)) return cellCache.get(cacheKey);
  const { data, info } = await sharp(frameBuf).ensureAlpha().extractChannel(3).raw()
    .toBuffer({ resolveWithObject: true });
  const result = { width: info.width, height: info.height, cells: findCells(data, info.width, info.height) };
  if (cacheKey) {
    if (cellCache.size > 200) cellCache.clear();
    cellCache.set(cacheKey, result);
  }
  return result;
}

// frameBuf: PNG khung; photoBufs: mảng ảnh; trả về JPEG.
async function compose(frameBuf, photoBufs, opts = {}) {
  const { width, height, cells } = await analyzeFrame(frameBuf, opts.cacheKey);
  if (!cells.length) throw Object.assign(new Error("frame has no transparent cell"), { code: "bad frame" });
  if (!photoBufs.length) throw Object.assign(new Error("no photo"), { code: "bad photo" });

  // opts.partial: ô chưa có ảnh để màu xám có số thứ tự (dùng cho ảnh xem trước khi đang chụp dở).
  const layers = await Promise.all(cells.map(async (c, i) => {
    let input;
    if (opts.partial && i >= photoBufs.length) {
      const fs = Math.round(Math.min(c.w, c.h) * 0.35);
      input = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${c.w}" height="${c.h}"><rect width="100%" height="100%" fill="#D9D9DE"/><text x="50%" y="50%" dy="${fs * 0.35}" font-family="sans-serif" font-weight="700" font-size="${fs}" fill="#9A9AA3" text-anchor="middle">${i + 1}</text></svg>`)).png().toBuffer();
    } else {
      input = await sharp(photoBufs[i % photoBufs.length]).rotate()
        .resize(c.w, c.h, { fit: "cover", position: "attention" }).toBuffer();
    }
    return { input, left: c.x, top: c.y };
  }));
  layers.push({ input: frameBuf, left: 0, top: 0 });

  let img = sharp({ create: { width, height, channels: 3, background: "#ffffff" } }).composite(layers);
  if (opts.maxWidth && width > opts.maxWidth) img = sharp(await img.png().toBuffer()).resize({ width: opts.maxWidth });
  return img.jpeg({ quality: opts.quality || 90, mozjpeg: true }).toBuffer();
}

module.exports = { compose, analyzeFrame, findCells };
