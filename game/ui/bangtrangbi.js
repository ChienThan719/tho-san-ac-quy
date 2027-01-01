// Lò rèn, Shop trang bị, phần trang bị trong Kho và các thẻ: chế tạo, một món, chọn đồ cho một người.
// U là trạng thái giao diện (không lưu): { quay: quầy đang xem ở Shop, lr, viec: cách nâng đang xem, them: có dùng vật phẩm tăng tỉ lệ, khoaD: các dòng đang khóa khi quay lại %, khu: khu đồ ở Lò rèn, nhom, hid, o, sang, sl, kho, loc, locKhu, xep, chon, hoi, bac: bậc đang xem ở Lò rèn và Kho, ra: id các món vừa rèn, doi: xem bangnguyet.js }.
import { taiCho, dangToi } from '../logic/hen.js';
import { bacTG } from '../data/thegioi.js';
import { VU_KHI, O_TB, NHOM_TB, nhomCua, LOAI, KHU_TB, TEN_CS, CHAT, VAT_PHAM, tenVP, CH, DONG, NHOM_QUAI, KHONG_TANG, nhanPhu, KHONG_REN, soLoai } from '../data/trangbi.js';
import { NGUYEN_LIEU, QUAI, KHU, DS_KHU, khuCuaQuai, nhomQuai, TG_QUAI_MOI, QUAI_MOI } from '../data/quai.js';
import { NGHE } from '../data/thosan.js';
import * as T from '../logic/trangbi.js';
import { DONG_TA, LA_MA, PHAT_TRIEN, TIEM_AN, DOI } from '../data/nangdo.js';
import { xetNang, viecDuoc, chuThan, chuTA, demTA, mucTA } from '../logic/nangdo.js';
import { giaQuay } from '../logic/doidong.js';
import { trongTran } from '../logic/thosan.js';
import { kTuan } from '../logic/tuan.js';
import { LOAI_TUAN } from '../data/tuan.js';
import { giaNL } from '../logic/kinhte.js';
import { so, soLe, phanTram } from '../logic/dinhdang.js';
import { icon, hinhNL, hinhMon, hinhDD } from './icon.js';
import { hinhO } from './odo.js';
import { khoThu } from './bangthu.js';
import { quayDa } from './bangcuahang.js';
import { quayRuong } from './bangruong.js';
import { quayNT, khoNT } from './bangngoaitrang.js';
import { conFree } from '../logic/ruong.js';
import { DOI_CT } from '../data/nguyetthuc.js';
import { khoiTT, khoiBo, chuTon } from './bangnguyet.js';

const dong = (a, b, lop = '') => `<div class="dong ${lop}"><span>${a}</span><b>${b}</b></div>`, vang = n => `${icon('vang')} ${so(n)}`;
const nhom = (ten, act, ds, dang) => `<div class="chon rong${ds.length > 5 ? ' sau' : ''}" role="group" aria-label="${ten}">${ds.map(([k, t, cham]) => `<button data-act="${act}:${k}" aria-pressed="${dang === k}"${cham ? ` class="cocham" aria-label="${t}, ${cham}"` : ''}>${t}</button>`).join('')}</div>`;
const DS_NHOM = Object.entries(NHOM_TB).map(([k, v]) => [k, v[0]]);
const cs = it => TEN_CS[T.loaiCua(it).cs] + ' +' + so(T.chinh(it)), chuPhu = it => T.chuDong(it).join('<br>');
const khuTB = S => Object.entries(KHU_TB).filter(([, v]) => !v.bac || S.tg >= (v.tu ?? TG_QUAI_MOI)).map(([k, v]) => [k, v.ten]), khuVT = it => `--khu:${KHU_TB[it.k].mau}`;
const dsDong = (it, chu) => chu(it).map(t => `<p>◆ ${t}</p>`).join('');
const chat = it => `<span class="chat${it.q}" style="color:${CHAT[it.q][2]}">${CHAT[it.q][0]}</span>`;
export const chonBac = (S, U) => S.tg ? nhom('Bậc', 'bac', Array.from({ length: bacTG(S) + 1 }, (_, b) => [b, 'Bậc ' + b]), bacU(S, U)) : '';
const bacU = (S, U) => Math.min(U.bac, bacTG(S)), nhanBac = it => it.b ? `<u>B${it.b}</u>` : '';
export const oMon = (it, act, lop = '', duoi = cs(it)) => `<button class="o mon ${lop}" data-act="${act}" style="--q:${CHAT[it.q][2]};${khuVT(it)}"><span class="khung">${hinhMon(it)}${nhanBac(it)}${it.en ? `<em>+${it.en}</em>` : ''}</span><b>${T.tenMon({ ...it, en: 0 })}</b><small>${duoi}</small>${it.khoa ? `<i class="okhoa">${hinhO('khoa')}</i>` : it.moi ? '<i class="moi" aria-label="mới"></i>' : ''}</button>`;
const dauMon = it => `<div class="daumon"><span class="khung to" style="--q:${CHAT[it.q ?? 2][2]};${khuVT(it)}">${hinhMon(it)}${nhanBac(it)}${it.en ? `<em>+${it.en}</em>` : ''}</span></div>`;
// Đủ tiền thì làm luôn; thiếu thì thị trấn góp phần thiếu rồi làm. act: 'mua:12/5' → 'gopmua:12/5'
// Người này chưa có mặt ở nơi mua, học (k: 'mua', 'hoc', 'bp') thì nút là Gọi tới; đã có mặt thì trả về rỗng
export const nutGoi = (h, k, them = '') => taiCho(h, k) ? '' : dangToi(h, k) ? `<button class="nut" disabled>Đang tới${them}</button>` : `<button class="nut" data-act="goitoi:${h.id}/${k}">Gọi tới${them}</button>`;
const canTai = act => ({ mua: 'mua', hoc: 'hoc' })[act.split(':')[0]];
export const nutTra = (S, h, gia, act, ten, chan = '') => !chan && canTai(act) && nutGoi(h, canTai(act)) || (chan ? `<button class="nut" disabled>${chan}</button>` : h.vang >= gia ? `<button class="nut chinh" data-act="${act}">${ten}</button>`
  : `<button class="nut chinh" data-act="gop${act}" ${S.vang < T.thieu(h, gia) ? 'disabled' : ''}>Góp <span data-gop="${h.id}/${gia}"></span> rồi ${ten.toLowerCase()}</button>`);
