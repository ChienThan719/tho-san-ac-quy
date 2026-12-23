// Danh vọng: S.dv là số điểm đang có, S.cay là cấp 9 nút ở Cây Thế Giới.
import { NUT_DV, GIA_DV } from '../data/danhvong.js';

export const cayMoi = () => Object.fromEntries(Object.keys(NUT_DV).map(k => [k, 0]));
export const docCay = x => Object.fromEntries(Object.entries(NUT_DV).map(([k, n]) => [k, Number.isInteger(x?.[k]) && x[k] > 0 ? Math.min(x[k], n.max) : 0]));
export const mucDV = (S, k) => (S.cay?.[k] || 0) * NUT_DV[k].moi;
export function xetDV(S, k) { const n = NUT_DV[k]; if (!n) return null; const cap = S.cay[k], het = cap >= n.max, gia = het ? 0 : GIA_DV * (cap + 1); return { cap, max: n.max, het, gia, duoc: !het && S.dv >= gia }; }
export function nangDV(S, k) { const x = xetDV(S, k); if (!x?.duoc) return false; S.dv -= x.gia; S.cay[k]++; return true; }
// Cộng vào phần chung của cả thị trấn (CONG_TRAN.p); giaCT và phong đọc thẳng từ S
export function congDV(S, o) { for (const k in NUT_DV) if (S.cay?.[k] && k !== 'giaCT' && k !== 'phong') o[k] = (o[k] || 0) + mucDV(S, k); return o; }
