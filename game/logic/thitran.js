// Luật của thị trấn. Không đụng giao diện.
import { CONG_TRINH, CHI_SO_4CT, MO_CHI_SO, GIA_TTC, GIA_DICH_VU, DICH_VU, THANH_DAN } from '../data/congtrinh.js';

export const capCT = (S, id) => S.ct[id] || 0;
export const capTTC = S => capCT(S, 'hall');
export const daMo = (S, id) => capTTC(S) >= (CONG_TRINH[id].moO || 0);

// Công trình khác không vượt cấp Tòa thị chính.
export function gioiHanCap(S, id) {
  const c = CONG_TRINH[id];
  if (!c.coCap) return 0;
  return id === 'hall' ? c.capMax : Math.min(c.capMax ?? Infinity, capTTC(S));
}

export const giaTriChiSo = (cs, lv) => lv < 1 ? 0 : cs.lv1 + cs.moiLv * (Math.min(lv, cs.maxLv) - 1);

export const chiSo4CT = (S, id) => (CHI_SO_4CT[id] || []).map((cs, i) => {
  const moO = MO_CHI_SO[i] ?? CONG_TRINH[id].moO;
  return { ...cs, moO, mo: capTTC(S) >= moO };
});

export function giaNangTTC(S) {
  const c = capTTC(S);
  return c >= CONG_TRINH.hall.capMax ? null : { vang: GIA_TTC.vang[c], nguyenLieu: GIA_TTC.nguyenLieu[c] };
}

// Món đang bán ở cấp hiện tại (bậc hàng = cấp công trình, tối đa bậc 5).
export function hangDangBan(S, id) {
  const b = Math.min(5, capCT(S, id));
  if (DICH_VU[id]) return { bac: b, gia: GIA_DICH_VU[b], hoi: DICH_VU[id].hoi, luong: DICH_VU[id].luong[b] };
  if (id === 'altar') return { bac: b, gia: GIA_DICH_VU[b], hp: THANH_DAN.hp[b], tg: THANH_DAN.tg[b] };
  if (id === 'shop') return { bac: b, gia: GIA_DICH_VU[b] };
  return null;
}