export const tuiTien = h => `<span class="phu tien">Có <b data-ts="vang"></b> vàng<span data-ts="no2"></span></span>`;

// --- Lò rèn ---
export function bangLoRen(S, U) {
  return nhom('Việc ở Lò rèn', 'lr', [['che', 'Chế tạo'], ['cuong', 'Nâng trang bị']], U.lr) + (U.lr === 'che' ? luoiChe(S, U) : khoiCuong(S, U));
}
const TIN_THU = { wpn: ' Cần Huyết Tinh Cự Thú, rơi ở Bí cảnh tuần Trăng Máu.', giap: ' Cần Thạch Tinh Cự Thú, rơi ở Bí cảnh tuần Trăng Đá.', suc: ' Cần Độc Tinh Cự Thú, rơi ở Bí cảnh tuần Trăng Độc.' };
const TIN_NGUYET = ' Cần Nguyệt Tinh Cự Thú, rơi ở Bí cảnh tuần Nguyệt Thực. Trong Kho, ngăn Vật phẩm, cũng đổi được từ ba loại Cự Thú kia.', TIN_DIET = ' Cần Nhựa Diệt Thế, rơi khi đánh boss thế giới Cổ Thụ Diệt Thế.';
const chuLoai = L => L.kho ? 'dòng ngẫu nhiên' : 'loại ' + L.ten;
function luoiChe(S, U) {
  if (!khuTB(S).some(([k]) => k === U.khu)) U.khu = 'rung'; if (!LOAI[U.khu][U.nhom]) U.nhom = 'wpn'; const rieng = KHU_TB[U.khu].bac, b = rieng ?? bacU(S, U);   // đồ từ bậc 6, mỗi khu đồ chỉ có một bậc
  const co = DS_NHOM.filter(([k]) => LOAI[U.khu][k]), ds = NHOM_TB[U.nhom][1].filter(o => !KHONG_REN[o]).flatMap(o => (o === 'wpn' ? Object.keys(VU_KHI) : ['']).flatMap(n => Object.keys(LOAI[U.khu][U.nhom]).map(l => ({ k: U.khu, o, l, n, b, q: 2, en: 0 }))));
  return nhom('Khu', 'khutb', khuTB(S), U.khu) + (co.length > 1 ? nhom('Nhóm', 'nhomtb', co, U.nhom) : '') + (rieng ? '' : chonBac(S, U)) + `<div class="luoi">${ds.map(it => { const n = T.renDuoc(S, it.k, it.o, it.l, it.b); return oMon(it, `che:${it.k}/${it.o}/${it.l}/${it.n}`, n ? '' : 'thieunl', `${cs(it)}<br>${n ? 'Rèn được ' + so(n) : 'Thiếu nguyên liệu'}`); }).join('')}</div><p class="phu">Đồ ${KHU_TB[U.khu].ten}, bậc ${b}.${U.khu === 'diet' ? TIN_DIET : U.khu === 'nguyet' ? TIN_NGUYET : rieng ? TIN_THU[U.nhom] : U.khu === 'nui' && U.nhom === 'wpn' ? ' Vũ khí khu này cần thêm 1 Tinh chất boss, rơi ra khi hạ boss.' : ''} Rèn xong đồ vào Kho, rồi bạn chọn người mua.${NHOM_TB[U.nhom][1].filter(o => KHONG_REN[o]).map(o => ' ' + KHONG_REN[o]).join('')}</p>`;
}
export function theChe(S, U, id) {
  const [k, o, l, n] = id.split('/'), b = KHU_TB[k].bac ?? bacU(S, U), it = { k, o, l, n, b, q: 2, en: 0 }, L = T.loaiCua(it), max = T.renDuoc(S, k, o, l, b);
  return { ten: 'Chế tạo ' + O_TB[o].toLowerCase(), html: `<div class="thetb">${dauMon(it)}<div><h3>${T.tenMon(it)}</h3><p class="phu">${o === 'wpn' ? 'Vũ khí ' + NGHE[n].ten : O_TB[o]} · ${KHU_TB[k].ten} · ${chuLoai(L)}</p><p><b>${cs(it)}</b> <small>bậc ${b}, chất lượng Thường</small></p></div></div>
    <div class="dongphu">${dsDong(it, T.chuDongRen)}<p class="phu">${T.moTaMon(it)}</p></div>${khoiTT(it)}${khoiBo(it)}
    <h3>Nguyên liệu <small>cần / đang có</small></h3>${T.canRen(k, o, l, b).map(([k, c]) => `<div class="dong nlr" data-nlr="${k}/${c}"><span>${hinhNL(k)} ${(NGUYEN_LIEU[k.split('.')[0]] || VAT_PHAM[k.split('.')[0]]).ten}</span><b></b></div>`).join('')}
    <label for="soluong">Số lượng: <span id="slchu">1</span></label><input id="soluong" type="range" min="1" max="${Math.max(1, max)}" value="1" ${max > 1 ? '' : 'disabled'}>
    ${U.ra.length ? `<h3>Vừa rèn xong</h3><div class="luoi">${S.tb.filter(x => U.ra.includes(x.id)).map(x => oMon({ ...x, moi: false }, 'mon:' + x.id, '', `${chat(x)}<br>${cs(x)}<br>${chuPhu(x)}`)).join('')}</div>` : ''}
    <div class="chan doi"><button class="nut chinh" data-act="ren:${id}" ${max ? '' : 'disabled'}>${max ? 'Rèn' : 'Thiếu nguyên liệu'}</button><button class="nut" data-act="ve">Đóng</button></div>` };
}
function khoiCuong(S, U) {
  const ds = trongTran(S); if (!ds.length) return '<p class="phu">Chưa có thợ săn trong thị trấn.</p>';
  const h = ds.find(x => x.id === U.hid) || ds[0], mon = Object.values(h.tb), it = h.tb[U.o] || mon[0];
  let t = `<div class="nguoi" role="group" aria-label="Chọn thợ săn">${ds.map(x => `<button data-act="chhid:${x.id}" aria-pressed="${x === h}">${x.ten}<small>${NGHE[x.nghe].ten}</small></button>`).join('')}</div>`;
  if (!it) return t + `<div class="sapco"><h3>${h.ten} chưa mặc món nào</h3><p>Rèn đồ rồi cho ${h.ten} mua trước đã.</p></div><button class="nut chinh" data-act="sam:${h.id}/wpn">Xem đồ cho ${h.ten}</button>`;
  t += `<div class="luoi">${mon.map(x => oMon(x, 'cho:' + x.o, x === it ? 'dangchon' : '')).join('')}</div>`;
  const viec = viecDuoc(it), v = viec.includes(U.viec) ? U.viec : 'cuong'; t += `<p class="nhan">${T.tenMon(it)} · bậc ${it.b}${it.th ? ' · Thần ' + LA_MA[it.th - 1] : ''}</p>` + nhom('Cách nâng', 'viecnang', [['cuong', 'Cường hóa'], ...viec.map(k => [k, TEN_VIEC[k]])], v);
  if (v === 'doi') return t + khoiDoi(S, U, h, it); if (v !== 'cuong') return t + khoiNangDo(S, U, h, it, v);
  const c = T.canCH(it, U.sang); if (!c) return t + `<p class="nhan">${T.tenMon(it)} đã đạt mức cao nhất</p>`;
  const a = `${h.id}/${it.o}`, tut = it.en >= CH.tut;
  return t + `<div data-h="${h.id}"><h3>${T.tenMon(it)} → +${it.en + 1}</h3>${dong(TEN_CS[T.loaiCua(it).cs], `${so(T.chinh(it))} → ${so(T.chinh(it, it.en + 1))}`)}${T.dongCua(it).map((d, i) => T.phu(it, i, it.en + 1) > T.phu(it, i) ? dong('Dòng phụ ' + (it.p.length > 1 ? i + 1 : ''), `${soLe(T.phu(it, i))}% → ${soLe(T.phu(it, i, it.en + 1))}%`) : '').join('')}
    ${dong('Tỉ lệ thành công' + (kTuan(S) === 'ren' ? `<small>${LOAI_TUAN.ren.ten} đang cộng 10%</small>` : ''), phanTram(Math.round(c.tiLe * 1000) / 1000))}${dong(hinhNL('cuong.0') + ' Đá cường hóa', `${so(c.da)} / ${so(S.kho['cuong.0'] || 0)}`, (S.kho['cuong.0'] || 0) < c.da ? 'thieu' : '')}${dong('Giá, ' + h.ten + ' trả', vang(c.vang))}
    <div class="dong"><span>${hinhNL('sang.0')} Dùng Đá Ánh Sáng<small>Tỉ lệ +10%, đang có ${so(S.kho['sang.0'] || 0)}</small></span><button class="gat" role="switch" data-act="sang" aria-checked="${!!U.sang}" aria-label="Dùng Đá Ánh Sáng"><i></i></button></div>
    <p class="phu">${tuiTien(h)}. Trượt thì mất đá và vàng${tut ? ', món này tụt 1 cấp' : ', món giữ nguyên cấp'}.</p>${nutTra(S, h, c.vang, 'cuong:' + a, 'Cường hóa', T.chanCH(S, h, it, U.sang))}</div>`;
}

