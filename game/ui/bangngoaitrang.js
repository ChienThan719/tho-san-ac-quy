// Ngoại trang: quầy trong Shop, ngăn Ngoại trang của Kho (bộ sưu tập), thẻ một món, mục Ngoại trang trên thẻ thợ săn. Luật ở logic/ngoaitrang.js.
import { O_NT, DS_ONT, SO_NT, BAC_NT, BO_NT, GIA_NT, LOI_BO, boCuaMon, oCuaMon, bacMon, tenNT } from '../data/ngoaitrang.js';
import { nguoiMac, coMon, hangNT, daMuaNT, luaDu } from '../logic/ngoaitrang.js';
import { so, phanTram } from '../logic/dinhdang.js';
import { icon } from './icon.js';
import { mucMu, hinhMua } from './bangsukien.js';
import { MUA } from '../data/mua.js';

const mau = i => BAC_NT[bacMon(i)][1];
export const hinhNT = (i, lop = '') => `<span class="hnt${i > 15 ? ' s2' : ''}${lop}" aria-hidden="true" style="--q:${mau(i)};background-position:${(i & 3) / 3 * 100}% ${(boCuaMon(i) & 3) / 3 * 100}%"></span>`;
export const hinhLua = '<span class="hruong lua" aria-hidden="true" style="background-position:0 100%"></span>';
export const chuNT = i => { const o = O_NT[oCuaMon(i)]; return `+${phanTram(SO_NT[bacMon(i)])} ${o.chu}`; };
export const tenMau = i => `<b style="color:${mau(i)}">${tenNT(i)}</b>`;
export const loiBo = (b, k) => `Đủ bộ ${BO_NT[b].ten}! Cả thị trấn ${BO_NT[b].chu}. Linh: “${LOI_BO[k % LOI_BO.length]}”`;
const coBN = (S, i) => { const n = S.nt.co[i], m = nguoiMac(S, i).length; return [n && `${so(n)} rảnh`, m && `${so(m)} đang mặc`].filter(Boolean).join(', ') || 'Chưa có'; };
const dongLua = S => `<div class="dong vidq"><span>Vải Lụa đang có</span><b>${hinhLua} ${so(S.nt.lua)}</b></div>`;

