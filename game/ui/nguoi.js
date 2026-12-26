// Hình thợ săn: ghép các lớp da, áo, tóc, vũ khí thành một ảnh rồi nhớ lại. Hàng 0 đi, 1 đánh. Khung thường 64 × 64; bộ của nghề 2 và kiếm Hiệp sĩ rộng hơn, cỡ ở SKIN.
// Ảnh ghép xong có k: { w, h, x, y } là cỡ khung và chỗ của ô 64 × 64 trong khung.
import { LOP, MAU } from '../art/thosan.js';
import { SKIN } from '../art/skin.js';
import { NGHE } from '../data/thosan.js';
import { coMu, muHo, veMu } from './vemua.js';

const anh = new Map(), xong = new Map(), dangLam = new Map();
const nap = k => { if (!anh.has(k)) anh.set(k, new Promise((ok, loi) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => { anh.delete(k); loi(new Error('Không tải được hình thợ săn')); }; i.src = `art/${k}`; })); return anh.get(k); };
const so = c => parseInt(c.slice(1), 16), bangMau = (m, k) => new Map(m.base.map((c, i) => [so(c), so((m.opts[k] || m.base)[i])]));
// áo mũ Pháp sư: nhuộm tím sang chàm cho khớp chân dung; gậy và đá phép giữ nguyên
const cham = { get: c => { const r = c >> 16, g = c >> 8 & 255, b = c & 255; return r > g * 1.15 && b > g * 1.15 ? Math.round(r * .3 + b * .12) << 16 | Math.round(b * .42) << 8 | Math.round(b * .85) : undefined; } };
const DO = ['wpn', 'arm', 'pant', 'glv'], lopDo = (h, o) => o + (h.tb?.[o] ? 1 : 0);   // đang mặc đồ Rừng Sương thì dùng lớp 1
// có nghề 2 thì hình theo nghề, không theo trang bị: [bộ nghề 2, món thêm nghề 3, món thêm nghề 4]; chưa có thì như cũ, riêng Hiệp sĩ lấy kiếm khung rộng
const boCua = h => { const S = SKIN[h.nghe] || {}, i = h.n2?.i, b = 'b' + h.n3?.i; return (h.n2 ? [i, S[b + '-' + i] ? b + '-' + i : b, 'c' + h.n4?.i] : ['goc']).map(k => S[k] ? String(k) : ''); };
const khoaCua = h => [h.nghe, h.gt, h.da, h.toc, ...h.n2 ? ['n', ...boCua(h)] : DO.map(o => lopDo(h, o)), ...coMu(h.mu) ? [h.mu] : []].join('_');
// Hộp bao của đầu trong từng ô 64 × 64 (hàng đi, hàng đánh), để đặt mũ mùa lễ: [cột][hàng] = [trái, trên]
const hopDau = (im, r) => { const w = im.width, c = document.createElement('canvas'); c.width = w; c.height = 128; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, r * 192, w, 128, 0, 0, w, 128); const d = g.getImageData(0, 0, w, 128).data; return Array.from({ length: w / 64 }, (_, i) => [0, 1].map(j => { let x0 = 99, y0 = 99; for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if (d[((j * 64 + y) * w + i * 64 + x) * 4 + 3] > 99) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); } return x0 < 99 ? [x0, y0] : null; })); };
const MAT = [[0xff3d62, 0xeba0e0], [0x532421, 0x710862], [0xcb4a39, 0xb90da0]];   // Pháp sư nghề 2 dùng dáng của Sát thủ: đổi lại màu mắt

