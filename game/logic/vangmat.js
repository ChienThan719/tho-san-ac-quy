// Khi vắng mặt: nhận một phần thu nhập theo tốc độ trung bình lúc đang chơi.
import { VANG_MAT, NGUYEN_LIEU, DS_KHU, TG_QUAI_MOI, QUAI_MOI } from '../data/quai.js';
import { laVatPham } from './trangbi.js';
import { trongTran } from './thosan.js';
import { nhanEXP, khuCua } from './san.js';
import { vangSK } from './sotay.js';
import { quaViec } from './thegioi.js';
import { tatNghi } from './bicanh.js';
import { troiBT } from './bangtin.js';
import { apTrung } from './thucung.js';
import { buocTH } from './thamhiem.js';
import { thuVang } from './kinhte.js';
import { kMua, vpMua, themVPMua } from './mua.js';
import { LE } from '../data/mua.js';

export const nhipMoi = () => ({ t: 0, vang: 0, ha: 0, xp: {}, nl: {} });
// Ghi lại thu nhập lúc đang chơi; quá 30 phút thì giảm nửa để số gần đây nặng hơn.
export function ghiNhip(S, dt, vangTruoc, haTruoc) {
  const n = S.nhip; n.t += dt; n.vang += S.vang - vangTruoc; n.ha += S.haQuai - haTruoc;
  if (n.t > 1800) { for (const k of ['t', 'vang', 'ha']) n[k] /= 2; for (const o of [n.xp, n.nl]) for (const k in o) o[k] /= 2; }
}
// giay: số giây vắng mặt. Trả về bảng tóm tắt, hoặc null nếu chưa có gì để nhận.
export function nhanVangMat(S, giay) {
  if (giay > 0) { S.bossCho = Math.max(0, S.bossCho - giay); S.huCho = Math.max(0, S.huCho - giay); S.vt.cho = Math.max(0, S.vt.cho - giay); quaViec(S, giay); tatNghi(S, giay); troiBT(S, giay); apTrung(S, giay); buocTH(S, giay); }   // boss vẫn hồi, người đang thức tỉnh hoặc tập luyện vẫn tính giờ
  const n = S.nhip, el = Math.min(giay, VANG_MAT.toiDa); if (!(giay >= VANG_MAT.tu) || n.t < 60 || !trongTran(S).length) return null;
  const k = el / n.t, kq = { giay, vang: Math.max(0, Math.round(n.vang * k * VANG_MAT.vang)), ha: Math.round(n.ha * k * VANG_MAT.vang), nl: {}, cap: [], ak: 0 };
  thuVang(S, kq.vang); S.haQuai += kq.ha; vangSK(S, S.tg >= TG_QUAI_MOI ? [0, 1, 2].map(i => QUAI_MOI + i) : [...new Set(trongTran(S).map(h => DS_KHU.indexOf(khuCua(h))))].flatMap(i => [i * 2, i * 2 + 1]), kq.ha);
  for (const id in n.nl) { const sl = Math.floor(n.nl[id] * k * VANG_MAT.vang); if (sl > 0 && (NGUYEN_LIEU[id.split('.')[0]] || laVatPham(id.split('.')[0]))) { S.kho[id] = (S.kho[id] || 0) + sl; kq.nl[id] = sl; } }
  const le = themVPMua(S, Math.floor(kq.ha * LE.quai.tiLe)); if (le) kq.nl[vpMua(kMua(S))] = le;
  for (const h of trongTran(S)) { if (h.viec) continue; const x = (n.xp[h.id] || 0) * k * VANG_MAT.exp, cu = h.cap, ak = h.ak || 0; if (x > 0 && nhanEXP(S, h, x)) kq.cap.push([h.ten, cu, h.cap]); kq.ak += (h.ak || 0) - ak; }
  return kq;
}
