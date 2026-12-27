// Bảng Học viện: chọn thợ săn, xem và nâng 3 kỹ năng, chọn và nâng nghề 2, nghề 3 (nghề 4 ở bangnghe4.js). Người đang chọn là U.hid, dùng chung với Lò rèn.
import { KY_NANG, NGHE2, NGHE3 } from '../data/thosan.js';
import { trongTran } from '../logic/thosan.js';
import { kTuan } from '../logic/tuan.js';
import { LOAI_TUAN } from '../data/tuan.js';
import { moTaKN, tenNghe, tenHoc, nhanhCua } from '../logic/kynang.js';
import { chanHoc, giaHoc, chanN2, giaN2, akDaDung, chanHoan, duAnKy, chanN3, giaN3, sachDaDung, chanHoan3, daCo } from '../logic/hocvien.js';
import { N2, N3, AN_KY } from '../data/kynang.js';
import { so } from '../logic/dinhdang.js';
import { icon, hinhKN, hinhKN2, hinhKN3, hinhNL } from './icon.js';
import { nutTra, tuiTien, nutGoi } from './bangtrangbi.js';
import { khoiNghe4 } from './bangnghe4.js';

// Một kỹ năng: icon, tên, cấp, mô tả của đúng cấp đang có. duoi: phần thêm bên dưới.
export const oMot = (hinh, k, cap, duoi) => `<div class="kn">${hinh}<div><p><b>${k[0]}</b> <small>${k[1]} · cấp&nbsp;${cap}/${k[2]}</small></p><p class="phu">${moTaKN(k, cap)}</p>${duoi}</div></div>`;
export const oKyNang = (h, i, duoi = '') => oMot(hinhKN(h.nghe, i), KY_NANG[h.nghe][i], h.kn[i], duoi);
export const oNghe2 = (h, duoi = '') => oMot(hinhKN2(h.nghe, h.n2.i), NGHE2[h.nghe][h.n2.i], h.n2.cap, duoi);
export const oNghe3 = (h, duoi = '') => oMot(hinhKN3(h.nghe, h.n3.i), NGHE3[h.nghe][h.n3.i], h.n3.cap, duoi);
export const anKy = h => `<p>Có <b data-ts="ak"></b> Ấn Ký của riêng ${h.ten}</p>`;
// hoi: 'mã người/hướng' đang chờ xác nhận nhận nghề, hoặc 'mã người/hoan' đang chờ xác nhận đổi nghề; của nghề 3 thì thêm chữ b phía trước: 'mã người/b0', 'mã người/bhoan'; của nghề 4 là c0, c1, cdoi (đổi nút), choan
export const hoiCua = (h, hoi) => { const [hid, v] = (hoi || '').split('/'); return +hid === h.id ? v : null; };
let goi = '';   // nút Gọi tới của người đang xem, rỗng là người đó đang ở Học viện
export const nut = (act, ten, chan) => !chan && goi && /^(hoc:|hoin2:\d+\/[bc]?\d$)/.test(act) ? goi : chan ? `<button class="nut" disabled>${chan}</button>` : `<button class="nut chinh" data-act="${act}">${ten}</button>`;
export const hai = (khong, act, co) => `<div class="doi"><button class="nut" data-act="hoin2:">${khong}</button><button class="nut chinh" data-act="${act}">${co}</button></div>`;
function khoiNghe2(S, h, hoi) {
  const dang = hoiCua(h, hoi);
  if (h.n2) {
    const chan = chanN2(h, 3), ch = chanHoan(S, h), max = h.n2.cap >= N2.cap;
    return `<h3>Nghề 2: ${NGHE2[h.nghe][h.n2.i][4]}</h3>${anKy(h)}${oNghe2(h, `${max ? '' : `<p class="phu gia">Lên cấp ${h.n2.cap + 1}: ${so(giaN2(h, 3))} Ấn Ký</p>`}${nut(`hoc:${h.id}/3`, 'Nâng', chan)}`)}
      ${dang === 'hoan' ? `<p>${h.ten} sẽ bỏ nghề ${NGHE2[h.nghe][h.n2.i][4]} và nhận lại đủ ${so(akDaDung(h))} Ấn Ký để chọn lại. Dùng ${N2.doi} đá quý mua Lệnh Hoàn Nghề?</p>${hai('Giữ nghề này', 'hoannghe:' + h.id, 'Đổi nghề')}` : nut(`hoin2:${h.id}/hoan`, `Lệnh Hoàn Nghề · ${icon('da')} ${N2.doi}`, ch && `Lệnh Hoàn Nghề: ${ch.toLowerCase()}`).replace('nut chinh', 'nut')}`;
  }
  const chan = chanN2(h, 4), du = duAnKy(h);
  return `<h3>Nghề 2</h3>${h.hoc > 3 && h.hoc < 7 ? `<p>${h.ten} đang ${tenHoc(h, h.hoc)}.</p>` : `<p class="phu">Chọn 1 trong 3 hướng. Cần cấp ${AN_KY.cap} (đang ${h.cap}), thức tỉnh ${AN_KY.sao} lần (đang ${h.sao}) và ${so(AN_KY.mo)} Ấn Ký.${du ? '' : ` Đủ cấp và thức tỉnh rồi thì cứ ${AN_KY.exp} EXP đổi thành 1 Ấn Ký.`}</p>`}${du ? anKy(h) : ''}
    <div class="n2luoi">${NGHE2[h.nghe].map((k, i) => `<div>${hinhKN2(h.nghe, i)}<p><b>${k[4]}</b><br><small>${k[0]} · ${k[1]}</small></p><p class="phu">${moTaKN(k, 1)}</p>${h.hoc > 3 || !du ? '' : dang === String(i) ? `<p>Nhận nghề này tốn ${so(AN_KY.mo)} Ấn Ký. Muốn đổi hướng sau này cần ${N2.doi} đá quý.</p>${hai('Để sau', `hoc:${h.id}/${i + 4}`, 'Nhận nghề')}` : nut(`hoin2:${h.id}/${i}`, 'Chọn', chan)}</div>`).join('')}</div>`;
}
function khoiNghe3(S, h, hoi) {
  const dang = hoiCua(h, hoi), ds = NGHE3[h.nghe], toan = S.kho['toanthu.0'] || 0;
  if (h.n3) {
    const chan = chanN3(S, h, 7), ch = chanHoan3(S, h), id = 'cothu.' + nhanhCua(h.nghe, h.n3.i), co = S.kho[id] || 0, gia = h.n3.cap < N3.cap ? giaN3(h) : 0;
    return `<h3>Nghề 3: ${ds[h.n3.i][4]}</h3><p>${hinhNL(id)} Kho có <b>${so(co)}</b> Cổ Thư ${ds[h.n3.i][4]}${toan ? ` và <b>${so(toan)}</b> Cổ Thư Toàn Năng` : ''}</p>${oNghe3(h, `${gia ? `<p class="phu gia">Lên cấp ${h.n3.cap + 1}: ${so(gia)} Cổ Thư${!chan && co < gia ? `, trong đó ${so(gia - co)} Toàn Năng` : ''}</p>` : ''}${nut(`hoc:${h.id}/7`, 'Nâng', chan)}`)}
      ${dang === 'bhoan' ? `<p>${h.ten} sẽ bỏ nghề ${ds[h.n3.i][4]}. ${sachDaDung(h) ? `${so(sachDaDung(h))} Cổ Thư đã dùng trả lại đủ thành Cổ Thư Toàn Năng, ` : ''}${N3.da} Đá Thức Tỉnh không trả lại. Dùng ${N3.doi} đá quý mua Lệnh Hoàn Nghề 3?</p>${hai('Giữ nghề này', 'hoannghe3:' + h.id, 'Đổi nghề')}` : nut(`hoin2:${h.id}/bhoan`, `Lệnh Hoàn Nghề 3 · ${icon('da')} ${N3.doi}`, ch && `Lệnh Hoàn Nghề 3: ${ch.toLowerCase()}`).replace('nut chinh', 'nut')}`;
  }
  if (!h.n2) return '<h3>Nghề 3</h3><p class="phu">Cần có nghề 2 trước.</p>';
  return `<h3>Nghề 3</h3>${h.hoc > 7 && h.hoc < 11 ? `<p>${h.ten} đang ${tenHoc(h, h.hoc)}.</p>` : `<p class="phu">Chọn 1 trong 3 nhánh, không phụ thuộc nghề 2. Cần ${N3.da} Đá Thức Tỉnh đúng nhánh, nhặt ở Ngục Sâu hoặc từ boss Hư Không.</p>`}
    <div class="n2luoi">${ds.map((k, i) => { const co = daCo(S, h, i), chan = chanN3(S, h, i + 8); return `<div>${hinhKN3(h.nghe, i)}<p><b>${k[4]}</b><br><small>${k[0]} · ${k[1]}</small></p><p class="phu">${moTaKN(k, 1)}</p><p>${hinhNL('thuctinh.0')} ${so(co)} / ${N3.da} Đá Thức Tỉnh</p>${h.hoc > 7 && h.hoc < 11 ? '' : dang === 'b' + i && !chan ? `<p>Nhận nghề này tốn ${N3.da} Đá Thức Tỉnh, đổi nhánh sau này không lấy lại được.</p>${hai('Để sau', `hoc:${h.id}/${i + 8}`, 'Nhận nghề')}` : nut(`hoin2:${h.id}/b${i}`, 'Chọn', chan)}</div>`; }).join('')}</div>`;
}
export function bangHocVien(S, U, hoi) {
  const ds = trongTran(S); if (!ds.length) return '<p class="phu">Chưa có thợ săn trong thị trấn.</p>'; const h = ds.find(x => x.id === U.hid) || ds[0]; goi = nutGoi(h, 'hoc');
  const nang = i => { const g = giaHoc(h, i), chan = chanHoc(S, h, i); return `${g ? `<p class="phu gia">Lên cấp ${h.kn[i] + 1}: ${icon('vang')} ${so(g)}${kTuan(S) === 'hoc' ? `<small class="giamgia">${LOAI_TUAN.hoc.ten} −50%</small>` : ''}</p>` : ''}${nutTra(S, h, g, `hoc:${h.id}/${i}`, 'Nâng', chan)}`; };
  return `<div class="dong"><span>Tự học<small>Thợ săn ở thị trấn có đủ vàng thì tự đi học kỹ năng thấp cấp nhất, đủ Ấn Ký thì tự nâng nghề 2, đủ Cổ Thư đúng nhánh thì tự nâng nghề 3. Nghề 2 đủ cấp thì Ấn Ký dùng nâng các nút nghề 4 đã chọn, dòng trên trước</small></span><button class="gat" role="switch" data-act="tuhoc" aria-checked="${S.tuHoc}" aria-label="Tự học"><i></i></button></div>
    <h3>Kỹ năng</h3><div class="nguoi" role="group" aria-label="Chọn thợ săn">${ds.map(x => `<button data-act="chhid:${x.id}" aria-pressed="${x === h}">${x.ten}<small>${tenNghe(x)}</small></button>`).join('')}</div>
    <div class="hocvien" data-h="${h.id}"><p>${tuiTien(h)}</p>${goi ? `<p class="phu">${h.ten} phải có mặt ở Học viện mới học được.</p>` : ''}${[0, 1, 2].map(i => oKyNang(h, i, nang(i))).join('')}${khoiNghe2(S, h, hoi)}${khoiNghe3(S, h, hoi)}${khoiNghe4(S, U, h, hoi)}</div>`;
}
