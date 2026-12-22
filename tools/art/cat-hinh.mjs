// Tạo hình công trình và icon từ ảnh Gemini trong thietke/ (nền hồng #FF00FF).
// Ra: game/art/congtrinh.webp, hinh.js, icon.webp, app-*.png, chandung/*.webp. Chạy: node tools/art/cat-hinh.mjs (cần Playwright)
// Chỉ làm lại chân dung thợ săn (thietke/ts-<nghề>-<nam|nu>.png): node tools/art/cat-hinh.mjs thosan
import { readFileSync, writeFileSync } from 'node:fs';
import { chromium } from '../playwright.mjs';
const goc = new URL('../../', import.meta.url), doc = t => 'data:image/png;base64,' + readFileSync(new URL('thietke/' + t + '.png', goc)).toString('base64');
const ghi = (t, url) => { const d = Buffer.from(url.split(',')[1], 'base64'); writeFileSync(new URL('game/art/' + t, goc), d); console.log(t, d.length >> 10, 'KB'); };

// id: file, rộng theo đơn vị bản đồ, vị trí chân tính từ trên, lật gương (để cửa quay về quảng trường),
// khoi: [x ống khói, y miệng ống, màu, trái, phải] theo điểm ảnh gốc; khói vẽ sẵn bị xóa, game tự vẽ khói bay.
const GEMINI = {
  hall: ['toathichinh', 290, .84], tree: ['caythegioi', 270, .84], board: ['bangtin', 150, .84],
  food: ['quanan', 245, .82, true, [[385, 163, 'g', 340, 560]]], tavern: ['quanruou', 245, .82, false, [[457, 143, 'g', 420, 620]]],
  inn: ['nhatro', 250, .82, true, [[342, 135, 'g', 318, 480], [733, 285, 'g', 705, 890]]],
  temple: ['dientho', 225, .84, true], altar: ['thanhdan', 185, .78],
  shop: ['tiemthuoc', 215, .82, true, [[420, 163, 'g', 385, 540], [507, 700, 'p', 0, 0]]],
  eq: ['shoptrangbi', 220, .82, false, [[427, 176, 'g', 395, 560]]], smith: ['loren', 225, .84, false, [[615, 116, 'd', 560, 860]]],
  market: ['cho', 245, .80], aca: ['hocvien', 215, .86], train: ['tapluyen', 300, .80, true],
  bank: ['nganhang', 225, .82, true], library: ['thuvien', 205, .86, true], spring: ['suoinuoc', 215, .76], stele: ['biada', 180, .84],
  // đồ trang trí; chỗ đứng do ve-nen.mjs ghi ra game/art/nen-vat.js
  gieng: ['gieng', 88, .82], leu1: ['leu-1', 132, .8], leu2: ['leu-2', 145, .78], coixay: ['coixay', 130, .88], kholua: ['kholua', 100, .86], thapcanh: ['thapcanh', 78, .9], gianmo: ['gianmo', 150, .72], xekeo: ['xekeo', 88, .78],
};
const KHOA = ['bank', 'library', 'spring', 'stele'];   // có thêm bản xám khi chưa mở
const TEN_ICON = ['vang', 'da', 'ngay', 'dem', 'thosan', 'xaydung', 'kho', 'caidat', 'nguyenlieu', 'khoa', 'nangcap', 'thitran'];

