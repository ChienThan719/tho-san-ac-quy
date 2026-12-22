// Tiền: thợ săn trả cho thị trấn, ghi nợ, nhận thưởng, thuế.
import { LAI_NO, THU_THUE } from '../data/quai.js';

// Trả đủ thì trừ vàng; thiếu thì trả hết vàng đang có, phần thiếu ghi nợ thêm 10%.
export function tra(S, h, gia) {
  const co = Math.min(h.vang, gia); h.vang -= co; S.vang += co;
  if (co < gia) h.no = (h.no || 0) + Math.ceil(+((gia - co) * LAI_NO).toFixed(4));
}
// Nhận vàng: trừ nợ trước, tiền trả nợ về thị trấn.
export function nhanVang(S, h, v) {
  v = Math.round(v); const t = Math.min(h.no || 0, v); if (t) { h.no -= t; S.vang += t; } h.vang += v - t; return v;
}
// Trả về số thuế vừa thu, 0 nếu chưa tới lúc.
export function buocThue(S, dt) {
  S.thueT -= dt; if (S.thueT > 0) return 0;
  S.thueT += THU_THUE; const v = Math.round(S.thue); S.thue = 0; S.vang += v; return v;
}
