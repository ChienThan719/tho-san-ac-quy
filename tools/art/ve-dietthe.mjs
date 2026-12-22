// Hình bí cảnh Diệt Thế. Chạy: node tools/art/ve-dietthe.mjs
// nen-dt.webp: nền Đầm Lầy nhuộm tro đỏ, thêm khoảng đất cháy và rễ đỏ rực tỏa ra từ chỗ boss đứng.
// Hình boss và icon Nhựa Diệt Thế cắt bằng cat-quai.mjs.
import { readFileSync, writeFileSync } from 'node:fs';
import { chromium } from '../playwright.mjs';
const goc = new URL('../../', import.meta.url), url = (t, loai) => `data:image/${loai};base64,` + readFileSync(new URL(t, goc)).toString('base64');
const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => { console.error(e); process.exit(1); });
const kq = await p.evaluate(async nen => {
  let s = 7; const R = () => (s = s * 16807 % 2147483647) / 2147483647, nap = async u => { const i = new Image(); i.src = u; await i.decode(); return i; }, vai = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  // --- nền --- ảnh bắt đầu ở (-80, -130) của mảnh; boss đứng ở (1400, 800)
  const i = await nap(nen), [c, g] = vai(i.width, i.height), k = i.width / 2960, X = (1400 + 80) * k, Y = (800 + 130) * k; g.drawImage(i, 0, 0);
  g.globalCompositeOperation = 'color'; g.globalAlpha = .8; g.fillStyle = '#5a2a24'; g.fillRect(0, 0, c.width, c.height); g.globalCompositeOperation = 'multiply'; g.globalAlpha = .72; g.fillStyle = '#8a6a68'; g.fillRect(0, 0, c.width, c.height);
  g.globalAlpha = 1; g.save(); g.translate(X, Y); g.scale(1, .55); const q = g.createRadialGradient(0, 0, 40 * k, 0, 0, 620 * k); q.addColorStop(0, '#5a4644'); q.addColorStop(.55, '#8a7472'); q.addColorStop(1, '#ffffff'); g.fillStyle = q; g.fillRect(-640 * k, -640 * k, 1280 * k, 1280 * k); g.restore();
  // rễ: vệt đen gấp khúc, giữa có than đỏ
  const re = (x, y, a, dai, to) => { const P = [[x, y]]; for (let n = 0; n < dai; n++) { a += (R() - .5) * .7; x += Math.cos(a) * 34 * k; y += Math.sin(a) * 19 * k; P.push([x, y]); if (to > 7 && R() < .16) re(x, y, a + (R() < .5 ? -.8 : .8), dai * .45 | 0, to * .55); }
    for (const [mau, w, mo] of [['#120a09', 1, .95], ['#3a2320', .55, .9], ['#ff5a2a', .16, .85]]) for (let n = 1; n < P.length; n++) { g.globalAlpha = mo * (mau === '#ff5a2a' ? 1 - n / P.length : 1); g.strokeStyle = mau; g.lineCap = 'round'; g.lineWidth = Math.max(1.5, to * k * w * 2 * (1 - n / P.length * .8)); g.beginPath(); g.moveTo(...P[n - 1]); g.lineTo(...P[n]); g.stroke(); } };
  g.globalCompositeOperation = 'source-over'; for (let n = 0; n < 13; n++) re(X, Y, n / 13 * 6.283 + R() * .3, 12 + R() * 12 | 0, 9 + R() * 7);
  g.globalAlpha = 1; g.globalCompositeOperation = 'destination-in'; g.drawImage(i, 0, 0);
  return { 'nen-dt.webp': c.toDataURL('image/webp', .85) };
}, url('game/art/nen-dam.webp', 'webp'));
for (const t in kq) { const d = Buffer.from(kq[t].split(',')[1], 'base64'); writeFileSync(new URL('game/art/' + t, goc), d); console.log(t, d.length >> 10, 'KB'); } await b.close();
