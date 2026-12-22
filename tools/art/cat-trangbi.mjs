// Icon trang bị → game/art/icon-trangbi.webp, lưới 4 × 3 ô 96 × 96: kiếm, cung, trượng, khiên, thương, mũ, áo giáp, quần, găng, dây chuyền, nhẫn, đai.
// Có thietke/icon-trangbi.png (Gemini, nền hồng #FF00FF) thì dùng; chưa có thì dùng goc/icon-trangbi.png, icon trích từ game cũ. Chạy: node tools/art/cat-trangbi.mjs
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { chromium } from '../playwright.mjs';
const goc = new URL('../../', import.meta.url), moi = new URL('thietke/icon-trangbi.png', goc), co = existsSync(moi), src = 'data:image/png;base64,' + readFileSync(co ? moi : new URL('tools/art/goc/icon-trangbi.png', goc)).toString('base64');
const ma = readFileSync(new URL('./cat-hinh.mjs', import.meta.url), 'utf8').replaceAll('\r\n', '\n'), i = ma.indexOf('  const K = .85'), j = ma.indexOf('  // Tìm đèn lồng');
const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => { console.error(e); process.exit(1); });
const kq = await p.evaluate(`(async () => {${ma.slice(i, j)}
  const im = new Image(), N = 96, c = vai(4 * N, 3 * N), g = c.getContext('2d');
  im.src = ${JSON.stringify(src)}; await im.decode();
  if (${co}) { const a = tachNen(await nap(im.src)), w = Math.floor(a.w / 4), h = Math.floor(a.h / 3); for (let i = 0; i < 12; i++) { let o = cat(a, i % 4 * w, Math.floor(i / 4) * h, w, h); o = cat(o, ...vien(o, 60)); const t = (N - 8) / Math.max(o.w, o.h); o = thuNho(o, Math.round(o.w * t), Math.round(o.h * t)); g.putImageData(new ImageData(o.d, o.w, o.h), i % 4 * N + (N - o.w >> 1), Math.floor(i / 4) * N + (N - o.h >> 1)); } }
  else { g.imageSmoothingEnabled = false; const w = im.width / 4; for (let i = 0; i < 12; i++) g.drawImage(im, i % 4 * w, Math.floor(i / 4) * w, w, w, i % 4 * N + 14, Math.floor(i / 4) * N + 14, 68, 68); }
  return c.toDataURL('image/webp', .95);
})()`);
const d = Buffer.from(kq.split(',')[1], 'base64'); writeFileSync(new URL('game/art/icon-trangbi.webp', goc), d); console.log('icon-trangbi.webp', d.length >> 10, 'KB', co ? '(Gemini)' : '(icon cũ)'); await b.close();