export function quayNT(S) {
  return `<div class="dong vidq"><span>Đá quý đang có</span><b>${icon('da')} ${so(S.da)}</b></div><p class="phu">Mỗi ngày bày bốn món khác, mỗi món mua 1 lần.</p><div class="quay">${hangNT(S).map((i, j) => { const g = GIA_NT.mua[bacMon(i)], da = daMuaNT(S, j); return `<div class="hang"><button class="ohang" data-act="nt:${i}" aria-label="Xem ${tenNT(i)}">${hinhNT(i)}</button><div>${tenMau(i)}<small>${BAC_NT[bacMon(i)][0]} · ${O_NT[oCuaMon(i)].ten}<br>${chuNT(i)} cho người mặc</small></div><div class="hangnut"><small>${coBN(S, i)}</small>${da ? '<button class="nut" disabled>Đã mua</button>' : `<button class="nut chinh" data-act="ntmua:${j}" ${S.da < g ? 'disabled' : ''} aria-label="Mua ${tenNT(i)}, ${so(g)} đá quý">${icon('da')} ${so(g)}</button>`}</div></div>`; }).join('')}</div>
    ${dongLua(S)}<p class="phu">Có Vải Lụa thì đổi được món mình chọn ở Kho, ngăn Ngoại trang.</p><button class="nut" data-act="khont">Xem bộ sưu tập</button>`;
}
// Bộ sưu tập: món nào có rồi thì sáng, chưa có thì là bóng mờ; chạm vào món nào mở thẻ món đó
export function khoNT(S, U) {
  const d = luaDu(S);
  return `${dongLua(S)}<p class="phu">Gom đủ 4 món của một bộ thì mọi thợ săn được cộng mãi, không cần ai mặc đủ. Chạm vào một món để phân rã hoặc đổi.</p>${d ? U.hoiDu ? `<p>Phân rã các món Thường và Hiếm bị trùng, mỗi món giữ lại 1, được ${so(d)} Vải Lụa. Bạn chắc chứ?</p><div class="doi"><button class="nut" data-act="ntdu:khong">Giữ lại</button><button class="nut nguy" data-act="ntdu:co">Phân rã</button></div>` : `<button class="nut" data-act="ntdu:hoi">Phân rã món trùng · ${so(d)} Vải Lụa</button>` : ''}
    <div class="sutap">${BO_NT.map((B, b) => { const ds = [0, 1, 2, 3].map(k => b * 4 + k), du = S.nt.bo.includes(b); return `<section class="bont${du ? ' du' : ''}"><h3 style="color:${BAC_NT[B.b][1]}">${B.ten} <small>${BAC_NT[B.b][0]}</small></h3><div>${ds.map(i => `<button data-act="nt:${i}" aria-label="${tenNT(i)}: ${coBN(S, i)}">${hinhNT(i, coMon(S, i) ? '' : ' mo')}${S.nt.co[i] > 1 ? `<em>×${so(S.nt.co[i])}</em>` : ''}</button>`).join('')}</div><p>${du ? '✓ ' : ''}Cả thị trấn: ${B.chu}</p><small>${du ? 'Đã đủ bộ, đang cộng' : `Có ${ds.filter(i => coMon(S, i)).length} / 4 món`}</small></section>`; }).join('')}</div>`;
}
export function theNT(S, i, hoi) {
  const b = bacMon(i), B = BO_NT[boCuaMon(i)], mac = nguoiMac(S, i), n = S.nt.co[i], ra = GIA_NT.ra[b], doi = GIA_NT.doi[b];
  return { ten: tenNT(i), html: `<div class="monnt">${hinhNT(i, coMon(S, i) ? '' : ' mo')}<div><b style="color:${BAC_NT[b][1]}">${BAC_NT[b][0]}</b><br>${O_NT[oCuaMon(i)].ten}<br>${chuNT(i)} cho người mặc<br><small>${coBN(S, i)}</small></div></div>
    <p class="phu">Bộ ${B.ten}${S.nt.bo.includes(boCuaMon(i)) ? ' đã đủ, cả thị trấn đang được' : ': gom đủ 4 món thì cả thị trấn được'} ${B.chu}.</p>${mac.length ? `<p class="phu">Đang mặc: ${mac.map(h => h.ten).join(', ')}.</p>` : ''}${n ? '<p class="phu">Muốn cho ai mặc thì mở thẻ người đó, mục Ngoại trang.</p>' : ''}
    ${dongLua(S)}${n ? hoi ? `<p>Phân rã 1 ${tenNT(i)} lấy ${so(ra)} Vải Lụa. Bạn chắc chứ?</p><div class="doi"><button class="nut" data-act="ntra:${i}/khong">Giữ lại</button><button class="nut nguy" data-act="ntra:${i}/co">Phân rã</button></div>` : `<button class="nut" data-act="ntra:${i}/hoi">Phân rã 1 món · được ${so(ra)} Vải Lụa</button>` : ''}
    <button class="nut chinh" data-act="ntdoi:${i}" ${S.nt.lua < doi ? 'disabled' : ''}>Đổi lấy 1 món · ${so(doi)} Vải Lụa</button><div class="chan"><button class="nut" data-act="ve">Đóng</button></div>` };
}
// Mục trên thẻ thợ săn; o: ô đang chọn
export function mucNT(S, h, o) {
  const k = DS_ONT.indexOf(o), dang = h.nt?.[o], i = dang == null ? null : dang * 4 + k, an = h.ntAn?.includes(o), ds = BO_NT.map((_, b) => b * 4 + k).filter(x => S.nt.co[x] > 0 && x !== i).sort((a, b) => bacMon(b) - bacMon(a) || a - b);
  const NGAN = { vkdep: 'Vũ khí', trangphuc: 'Trang phục', phukien: 'Phụ kiện', khiendep: 'Khiên' }, dong = (x, ta, nut) => `<div class="monan">${hinhNT(x)}<div>${tenMau(x)}<small class="so">${chuNT(x)}</small><small>${ta}</small></div><div class="ben">${nut}</div></div>`;
  return `<div class="chon rong nganont" role="group" aria-label="Ô ngoại trang">${DS_ONT.map(x => `<button data-act="ont:${x}" aria-pressed="${o === x}">${NGAN[x]}</button>`).join('')}</div>
    ${i != null ? dong(i, an ? 'Đang ẩn hình, vẫn cộng chỉ số' : 'Đang mặc', `<button class="nut" data-act="ntan:${h.id}/${o}">${an ? 'Hiện hình' : 'Ẩn hình'}</button><button class="nut" data-act="ntcoi:${h.id}/${o}">Cởi ra</button>`) : `<p>${o === 'phukien' && h.mu ? `Ô này đang đội ${MUA[h.mu].mu}.` : 'Ô này còn trống.'}</p>`}
    ${ds.length ? `<h4>${i != null ? 'Đổi món khác' : 'Chọn một món'}</h4>${ds.map(x => dong(x, `Đang rảnh ${so(S.nt.co[x])}`, `<button class="nut" data-act="ntmac:${h.id}/${x}" aria-label="Cho ${h.ten} mặc ${tenNT(x)}">Mặc</button>`)).join('')}` : '<p class="phu">Không còn món nào rảnh cho ô này. Ngoại trang ra từ rương, quầy Ngoại trang ở Shop hoặc đổi bằng Vải Lụa.</p>'}
    ${o === 'phukien' ? mucMu(S, h) : ''}<button class="nut" data-act="khont">Xem bộ sưu tập ở Kho</button>`;
}
// Ô tím trên thẻ thợ săn đang có ngoại trang hoặc mũ; trống thì trả về ''
export function oNT(h, o) {
  const b = h.nt?.[o], i = b == null ? null : b * 4 + DS_ONT.indexOf(o);
  return i != null ? `<button class="odo ophu cothu o-${o}${h.ntAn?.includes(o) ? ' an' : ''}" data-act="ont:${o}" style="--q:${mau(i)}" aria-label="${O_NT[o].ten}: ${tenNT(i)}, ${chuNT(i)}">${hinhNT(i)}</button>` : o === 'phukien' && h.mu ? `<button class="odo ophu cothu o-phukien" data-act="ont:phukien" style="--q:${MUA[h.mu].mau}" aria-label="Mũ: ${MUA[h.mu].mu}">${hinhMua(h.mu, 2)}</button>` : '';
}
