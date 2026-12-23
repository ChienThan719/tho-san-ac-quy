// Số và mô tả của kỹ năng ở đúng một cấp. Trong KY_NANG, {a|b} là số ở cấp 1 và cấp tối đa, các cấp giữa tăng đều.
import { SK, SK2, N2 } from '../data/kynang.js';
import { KY_NANG, NGHE, NGHE2 } from '../data/thosan.js';
import { soLe } from './dinhdang.js';
const doc = t => +t.replace('.', '').replace(',', '.'), giua = (a, b, cap, max) => a + (b - a) * (cap - 1) / (max - 1);
// Số lượng (phát, lần) là số nguyên, còn lại viết tới 1 chữ số lẻ; hệ số nhân tới 2.
export function moTaKN([, , max, mota], cap = 1) {
  cap = Math.max(1, Math.min(max, cap));
  return mota.replace(/(×?)\{([^|]+)\|([^}]+)\}( phát| lần)?/g, (_, x, a, b, dem = '') => { const m = dem ? 1 : x ? 100 : 10; return x + soLe(Math.round(+(giua(doc(a), doc(b), cap, max) * m).toFixed(6)) / m) + dem; });
}
const DEM = ['soPhat', 'soLan'];
const bang = (SK, max) => Object.fromEntries(Object.entries(SK).map(([n, ds]) => [n, ds.map(x => Array.from({ length: x.lv || max }, (_, i) => Object.fromEntries(Object.entries(x).map(([k, v]) => { const s = Array.isArray(v) ? +giua(...v, i + 1, x.lv || max).toFixed(6) : v; return [k, DEM.includes(k) ? Math.round(s) : s]; }))))]));
const BANG = bang(SK), BANG2 = bang(SK2, N2.cap), KHONG = Object.freeze({});
export const kn = (h, i) => BANG[h.nghe][i][(h.kn?.[i] || 1) - 1];   // số của kỹ năng thứ i ở cấp người này đang có
export const kn2 = h => h.n2 ? BANG2[h.nghe][h.n2.i][h.n2.cap - 1] : KHONG;   // số của kỹ năng nghề 2; chưa có thì rỗng. h.n2: { i: hướng 0–2, cap }
export const tenNghe = h => h.n2 ? NGHE2[h.nghe][h.n2.i][4] : NGHE[h.nghe].ten;
// Tên thứ sẽ học theo mã h.hoc: 0–2 kỹ năng, 3 lên cấp nghề 2, 4–6 nhận hướng 0–2
export const tenHoc = (h, i) => i < 3 ? 'học ' + KY_NANG[h.nghe][i][0] : i === 3 ? 'học ' + NGHE2[h.nghe][h.n2.i][0] : 'nhận nghề ' + NGHE2[h.nghe][i - 4][4];
