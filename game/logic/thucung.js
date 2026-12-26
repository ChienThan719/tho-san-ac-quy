// Thú cưng. S.thu = { ap: giây còn lại của quả trứng đang ấp (0 là không ấp), co: { loài: [số con rảnh từng bậc] } }
// Trứng chờ ấp là S.kho['trung.0']. Con đang đi theo thợ săn ở h.thu = { l: loài, b: bậc }, không tính trong co.
import { THU, DS_THU, DS_TRUNG, TRUNG, tenThu } from '../data/thucung.js';
import { noi, trongTran } from './thosan.js';
import { luc } from './san.js';

export const thuMoi = () => ({ ap: 0, co: Object.fromEntries(DS_THU.map(k => [k, [0, 0, 0]])) });
const dung = t => !!t && Object.hasOwn(THU, t.l) && [0, 1, 2].includes(t.b);
export const docThu = x => { const M = thuMoi(); if (!x || typeof x !== 'object') return M; if (x.ap > 0) M.ap = Math.min(TRUNG.ap, x.ap); for (const k of DS_THU) M.co[k] = M.co[k].map((_, b) => { const n = x.co?.[k]?.[b]; return Number.isInteger(n) && n > 0 ? n : 0; }); return M; };
export const docThuCua = t => dung(t) ? { l: t.l, b: t.b } : null;
// Cộng vào phần % chung với Bí Pháp (c.bp); chí mạng ở đó ghi theo điểm %
export function congThu(h, B) { const t = h.thu; if (!t) return B; const { cs, so } = THU[t.l]; return { ...B, [cs]: (B[cs] || 0) + so[t.b] * (cs === 'crit' ? 100 : 1) }; }
export const soThu = S => DS_THU.reduce((a, k) => a + S.thu.co[k].reduce((x, y) => x + y, 0), 0);
export function giaoThu(S, h, l, b, R = Math.random) { if (!dung({ l, b }) || !(S.thu.co[l][b] > 0)) return false; S.thu.co[l][b]--; catThu(S, h); h.thu = { l, b }; noi(h, 'thuMoi', R); return true; }
export function catThu(S, h) { const t = h.thu; if (!t) return false; S.thu.co[t.l][t.b]++; delete h.thu; return true; }
export const ghepDuoc = (S, l, b) => b < 2 && S.thu.co[l][b] >= TRUNG.ghep;
export function ghepThu(S, l, b) { if (!dung({ l, b }) || !ghepDuoc(S, l, b)) return null; S.thu.co[l][b] -= TRUNG.ghep; S.thu.co[l][b + 1]++; return { l, b: b + 1 }; }
export function noTrung(S, R) { let x = R(), b = 0; while (b < 2 && x >= TRUNG.tiLe[b]) x -= TRUNG.tiLe[b++]; const l = DS_TRUNG[Math.floor(R() * DS_TRUNG.length)]; S.thu.co[l][b]++; return { l, b }; }
// Ấp lần lượt từng quả, xong quả này tự sang quả kế; lúc vắng mặt cũng gọi hàm này với số giây đã vắng
export function apTrung(S, giay, R = Math.random) {
  const no = []; while (true) {
    if (!(S.thu.ap > 0)) { if (!(S.kho['trung.0'] > 0)) break; if (!--S.kho['trung.0']) delete S.kho['trung.0']; S.thu.ap = TRUNG.ap; }
    if (S.thu.ap > giay) { S.thu.ap -= giay; break; } giay -= S.thu.ap; S.thu.ap = 0; no.push(noTrung(S, R));
  }
  if (no.length) luc(S).tin.push(`Trứng nở ra ${no.map(tenThu).join(', ')}! Xem ở Kho, ngăn Thú cưng`); return no;
}
const TIENG = 60;   // đi trong thị trấn cùng thú, trung bình ngần này giây nói một câu
export function buocThu(S, dt, R = Math.random) {
  apTrung(S, dt, R); for (const h of trongTran(S)) if (h.thu && !h.chet && h.r?.c === 'tran' && h.r.st === 'di' && !h.r.noi && R() < dt / TIENG) noi(h, 'thuDao', R);
}
