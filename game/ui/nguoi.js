// Hình thợ săn: ghép các lớp da, áo, tóc, vũ khí thành một ảnh rồi nhớ lại. Hàng 0 đi, 1 đánh. Khung thường 64 × 64; bộ của nghề 2 và kiếm Hiệp sĩ rộng hơn, cỡ ở SKIN.
// Ảnh ghép xong có k: { w, h, x, y } là cỡ khung và chỗ của ô 64 × 64 trong khung.
import { LOP, MAU } from '../art/thosan.js';
import { SKIN } from '../art/skin.js';
import { NGHE } from '../data/thosan.js';
import { BO_NT } from '../data/ngoaitrang.js';
import { coMu, muHo, veMu } from './vemua.js';

const anh = new Map(), xong = new Map(), dangLam = new Map();
const nap = k => { if (!anh.has(k)) anh.set(k, new Promise((ok, loi) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => { anh.delete(k); loi(new Error('Không tải được hình thợ săn')); }; i.src = `art/${k}`; })); return anh.get(k); };
const so16 = c => parseInt(c.slice(1), 16), bangMau = (m, k) => new Map(m.base.map((c, i) => [so16(c), so16((m.opts[k] || m.base)[i])]));
// áo mũ Pháp sư: nhuộm tím sang chàm cho khớp chân dung; gậy và đá phép giữ nguyên
const cham = { get: c => { const r = c >> 16, g = c >> 8 & 255, b = c & 255; return r > g * 1.15 && b > g * 1.15 ? Math.round(r * .3 + b * .12) << 16 | Math.round(b * .42) << 8 | Math.round(b * .85) : undefined; } };
const DO = ['wpn', 'arm', 'pant', 'glv'], lopDo = (h, o) => o + (h.tb?.[o] ? 1 : 0);   // đang mặc đồ Rừng Sương thì dùng lớp 1
// Mỗi người ghép từ các ảnh trong art/skin: bo (áo nghề 2), n3, n4 (món thêm), vk (vũ khí, bỏ trống là lớp wpn của bộ gốc), kh (khiên của Hiệp sĩ), ngoại trang ao, pk, khiên. Có nghề 2 thì hình theo nghề, không theo trang bị.
// Ngoại trang (h.nt, ô đang ẩn ở h.ntAn) đè lên: áo thay bộ nghề 2 và món nghề 3; phụ kiện thay mũ và món nghề 4, trừ vòng sáng dưới chân; khiên thay khiên của Hiệp sĩ, nghề khác thì đeo lưng; ngọc nhuộm lại vũ khí.
const hienNT = (h, o) => Number.isInteger(h.nt?.[o]) && !h.ntAn?.includes(o) ? h.nt[o] : null;
function phanCua(h) {
  const S = SKIN[h.nghe] || {}, i = h.n2?.i, N = !!h.n2, ao = hienNT(h, 'trangphuc'), pk = coMu(h.mu) ? null : hienNT(h, 'phukien'), kh = hienNT(h, 'khiendep'), ngoc = hienNT(h, 'vkdep'), co = k => S[k] ? [h.nghe, String(k)] : null, nt = (k, b) => b == null ? null : ['nt', k + b], bo = N ? i : 'goc';
  const b = 'b' + h.n3?.i, kiem = S[b + '-' + i], n4 = N && co('c' + h.n4?.i); return { ngoc, bo: ao == null ? N && co(i) : nt('ao', ao), ao: ao != null, n3: !N ? null : kiem ? ngoc == null ? co(b + '-' + i) : null : ao == null ? co(b) : null, n4: n4 && (pk == null || S[n4[1]].vong) ? n4 : null, vk: co('v' + bo), kh: kh == null ? co('k' + bo) : null, pk: nt('pk', pk), ntk: nt('kh', kh) };
}
const PHAN = ['bo', 'n3', 'n4', 'vk', 'kh', 'pk', 'ntk'];
const khoaCua = h => { const P = phanCua(h); return [h.nghe, h.gt, h.da, h.toc, h.n2 ? 'n' + h.n2.i : DO.map(o => lopDo(h, o)).join(''), ...PHAN.map(k => P[k] ? P[k][1] : ''), P.ngoc ?? '', coMu(h.mu) ? h.mu : ''].join('_'); };
// Hộp bao của đầu trong từng ô 64 × 64 (hàng đi, hàng đánh), để đặt mũ mùa lễ: [cột][hàng] = [trái, trên]
const hopDau = (im, r) => { const w = im.width, c = document.createElement('canvas'); c.width = w; c.height = 128; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, r * 192, w, 128, 0, 0, w, 128); const d = g.getImageData(0, 0, w, 128).data; return Array.from({ length: w / 64 }, (_, i) => [0, 1].map(j => { let x0 = 99, y0 = 99; for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if (d[((j * 64 + y) * w + i * 64 + x) * 4 + 3] > 99) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); } return x0 < 99 ? [x0, y0] : null; })); };
const MAT = [[0xff3d62, 0xeba0e0], [0x532421, 0x710862], [0xcb4a39, 0xb90da0]];   // Pháp sư nghề 2 dùng dáng của Sát thủ: đổi lại màu mắt