const TEN_VIEC = { bac: 'Tăng bậc', than: 'Thần', pt: 'Phát triển', ta: 'Tiềm ẩn', doi: 'Đổi dòng' }, NUT_VIEC = { bac: 'Tăng bậc', than: 'Cường hóa Thần', pt: 'Phát triển', ta: 'Tẩy tiềm ẩn' };
// Tăng bậc, cường hóa Thần, phát triển, tiềm ẩn: luật ở logic/nangdo.js
function khoiNangDo(S, U, h, it, v) {
  const x = xetNang(S, h, it, v, U.them), a = `${h.id}/${it.o}`, ten = TEN_CS[T.loaiCua(it).cs], sau = m => dong(ten, `${so(T.chinh(it))} → ${so(T.chinh({ ...it, ...m }))}`); let t = '';
  if (v === 'bac' && x.can.length) t = `<h3>Lên bậc ${it.b + 1}</h3>${sau({ b: it.b + 1 })}`;
  if (v === 'than') t = (it.th ? dong('Thần ' + LA_MA[it.th - 1], chuThan(it)) : '') + (x.can.length ? `<h3>Lên Thần ${LA_MA[it.th || 0]}</h3>${dong('Tác dụng', chuThan(it, (it.th || 0) + 1))}` : '');
  if (v === 'pt') t = `<h3>Đã phát triển ${it.pt || 0} / ${PHAT_TRIEN.max} lần</h3>${(it.pt || 0) < PHAT_TRIEN.max ? sau({ pt: (it.pt || 0) + 1 }) : dong(ten, so(T.chinh(it)))}`;
  if (v === 'ta') {
    const n = it.ta ? demTA(h, it.ta) : 0, m = mucTA(n);
    t = `<h3>${it.ta ? 'Tiềm ẩn ' + DONG_TA[it.ta].ten : 'Chưa có tiềm ẩn'}</h3>${it.ta ? `<p>${m ? chuTA(it.ta, m) : `Cần mặc ${TIEM_AN.moc[0]} món cùng dòng mới có tác dụng.`}</p>${dong(h.ten + ' đang mặc', n + ' món cùng dòng')}` : ''}<p class="phu">Có tác dụng khi mặc ${TIEM_AN.moc.join(', ')} món cùng dòng, càng nhiều món càng mạnh.</p>`;
    if (it.tm) return t + `<h3>Vừa tẩy ra: ${DONG_TA[it.tm].ten}</h3><p>${chuTA(it.tm, Math.max(1, mucTA(demTA(h, it.tm) + (it.tm === it.ta ? 0 : 1))))}</p><div class="doi"><button class="nut" data-act="chonta:${a}/cu">Giữ ${DONG_TA[it.ta].ten}</button><button class="nut chinh" data-act="chonta:${a}/moi">Lấy ${DONG_TA[it.tm].ten}</button></div>`;
  }
  if (!x.can.length) return t + `<p class="nhan">${x.chan}</p>`; if (x.chan && x.chan !== 'Thiếu vật phẩm') return t + `<button class="nut" disabled>${x.chan}</button>`;
  const T_ = x.them, co = T_ && (S.kho[T_[0]] || 0);
  return `<div data-h="${h.id}">` + t + dong('Tỉ lệ thành công', phanTram(Math.round(x.tiLe * 1000) / 1000)) + x.can.map(([k, n]) => dong(`${hinhNL(k)} ${tenVP(k)}`, `${so(n)} / ${so(S.kho[k] || 0)}`, (S.kho[k] || 0) < n ? 'thieu' : '')).join('')
    + dong('Giá, ' + h.ten + ' trả', vang(x.vang)) + (T_ ? `<div class="dong"><span>${hinhNL(T_[0])} Dùng ${T_[1]} ${tenVP(T_[0])}<small>${x.cong >= 1 ? 'Chắc chắn thành công' : 'Tỉ lệ +' + phanTram(x.cong)}, đang có ${so(co)}</small></span><button class="gat" role="switch" data-act="themnang" aria-checked="${!!U.them}" aria-label="Dùng ${tenVP(T_[0])}"><i></i></button></div>` : '')
    + (x.tiLe < 1 ? `<p class="phu">${tuiTien(h)}. Trượt thì mất vật phẩm và vàng, món giữ nguyên.</p>` : `<p class="phu">${tuiTien(h)}.</p>`) + `${nutTra(S, h, x.vang, `nangdo:${a}/${v}`, NUT_VIEC[v], x.chan)}</div>`;
}