const CHI_THO_SAN = process.argv[2] === 'thosan', NGUOI = {};
for (const n of ['war', 'arc', 'mag', 'kni', 'ass']) for (const [g, f] of [['male', 'nam'], ['female', 'nu']]) NGUOI[n + '_' + g] = doc(`ts-${n}-${f}`);
const b = await chromium.launch(), p = await b.newPage();
p.on('pageerror', e => { console.error(e); process.exit(1); });
const kq = await p.evaluate(async ({ GEMINI, KHOA, anh, icon, app, NGUOI, CHI_THO_SAN }) => {
  const K = .85 * .92, kep = (v, a, c) => v < a ? a : v > c ? c : v;   // 1 điểm ảnh = K đơn vị bản đồ
  const vai = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const nap = async src => { const i = new Image(); i.src = src; await i.decode(); const c = vai(i.width, i.height), g = c.getContext('2d'); g.drawImage(i, 0, 0); return { w: i.width, h: i.height, d: g.getImageData(0, 0, i.width, i.height).data }; };
  // Bỏ nền hồng, trả lại màu thật ở mép và quầng sáng.
  function tachNen({ w, h, d }) {
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i], g = d[i + 1], bl = d[i + 2]; let al = 1 - kep((Math.min(r, bl) - g - 36) / 179, 0, 1); const q = Math.max(al, .05), nen = (1 - al) * 255;
      let R = kep((r - nen) / q, 0, 255), G = kep(g / q, 0, 255), B = kep((bl - nen) / q, 0, 255);
      const s = kep(Math.min(R, B) - G - 12, 0, 255); B -= s; R -= s * kep(1 - (R - B - s) / 60, 0, 1);
      if (al < .06) al = 0; d[i] = R; d[i + 1] = G; d[i + 2] = B; d[i + 3] = al * 255;
    }
    return { w, h, d };
  }
  const cat = (a, x0, y0, w, h) => { const d = new Uint8ClampedArray(w * h * 4); for (let y = 0; y < h; y++) d.set(a.d.subarray(((y + y0) * a.w + x0) * 4, ((y + y0) * a.w + x0 + w) * 4), y * w * 4); return { w, h, d }; };
  function vien(a, ng) { let x0 = a.w, y0 = a.h, x1 = 0, y1 = 0; for (let y = 0; y < a.h; y++) for (let x = 0; x < a.w; x++) if (a.d[(y * a.w + x) * 4 + 3] > ng) { x0 = Math.min(x0, x); x1 = Math.max(x1, x + 1); y0 = Math.min(y0, y); y1 = Math.max(y1, y + 1); } return [x0, y0, x1 - x0, y1 - y0]; }
  // thu nhỏ Lanczos với alpha nhân sẵn để mép không viền
  function thuNho(a, W, H) {
    const he = (n, N) => Array.from({ length: N }, (_, i) => { const t = n / N, f = Math.max(1, t), c = (i + .5) * t, o = []; let tong = 0;
      for (let j = Math.max(0, Math.floor(c - 3 * f)); j < Math.min(n, Math.ceil(c + 3 * f)); j++) { const x = (j + .5 - c) / f, px = Math.PI * x, v = !x ? 1 : Math.abs(x) >= 3 ? 0 : 3 * Math.sin(px) * Math.sin(px / 3) / (px * px); o.push([j, v]); tong += v; } return o.map(([j, v]) => [j, v / tong]); });
    const hx = he(a.w, W), hy = he(a.h, H), t = new Float32Array(W * a.h * 4), o = new Float32Array(W * H * 4);
    for (let y = 0; y < a.h; y++) for (let x = 0; x < W; x++) for (const [j, v] of hx[x]) { const i = (y * a.w + j) * 4, k = (y * W + x) * 4, al = a.d[i + 3]; for (let c = 0; c < 3; c++) t[k + c] += a.d[i + c] * al / 255 * v; t[k + 3] += al * v; }
    for (let y = 0; y < H; y++) for (const [j, v] of hy[y]) for (let x = 0; x < W * 4; x++) o[y * W * 4 + x] += t[j * W * 4 + x] * v;
    const d = new Uint8ClampedArray(W * H * 4);
    for (let i = 0; i < d.length; i += 4) { const al = kep(o[i + 3], 0, 255), q = Math.max(al, 1); for (let c = 0; c < 3; c++) d[i + c] = kep(o[i + c] * 255 / q, 0, 255) * 1.06; d[i + 3] = al > 200 ? 255 : al < 20 ? 0 : al; }
    return { w: W, h: H, d };
  }
  // Tìm đèn lồng, cửa sổ sáng, lửa trong ảnh gốc: [x, y, bán kính, màu]
  function doDen(a) {
    const out = [], n = 32, w = a.w / n | 0, h = a.h / n | 0;
    const M = { v: (r, g, b) => r > 225 && g > 140 && b < 170 && r - b > 80, x: (r, g, b) => b > 185 && g > 175 && r < 150, d: (r, g, b) => r > 215 && g < 130 && b < 120 };
    for (const mau in M) {
      const o = Array.from({ length: w * h }, () => [0, 0, 0]), xong = new Set();
      for (let y = 0; y < h * n; y++) for (let x = 0; x < w * n; x++) { const i = (y * a.w + x) * 4; if (a.d[i + 3] > 200 && M[mau](a.d[i], a.d[i + 1], a.d[i + 2])) { const c = o[(y / n | 0) * w + (x / n | 0)]; c[0]++; c[1] += x; c[2] += y; } }
      for (const q of o.map((_, i) => i).sort((i, j) => o[j][0] - o[i][0])) {
        if (xong.has(q) || o[q][0] < 45) continue; let s = 0, sx = 0, sy = 0;
        for (let dy = -1; dy < 2; dy++) for (let dx = -1; dx < 2; dx++) { const X = q % w + dx, Y = (q / w | 0) + dy, k = Y * w + X; if (X < 0 || Y < 0 || X >= w || Y >= h || xong.has(k)) continue; xong.add(k); s += o[k][0]; sx += o[k][1]; sy += o[k][2]; }
        out.push([sx / s, sy / s, 60 + 2.2 * Math.sqrt(s), mau]);
      }
    }
    return out.sort((a, b) => b[2] - a[2]).slice(0, 12);
  }
  // chân dung toàn thân: giữ nguyên khung ảnh để mọi người đứng cùng chỗ, cùng cỡ
  const CD = {}; for (const n in NGUOI) { const a = tachNen(await nap(NGUOI[n])), o = thuNho(a, 400, Math.round(a.h * 400 / a.w)), c = vai(o.w, o.h); c.getContext('2d').putImageData(new ImageData(o.d, o.w, o.h), 0, 0); CD[n] = c.toDataURL('image/webp', .9); }
  if (CHI_THO_SAN) return { CD };
  const tron = (v, n = 1) => Math.round(v * n) / n, H = [], HU = {};
  for (const [id, [f, rong, chan, lat, khoi = []]] of Object.entries(GEMINI)) {
    const a = tachNen(await nap(anh[f]));
    for (const [, y, , t, ph] of khoi) for (let j = 0; j < y; j++) for (let x = t; x < ph; x++) a.d[(j * a.w + x) * 4 + 3] = 0;
    if (lat) { const u = new Uint32Array(a.d.buffer); for (let y = 0; y < a.h; y++) u.subarray(y * a.w, (y + 1) * a.w).reverse(); }
    const [bx, by, bw, bh] = vien(a, 90), w = Math.round(rong / K), tl = w / bw, im = thuNho(cat(a, bx, by, bw, bh), w, Math.round(bh * tl)), ax = im.w / 2, ay = im.h * chan;
    const X = x => Math.round(((x - bx) * tl - ax) * K), Y = y => Math.round(((y - by) * tl - ay) * K);
    H.push([id, im, ax, ay]); HU[id] = { sang: doDen(a).map(([x, y, r, m]) => [X(x), Y(y), Math.round(r * tl * K), m]) };
    if (khoi.length) HU[id].khoi = khoi.map(([x, y, m]) => [X(lat ? a.w - x : x), Y(y), m]);
    if (KHOA.includes(id)) { const d = im.d.slice(); for (let i = 0; i < d.length; i += 4) { const y = d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11; d[i] = y * .62 + 14; d[i + 1] = y * .62 + 15; d[i + 2] = y * .66 + 22; } H.push([id + '_khoa', { ...im, d }, ax, ay]); }
  }
  // xếp vào một ảnh
  const W = 1500, HINH = {}; let x = 0, y = 0, hh = 0; const cho = [];
  for (const [n, im, ax, ay] of H.sort((a, b) => b[1].h - a[1].h)) { if (x + im.w + 2 > W) { x = 0; y += hh + 2; hh = 0; } cho.push([im, x, y]); HINH[n] = [x, y, im.w, im.h, tron(K, 1e4), tron(ax, 10), tron(ay, 10)]; x += im.w + 2; hh = Math.max(hh, im.h); }
  const c = vai(W, y + hh), g = c.getContext('2d'); for (const [im, x, y] of cho) g.putImageData(new ImageData(im.d, im.w, im.h), x, y);
  // icon giao diện: lưới 4 × 3
  const ic = tachNen(await nap(icon)), N = 96, ci = vai(N * 4, N * 3), gi = ci.getContext('2d'), cw = ic.w / 4, ch = ic.h / 3;
  for (let i = 0; i < 12; i++) {
    const x0 = Math.round(i % 4 * cw), y0 = Math.round((i / 4 | 0) * ch); let o = cat(ic, x0, y0, Math.min(ic.w - x0, Math.round(cw)), Math.min(ic.h - y0, Math.round(ch))); o = cat(o, ...vien(o, 60));
    const t = (N - 8) / Math.max(o.w, o.h); o = thuNho(o, Math.round(o.w * t), Math.round(o.h * t)); gi.putImageData(new ImageData(o.d, o.w, o.h), i % 4 * N + (N - o.w >> 1), (i / 4 | 0) * N + (N - o.h >> 1));
  }
  const ap = await nap(app), APP = {};
  for (const n of [180, 192, 512]) { const o = thuNho(ap, n, n); for (let i = 0; i < o.d.length; i++) if (i % 4 < 3) o.d[i] /= 1.06; const q = vai(n, n); q.getContext('2d').putImageData(new ImageData(o.d, n, n), 0, 0); APP[n] = q.toDataURL('image/png'); }
  return { sheet: c.toDataURL('image/webp', .93), HINH, HU, icon: ci.toDataURL('image/webp', 1), APP, CD };
}, { GEMINI, KHOA, anh: Object.fromEntries(Object.values(GEMINI).map(([f]) => [f, doc(f)])), icon: doc('icon-giaodien'), app: doc('icon-app'), NGUOI, CHI_THO_SAN });
await b.close();
for (const n in kq.CD) ghi(`chandung/${n}.webp`, kq.CD[n]);
if (CHI_THO_SAN) process.exit();
ghi('congtrinh.webp', kq.sheet); ghi('icon.webp', kq.icon); for (const n in kq.APP) ghi(`app-${n}.png`, kq.APP[n]);
writeFileSync(new URL('game/art/hinh.js', goc), `// Tạo tự động bởi tools/art/cat-hinh.mjs, đừng sửa tay.
// tên: [x, y, rộng, cao, tỉ lệ, neo x, neo y]
export const HINH = {\n${Object.entries(kq.HINH).sort().map(([n, v]) => `  ${n}: ${JSON.stringify(v)}`).join(',\n')}\n};
// hiệu ứng: sang (đèn đêm) [x, y, bán kính, v = vàng, x = xanh, d = đỏ], khoi [x, y, màu]
export const HIEU_UNG = ${JSON.stringify(kq.HU)};
// thứ tự icon trong art/icon.webp (lưới 4 × 3)
export const ICON = ${JSON.stringify(TEN_ICON)};\n`);
