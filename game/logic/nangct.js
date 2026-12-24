// Nâng 12 chỉ số của Ngân hàng, Thư viện, Suối nước, Bia đá; cộng cho mọi thợ săn. S.cs[công trình] = [cấp của 3 chỉ số]
import { demNV } from './nhiemvu.js';
import { CHI_SO_4CT, KHOA_CS, GIA_CS } from '../data/congtrinh.js';
import { chiSo4CT, giaTriChiSo } from './thitran.js';
import { CONG_TRAN } from './thosan.js';

export const DS_4CT = Object.keys(CHI_SO_4CT);
export const csMoi = () => Object.fromEntries(DS_4CT.map(k => [k, [0, 0, 0]]));
// Tổng giá của n cấp kế tiếp, giá cấp n là goc × tang^(n − 1), làm tròn từng cấp
export const giaChuoi = ({ goc, tang }, cap, n) => { let t = 0; for (let i = 0; i < n; i++) t += Math.round(goc * tang ** (cap + i)); return t; };
// n: muốn lên mấy cấp; gần cấp tối đa thì chỉ còn chừng đó
export function xetCS(S, id, i, n = 1) {
  const c = chiSo4CT(S, id)[i]; if (!c) return null; const cap = S.cs[id][i]; n = Math.min(n, c.maxLv - cap); const gia = giaChuoi(GIA_CS, cap, n);
  return { ...c, cap, n, gia, dang: giaTriChiSo(c, cap), duoc: c.mo && n > 0 && S.vang >= gia };
}
export function nangCS(S, id, i, n = 1) { const x = xetCS(S, id, i, n); if (!x?.duoc) return 0; S.vang -= x.gia; S.cs[id][i] += x.n; demNV(S, 'ct'); return x.n; }
// Phần cộng cho cả thị trấn, vào CONG_TRAN.p
export function congCT(S) {
  const o = {}; for (const id of DS_4CT) KHOA_CS[id].forEach((k, i) => { const v = S.cs?.[id]?.[i] ? giaTriChiSo(CHI_SO_4CT[id][i], S.cs[id][i]) : 0; if (v) for (const x of k === 'nc' ? ['sat', 'mood', 'sta'] : [k]) o[x] = v; }); return o;
}
// Ngân hàng: mỗi lần nhặt Đá cường hóa hoặc Tinh thể cường hóa có cơ hội thêm 1 viên
export const themVien = (id, R) => { const p = CONG_TRAN.p[id === 'cuong.0' ? 'cuong' : id === 'tthe.0' ? 'tthe' : '']; return p && R() < p ? 1 : 0; };
// Thư viện: thêm % Cổ Thư, phần lẻ thành cơ hội thêm 1 quyển
export const themSach = (n, R) => { const p = CONG_TRAN.p.sach; return p && n ? Math.floor(n * (1 + p) + R()) : n; };
export const docCS = x => Object.fromEntries(DS_4CT.map(k => [k, CHI_SO_4CT[k].map((c, i) => { const v = x?.[k]?.[i]; return Number.isInteger(v) && v > 0 ? Math.min(v, c.maxLv) : 0; })]));