// Đổi chất lượng, đổi 1 dòng, quay lại % dòng bằng đá quý: luật ở logic/doidong.js
function khoiDoi(S, U, h, it) {
  const a = `${h.id}/${it.o}`, gia = n => `${icon('da')} ${so(n)}`, tat = n => S.da < n ? 'disabled' : '', ds = T.dongCua(it), khoa = U.khoaD, g = giaQuay(khoa.length), he = d => KHONG_TANG.includes(d) ? 1 : nhanPhu(it.en);
  const chon = (cu, moi, act) => `<div class="doi"><button class="nut" data-act="${act}:${a}/cu">${cu}</button><button class="nut chinh" data-act="${act}:${a}/moi">${moi}</button></div>`, mau = q => `<span style="color:${CHAT[q][2]}">${CHAT[q][0]}</span>`;
  let t = `<h3>Chất lượng: ${mau(it.q)}</h3>` + (it.dq != null ? `<p>Vừa ra ${mau(it.dq)}, kém hơn. ${cs(it)} sẽ còn +${so(T.chinh({ ...it, q: it.dq }))}.</p>${chon('Giữ ' + CHAT[it.q][0], 'Lấy ' + CHAT[it.dq][0], 'chonchat')}` : it.q >= CHAT.length - 1 ? '<p class="phu">Đã là chất lượng cao nhất.</p>' : `<button class="nut" data-act="doichat:${a}" ${tat(DOI.chat)}>Đổi chất lượng · ${gia(DOI.chat)}</button><p class="phu">Ra ngẫu nhiên 1 trong ${CHAT.length} mức. Ra mức kém hơn thì được chọn giữ mức cũ.</p>`);
  t += '<h3>Dòng phụ</h3>'; if (it.dd) { const { i, d, p } = it.dd; t += `<div class="dongphu"><p class="phu">Dòng cũ</p><p>◆ ${DONG[it.d[i]](soLe(T.phu(it, i)))}</p><p class="phu">Dòng mới</p><p>◆ ${DONG[d](soLe(+(p * he(d)).toFixed(2)))}</p></div>${chon('Giữ dòng cũ', 'Lấy dòng mới', 'chondong')}`; }
  t += ds.map(([d, lo, hi], i) => `<div class="dong"><span>${DONG[d](soLe(T.phu(it, i)), NHOM_QUAI[it.nh], it.n)}<small>Có thể ra ${soLe(lo * he(d))}–${soLe(hi * he(d))}%</small></span><span class="nutdong"><button class="nut ngan" data-act="khoadong:${i}" aria-pressed="${khoa.includes(i)}" aria-label="Khóa dòng ${i + 1}">${hinhO('khoa')}</button>${it.d ? `<button class="nut ngan" data-act="doidong:${a}/${i}" aria-label="Đổi dòng ${i + 1}" ${it.dd ? 'disabled' : tat(DOI.dong)}>Đổi</button>` : ''}</span></div>`).join('');
  return t + `${it.d ? `<p class="phu">Đổi 1 dòng thành dòng khác giá ${gia(DOI.dong)}, xem xong mới chọn giữ hay lấy.</p>` : ''}<button class="nut chinh" data-act="quaydong:${a}" ${khoa.length >= ds.length ? 'disabled' : tat(g)}>Quay lại % các dòng · ${gia(g)}</button><p class="phu">Dòng đã khóa giữ nguyên số, mỗi dòng khóa thêm ${DOI.khoa * 100}% giá. Quay xong là lấy luôn kết quả mới.</p>`;
}

