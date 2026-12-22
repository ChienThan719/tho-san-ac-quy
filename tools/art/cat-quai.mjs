// Cắt hình Gemini (nền hồng #FF00FF): thietke/rungsuong, damlay, nuilua (mỗi ảnh 2 × 2: đứng, đánh × 2 loài) → game/art/quai.webp, 2 cột × 6 hàng, ô 192 × 192;
// thietke/icon-nguyenlieu (3 × 2) và icon-nguyenlieu2 (6 × 2), thứ tự như NGUYEN_LIEU trong data/quai.js → game/art/icon-nguyenlieu.webp, 6 cột × 3 hàng, ô 96 × 96. thietke/boss-nuilua (đứng, nện búa) → boss.webp, 2 ô 400 × 400; thietke/icon-tinhchat → icon-tinh.webp, 96 × 96. Nền xanh lá #00FF00: thietke/boss-hukhong → boss-hu.webp, thietke/icon-loithegioi → icon-loi.webp. thietke/icon-monan (6 × 4, nền hồng) → icon-monan.webp, thứ tự như BEP trong data/bep.js. thietke/icon-nangdo (3 × 2) → icon-nangdo.webp. Ảnh .png hoặc .jpeg đều được. Chạy: node tools/art/cat-quai.mjs
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { chromium } from '../playwright.mjs';
const goc = new URL('../../', import.meta.url), co = t => ['png', 'jpeg', 'jpg'].some(d => existsSync(new URL(`thietke/${t}.${d}`, goc))), doc = t => { const u = ['png', 'jpeg', 'jpg'].map(d => new URL(`thietke/${t}.${d}`, goc)).find(u => existsSync(u)); return `data:image/${u.pathname.endsWith('png') ? 'png' : 'jpeg'};base64,` + readFileSync(u).toString('base64'); };
// dùng chung hàm tách nền và thu nhỏ với cat-hinh.mjs
const ma = readFileSync(new URL('./cat-hinh.mjs', import.meta.url), 'utf8').replaceAll('\r\n', '\n'), i = ma.indexOf('  const K = .85'), j = ma.indexOf('  // Tìm đèn lồng');
const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => { console.error(e); process.exit(1); });
const kq = await p.evaluate(`(async () => {${ma.slice(i, j)}
  // nền xanh lá, dùng cho hình có màu tím
  const tachXanh = ({ w, h, d }) => { for (let i = 0; i < d.length; i += 4) { const m = Math.max(d[i], d[i + 2]); let al = 1 - kep((d[i + 1] - m - 24) / 170, 0, 1); if (al < .08) al = 0; const q = Math.max(al, .1); d[i + 1] = Math.min(m, kep((d[i + 1] - (1 - al) * 250) / q, 0, 255)); d[i + 3] = al * 255; } return { w, h, d }; };
  // lua: hình có lửa cam, vàng: bỏ phần hồng của nền lẫn vào lửa
  const luoi = async (src, cot, hang, N, khit, lua = () => false, tach = tachNen) => {
    const a = tach(await nap(src)), c = vai(cot * N, hang * N), g = c.getContext('2d'), w = Math.floor(a.w / cot), h = Math.floor(a.h / hang);
    for (let i = 0; i < cot * hang; i++) {
      let o = cat(a, i % cot * w, Math.floor(i / cot) * h, w, h), t = N / w; if (khit) { o = cat(o, ...vien(o, 60)); t = (N - 8) / Math.max(o.w, o.h); }
      if (lua(i)) for (let q = 0; q < o.d.length; q += 4) if (o.d[q] > 120 && o.d[q + 2] > o.d[q + 1] * .75) { if (o.d[q] > 200) o.d[q + 1] = Math.max(o.d[q + 1], o.d[q + 2] * .85); o.d[q + 2] = Math.min(o.d[q + 2], o.d[q + 1] * .6); }
      o = thuNho(o, Math.round(o.w * t), Math.round(o.h * t)); g.putImageData(new ImageData(o.d, o.w, o.h), i % cot * N + (khit ? N - o.w >> 1 : 0), Math.floor(i / cot) * N + (khit ? N - o.h >> 1 : 0));
    } return c;
  };
  const ghep = (w, h, ds) => { const c = vai(w, h), g = c.getContext('2d'); for (const [a, x, y, ...cat] of ds) if (cat.length) g.drawImage(a, ...cat, x, y, cat[2], cat[3]); else g.drawImage(a, x, y); return c.toDataURL('image/webp', .95); };
  const Q = [], N = 96;
  for (const [i, src] of ${JSON.stringify(['rungsuong', 'damlay', 'nuilua'].map(doc))}.entries()) Q.push([await luoi(src, 2, 2, 192, false, () => i === 2), 0, i * 384]);
  const a = await luoi(${JSON.stringify(doc('icon-nguyenlieu'))}, 3, 2, N, true), b = await luoi(${JSON.stringify(doc('icon-nguyenlieu2'))}, 6, 2, N, true, i => i > 5);
  const boss = await luoi(${JSON.stringify(doc('boss-nuilua'))}, 2, 1, 400, false, () => true), tinh = await luoi(${JSON.stringify(doc('icon-tinhchat'))}, 1, 1, N, true);
  const hu = await luoi(${JSON.stringify(doc('boss-hukhong'))}, 2, 1, 400, false, () => false, tachXanh), loi = await luoi(${JSON.stringify(doc('icon-loithegioi'))}, 1, 1, N, true, () => false, tachXanh);
  // món ăn 6 × 4; bình thuốc cuối tỏa sáng nên bỏ phần hồng lẫn trong quầng sáng
  const mon = await luoi(${JSON.stringify(doc('icon-monan'))}, 6, 4, N, true, i => i === 11 || i > 21);
  // ba loài từ thế giới 6: thietke/quai-moi, 2 cột (đứng, đánh) × 3 hàng, nền hồng; chưa có thì bỏ qua
  const moi = ${JSON.stringify(co('quai-moi') ? doc('quai-moi') : '')}; if (moi) Q.push([await luoi(moi, 2, 3, 192, false), 0, 1152]);
  const nang = await luoi(${JSON.stringify(doc('icon-nangdo'))}, 3, 2, N, true, i => i === 3);
  return { 'icon-nangdo.webp': ghep(3 * N, 2 * N, [[nang, 0, 0]]), 'icon-monan.webp': ghep(6 * N, 4 * N, [[mon, 0, 0]]), 'boss-hu.webp': ghep(800, 400, [[hu, 0, 0]]), 'icon-loi.webp': ghep(N, N, [[loi, 0, 0]]), 'boss.webp': ghep(800, 400, [[boss, 0, 0]]), 'icon-tinh.webp': ghep(N, N, [[tinh, 0, 0]]), 'quai.webp': ghep(384, moi ? 1728 : 1152, Q), 'icon-nguyenlieu.webp': ghep(6 * N, 3 * N, [[a, 0, 0, 0, 0, 3 * N, N], [a, 3 * N, 0, 0, N, 3 * N, N], [b, 0, N]]) };
})()`);
for (const t in kq) { const d = Buffer.from(kq[t].split(',')[1], 'base64'); writeFileSync(new URL('game/art/' + t, goc), d); console.log(t, d.length >> 10, 'KB'); } await b.close();
