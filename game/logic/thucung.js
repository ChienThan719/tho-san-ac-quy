// Thú cưng. S.thu = { ap: giây còn lại của quả trứng đang ấp (0 là không ấp), co: { loài: [số con rảnh từng bậc] } }
// Trứng chờ ấp là S.kho['trung.0']. Con đang đi theo thợ săn ở h.thu = { l: loài, b: bậc }, không tính trong co; ô thứ hai là h.thu2 (đợt 21).
import { THU, DS_THU, DS_TRUNG, TRUNG, O_THU, SAO_THU2, tenThu } from '../data/thucung.js';
import { noi, trongTran } from './thosan.js';
import { luc } from './san.js';

export const thuMoi = () => ({ ap: 0, co: Object.fromEntries(DS_THU.map(k => [k, [0, 0, 0]])) });
const dung = t => !!t && Object.hasOwn(THU, t.l) && [0, 1, 2].includes(t.b);
export const docThu = x => { const M = thuMoi(); if (!x || typeof x !== 'object') return M; if (x.ap > 0) M.ap = Math.min(TRUNG.ap, x.ap); for (const k of DS_THU) M.co[k] = M.co[k].map((_, b) => { const n = x.co?.[k]?.[b]; return Number.isInteger(n) && n > 0 ? n : 0; }); return M; };
export const docThuCua = t => dung(t) ? { l: t.l, b: t.b } : null;
// Cộng vào phần % chung với Bí Pháp (c.bp); chí mạng ở đó ghi theo điểm %
export function congThu(h, B) { if (!h.thu && !h.thu2) return B; const o = { ...B }; for (const k of O_THU) { const t = h[k]; if (!t) continue; const { cs, so } = THU[t.l]; o[cs] = (o[cs] || 0) + so[t.b] * (cs === 'crit' ? 100 : 1); } return o; }
export const soThu = S => DS_THU.reduce((a, k) => a + S.thu.co[k].reduce((x, y) => x + y, 0), 0);
// o: ô 0 hoặc 1. Hai con của một người phải khác loài
export const moO2 = h => (h.sao || 0) >= SAO_THU2, trungLoai = (h, l, o = 0) => h[O_THU[1 - o]]?.l === l;
export function giaoThu(S, h, l, b, R = Math.random, o = 0) { if (!dung({ l, b }) || !(S.thu.co[l][b] > 0) || !O_THU[o] || o && !moO2(h) || trungLoai(h, l, o)) return false; S.thu.co[l][b]--; catThu(S, h, o); h[O_THU[o]] = { l, b }; noi(h, h.thu && h.thu2 ? 'thu2Moi' : 'thuMoi', R); return true; }
export function catThu(S, h, o = 0) { const k = O_THU[o], t = h[k]; if (!t) return false; S.thu.co[t.l][t.b]++; delete h[k]; return true; }
export const ghepDuoc = (S, l, b) => b < 2 && S.thu.co[l][b] >= TRUNG.ghep;
export function ghepThu(S, l, b) { if (!dung({ l, b }) || !ghepDuoc(S, l, b)) return null; S.thu.co[l][b] -= TRUNG.ghep; S.thu.co[l][b + 1]++; return { l, b: b + 1 }; }
// Ghép hết thú đang rảnh, từ bậc thấp lên. Trả về các con mới còn lại: [{ l, b, n }]
export function ghepHet(S) {
  const ra = []; for (const l of DS_THU) { const co = S.thu.co[l]; let len = 0; for (const b of [0, 1]) { const n = Math.floor(co[b] / TRUNG.ghep); if (b && len) ra.push({ l, b, n: len - Math.min(len, n * TRUNG.ghep) }); co[b] -= n * TRUNG.ghep; co[b + 1] += n; len = n; } if (len) ra.push({ l, b: 2, n: len }); }
  return ra.filter(x => x.n > 0);
}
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
  apTrung(S, dt, R); for (const h of trongTran(S)) if ((h.thu || h.thu2) && !h.chet && h.r?.c === 'tran' && h.r.st === 'di' && !h.r.noi && R() < dt / TIENG) noi(h, 'thuDao', R);
}