// --- Shop ---
export function bangShop(S, U, ngay) {
  const ds = S.tb.filter(it => !it.khoa), ngan = nhom('Quầy', 'quay', [['tb', 'Trang bị'], ['da', 'Cửa hàng'], ['ruong', 'Rương', conFree(S) && 'có rương miễn phí'], ['nt', 'Ngoại trang']], U.quay); if (U.quay !== 'tb') return ngan + (U.quay === 'da' ? quayDa(S, ngay) : U.quay === 'nt' ? quayNT(S) : quayRuong(S));
  return `${ngan}<h3>Đang bày bán</h3>${ds.length ? `<div class="luoi">${ds.map(it => { const h = T.nguoiMua(S, it); return oMon(it, 'mon:' + it.id, '', h ? h.ten + ' đã mua' : vang(T.giaTB(it))); }).join('')}</div>` : '<p class="phu">Chưa có món nào. Rèn đồ ở Lò rèn trước.</p><button class="nut" data-act="ct:smith">Tới Lò rèn</button>'}
    <p class="phu">Chạm một món để chọn người mua. Món đã khóa trong Kho thì không bày.</p>`;
}

// --- một món ---
export const timMon = (S, id) => { const it = S.tb.find(x => x.id === +id); if (it) return { it }; for (const h of S.thoSan) for (const o in h.tb) if (h.tb[o].id === +id) return { it: h.tb[o], h }; return null; };
const sosanh = (h, it) => { const cu = h.tb[it.o]; return `${TEN_CS[T.loaiCua(it).cs]} ${so(cu ? T.chinh(cu) : 0)} → ${so(T.chinh(it))}`; };
export function theMon(S, U, id) {
  const { it, h } = timMon(S, id), L = T.loaiCua(it), dau = `<div class="thetb">${dauMon(it)}<div><h3>${T.tenMon(it)}</h3><p class="phu">${it.o === 'wpn' ? 'Vũ khí ' + NGHE[it.n].ten : O_TB[it.o]} · ${KHU_TB[it.k].ten} · ${chuLoai(L)} · bậc&nbsp;${it.b}</p><p>${chat(it)}</p></div></div>
    <div class="dongphu"><p class="chinh">${cs(it)}</p>${dsDong(it, T.chuDong)}<p class="phu">${T.moTaMon(it)}</p></div>${khoiTT(it, h)}${khoiBo(it, h)}`, dongNut = '<button class="nut" data-act="ve">Đóng</button>';
  if (h) return { ten: O_TB[it.o], html: `${dau}<p class="phu">${h.ten} đang mặc.</p><button class="nut chinh" data-act="toicuong:${h.id}/${it.o}">Nâng trang bị</button><button class="nut" data-act="sam:${h.id}/${nhomCua(it.o)}">Xem món khác</button><button class="nut" data-act="thao:${h.id}/${it.o}">Tháo về Kho</button><div class="chan">${dongNut}</div>` };
  const ai = T.nguoiMua(S, it), g = T.giaTB(it), ds = trongTran(S).filter(x => T.hopNghe(x, it)).sort((a, b) => T.loaiHop(b, it) - T.loaiHop(a, it));
  return { ten: O_TB[it.o], html: `${dau}${dong('Giá bán', vang(g))}
    <h3>Cho ai mua?</h3>${ai ? `<p>${ai.ten} đã trả tiền và đang tới lấy món này.</p>` : it.khoa ? '<p class="phu">Món đang khóa. Bấm ổ khóa ở góc trên để mở.</p>' : ds.length ? ds.map(x => `<div class="nguoimua" data-h="${x.id}"><p><b>${x.ten}</b> <small>${NGHE[x.nghe].ten}${T.loaiHop(x, it) ? ' · hợp' : ''}</small><br><small>${sosanh(x, it)}</small><br>${tuiTien(x)}</p>${nutTra(S, x, g, `mua:${x.id}/${it.id}`, 'Mua', T.chanMua(S, x, it))}</div>`).join('') : '<p class="phu">Trong thị trấn chưa có ai dùng được món này.</p>'}
    ${T.raDuoc(S, it) ? U.hoi ? `<p>Phân rã sẽ nhận lại một nửa nguyên liệu. Bạn chắc chứ?</p><div class="doi"><button class="nut" data-act="hoira">Giữ lại</button><button class="nut nguy" data-act="ra:${it.id}">Phân rã</button></div>` : '<button class="nut nguy" data-act="hoira">Phân rã</button>' : ''}<div class="chan">${dongNut}</div>` };
}

