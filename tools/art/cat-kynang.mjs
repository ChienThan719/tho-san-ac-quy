// Icon 15 kỹ năng nghề 1 → game/art/icon-kynang.webp, lưới 3 × 5 ô 96 × 96: mỗi hàng một nghề theo thứ tự KY_NANG (Chiến binh, Cung thủ, Pháp sư, Hiệp sĩ, Sát thủ).
// Có thietke/icon-kynang.png (Gemini, nền hồng #FF00FF) thì dùng; chưa có thì dùng goc/icon-kynang.png (Painterly Spell Icons). Chạy: node tools/art/cat-kynang.mjs
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { chromium } from '../playwright.mjs';
const goc = new URL('../../', import.meta.url), moi = new URL('thietke/icon-kynang.png', goc), co = existsSync(moi), src = JSON.stringify('data:image/png;base64,' + readFileSync(co ? moi : new URL('tools/art/goc/icon-kynang.png', goc)).toString('base64'));
const ma = readFileSync(new URL('./cat-hinh.mjs', import.meta.url), 'utf8').replaceAll('\r\n', '\n'), i = ma.indexOf('  const K = .85'), j = ma.indexOf('  // Tìm đèn lồng');
const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => { console.error(e); process.exit(1); });
const kq = await p.evaluate(`(async () => {${ma.slice(i, j)}
  const N = 96, a = await nap(${src}), c = vai(3 * N, 5 * N), g = c.getContext('2d'), w = Math.floor(a.w / 3), h = Math.floor(a.h / 5); if (${co}) tachNen(a);
  for (let i = 0; i < 15; i++) {
    let o = cat(a, i % 3 * w, Math.floor(i / 3) * h, w, h), t = N / w; if (${co}) { o = cat(o, ...vien(o, 60)); t = (N - 12) / Math.max(o.w, o.h); }
    o = thuNho(o, Math.round(o.w * t), Math.round(o.h * t)); g.putImageData(new ImageData(o.d, o.w, o.h), i % 3 * N + (N - o.w >> 1), Math.floor(i / 3) * N + (N - o.h >> 1));
  } return c.toDataURL('image/webp', .92);
})()`);
const d = Buffer.from(kq.split(',')[1], 'base64'); writeFileSync(new URL('game/art/icon-kynang.webp', goc), d); console.log('icon-kynang.webp', d.length >> 10, 'KB', co ? '(Gemini)' : '(Painterly)'); await b.close();