export function sanSang(h) {
  const k = khoaCua(h); if (dangLam.has(k)) return dangLam.get(k);
  const bo = boCua(h), KS = bo.map(b => b && SKIN[h.nghe][b]), co = KS.filter(Boolean), lon = f => Math.max(...co.map(f)), N = !!h.n2, than = (N && h.nghe === 'mag' ? 'ass' : h.nghe) + '_' + h.gt;
  const viec = Promise.all([nap(`thosan/${than}.png`), ...bo.map((b, q) => b && nap(`skin/${h.nghe}-${b}${KS[q].chung ? '' : '-' + h.gt}.png`))]).then(([im, ...sk]) => {
    // khung chung vừa cho mọi lớp skin
    const x = lon(k => k.x), y = lon(k => k.y), K = co.length ? { x, y, w: x + lon(k => k.w - k.x), h: y + lon(k => k.h - k.y) } : null, cot = K && sk[0].width / KS[0].w;
    const L = LOP[than], W = im.width, tao = (w = W, c1 = 192) => { const c = document.createElement('canvas'); c.width = w; c.height = c1; return c; };
    const o = K ? tao(cot * K.w, K.h * 2) : tao(), g = o.getContext('2d'), t = tao(), tg = t.getContext('2d', { willReadFrequently: true }), da = bangMau(MAU.skin, h.da), toc = bangMau(MAU.hair, h.toc), ao = h.nghe === 'mag' ? cham : null;
    if (N && h.nghe === 'mag') for (const [a, b] of MAT) da.set(a, b);
    // có khung rộng thì chép từng ô 64 × 64 vào đúng chỗ trong khung
    const chep = (a, y) => { if (!K) g.drawImage(a, 0, y, W, 192, 0, 0, W, 192); else for (let c = 0; c < cot; c++) for (let r = 0; r < 2; r++) g.drawImage(a, c * 64, y + r * 64, 64, 64, c * K.w + K.x, r * K.h + K.y, 64, 64); };
    const nhom = (q, n) => { const k = KS[q]; if (k) for (let c = 0; c < cot; c++) for (let r = 0; r < 2; r++) g.drawImage(sk[q], c * k.w, (n * 2 + r) * k.h, k.w, k.h, c * K.w + K.x - k.x, r * K.h + K.y - k.y, k.w, k.h); };   // q: 0 bộ nghề 2, 1 nghề 3, 2 nghề 4; n: 0 sau lưng, 1 giữa thân và đầu, 2 mũ, 3 trước cùng
    const DAU = coMu(h.mu) && hopDau(im, L.head0[1]), moiDau = f => DAU.forEach((d, c) => d.forEach((q, r) => q && f(q, c, r)));   // đội mũ mùa lễ: bỏ mũ của nghề, tóc và đỉnh đầu nằm trong mũ thì xóa đi
    const catTren = DAU && !muHo(h.mu) && (tg => moiDau(([x, y], c, r) => tg.clearRect(c * 64 + Math.max(0, x - 6), r * 64, 36, y + 6))), doiMu = () => moiDau((q, c, r) => veMu(g, h.mu, K ? c * K.w + K.x : c * 64, K ? r * K.h + K.y : r * 64, q));
    const lop = (ten, i, mau, sua) => {
      const r = L[ten]?.[i] ?? -1; if (r < 0) return;
      if (!mau) { chep(im, r * 192); return; }
      tg.clearRect(0, 0, W, 192); tg.drawImage(im, 0, r * 192, W, 192, 0, 0, W, 192);
      const d = tg.getImageData(0, 0, W, 192), a = d.data;
      for (let p = 0; p < a.length; p += 4) { if (!a[p + 3]) continue; const c = mau.get(a[p] << 16 | a[p + 1] << 8 | a[p + 2]); if (c !== undefined) { a[p] = c >> 16; a[p + 1] = c >> 8 & 255; a[p + 2] = c & 255; } }
      tg.putImageData(d, 0, 0); if (sua) sua(tg); chep(t, 0);
    };
    o.k = K || { w: 64, h: 64, x: 0, y: 0 };
    if (N) {
      const mu = [2, 1].find(q => KS[q]?.boMu?.includes(h.n2.i)) || 0;   // mũ của ai được đội
      for (const q of [2, 0, 1]) nhom(q, 0); lop('body0', 1, da); for (const q of [0, 1, 2]) nhom(q, 1); lop('head0', 1, da, catTren); if (DAU || !KS[mu].trum) lop('hair0', 1, toc, catTren);
      if (DAU) doiMu(); else { if (!mu) nhom(0, 2); nhom(2, 2); nhom(1, 2); } for (const q of [0, 1, 2]) nhom(q, 3); xong.set(k, o); return o;
    }
    const W1 = K ? '' : lopDo(h, 'wpn'), mauAo = n => n.endsWith('0') ? ao : null;
    nhom(0, 0); for (const n of [W1, ...DAU ? [] : ['helm0'], lopDo(h, 'arm')]) lop(n, 0, n === W1 ? null : mauAo(n));
    lop('body0', 1, da); for (const n of [lopDo(h, 'pant'), lopDo(h, 'arm'), 'belt0', lopDo(h, 'glv')]) lop(n, 1, mauAo(n)); lop('head0', 1, da, catTren); lop('hair0', 1, toc, catTren); if (DAU) doiMu(); else lop('helm0', 1, ao); lop(W1, 1); nhom(0, 3);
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
  const g = c.getContext('2d'), [x, y, w] = kieu !== 'than' ? [15, 11, 32] : h.n4 ? [-1, 0, 67] : h.n2 ? [4, 3, 59] : [8, 10, 52]; if (kieu === 'than') { const cao = Math.round(w * 27 / 26); c.width = w * 6; c.height = cao * 6; c.style.width = w * 1.5 + 'px'; c.style.height = cao * 1.5 + 'px'; } g.imageSmoothingEnabled = false; g.clearRect(0, 0, c.width, c.height);
  const { w: kw, h: kh, x: kx, y: ky } = o.k, z = c.width / w; g.drawImage(o, 0, 0, kw, kh, -(x + kx) * z, -(y + ky) * z, kw * z, kh * z);
}
