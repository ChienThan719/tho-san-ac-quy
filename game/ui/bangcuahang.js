// Quầy Cửa hàng trong Shop trang bị (đổi đá quý lấy đồ) và thẻ chọn người uống Thuốc tính cách.
import { CUA_HANG, SACH } from '../data/cuahang.js';
import { VAT_PHAM, tenVP, SHOP_SANG } from '../data/trangbi.js';
import { BAC, TINH_CACH } from '../data/thosan.js';
import { coVP, conMuaDa, giaMua } from '../logic/cuahang.js';
import { tenQua } from '../logic/diemdanh.js';
import { bacCua } from '../logic/thosan.js';
import { tenNghe } from '../logic/kynang.js';
import { so } from '../logic/dinhdang.js';
import { icon, hinhNL } from './icon.js';
import { hinhQua } from './bangruong.js';

const hang = (id, ta, nut, co) => `<div class="hang"><span class="ohang">${hinhQua(id)}</span><div><b>${tenQua(id)}</b><small>${ta}</small></div><div class="hangnut"><small>Đang có ${so(co)}</small>${nut}</div></div>`;
const nutDung = (S, id) => { const k = id.split('.')[0]; return VAT_PHAM[k]?.dung && coVP(S, k) ? `<button class="nut" data-act="dung:${k}">Dùng</button>` : ''; };
export function quayDa(S, ngay) {
  const con = SHOP_SANG.moiNgay - (S.sang.ngay === ngay ? S.sang.n : 0);
  return `<div class="dong vidq"><span>Đá quý đang có</span><b>${icon('da')} ${so(S.da)}</b></div><div class="quay">${CUA_HANG.map(([id, , sl, max]) => hang(id, (VAT_PHAM[id.split('.')[0]]?.ta || 'Cộng 1 điểm chỉ số cho một thợ săn, dùng ở thẻ thợ săn.') + (max ? ` Hôm nay còn ${conMuaDa(S, id)}.` : ''), sl.map(n => `<button class="nut chinh" data-act="muada:${id}/${n}" ${S.da < giaMua(id, n) || conMuaDa(S, id) < n ? 'disabled' : ''} aria-label="Mua ${n} ${tenQua(id)}, ${so(giaMua(id, n))} đá quý">${n > 1 || sl.length > 1 ? `×${n} · ` : ''}${icon('da')} ${so(giaMua(id, n))}</button>`).join('') + nutDung(S, id), (id === 'tinhThe' ? S.tinhThe : S.kho[id]) || 0)).join('')}${hang('sang.0', `${VAT_PHAM.sang.ta} Hôm nay còn ${con} viên.`, `<button class="nut chinh" data-act="muasang" ${con > 0 && S.vang >= SHOP_SANG.gia ? '' : 'disabled'} aria-label="Mua 1 Đá Ánh Sáng, ${so(SHOP_SANG.gia)} vàng">${icon('vang')} ${so(SHOP_SANG.gia)}</button>`, S.kho['sang.0'] || 0)}</div>`;
}
// Sách đang có, để dùng ngay ở Tòa thị chính
export const nutSach = S => { const ds = Object.keys(SACH).filter(k => coVP(S, k)); return ds.length ? `<div class="doi">${ds.map(k => `<button class="nut" data-act="dung:${k}">Dùng ${VAT_PHAM[k].ten} · có ${so(coVP(S, k))}</button>`).join('')}</div>` : ''; };
export const chuTC = h => { const t = TINH_CACH[h.tc]; return `<span class="${t[1] ? 'hop' : 'xau'}">${t[0]} · ${t[3]}</span>`; };
// Hai chai thuốc ở mục Tính cách của thẻ thợ săn
export const mucDoiTC = (S, h) => ['thuoctc', 'thuoctot'].map(k => `<div class="dong"><span>${hinhNL(k + '.0')} ${VAT_PHAM[k].ten}<small>Đang có ${so(coVP(S, k))}</small></span>${coVP(S, k) ? `<button class="nut ngan chinh" data-act="uong:${k}/${h.id}">Dùng</button>` : '<button class="nut ngan" data-act="cuahang">Mua</button>'}</div>`).join('');
export function theUong(S, k) {
  const ds = [...S.thoSan].sort((a, b) => TINH_CACH[a.tc][1] - TINH_CACH[b.tc][1] || (a.o === 'cho') - (b.o === 'cho') || bacCua(b) - bacCua(a) || a.id - b.id);
  return { ten: VAT_PHAM[k].ten, html: `<p>Còn ${so(coVP(S, k))} chai. ${k === 'thuoctc' ? 'Có thể ra tính cách tốt hoặc xấu.' : 'Luôn ra tính cách tốt.'} Chọn người uống:</p>${ds.map(h => `<div class="dong"><span><b style="color:${BAC[bacCua(h)][2]}">${h.ten}</b> <small class="inl">${tenNghe(h)}${h.o === 'cho' ? ' · Phòng chờ' : ''}</small><br>${chuTC(h)}</span><button class="nut ngan" data-act="uong:${k}/${h.id}">Uống</button></div>`).join('') || '<p class="phu">Chưa có thợ săn nào.</p>'}<div class="chan"><button class="nut" data-act="ve">Đóng</button></div>` };
}
