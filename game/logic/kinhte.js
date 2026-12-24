// Tiền: thợ săn trả cho thị trấn, ghi nợ, nhận thưởng, thuế.
import { LAI_NO, THU_THUE, NGUYEN_LIEU, GIA_NL } from '../data/quai.js';
import { VAT_PHAM } from '../data/trangbi.js';
import { demTT } from './thanhtuu.js';

// Vàng thị trấn kiếm được: tính vào thành tựu, khác với vàng quà
export const thuVang = (S, v) => { S.vang += v; demTT(S, 'gold', v); };

// Trả đủ thì trừ vàng; thiếu thì trả hết vàng đang có, phần thiếu ghi nợ thêm 10%.
export function tra(S, h, gia) {
  const co = Math.min(h.vang, gia); h.vang -= co; thuVang(S, co);
  if (co < gia) h.no = (h.no || 0) + Math.ceil(+((gia - co) * LAI_NO).toFixed(4));
}
// Nhận vàng: trừ nợ trước, tiền trả nợ về thị trấn.
export function nhanVang(S, h, v) {
  v = Math.round(v); const t = Math.min(h.no || 0, v); if (t) { h.no -= t; thuVang(S, t); } h.vang += v - t; return v;
}
export const giaNL = id => { const [k, bac] = id.split('.'); return VAT_PHAM[k] ? VAT_PHAM[k].gia : (NGUYEN_LIEU[k].hiem ? GIA_NL.hiem : GIA_NL.thuong) * 2 ** +bac; };
export const coHang = h => Object.values(h.tui || {}).some(n => n > 0);
// Bán hết túi cho thị trấn; thị trấn hết vàng thì phần còn lại ở trong túi. Trả về số vàng nhận được.
export function banHang(S, h) {
  let thu = 0;
  for (const id in h.tui) {
    const g = giaNL(id), n = Math.min(h.tui[id], Math.floor(S.vang / g)); if (n <= 0) continue;
    S.vang -= n * g; thu += n * g; S.kho[id] = (S.kho[id] || 0) + n; S.nhip.nl[id] = (S.nhip.nl[id] || 0) + n; if (!(h.tui[id] -= n)) delete h.tui[id];
  }
  return thu ? nhanVang(S, h, thu) : 0;
}
// Trả về số thuế vừa thu, 0 nếu chưa tới lúc.
export function buocThue(S, dt) {
  S.thueT -= dt; if (S.thueT > 0) return 0;
  S.thueT += THU_THUE; const v = Math.round(S.thue); S.thue = 0; thuVang(S, v); return v;
}
