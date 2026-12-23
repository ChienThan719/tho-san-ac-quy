// Cắt hình Gemini (nền hồng #FF00FF): thietke/rungsuong, damlay, nuilua (mỗi ảnh 2 × 2: đứng, đánh × 2 loài) → game/art/quai.webp, 2 cột × 6 hàng, ô 192 × 192;
// thietke/icon-nguyenlieu (3 × 2) và icon-nguyenlieu2 (6 × 2), thứ tự như NGUYEN_LIEU trong data/quai.js → game/art/icon-nguyenlieu.webp, 6 cột × 3 hàng, ô 96 × 96. thietke/boss-nuilua (đứng, nện búa) → boss.webp, 2 ô 400 × 400; thietke/icon-tinhchat → icon-tinh.webp, 96 × 96. Nền xanh lá #00FF00: thietke/boss-hukhong → boss-hu.webp, thietke/icon-loithegioi → icon-loi.webp. thietke/icon-monan (6 × 4, nền hồng) → icon-monan.webp, thứ tự như BEP trong data/bep.js. thietke/icon-nangdo (3 × 2) → icon-nangdo.webp. thietke/quai-moi (2 cột đứng, đánh × 3 hàng) → quai-moi.webp, ô 312 × 192, chân đứng ở (130, 186); thietke/boss-thegioi (đứng, đập) → boss-thu.webp, 2 ô 600 × 600; thietke/icon-tinhchat-quai (3 × 2) → icon-tcquai.webp; thietke/icon-cuthu (2 × 2) → icon-cuthu.webp. Nền xanh lá: thietke/boss-dietthe (đứng, quật rễ) → boss-dt.webp, 2 ô 600 × 600; thietke/icon-nhua → icon-nhua.webp; thietke/boss-nguc (2 cột đứng, đánh × Cai Ngục, Chúa Ngục, lật cho quay sang phải) → boss-ng.webp, ô 512 × 512; thietke/icon-nguc (3 × 2) → icon-nguc.webp. Ảnh .png hoặc .jpeg đều được. Chạy: node tools/art/cat-quai.mjs
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { chromium } from '../playwright.mjs';
const goc = new URL('../../', import.meta.url), doc = t => { const u = ['png', 'jpeg', 'jpg'].map(d => new URL(`thietke/${t}.${d}`, goc)).find(u => existsSync(u)); return `data:image/${u.pathname.endsWith('png') ? 'png' : 'jpeg'};base64,` + readFileSync(u).toString('base64'); };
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
  // ba loài từ thế giới 6: cánh và kiếm lấn qua giữa ảnh nên cắt theo khung riêng [x, y, rộng, cao, giữa hai chân]
  const moi = vai(624, 576), mg = moi.getContext('2d'), am = tachNen(await nap(${JSON.stringify(doc('quai-moi'))})), X = [440, 584], Y = [[0, 345], [345, 342], [687, 337]], CHAN = [[213, 680], [208, 660], [220, 692]];
  for (let h = 0; h < 3; h++) for (let c = 0; c < 2; c++) { const x0 = c ? X[0] : 0; let o = cat(am, x0, Y[h][0], X[c], Y[h][1]); const v = vien(o, 60), t = .57; o = cat(o, ...v); o = thuNho(o, Math.round(o.w * t), Math.round(o.h * t)); const x = Math.round(130 - (CHAN[h][c] - x0 - v[0]) * t); if (x < 0 || x + o.w > 312 || o.h > 186) throw Error('quai-moi ' + [h, c, x, o.w, o.h]); mg.putImageData(new ImageData(o.d, o.w, o.h), c * 312 + x, h * 192 + 186 - o.h); }
  const thu = await luoi(${JSON.stringify(doc('boss-thegioi'))}, 2, 1, 600, false), tcq = await luoi(${JSON.stringify(doc('icon-tinhchat-quai'))}, 3, 2, N, true, i => i === 0 || i === 5), cuthu = await luoi(${JSON.stringify(doc('icon-cuthu'))}, 2, 2, N, true, i => i === 0);
  const nang = await luoi(${JSON.stringify(doc('icon-nangdo'))}, 3, 2, N, true, i => i === 3);
  // tàn lửa mờ của cổ thụ còn ám màu nền: ép lục không vượt đỏ
  const tachLua = o => { const { d } = tachXanh(o); for (let i = 0; i < d.length; i += 4) d[i + 1] = Math.min(d[i + 1], Math.max(d[i] * .8, d[i + 2])); return o; };
  const cay = await luoi(${JSON.stringify(doc('boss-dietthe'))}, 2, 1, 600, false, () => false, tachLua), nhua = await luoi(${JSON.stringify(doc('icon-nhua'))}, 1, 1, N, true, () => false, tachXanh);
  const ng = await luoi(${JSON.stringify(doc('boss-nguc'))}, 2, 2, 512, false, () => false, tachXanh), ngLat = vai(1024, 1024), ngg = ngLat.getContext('2d'); for (let i = 0; i < 4; i++) { const x = i % 2 * 512, y = (i >> 1) * 512; ngg.setTransform(-1, 0, 0, 1, x + 512, y); ngg.drawImage(ng, x, y, 512, 512, 0, 0, 512, 512); }
  const nguc = await luoi(${JSON.stringify(doc('icon-nguc'))}, 3, 2, N, true, () => false, tachXanh);
  return { 'boss-ng.webp': ghep(1024, 1024, [[ngLat, 0, 0]]), 'icon-nguc.webp': ghep(3 * N, 2 * N, [[nguc, 0, 0]]), 'boss-dt.webp': ghep(1200, 600, [[cay, 0, 0]]), 'icon-nhua.webp': ghep(N, N, [[nhua, 0, 0]]), 'quai-moi.webp': ghep(624, 576, [[moi, 0, 0]]), 'boss-thu.webp': ghep(1200, 600, [[thu, 0, 0]]), 'icon-tcquai.webp': ghep(3 * N, 2 * N, [[tcq, 0, 0]]), 'icon-cuthu.webp': ghep(2 * N, 2 * N, [[cuthu, 0, 0]]), 'icon-nangdo.webp': ghep(3 * N, 2 * N, [[nang, 0, 0]]), 'icon-monan.webp': ghep(6 * N, 4 * N, [[mon, 0, 0]]), 'boss-hu.webp': ghep(800, 400, [[hu, 0, 0]]), 'icon-loi.webp': ghep(N, N, [[loi, 0, 0]]), 'boss.webp': ghep(800, 400, [[boss, 0, 0]]), 'icon-tinh.webp': ghep(N, N, [[tinh, 0, 0]]), 'quai.webp': ghep(384, 1152, Q), 'icon-nguyenlieu.webp': ghep(6 * N, 3 * N, [[a, 0, 0, 0, 0, 3 * N, N], [a, 3 * N, 0, 0, N, 3 * N, N], [b, 0, N]]) };
})()`);
for (const t in kq) { const d = Buffer.from(kq[t].split(',')[1], 'base64'); writeFileSync(new URL('game/art/' + t, goc), d); console.log(t, d.length >> 10, 'KB'); } await b.close();
