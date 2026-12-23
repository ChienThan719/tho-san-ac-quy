// Xem thử skin bằng chính code ghép hình của game → test/anh/skin-<nghề>.png. Mỗi hàng một hướng nghề 2; cột: bộ nghề 2, ba nhánh nghề 3, hai hướng nghề 4 (kèm nhánh 1 và 3). Mỗi ô: đứng, đi, ra đòn.
import { mkdirSync, writeFileSync } from 'node:fs';
import { moMayChu } from '../may-chu.mjs';
import { chromium } from '../playwright.mjs';
const m = await moMayChu(0), b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => { console.error(e); process.exitCode = 1; });
await p.goto(`http://127.0.0.1:${m.address().port}/`); await p.waitForSelector('body.xong');
const kq = await p.evaluate(async () => {
  const { sanSang } = await import('./ui/nguoi.js'), { tenNghe } = await import('./logic/kynang.js'), { NGHE } = await import('./data/thosan.js'), Z = 2, W = 176 * Z, H = 86 * Z, ra = {}, da = ['light', 'amber', 'olive', 'taupe'], toc = ['black', 'chestnut', 'blonde', 'red', 'navy', 'gray']; await document.fonts.load('700 20px "Baloo 2"');
  for (const n in NGHE) {
    const c = document.createElement('canvas'); c.width = 6 * W; c.height = 3 * H; const g = c.getContext('2d'); let k = 0;
    for (let i = 0; i < 3; i++) for (let q = 0; q < 6; q++) {
      const X = q * W, Y = i * H, h = { nghe: n, gt: q % 2 ? 'female' : 'male', da: da[k % 4], toc: toc[k++ % 6], n2: { i, cap: 1 }, tb: {} }; if (q) h.n3 = { i: q > 3 ? (q - 4) * 2 : q - 1, cap: 1 }; if (q > 3) h.n4 = { i: q - 4 }; g.fillStyle = (i + q) % 2 ? '#435040' : '#4c5a48'; g.fillRect(X, Y, W, H); g.imageSmoothingEnabled = false;
      const o = await sanSang(h), { w, h: ch, x, y } = o.k; g.save(); g.beginPath(); g.rect(X, Y, W, H); g.clip(); [[0, 0], [3, 0], [NGHE[n].trung, 1]].forEach(([a, r], j) => g.drawImage(o, a * w, r * ch, w, ch, X + (j * 50 + 2 - x) * Z, Y + (6 - y) * Z, w * Z, ch * Z)); g.restore();
      g.font = '700 20px "Baloo 2"'; g.textAlign = 'center'; g.fillStyle = '#fff1d0'; g.fillText(tenNghe(h), X + W / 2, Y + H - 8);
    }
    ra[n] = c.toDataURL();
  }
  return ra;
});
mkdirSync(new URL('../../test/anh/', import.meta.url), { recursive: true }); for (const n in kq) writeFileSync(new URL(`../../test/anh/skin-${n}.png`, import.meta.url), Buffer.from(kq[n].split(',')[1], 'base64'));
await b.close(); m.close(); console.log('test/anh/skin-*.png');
