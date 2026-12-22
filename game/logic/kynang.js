// Mô tả kỹ năng của đúng một cấp. Trong KY_NANG, {a|b} là số ở cấp 1 và cấp tối đa, các cấp giữa tăng đều.
import { soLe } from './dinhdang.js';
const le = t => (t.split(',')[1] || '').length, doc = t => +t.replace('.', '').replace(',', '.');
export function moTaKN([, , max, mota], cap = 1) {
  const k = (Math.max(1, Math.min(max, cap)) - 1) / (max - 1);
  return mota.replace(/\{([^|]+)\|([^}]+)\}/g, (_, a, b) => { const m = 10 ** Math.max(le(a), le(b)); return soLe(Math.round((doc(a) + (doc(b) - doc(a)) * k) * m) / m); });
}
