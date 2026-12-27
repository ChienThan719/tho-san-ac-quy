// Cửa hàng đá quý: mua, và uống Thuốc tính cách. Sách triệu hồi dùng ở docSach (thosan.js).
import { CUA_HANG } from '../data/cuahang.js';
import { TINH_CACH } from '../data/thosan.js';
import { homNay, themQua } from './ruong.js';

export const coVP = (S, k) => S.kho[k + '.0'] || 0;
export const botVP = (S, k) => { if (!(--S.kho[k + '.0'] > 0)) delete S.kho[k + '.0']; };
export const giaMua = (id, n) => Math.round(CUA_HANG.find(x => x[0] === id)[1] * n);
export const conMuaDa = (S, id) => { const max = CUA_HANG.find(x => x[0] === id)[3]; return max ? Math.max(0, max - (homNay(S).mua[id] || 0)) : Infinity; };   // hôm nay còn mua được mấy món
export function muaDa(S, id, n) {
  if (!CUA_HANG.some(x => x[0] === id && x[2].includes(n)) || S.da < giaMua(id, n) || conMuaDa(S, id) < n) return false;
  S.da -= giaMua(id, n); themQua(S, id, n); if (conMuaDa(S, id) < Infinity) { const M = homNay(S).mua; M[id] = (M[id] || 0) + n; } return true;
}
// thuoctc: ra một tính cách khác bất kỳ, tốt hoặc xấu; thuoctot: chỉ ra tính cách tốt. Trả về tính cách mới.
export function doiTC(S, h, k, R = Math.random) {
  if (!h || !['thuoctc', 'thuoctot'].includes(k) || !coVP(S, k)) return null;
  const ds = TINH_CACH.map((_, i) => i).filter(i => i !== h.tc && (k === 'thuoctc' || TINH_CACH[i][1]));
  botVP(S, k); h.tc = ds[Math.floor(R() * ds.length)]; return TINH_CACH[h.tc];
}
