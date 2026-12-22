// Nấu món ở Quán ăn, Quán rượu, Nhà trọ và Điện thờ. S.bep[nơi] = { tu: tự nấu, co: số phần theo bậc, nau: bậc đang nấu (0 là không), t: giây còn lại }.
import { NAU, DS_BEP } from '../data/bep.js';
import { capCT, coNL, truNL } from './thitran.js';

export const bepMoi = () => Object.fromEntries(DS_BEP.map(k => [k, { tu: true, co: [0, 0, 0, 0, 0, 0], nau: 0, t: 0 }]));
export const bacBep = (S, id) => Math.min(5, capCT(S, id));
export const conMon = (S, id, b) => b === 0 || !S.bep[id] || S.bep[id].co[b] > 0;
const nlCua = b => ({ loai: 'thường', bac: b, sl: NAU.nl });
export function xetNau(S, id, b) {
  const q = S.bep[id], co = coNL(S, nlCua(b)), day = q.co[b] + NAU.phan > NAU.chua;
  return { co, day, duoc: b > 0 && b <= bacBep(S, id) && !q.nau && !day && co >= NAU.nl };
}
export function nau(S, id, b) {
  if (!xetNau(S, id, b).duoc) return false; truNL(S, nlCua(b)); Object.assign(S.bep[id], { nau: b, t: NAU.tg }); return true;
}
export function buocBep(S, dt) {
  for (const id of DS_BEP) {
    const q = S.bep[id];
    if (q.nau) { if ((q.t -= dt) > 0) continue; q.co[q.nau] = Math.min(NAU.chua, q.co[q.nau] + NAU.phan); q.nau = q.t = 0; }
    if (q.tu) for (let b = bacBep(S, id); b > 0; b--) if (q.co[b] < NAU.tuDuoi && coNL(S, nlCua(b)) >= NAU.nl + NAU.chuaLai && nau(S, id, b)) break;   // bậc cao trước
  }
}
// Đọc từ bản lưu; giá trị hỏng thì về mặc định.
export function docBep(x) {
  const M = bepMoi(), so = (v, max) => Number.isFinite(v) && v > 0 ? Math.min(max, v) : 0;
  for (const id of DS_BEP) { const q = x?.[id]; if (!q || typeof q !== 'object') continue; const n = Math.floor(so(q.nau, 5)); M[id] = { tu: q.tu !== false, co: M[id].co.map((_, b) => b ? Math.floor(so(q.co?.[b], NAU.chua)) : 0), nau: n, t: n ? so(q.t, NAU.tg) : 0 }; }
  return M;
}