const HAT = {   // hạt quanh vũ khí: [màu, [[x, y], …]] từng mảng điểm
  sao: [['#ffffff', [[0, 0]]], ['#dfe8f2', [[-1, 0], [1, 0], [0, -1], [0, 1]]]], la: [['#3f8a2c', [[0, 0], [1, 0], [1, -1]]], ['#a8ec7a', [[0, -1]]]], cat: [['#f6dc9c', [[0, 0], [1, 0]]], ['#c8963f', [[-2, 1]]]], tuyet: [['#ffffff', [[0, 0], [-1, -1], [1, -1], [-1, 1], [1, 1]]]],
  hoa: [['#ffc4dc', [[0, 0], [1, 0], [0, -1]]], ['#e0588e', [[1, -1]]]], toi: [['#b49cff', [[0, 0], [0, -1]]], ['#3a2c6e', [[1, 0], [-1, 0]]]], sang: [['#fffbe0', [[0, 0], [0, -1], [0, 1], [-1, 0], [1, 0]]], ['#ffe27a', [[0, -2], [0, 2], [-2, 0], [2, 0]]]], lua: [['#ffd23c', [[0, 0], [0, 1]]], ['#ff7a1e', [[0, -1], [-1, 1], [1, 1]]], ['#d8301a', [[0, -2]]]],
};
// Đổi vẻ vũ khí: nhuộm theo độ sáng, viền sáng quanh lưỡi, rồi rắc hạt. g đang chứa riêng vũ khí; từng ô w × h xét riêng, n là số thứ tự ô để hạt đổi chỗ theo khung hình
function doiVuKhi(g, cot, w, h, B) {
  const m = [1, 3, 5].map(i => parseInt(B.mau.slice(i, i + 2), 16));
  for (let n = 0; n < cot * 2; n++) {
    const X = n % cot * w, Y = (n / cot | 0) * h, D = g.getImageData(X, Y, w, h), a = D.data, co = [], dac = new Uint8Array(w * h);
    for (let p = 0; p < w * h; p++) if (a[p * 4 + 3] > 99) { const i = p * 4, s = (a[i] * .3 + a[i + 1] * .59 + a[i + 2] * .11) / 190, q = Math.min(1, s); dac[p] = 1; co.push(p); for (let j = 0; j < 3; j++) a[i + j] = a[i + j] * .25 + .75 * (m[j] * q + Math.max(0, s - 1) * 160); }
    if (!co.length) continue;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const p = y * w + x; if (dac[p]) continue; const gan = (r, c) => { const u = x + c, v = y + r; return u >= 0 && v >= 0 && u < w && v < h && dac[v * w + u]; }, k = gan(0, 1) || gan(0, -1) || gan(1, 0) || gan(-1, 0) ? 150 : B.b && (gan(0, 2) || gan(0, -2) || gan(2, 0) || gan(-2, 0) || gan(1, 1) || gan(-1, -1) || gan(1, -1) || gan(-1, 1)) ? 60 : 0; if (k) { for (let j = 0; j < 3; j++) a[p * 4 + j] = m[j] + (255 - m[j]) * .25; a[p * 4 + 3] = k; } }
    const so = Math.min(3 + B.b, Math.ceil(co.length / 14)); for (let i = 0; i < so; i++) { const p = co[Math.floor((i + .2 + .6 * (n * 7 % 5) / 5) / so * co.length)], x = p % w + (n * 3 + i * 5) % 7 - 3, y = (p / w | 0) - (n * 5 + i * 3) % 5; for (const [mau, ds] of HAT[B.hat]) { const c = so16(mau); for (const [u, v] of ds) { const e = x + u, f = y + v; if (e < 0 || f < 0 || e >= w || f >= h) continue; const q = (f * w + e) * 4; a[q] = c >> 16; a[q + 1] = c >> 8 & 255; a[q + 2] = c & 255; a[q + 3] = 235; } } }
    g.putImageData(D, X, Y);
  }
}
export function sanSang(h) {
  const k = khoaCua(h); if (dangLam.has(k)) return dangLam.get(k);
  const P = phanCua(h), ds = PHAN.filter(q => P[q]), I = Object.fromEntries(ds.map(q => [q, SKIN[P[q][0]][P[q][1]]])), co = Object.values(I), lon = f => Math.max(...co.map(f)), N = !!h.n2, than = (N && h.nghe === 'mag' ? 'ass' : h.nghe) + '_' + h.gt;
  const don = { war: 1, kni: 1, ass: 2, arc: 3, mag: N ? 2 : 4 }[h.nghe], cot = h.nghe === 'arc' ? 13 : 9;   // hàng động tác đánh trong ảnh ngoại trang
  const viec = Promise.all([nap(`thosan/${than}.png`), ...ds.map(q => nap(`skin/${P[q].join('-')}${I[q].chung ? '' : '-' + h.gt}.png`))]).then(([im, ...anhs]) => {
    // khung chung vừa cho mọi lớp skin
    const sk = Object.fromEntries(ds.map((q, i) => [q, anhs[i]])), x = co.length && lon(k => k.x), y = co.length && lon(k => k.y), K = co.length ? { x, y, w: x + lon(k => k.w - k.x), h: y + lon(k => k.h - k.y) } : { x: 0, y: 0, w: 64, h: 64 };
    const L = LOP[than], W = im.width, tao = (w = W, c1 = 192) => { const c = document.createElement('canvas'); c.width = w; c.height = c1; return c; };
    const o = tao(cot * K.w, K.h * 2), g = o.getContext('2d'), t = tao(), tg = t.getContext('2d', { willReadFrequently: true }), da = bangMau(MAU.skin, h.da), toc = bangMau(MAU.hair, h.toc), ao = h.nghe === 'mag' ? cham : null;
    if (N && h.nghe === 'mag') for (const [a, b] of MAT) da.set(a, b);
    // chép từng ô 64 × 64 vào đúng chỗ trong khung
    const chep = (a, y, d = g) => { for (let c = 0; c < cot; c++) for (let r = 0; r < 2; r++) d.drawImage(a, c * 64, y + r * 64, 64, 64, c * K.w + K.x, r * K.h + K.y, 64, 64); };
    // n: 0 sau lưng, 1 giữa thân và đầu, 2 mũ, 3 trước cùng; ảnh ngoại trang có 5 hàng mỗi nhóm
    const nhom = (q, n, d = g) => { const k = I[q]; if (!k) return; const R = P[q][0] === 'nt' ? 5 : 2; for (let c = 0; c < cot; c++) for (let r = 0; r < 2; r++) d.drawImage(sk[q], c * k.w, (n * R + (r && R > 2 ? don : r)) * k.h, k.w, k.h, c * K.w + K.x - k.x, r * K.h + K.y - k.y, k.w, k.h); };
    const DAU = coMu(h.mu) && hopDau(im, L.head0[1]), moiDau = f => DAU.forEach((d, c) => c < cot && d.forEach((q, r) => q && f(q, c, r)));   // đội mũ mùa lễ: bỏ mũ của nghề, tóc và đỉnh đầu nằm trong mũ thì xóa đi
    const catTren = DAU && !muHo(h.mu) && (tg => moiDau(([x, y], c, r) => tg.clearRect(c * 64 + Math.max(0, x - 6), r * 64, 36, y + 6))), doiMu = () => moiDau((q, c, r) => veMu(g, h.mu, c * K.w + K.x, r * K.h + K.y, q));
    const lop = (ten, i, mau, sua, d = g) => {
      const r = L[ten]?.[i] ?? -1; if (r < 0) return;
      if (!mau) { chep(im, r * 192, d); return; }
      tg.clearRect(0, 0, W, 192); tg.drawImage(im, 0, r * 192, W, 192, 0, 0, W, 192);
      const D = tg.getImageData(0, 0, W, 192), a = D.data;
      for (let p = 0; p < a.length; p += 4) { if (!a[p + 3]) continue; const c = mau.get(a[p] << 16 | a[p + 1] << 8 | a[p + 2]); if (c !== undefined) { a[p] = c >> 16; a[p + 1] = c >> 8 & 255; a[p + 2] = c & 255; } }
      tg.putImageData(D, 0, 0); if (sua) sua(tg); chep(t, 0, d);
    };
    const vuKhi = n => { const ve = d => P.vk ? nhom('vk', n, d) : lop(lopDo(h, 'wpn'), n ? 1 : 0, null, null, d); if (P.ngoc == null) return ve(g); const c = tao(o.width, o.height), d = c.getContext('2d', { willReadFrequently: true }); ve(d); doiVuKhi(d, cot, K.w, K.h, BO_NT[P.ngoc]); g.drawImage(c, 0, 0); };
    const doiDau = !!I.pk?.dau, boMu = DAU || doiDau;   // đã có thứ khác trên đầu thì không vẽ mũ của nghề
    const mu = boMu ? null : ['n4', 'n3'].find(q => I[q]?.boMu?.includes(h.n2.i)), trum = !DAU && (doiDau ? I.pk.trum : I[mu || 'bo']?.trum), mauAo = n => n.endsWith('0') ? ao : null;
    o.k = K;
    for (const q of ['n4', 'pk', 'bo']) nhom(q, 0); if (h.nghe !== 'kni') nhom('ntk', 0); vuKhi(0); nhom('n3', 0);
    if (!N && !P.ao) for (const n of [...boMu ? [] : ['helm0'], lopDo(h, 'arm')]) lop(n, 0, mauAo(n));
    lop('body0', 1, da); if (!N && !P.ao) for (const n of [lopDo(h, 'pant'), lopDo(h, 'arm'), 'belt0', lopDo(h, 'glv')]) lop(n, 1, mauAo(n));
    for (const q of ['bo', 'n3', 'n4', 'pk']) nhom(q, 1); lop('head0', 1, da, catTren); if (!trum) lop('hair0', 1, toc, catTren);
    if (DAU) doiMu(); else if (!doiDau) { if (!N && !P.ao) lop('helm0', 1, ao); if (!mu) nhom('bo', 2); nhom('n4', 2); nhom('n3', 2); } nhom('pk', 2);
    nhom('bo', 3); nhom('kh', 3); if (h.nghe === 'kni') nhom('ntk', 3); vuKhi(3); for (const q of ['n3', 'n4', 'pk']) nhom(q, 3);
    xong.set(k, o); return o;
  });
  viec.catch(() => dangLam.delete(k)); dangLam.set(k, viec); return viec;
}
export function hinhNguoi(h) { const o = xong.get(khoaCua(h)); if (!o) sanSang(h).catch(() => {}); return o; }