// --- chọn đồ cho một người ---
const THU_TU = Object.keys(KHU_TB);
export function theSam(S, id) {
  const [hid, k] = id.split('/'), h = S.thoSan.find(x => x.id === +hid), ds = T.dangBay(S, h, k).sort((a, b) => THU_TU.indexOf(b.k) - THU_TU.indexOf(a.k) || T.loaiHop(h, b) - T.loaiHop(h, a) || T.chinh(b) - T.chinh(a));
  return { ten: 'Đồ cho ' + h.ten, html: `<div data-h="${h.id}">${nhom('Nhóm', 'sam', DS_NHOM.map(([n, t]) => [`${h.id}/${n}`, t]), id)}<p class="phu">${tuiTien(h)}. Góp thì phần trả nợ quay về thị trấn ngay.</p>
    ${ds.length ? ds.map(it => `<div class="nguoimua">${oMon(it, 'mon:' + it.id)}<p>${chat(it)} · ${vang(T.giaTB(it))}<br><small>${sosanh(h, it)}<br>${chuPhu(it)}</small>${T.loaiHop(h, it) ? '<br><small class="hop">Hợp với nghề</small>' : ''}</p>${nutTra(S, h, T.giaTB(it), `mua:${h.id}/${it.id}`, 'Mua', T.chanMua(S, h, it))}</div>`).join('') : `<div class="sapco"><h3>Chưa có món hợp</h3><p>Kho chưa có ${NHOM_TB[k][0].toLowerCase()} nào cho ${h.ten}.</p></div><button class="nut chinh" data-act="renner:${h.nghe}/${k}">Tới Lò rèn</button>`}
    <div class="chan"><button class="nut" data-act="ve">Đóng</button></div></div>` };
}

