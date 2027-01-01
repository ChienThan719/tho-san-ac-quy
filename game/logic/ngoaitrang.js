// Ngoại trang. S.nt = { co: [số món rảnh của 32 món], bo: [các bộ đã gom đủ, giữ mãi], lua: Vải Lụa, dem: [số rương từ lần ra Sử thi trở lên, từ lần ra Huyền thoại] }
// Đang mặc: h.nt = { ô: số bộ }, không tính trong co; h.ntAn: các ô đang ẩn hình (vẫn cộng chỉ số). Mũ mùa lễ (h.mu) cùng ô với phụ kiện nên đội cái này thì cởi cái kia.
import { O_NT, DS_ONT, SO_NT, BO_NT, SO_MON, GIA_NT, QUAY_NT, boCuaMon, oCuaMon, bacMon } from '../data/ngoaitrang.js';
import { RUONG } from '../data/ruong.js';
import { homNay } from './ruong.js';
import { noi, chiSo, datCong } from './thosan.js';
import { catMu } from './mua.js';

export const ntMoi = () => ({ co: Array(SO_MON).fill(0), bo: [], lua: 0, dem: [0, 0] });
const nguyen = (x, max) => Number.isInteger(x) && x > 0 ? Math.min(x, max) : 0, laMon = i => Number.isInteger(i) && i >= 0 && i < SO_MON;
export function docNT(x) { const o = ntMoi(), { chacTim, chacVang } = RUONG.ngoai; if (!x || typeof x !== 'object') return o; o.co = o.co.map((_, i) => nguyen(x.co?.[i], 1e6)); o.bo = BO_NT.map((_, b) => b).filter(b => Array.isArray(x.bo) && x.bo.includes(b)); o.lua = nguyen(x.lua, 1e9); o.dem = [nguyen(x.dem?.[0], chacTim - 1), nguyen(x.dem?.[1], chacVang - 1)]; return o; }
export function docNTCua(h, o) {   // phần trên một thợ săn
  const nt = Object.fromEntries(DS_ONT.filter(k => Number.isInteger(h.nt?.[k]) && BO_NT[h.nt[k]] && !(k === 'phukien' && o.mu)).map(k => [k, h.nt[k]])); if (Object.keys(nt).length) o.nt = nt;
  const an = DS_ONT.filter(k => k in nt && Array.isArray(h.ntAn) && h.ntAn.includes(k)); if (an.length) o.ntAn = an;
}
export const mucNTCua = i => SO_NT[bacMon(i)];
// Cộng vào phần % chung với Bí Pháp và thú cưng; sát thương chí mạng ghi theo điểm %
export function congNT(h, B) { if (!h.nt) return B; const o = { ...B }; for (const k in h.nt) { const cs = O_NT[k].cs; o[cs] = (o[cs] || 0) + SO_NT[BO_NT[h.nt[k]].b] * (cs === 'cdmg' ? 100 : 1); } return o; }
// Bộ đã gom đủ cộng cho cả thị trấn, vào CONG_TRAN.p
export function congBo(S, o) { for (const b of S.nt?.bo || []) for (const [k, v] of Object.entries(BO_NT[b].cong)) o[k] = (o[k] || 0) + v; return o; }

export const nguoiMac = (S, i) => S.thoSan.filter(h => h.nt?.[oCuaMon(i)] === boCuaMon(i)), coMon = (S, i) => S.nt.co[i] > 0 || nguoiMac(S, i).length > 0;
// Nhận một món; trả về số bộ vừa gom đủ hoặc null
export function themNT(S, i) { S.nt.co[i]++; const b = boCuaMon(i); if (S.nt.bo.includes(b) || ![0, 1, 2, 3].every(k => coMon(S, b * 4 + k))) return null; S.nt.bo = [...S.nt.bo, b].sort((a, c) => a - c); datCong(S); return b; }

// --- rương --- Sử thi và Huyền thoại ưu tiên món chưa có của bộ chưa gom xong
export const conChacNT = S => [RUONG.ngoai.chacTim - S.nt.dem[0], RUONG.ngoai.chacVang - S.nt.dem[1]];
export const bacRa = (tiLe, R) => { let x = R(), b = 0; while (b < tiLe.length - 1 && x >= tiLe[b]) x -= tiLe[b++]; return b; };
const MON = Array.from({ length: SO_MON }, (_, i) => i), chon = (ds, R) => ds[Math.floor(R() * ds.length)];
export function bocNT(S, R) {
  const Q = RUONG.ngoai, D = S.nt.dem; let b = bacRa(Q.tiLe, R); D[0]++; D[1]++; if (D[1] >= Q.chacVang) b = 3; else if (D[0] >= Q.chacTim) b = Math.max(2, b); if (b >= 2) D[0] = 0; if (b === 3) D[1] = 0;
  const ds = MON.filter(i => bacMon(i) === b), thieu = b < 2 ? [] : ds.filter(i => !S.nt.bo.includes(boCuaMon(i)) && !coMon(S, i)), i = chon(thieu.length ? thieu : ds, R), moi = !coMon(S, i); return { nt: i, moi, bo: themNT(S, i), hiem: b >= 2 };
}

