// Cắt hình Gemini (nền hồng #FF00FF): thietke/rungsuong.png (2 × 2: đứng, đánh × Sói Nhân, Trư Nhân) → game/art/quai.webp, ô 192 × 192;
// thietke/icon-nguyenlieu.png (3 × 2, thứ tự như NGUYEN_LIEU trong data/quai.js) → game/art/icon-nguyenlieu.webp, ô 96 × 96. Chạy: node tools/art/cat-quai.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { chromium } from '../playwright.mjs';
const goc = new URL('../../', import.meta.url), doc = t => 'data:image/png;base64,' + readFileSync(new URL('thietke/' + t + '.png', goc)).toString('base64');
// dùng chung hàm tách nền và thu nhỏ với cat-hinh.mjs
const ma = readFileSync(new URL('./cat-hinh.mjs', import.meta.url), 'utf8').replaceAll('\r\n', '\n'), i = ma.indexOf('  const K = .85'), j = ma.indexOf('  // Tìm đèn lồng');
const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => { console.error(e); process.exit(1); });
const kq = await p.evaluate(`(async () => {${ma.slice(i, j)}
  const luoi = async (src, cot, hang, N, khit) => {
    const a = tachNen(await nap(src)), c = vai(cot * N, hang * N), g = c.getContext('2d'), w = Math.floor(a.w / cot), h = Math.floor(a.h / hang);
    for (let i = 0; i < cot * hang; i++) {
      let o = cat(a, i % cot * w, Math.floor(i / cot) * h, w, h), t = N / w; if (khit) { o = cat(o, ...vien(o, 60)); t = (N - 8) / Math.max(o.w, o.h); }
      o = thuNho(o, Math.round(o.w * t), Math.round(o.h * t)); g.putImageData(new ImageData(o.d, o.w, o.h), i % cot * N + (khit ? N - o.w >> 1 : 0), Math.floor(i / cot) * N + (khit ? N - o.h >> 1 : 0));
    } return c.toDataURL('image/webp', .95);
  };
  return { 'quai.webp': await luoi(${JSON.stringify(doc('rungsuong'))}, 2, 2, 192), 'icon-nguyenlieu.webp': await luoi(${JSON.stringify(doc('icon-nguyenlieu'))}, 3, 2, 96, true) };
})()`);
for (const t in kq) { const d = Buffer.from(kq[t].split(',')[1], 'base64'); writeFileSync(new URL('game/art/' + t, goc), d); console.log(t, d.length >> 10, 'KB'); } await b.close();