// --- Kho ---
export function bangKho(S, U, nl) {
  const t = { tb: khoTB, nl: khoNL, vp: khoVP, tt: khoTT, thu: khoThu, nt: khoNT }[U.kho](S, U, nl);
  return { ten: 'Kho', html: nhom('Ngăn', 'kho', [['tb', `Trang bị ${S.tb.length || ''}`], ['nl', 'Nguyên liệu'], ['vp', 'Vật phẩm'], ['tt', 'Truyền thừa'], ['thu', 'Thú cưng'], ['nt', 'Ngoại trang']], U.kho) + t };
}
function khoTB(S, U) {
  if (!S.tb.length) return `<div class="sapco">${icon('kho')}<h3>Chưa có trang bị</h3><p>Đồ rèn xong sẽ nằm ở đây.</p></div><button class="nut chinh" data-act="ct:smith">Tới Lò rèn</button>`;
  const ds = S.tb.filter(it => (!U.loc || nhomCua(it.o) === U.loc) && (!U.locKhu || it.k === U.locKhu)).sort((a, b) => U.xep === 'manh' ? T.giaTB(b) - T.giaTB(a) || b.id - a.id : b.id - a.id), c = U.chon;
  return nhom('Lọc theo khu', 'lockhu', [['', 'Tất cả'], ...khuTB(S)], U.locKhu) + nhom('Lọc theo nhóm', 'loc', [['', 'Tất cả'], ...DS_NHOM], U.loc) + `<div class="doi"><button class="nut" data-act="xep">${U.xep === 'manh' ? 'Tốt nhất trước' : 'Mới nhất trước'}</button><button class="nut" data-act="chonnhieu" aria-pressed="${!!c}">${c ? 'Thôi chọn' : 'Chọn nhiều'}</button></div>
    ${c ? '<button class="nut" data-act="chonkem">Chọn đồ Rất kém và Kém</button>' : ''}<div class="luoi">${ds.map(it => c ? oMon(it, 'tich:' + it.id, c.has(it.id) ? 'dangchon' : T.raDuoc(S, it) ? '' : 'khongchon') : oMon(it, 'mon:' + it.id)).join('') || '<p class="phu">Không có món nào.</p>'}</div>
    ${c ? `<div class="chan">${U.hoi ? `<p>Phân rã ${c.size} món, nhận lại một nửa nguyên liệu?</p>` : ''}<button class="nut nguy" data-act="rach" ${c.size ? '' : 'disabled'}>${U.hoi ? 'Bấm lần nữa để phân rã' : `Phân rã ${c.size} món`}</button></div>` : ''}`;
}
function khoNL(S, U, nl) {
  const ma = nl && nl.split('.')[0], v = NGUYEN_LIEU[ma], o = id => { const x = NGUYEN_LIEU[id.split('.')[0]]; return `<button class="o ${x.hiem ? 'hiem' : ''}" data-act="nl:${id}" aria-pressed="${id === nl}">${hinhNL(id)}<b>${x.ten}</b><small>${so(S.kho[id] || 0)}</small></button>`; };
  const chiTiet = () => `<h3>${v.ten}</h3>${dong('Loại', (v.hiem ? 'Hiếm' : 'Thường') + ', bậc ' + nl.split('.')[1])}${dong('Rơi từ', S.tg >= TG_QUAI_MOI ? QUAI[QUAI_MOI + nhomQuai(v.quai)] + ' ở cả ba khu' : `${QUAI[v.quai]} ở ${KHU[khuCuaQuai(v.quai)].ten}`)}${dong('Giá mua của thợ săn', vang(giaNL(nl)))}${dong('Dùng để rèn', v.quai === 0 ? 'Đồ loại Công, vũ khí loại Tốc đánh' : v.quai === 1 ? 'Đồ loại Thủ, vũ khí loại Công' : `Đồ ${KHU[khuCuaQuai(v.quai)].ten} loại ${v.quai % 2 ? 'Thủ' : 'Công'}`)}`;
  return chonBac(S, U) + DS_KHU.map(k => `<h3>${KHU[k].ten}</h3><div class="luoi">${Object.keys(NGUYEN_LIEU).filter(x => khuCuaQuai(NGUYEN_LIEU[x].quai) === k).map(x => o(x + '.' + bacU(S, U))).join('')}</div>${v && khuCuaQuai(v.quai) === k ? chiTiet() : ''}`).join('') + (S.tg >= TG_QUAI_MOI ? '<h3>Tinh chất quái</h3>' + Object.entries(VAT_PHAM).filter(([, x]) => x.tc).map(([k, x], i) => `<div class="dong"><span>${hinhNL(k + '.0')} ${x.ten}<small>Rơi từ ${QUAI[QUAI_MOI + (i >> 1)]}. Phát triển đồ ${KHU[DS_KHU[i >> 1]].ten}, rèn đồ từ bậc 6.</small></span><b>${so(S.kho[k + '.0'] || 0)}</b></div>`).join('') : '') + (v ? '' : '<p class="phu">Chạm vào một món để xem rơi từ quái nào và rèn được gì.</p>');
}
const laVien = k => DOI_CT.loai.includes(k) || k === 'nguyettinh', coVien = S => DOI_CT.loai.some(k => S.kho[k + '.0'] > 0);   // viên Cự Thú đổi qua lại được
const khoVP = S => dong(hinhDD(0) + ' Tinh thể cộng điểm', so(S.tinhThe)) + (S.loi ? `<div class="dong"><span>${hinhNL('loitg.0')} Lõi thế giới ${S.loi}<small>Dùng ở Tòa thị chính để mở thế giới ${S.loi + 1}.</small></span><b>1</b></div>` : '') + Object.entries(VAT_PHAM).filter(([, x]) => !x.tc && !x.tt && !x.thu).flatMap(([k, v]) => Array.from({ length: v.so || 1 }, (_, b) => k + '.' + b).map(id => `<div class="dong"><span>${hinhNL(id)} ${tenVP(id)}<small>${v.ta}</small></span>${laVien(k) && coVien(S) ? `<span class="nutdong"><b>${so(S.kho[id] || 0)}</b><button class="nut ngan" data-act="doict:${k}" aria-label="Đổi ${v.ten}">Đổi</button></span>` : v.dung && S.kho[id] ? `<span class="nutdong"><b>${so(S.kho[id])}</b><button class="nut ngan" data-act="dung:${k}" aria-label="Dùng ${v.ten}">Dùng</button></span>` : `<b>${so(S.kho[id] || 0)}</b>`}</div>`)).join('');

