// Icon 15 kỹ năng nghề 1 → game/art/icon-kynang.webp 15 hướng nghề 2 → game/art/icon-nghe2.webp, 15 nhánh nghề 3 → game/art/icon-nghe3.webp, lưới 3 × 5 ô 96 × 96: mỗi hàng một nghề theo thứ tự KY_NANG (Chiến binh, Cung thủ, Pháp sư, Hiệp sĩ, Sát thủ).
// Nguồn: thietke/icon-kynang (nền hồng #FF00FF) và thietke/icon-nghe2, icon-nghe3 (nền xanh lá #00FF00), .jpeg hoặc .png, Gemini. Chạy: node tools/art/cat-kynang.mjs
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { chromium } from '../playwright.mjs';
const goc = new URL('../../', import.meta.url), doc = t => { const tep = ['png', 'jpeg', 'jpg'].map(d => new URL(`thietke/${t}.${d}`, goc)).find(u => existsSync(u)); return JSON.stringify('data:image/' + (tep.pathname.endsWith('png') ? 'png' : 'jpeg') + ';base64,' + readFileSync(tep).toString('base64')); };
const LUA = [1, 3, 9, 12];   // ô nghề 1 có quầng sáng vàng, cam: khử phần hồng của nền lẫn vào
const ma = readFileSync(new URL('./cat-hinh.mjs', import.meta.url), 'utf8').replaceAll('\r\n', '\n'), i = ma.indexOf('  const K = .85'), j = ma.indexOf('  // Tìm đèn lồng');
const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => { console.error(e); process.exit(1); });
// như cat-quai.mjs
const cq = readFileSync(new URL('./cat-quai.mjs', import.meta.url), 'utf8'), tx = cq.indexOf('const tachXanh'), tachXanh = cq.slice(tx, cq.indexOf('\n', tx));
for (const [ten, xanh] of [['icon-kynang', false], ['icon-nghe2', true], ['icon-nghe3', true]]) {
const kq = await p.evaluate(`(async () => {${ma.slice(i, j)}
  ${tachXanh}
  const N = 96, a = await nap(${doc(ten)}), c = vai(3 * N, 5 * N), g = c.getContext('2d'), w = Math.floor(a.w / 3), h = Math.floor(a.h / 5); ${xanh ? 'tachXanh' : 'tachNen'}(a);
  for (let i = 0; i < 15; i++) {
    let o = cat(a, i % 3 * w, Math.floor(i / 3) * h, w, h), t; o = cat(o, ...vien(o, 60)); t = (N - 12) / Math.max(o.w, o.h);
    if (${JSON.stringify(xanh ? [] : LUA)}.includes(i)) for (let q = 0; q < o.d.length; q += 4) if (o.d[q + 2] > o.d[q + 1] * .75) { if (o.d[q] > 200) o.d[q + 1] = Math.max(o.d[q + 1], o.d[q + 2] * .85); o.d[q + 2] = Math.min(o.d[q + 2], o.d[q + 1] * .6); }
    o = thuNho(o, Math.round(o.w * t), Math.round(o.h * t)); g.putImageData(new ImageData(o.d, o.w, o.h), i % 3 * N + (N - o.w >> 1), Math.floor(i / 3) * N + (N - o.h >> 1));
  } return c.toDataURL('image/webp', .92);
})()`);
const d = Buffer.from(kq.split(',')[1], 'base64'); writeFileSync(new URL(`game/art/${ten}.webp`, goc), d); console.log(ten + '.webp', d.length >> 10, 'KB');
}
await b.close();
