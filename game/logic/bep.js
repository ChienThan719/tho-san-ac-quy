// Nấu món ở Quán ăn, Quán rượu, Nhà trọ và Điện thờ: tốn nguyên liệu, xong ngay, không giới hạn số phần. S.bep[nơi] = { tu: tự nấu, co: số phần theo bậc }.
import { NAU, DS_BEP } from '../data/bep.js';
import { capCT, coNL, truNL } from './thitran.js';

export const bepMoi = () => Object.fromEntries(DS_BEP.map(k => [k, { tu: true, co: [0, 0, 0, 0, 0, 0] }]));
export const bacBep = (S, id) => Math.min(5, capCT(S, id));
export const conMon = (S, id, b) => b === 0 || !S.bep[id] || S.bep[id].co[b] > 0;
const nlCua = (b, me = 1) => ({ loai: 'thường', bac: b, sl: NAU.nl * me });
// me: số mẻ, mỗi mẻ NAU.phan phần
export function xetNau(S, id, b, me = 1) {
  const co = coNL(S, nlCua(b)); return { co, duoc: b > 0 && b <= bacBep(S, id) && co >= NAU.nl * me };
}
export function nau(S, id, b, me = 1) {
  if (!xetNau(S, id, b, me).duoc) return false; truNL(S, nlCua(b, me)); S.bep[id].co[b] += NAU.phan * me; return true;
}
export function buocBep(S) {
  for (const id of DS_BEP) { const q = S.bep[id]; if (q.tu) for (let b = bacBep(S, id); b > 0; b--) while (q.co[b] < NAU.tuDuoi && coNL(S, nlCua(b)) >= NAU.nl + NAU.chuaLai) nau(S, id, b); }
}
// Đọc từ bản lưu; giá trị hỏng thì về mặc định. nau là mẻ nấu dở của bản trước, khi nấu còn tốn thời gian: tính là xong.
export function docBep(x) {
  const M = bepMoi();
  for (const id of DS_BEP) { const q = x?.[id]; if (q && typeof q === 'object') M[id] = { tu: q.tu !== false, co: M[id].co.map((_, b) => b ? (Number.isFinite(q.co?.[b]) && q.co[b] > 0 ? Math.floor(q.co[b]) : 0) + (q.nau === b ? NAU.phan : 0) : 0) }; }
  return M;
}
