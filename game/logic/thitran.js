// Luật của thị trấn. Không đụng giao diện.
import { demNV } from './nhiemvu.js';
import { CONG_TRINH, CHI_SO_4CT, MO_CHI_SO, GIA_TTC, GIA_CT, GIA_DICH_VU, DICH_VU, THANH_DAN } from '../data/congtrinh.js';
import { NGUYEN_LIEU } from '../data/quai.js';
import { mucDV } from './danhvong.js';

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

const HIEM = { 'thường': false, 'hiếm': true };
// các ô trong kho dùng được cho một loại nguyên liệu và bậc
const oKho = (S, { loai, bac }) => loai === 'boss' ? ['tinh.0'].filter(id => S.kho[id]) : Object.keys(S.kho).filter(id => { const [k, b] = id.split('.'); return +b === bac && NGUYEN_LIEU[k] && !!NGUYEN_LIEU[k].hiem === HIEM[loai]; });
export const coNL = (S, nl) => oKho(S, nl).reduce((a, id) => a + S.kho[id], 0);
// Công trình nâng được: dịch vụ, Thánh đàn, Tiệm thuốc, Học viện; Tòa thị chính theo bảng riêng.
export const NANG_DUOC = ['hall', 'food', 'tavern', 'inn', 'temple', 'altar', 'shop', 'aca'];
export function xetNang(S, id) {
  if (!NANG_DUOC.includes(id)) return null; const c = capCT(S, id), g = id === 'hall' ? giaNangTTC(S) : c < GIA_CT.vang.length ? { vang: GIA_CT.vang[c], nguyenLieu: GIA_CT.nguyenLieu[c] } : null;
  if (!g) return null; g.vang = Math.round(g.vang * (1 + mucDV(S, 'giaCT'))); const co = coNL(S, g.nguyenLieu), chanTTC = c >= gioiHanCap(S, id);
  return { ...g, cap: c + 1, co, chanTTC, duVang: S.vang >= g.vang, duNL: co >= g.nguyenLieu.sl, duoc: !chanTTC && S.vang >= g.vang && co >= g.nguyenLieu.sl };
}
// Trừ nguyên liệu cùng loại và bậc, lấy ô nhiều nhất trước.
export function truNL(S, nl) {
  let can = nl.sl; for (const k of oKho(S, nl).sort((a, b) => S.kho[b] - S.kho[a])) { const n = Math.min(can, S.kho[k]); if (!(S.kho[k] -= n)) delete S.kho[k]; if (!(can -= n)) break; }
}
export function nang(S, id) {
  const x = xetNang(S, id); if (!x?.duoc) return false; S.vang -= x.vang; truNL(S, x.nguyenLieu);
  S.ct[id]++; demNV(S, 'ct'); return true;
}

// Món đang bán ở cấp hiện tại (bậc hàng = cấp công trình, tối đa bậc 5).
export function hangDangBan(S, id) {
  const b = Math.min(5, capCT(S, id));
  if (DICH_VU[id]) return { bac: b, gia: GIA_DICH_VU[b], hoi: DICH_VU[id].hoi, luong: DICH_VU[id].luong[b] };
  if (id === 'altar') return { bac: b, gia: GIA_DICH_VU[b], hp: THANH_DAN.hp[b], tg: THANH_DAN.tg[b] };
  if (id === 'shop') return { bac: b, gia: GIA_DICH_VU[b] };
  return null;
}