// Đòn đánh đang tới đâu, từ 0 tới 1; -1 là không đánh. Đang chờ đòn sau thì lấy đà, tới khung trúng đòn đúng lúc ra sát thương.
export function tienDon(h) {
  const r = h.r, N = NGHE[h.nghe]; if (r.danh > 0) return 1 - r.danh / r.danhTg;
  const p = r.lay > 0 && r.t > 0 ? N.trung / N.khung - r.t / r.tgDon : -1; return p >= 0 ? p : -1;
}
// Người nhích theo đòn (đơn vị bản đồ, dương là về phía quái): đánh gần thì lùi lấy đà rồi lao tới, đánh xa thì giật lùi sau khi bắn.
const em = x => x * x * (3 - 2 * x);
export function nhich(h) {
  const p = tienDon(h), k = NGHE[h.nghe].trung / NGHE[h.nghe].khung; if (p < 0) return 0;
  if (h.r.gan) return p < k * .6 ? -2 * em(p / k / .6) : p < k ? -2 + 8 * em((p / k - .6) / .4) : 6 * (1 - em((p - k) / (1 - k)));
  const q = (p - k) / (1 - k); return q <= 0 ? 0 : q < .25 ? -3 * em(q * 4) : -3 * (1 - em((q - .25) / .75));
}
// [cột, hàng] của khung hình hiện tại
export function khung(h) {
  const r = h.r; if (!r) return [0, 0]; const p = tienDon(h), n = NGHE[h.nghe].khung;
  if (p >= 0) return [Math.min(n - 1, Math.floor(p * n + 1e-6)), 1];
  return r.st === 'di' && !(r.chuc > 0) || r.chay > 0 ? [1 + Math.floor(r.buoc) % 8, 0] : [0, 0];
}
// Vẽ người vào canvas của thẻ: 'mat' = nửa người trên, 'than' = cả người, 1 điểm vẽ = 1,5 px nên nghề nào người cũng to bằng nhau và không chạm ô đồ hai bên.
export async function veNguoi(c, h, kieu) {
  const o = await sanSang(h).catch(() => null); if (!o || !c.isConnected) return;
  const g = c.getContext('2d'), [x, y, w] = kieu !== 'than' ? [15, 11, 32] : h.n4 || h.nt && Object.keys(h.nt).length ? [-1, 0, 67] : h.n2 ? [4, 3, 59] : [8, 10, 52]; if (kieu === 'than') { const cao = Math.round(w * 27 / 26); c.width = w * 6; c.height = cao * 6; c.style.width = w * 1.5 + 'px'; c.style.height = cao * 1.5 + 'px'; } g.imageSmoothingEnabled = false; g.clearRect(0, 0, c.width, c.height);
  const { w: kw, h: kh, x: kx, y: ky } = o.k, z = c.width / w; g.drawImage(o, 0, 0, kw, kh, -(x + kx) * z, -(y + ky) * z, kw * z, kh * z);
}