// Đồ cho nghề 3 và Bí Pháp: chỉ hiện loại đang có
const khoTT = S => Object.entries(VAT_PHAM).filter(([, x]) => x.tt).flatMap(([k, v]) => Array.from({ length: soLoai(k) }, (_, b) => k + '.' + b).filter(id => S.kho[id] > 0).map(id => `<div class="dong"><span>${hinhNL(id)} ${tenVP(id)}<small>${v.ta}</small></span><b>${so(S.kho[id])}</b></div>`)).join('') || '<div class="sapco"><h3>Chưa có gì</h3><p>Cổ Thư, Đá Thức Tỉnh rơi ở Ngục Sâu. Bí Pháp có khi thợ săn mới đến.</p></div><button class="nut chinh" data-act="nguc">Mở Ngục Sâu</button>';

// Chữ thay đổi liên tục: số vàng cần góp, nguyên liệu theo số lượng đang chọn.
export function capNhatTB(S, U, goc) {
  const chu = (e, t) => { if (e.textContent !== t) e.textContent = t; };
  for (const e of goc.querySelectorAll('[data-gop]')) { const [id, g] = e.dataset.gop.split('/'), h = S.thoSan.find(x => x.id === +id); if (h) chu(e, so(T.thieu(h, +g))); }
  const sl = goc.querySelector('#soluong'); if (sl) { U.sl = Math.max(1, Math.min(+sl.max, U.sl)); if (+sl.value !== U.sl) sl.value = U.sl; chu(goc.querySelector('#slchu'), String(U.sl)); }
  for (const e of goc.querySelectorAll('[data-nlr]')) { const [k, c] = e.dataset.nlr.split('/'), co = S.kho[k] || 0, can = c * U.sl; e.classList.toggle('thieu', co < can); chu(e.querySelector('b'), `${so(can)} / ${so(co)}`); }
  const d = goc.querySelector('[data-doivien]'); if (d) chu(d, chuTon(S, U));
}