// --- mặc, cởi, ẩn hình --- HP tối đa đổi thì giữ nguyên phần trăm đang có
const giuHP = (h, viec) => { const k = h.hp / chiSo(h).hp; viec(); h.hp = chiSo(h).hp * k; };
const bo1 = (S, h, o) => { S.nt.co[h.nt[o] * 4 + DS_ONT.indexOf(o)]++; delete h.nt[o]; if (!Object.keys(h.nt).length) delete h.nt; if (h.ntAn) { h.ntAn = h.ntAn.filter(k => k !== o); if (!h.ntAn.length) delete h.ntAn; } };
export function macNT(S, h, i, R = Math.random) {
  if (!h || !laMon(i) || !(S.nt.co[i] > 0)) return false; const o = oCuaMon(i), b = boCuaMon(i); if (h.nt?.[o] === b) return false;
  giuHP(h, () => { S.nt.co[i]--; if (h.nt?.[o] != null) bo1(S, h, o); if (o === 'phukien') catMu(S, h); (h.nt ||= {})[o] = b; }); noi(h, o === 'vkdep' ? ['war', 'kni'].includes(h.nghe) ? 'ntKiem' : 'ntVK' : 'ntAo', R); return true;
}
export function coiNT(S, h, o) { if (!Object.hasOwn(O_NT, o) || h?.nt?.[o] == null) return false; giuHP(h, () => bo1(S, h, o)); return true; }
export const coiHetNT = (S, h) => { for (const o of DS_ONT) coiNT(S, h, o); };
export function anNT(h, o) { if (h?.nt?.[o] == null) return false; const ds = h.ntAn || []; h.ntAn = ds.includes(o) ? ds.filter(k => k !== o) : [...ds, o]; if (!h.ntAn.length) delete h.ntAn; return true; }

// --- Vải Lụa --- chỉ phân rã món đang rảnh
export function raNT(S, i, n = 1) { if (!laMon(i) || !(n > 0) || S.nt.co[i] < n) return 0; S.nt.co[i] -= n; const v = GIA_NT.ra[bacMon(i)] * n; S.nt.lua += v; return v; }
// Món dư: Thường và Hiếm đang rảnh, mỗi món chừa lại một (đang có người mặc cũng tính là chừa rồi)
export const duNT = S => MON.filter(i => bacMon(i) < 2).map(i => [i, Math.max(0, S.nt.co[i] - (nguoiMac(S, i).length ? 0 : 1))]).filter(x => x[1]);
export const luaDu = S => duNT(S).reduce((a, [i, n]) => a + GIA_NT.ra[bacMon(i)] * n, 0);
export const raDu = S => duNT(S).reduce((a, [i, n]) => a + raNT(S, i, n), 0);
// Trả về null nếu không được, không thì { bo: bộ vừa gom đủ hoặc null }
export function doiNT(S, i) { const g = laMon(i) && GIA_NT.doi[bacMon(i)]; if (!g || S.nt.lua < g) return null; S.nt.lua -= g; return { bo: themNT(S, i) }; }

// --- quầy --- bốn món của hôm nay tính từ số thứ tự ngày nên không phải lưu; món đã mua ghi ở S.ruong.mua['nt<chỗ>']
export function hangNT(S) {
  let s = (S.nv.ngay * 48271 + 11) % 2147483647 || 1; const R = () => (s = s * 16807 % 2147483647) / 2147483647, ds = []; for (let k = 0; k < 9; k++) R();
  while (ds.length < QUAY_NT.so) { const b = bacRa(QUAY_NT.tiLe, R), x = MON.filter(i => bacMon(i) === b && !ds.includes(i)); if (x.length) ds.push(chon(x, R)); } return ds;
}
export const daMuaNT = (S, j) => !!homNay(S).mua['nt' + j];
export function muaNT(S, j) { const i = hangNT(S)[j], g = i == null ? 0 : GIA_NT.mua[bacMon(i)]; if (!g || daMuaNT(S, j) || S.da < g) return null; S.da -= g; homNay(S).mua['nt' + j] = 1; return { i, bo: themNT(S, i) }; }
