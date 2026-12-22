// Cắt ảnh Linh và 5 icon nhóm cho thanh lệnh, từ ảnh Gemini của người chơi (nền xám).
// Vào: thietke/linh.png, thietke/linh-5icon.png. Ra: game/art/linh.webp (160 × 160), game/art/linh-nhom.webp (5 icon 64 × 64 nằm ngang).
// Chạy: node tools/art/cat-linh.mjs (cần Playwright)
import { readFileSync, writeFileSync } from 'node:fs';
import { chromium } from '../playwright.mjs';
const goc = new URL('../../', import.meta.url), doc = t => 'data:image/png;base64,' + readFileSync(new URL('thietke/' + t + '.png', goc)).toString('base64');
const ghi = (t, url) => { const d = Buffer.from(url.split(',')[1], 'base64'); writeFileSync(new URL('game/art/' + t, goc), d); console.log(t, d.length >> 10, 'KB'); };

const b = await chromium.launch(), p = await b.newPage();
p.on('pageerror', e => { console.error(e); process.exit(1); });
const kq = await p.evaluate(async ({ linh, nhom }) => {
  const vai = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const nap = async src => { const i = new Image(); i.src = src; await i.decode(); return i; };
  // Ảnh Linh: lấy khung vuông quanh mặt và vai, giữ nền xám làm phông.
  const a = await nap(linh), k = a.width / 1024, c1 = vai(160, 160), g1 = c1.getContext('2d');
  g1.imageSmoothingQuality = 'high'; g1.drawImage(a, 210 * k, 110 * k, 640 * k, 640 * k, 0, 0, 160, 160);
  // 5 icon: loang từ mép ảnh qua các điểm xám nhạt (ít màu) để xóa nền, rồi tách 5 cụm theo cột.
  const n = await nap(nhom), W = n.width, H = n.height, c = vai(W, H), g = c.getContext('2d'); g.drawImage(n, 0, 0);
  const im = g.getImageData(0, 0, W, H), d = im.data, nen = new Uint8Array(W * H);
  const xam = i => { if (d[i * 4 + 3] < 20) return true; const r = d[i * 4], gg = d[i * 4 + 1], bl = d[i * 4 + 2], mx = Math.max(r, gg, bl), mn = Math.min(r, gg, bl); return mx - mn < 34 && mx > 55; };
  const q = []; for (let x = 0; x < W; x++) q.push(x, (H - 1) * W + x); for (let y = 0; y < H; y++) q.push(y * W, y * W + W - 1);
  while (q.length) { const i = q.pop(); if (nen[i] || !xam(i)) continue; nen[i] = 1; const x = i % W, y = (i / W) | 0; if (x) q.push(i - 1); if (x < W - 1) q.push(i + 1); if (y) q.push(i - W); if (y < H - 1) q.push(i + W); }
  for (let i = 0; i < W * H; i++) if (nen[i]) d[i * 4 + 3] = 0;
  g.putImageData(im, 0, 0);
  // cột có điểm ảnh còn lại → các khoảng liền nhau
  const cot = []; for (let x = 0; x < W; x++) { let co = 0; for (let y = 0; y < H; y++) if (!nen[y * W + x]) co++; cot.push(co > H * .02); }
  const kh = []; for (let x = 0; x < W; x++) if (cot[x] && !cot[x - 1]) kh.push([x, x]); else if (cot[x]) kh[kh.length - 1][1] = x;
  const lon = kh.filter(([a0, a1]) => a1 - a0 > W * .04).sort((u, v) => (v[1] - v[0]) - (u[1] - u[0])).slice(0, 5).sort((u, v) => u[0] - v[0]);
  const c2 = vai(64 * 5, 64), g2 = c2.getContext('2d'); g2.imageSmoothingQuality = 'high';
  lon.forEach(([x0, x1], j) => {
    let y0 = H, y1 = 0; for (let y = 0; y < H; y++) for (let x = x0; x <= x1; x++) if (!nen[y * W + x]) { y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const s = Math.max(x1 - x0, y1 - y0) * 1.06, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    g2.drawImage(c, cx - s / 2, cy - s / 2, s, s, j * 64, 0, 64, 64);
  });
  return { linh: c1.toDataURL('image/webp', .9), nhom: c2.toDataURL('image/webp', .95), so: lon.length };
}, { linh: doc('linh'), nhom: doc('linh-5icon') });
await b.close();
if (kq.so !== 5) { console.error('Tìm thấy ' + kq.so + ' icon, cần 5'); process.exit(1); }
ghi('linh.webp', kq.linh); ghi('linh-nhom.webp', kq.nhom);
