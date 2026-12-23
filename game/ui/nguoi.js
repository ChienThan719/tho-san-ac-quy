// Hình thợ săn: ghép các lớp da, áo, tóc, vũ khí thành một ảnh rồi nhớ lại. Hàng 0 đi, 1 đánh. Khung thường 64 × 64; bộ của nghề 2 và kiếm Hiệp sĩ rộng hơn, cỡ ở SKIN.
// Ảnh ghép xong có k: { w, h, x, y } là cỡ khung và chỗ của ô 64 × 64 trong khung.
import { LOP, MAU } from '../art/thosan.js';
import { SKIN } from '../art/skin.js';
import { NGHE } from '../data/thosan.js';

const anh = new Map(), xong = new Map(), dangLam = new Map();
const nap = k => { if (!anh.has(k)) anh.set(k, new Promise((ok, loi) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => { anh.delete(k); loi(new Error('Không tải được hình thợ săn')); }; i.src = `art/${k}`; })); return anh.get(k); };
const so = c => parseInt(c.slice(1), 16), bangMau = (m, k) => new Map(m.base.map((c, i) => [so(c), so((m.opts[k] || m.base)[i])]));
// áo mũ Pháp sư: nhuộm tím sang chàm cho khớp chân dung; gậy và đá phép giữ nguyên
const cham = { get: c => { const r = c >> 16, g = c >> 8 & 255, b = c & 255; return r > g * 1.15 && b > g * 1.15 ? Math.round(r * .3 + b * .12) << 16 | Math.round(b * .42) << 8 | Math.round(b * .85) : undefined; } };
const DO = ['wpn', 'arm', 'pant', 'glv'], lopDo = (h, o) => o + (h.tb?.[o] ? 1 : 0);   // đang mặc đồ Rừng Sương thì dùng lớp 1
// có nghề 2 thì hình theo hướng nghề 2, không theo trang bị; chưa có thì như cũ, riêng Hiệp sĩ lấy kiếm khung rộng
const boCua = h => h.n2 ? h.n2.i : 'goc', khoaCua = h => [h.nghe, h.gt, h.da, h.toc, ...h.n2 ? ['n', h.n2.i] : DO.map(o => lopDo(h, o))].join('_');
const MAT = [[0xff3d62, 0xeba0e0], [0x532421, 0x710862], [0xcb4a39, 0xb90da0]];   // Pháp sư nghề 2 dùng dáng của Sát thủ: đổi lại màu mắt

export function sanSang(h) {
  const k = khoaCua(h); if (dangLam.has(k)) return dangLam.get(k);
  const bo = boCua(h), K = SKIN[h.nghe]?.[bo], N = !!h.n2, than = (N && h.nghe === 'mag' ? 'ass' : h.nghe) + '_' + h.gt;
  const viec = Promise.all([nap(`thosan/${than}.png`), K && nap(`skin/${h.nghe}-${bo}-${h.gt}.webp`)]).then(([im, sk]) => {
    const L = LOP[than], W = im.width, tao = (w = W, c1 = 192) => { const c = document.createElement('canvas'); c.width = w; c.height = c1; return c; };
    const o = K ? tao(sk.width, K.h * 2) : tao(), g = o.getContext('2d'), t = tao(), tg = t.getContext('2d', { willReadFrequently: true }), da = bangMau(MAU.skin, h.da), toc = bangMau(MAU.hair, h.toc), ao = h.nghe === 'mag' ? cham : null;
    if (N && h.nghe === 'mag') for (const [a, b] of MAT) da.set(a, b);
    // có khung rộng thì chép từng ô 64 × 64 vào đúng chỗ trong khung
    const chep = (a, y) => { if (!K) g.drawImage(a, 0, y, W, 192, 0, 0, W, 192); else for (let c = 0; c < sk.width / K.w; c++) for (let r = 0; r < 2; r++) g.drawImage(a, c * 64, y + r * 64, 64, 64, c * K.w + K.x, r * K.h + K.y, 64, 64); };
    const nhom = n => sk && g.drawImage(sk, 0, n * 2 * K.h, sk.width, 2 * K.h, 0, 0, sk.width, 2 * K.h);
    const lop = (ten, i, mau) => {
      const r = L[ten]?.[i] ?? -1; if (r < 0) return;
      if (!mau) { chep(im, r * 192); return; }
      tg.clearRect(0, 0, W, 192); tg.drawImage(im, 0, r * 192, W, 192, 0, 0, W, 192);
      const d = tg.getImageData(0, 0, W, 192), a = d.data;
      for (let p = 0; p < a.length; p += 4) { if (!a[p + 3]) continue; const c = mau.get(a[p] << 16 | a[p + 1] << 8 | a[p + 2]); if (c !== undefined) { a[p] = c >> 16; a[p + 1] = c >> 8 & 255; a[p + 2] = c & 255; } }
      tg.putImageData(d, 0, 0); chep(t, 0);
    };
    o.k = K || { w: 64, h: 64, x: 0, y: 0 };
    if (N) { nhom(0); lop('body0', 1, da); nhom(1); lop('head0', 1, da); if (!K.trum) lop('hair0', 1, toc); nhom(2); xong.set(k, o); return o; }
    const W1 = K ? '' : lopDo(h, 'wpn'), mauAo = n => n.endsWith('0') ? ao : null;
    nhom(0); for (const n of [W1, 'helm0', lopDo(h, 'arm')]) lop(n, 0, n === W1 ? null : mauAo(n));
    lop('body0', 1, da); for (const n of [lopDo(h, 'pant'), lopDo(h, 'arm'), 'belt0', lopDo(h, 'glv')]) lop(n, 1, mauAo(n)); lop('head0', 1, da); lop('hair0', 1, toc); lop('helm0', 1, ao); lop(W1, 1); nhom(2);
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
  return r.st === 'di' || r.chay > 0 ? [1 + Math.floor(r.buoc) % 8, 0] : [0, 0];
}
// Vẽ người vào canvas của thẻ: 'mat' = nửa người trên, 'than' = cả người.
export async function veNguoi(c, h, kieu) {
  const o = await sanSang(h).catch(() => null); if (!o || !c.isConnected) return;
  const g = c.getContext('2d'), [x, y, w] = kieu !== 'than' ? [15, 11, 32] : h.n2 ? [4, 3, 59] : [8, 10, 52]; g.imageSmoothingEnabled = false; g.clearRect(0, 0, c.width, c.height);
  const { w: kw, h: kh, x: kx, y: ky } = o.k, z = c.width / w; g.drawImage(o, 0, 0, kw, kh, -(x + kx) * z, -(y + ky) * z, kw * z, kh * z);
}
