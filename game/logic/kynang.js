// Số và mô tả của kỹ năng ở đúng một cấp. Trong KY_NANG, {a|b} là số ở cấp 1 và cấp tối đa, các cấp giữa tăng đều.
import { SK } from '../data/kynang.js';
import { soLe } from './dinhdang.js';
const doc = t => +t.replace('.', '').replace(',', '.'), giua = (a, b, cap, max) => a + (b - a) * (cap - 1) / (max - 1);
// Số lượng (phát, lần) là số nguyên, còn lại viết tới 1 chữ số lẻ; hệ số nhân tới 2.
export function moTaKN([, , max, mota], cap = 1) {
  cap = Math.max(1, Math.min(max, cap));
  return mota.replace(/(×?)\{([^|]+)\|([^}]+)\}( phát| lần)?/g, (_, x, a, b, dem = '') => { const m = dem ? 1 : x ? 100 : 10; return x + soLe(Math.round(+(giua(doc(a), doc(b), cap, max) * m).toFixed(6)) / m) + dem; });
}
const DEM = ['soPhat', 'soLan'];
const BANG = Object.fromEntries(Object.entries(SK).map(([n, ds]) => [n, ds.map(x => Array.from({ length: x.lv }, (_, i) => Object.fromEntries(Object.entries(x).map(([k, v]) => { const s = Array.isArray(v) ? +giua(...v, i + 1, x.lv).toFixed(6) : v; return [k, DEM.includes(k) ? Math.round(s) : s]; }))))]));
export const kn = (h, i) => BANG[h.nghe][i][(h.kn?.[i] || 1) - 1];   // số của kỹ năng thứ i ở cấp người này đang có
