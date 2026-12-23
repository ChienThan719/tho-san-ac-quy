// Bảng Học viện: chọn thợ săn, xem và nâng 3 kỹ năng, chọn và nâng nghề 2. Người đang chọn là U.hid, dùng chung với Lò rèn.
import { KY_NANG, NGHE2 } from '../data/thosan.js';
import { trongTran } from '../logic/thosan.js';
import { moTaKN, tenNghe, tenHoc } from '../logic/kynang.js';
import { chanHoc, giaHoc, chanN2, giaN2, akDaDung, chanHoan, duAnKy } from '../logic/hocvien.js';
import { N2, AN_KY } from '../data/kynang.js';
import { so } from '../logic/dinhdang.js';
import { icon, hinhKN, hinhKN2 } from './icon.js';
import { nutTra, tuiTien } from './bangtrangbi.js';

// Một kỹ năng: icon, tên, cấp, mô tả của đúng cấp đang có. duoi: phần thêm bên dưới.
const oMot = (hinh, k, cap, duoi) => `<div class="kn">${hinh}<div><p><b>${k[0]}</b> <small>${k[1]} · cấp&nbsp;${cap}/${k[2]}</small></p><p class="phu">${moTaKN(k, cap)}</p>${duoi}</div></div>`;
export const oKyNang = (h, i, duoi = '') => oMot(hinhKN(h.nghe, i), KY_NANG[h.nghe][i], h.kn[i], duoi);
export const oNghe2 = (h, duoi = '') => oMot(hinhKN2(h.nghe, h.n2.i), NGHE2[h.nghe][h.n2.i], h.n2.cap, duoi);
export const anKy = h => `<p>Có <b data-ts="ak"></b> Ấn Ký của riêng ${h.ten}</p>`;
// hoi: 'mã người/hướng' đang chờ xác nhận nhận nghề, hoặc 'mã người/hoan' đang chờ xác nhận đổi nghề
function khoiNghe2(S, h, hoi) {
  const [hid, v] = (hoi || '').split('/'), dang = +hid === h.id ? v : null, nut = (act, ten, chan) => chan ? `<button class="nut" disabled>${chan}</button>` : `<button class="nut chinh" data-act="${act}">${ten}</button>`, hai = (khong, act, co) => `<div class="doi"><button class="nut" data-act="hoin2:">${khong}</button><button class="nut chinh" data-act="${act}">${co}</button></div>`;
  if (h.n2) {
    const chan = chanN2(h, 3), ch = chanHoan(S, h), max = h.n2.cap >= N2.cap;
    return `<h3>Nghề 2: ${tenNghe(h)}</h3>${anKy(h)}${oNghe2(h, `${max ? '' : `<p class="phu gia">Lên cấp ${h.n2.cap + 1}: ${so(giaN2(h, 3))} Ấn Ký</p>`}${nut(`hoc:${h.id}/3`, 'Nâng', chan)}`)}
      ${dang === 'hoan' ? `<p>${h.ten} sẽ bỏ nghề ${tenNghe(h)} và nhận lại đủ ${so(akDaDung(h))} Ấn Ký để chọn lại. Dùng ${N2.doi} đá quý mua Lệnh Hoàn Nghề?</p>${hai('Giữ nghề này', 'hoannghe:' + h.id, 'Đổi nghề')}` : nut(`hoin2:${h.id}/hoan`, `Lệnh Hoàn Nghề · ${icon('da')} ${N2.doi}`, ch && `Lệnh Hoàn Nghề: ${ch.toLowerCase()}`).replace('nut chinh', 'nut')}`;
  }
  const chan = chanN2(h, 4), du = duAnKy(h);
  return `<h3>Nghề 2</h3>${h.hoc > 3 ? `<p>${h.ten} đang tới ${tenHoc(h, h.hoc)}.</p>` : `<p class="phu">Chọn 1 trong 3 hướng. Cần cấp ${AN_KY.cap} (đang ${h.cap}), thức tỉnh ${AN_KY.sao} lần (đang ${h.sao}) và ${so(AN_KY.mo)} Ấn Ký.${du ? '' : ` Đủ cấp và thức tỉnh rồi thì cứ ${AN_KY.exp} EXP đổi thành 1 Ấn Ký.`}</p>`}${du ? anKy(h) : ''}
    <div class="n2luoi">${NGHE2[h.nghe].map((k, i) => `<div>${hinhKN2(h.nghe, i)}<p><b>${k[4]}</b><br><small>${k[0]} · ${k[1]}</small></p><p class="phu">${moTaKN(k, 1)}</p>${h.hoc > 3 || !du ? '' : dang === String(i) ? `<p>Nhận nghề này tốn ${so(AN_KY.mo)} Ấn Ký. Muốn đổi hướng sau này cần ${N2.doi} đá quý.</p>${hai('Để sau', `hoc:${h.id}/${i + 4}`, 'Nhận nghề')}` : nut(`hoin2:${h.id}/${i}`, 'Chọn', chan)}</div>`).join('')}</div>`;
}
export function bangHocVien(S, U, hoi) {
  const ds = trongTran(S); if (!ds.length) return '<p class="phu">Chưa có thợ săn trong thị trấn.</p>'; const h = ds.find(x => x.id === U.hid) || ds[0];
  const nang = i => { const g = giaHoc(h, i), chan = chanHoc(S, h, i); return `${g ? `<p class="phu gia">Lên cấp ${h.kn[i] + 1}: ${icon('vang')} ${so(g)}</p>` : ''}${nutTra(S, h, g, `hoc:${h.id}/${i}`, 'Nâng', chan)}`; };
  return `<div class="dong"><span>Tự học<small>Thợ săn ở thị trấn có đủ vàng thì tự đi học kỹ năng thấp cấp nhất, đủ Ấn Ký thì tự nâng nghề 2</small></span><button class="gat" role="switch" data-act="tuhoc" aria-checked="${S.tuHoc}" aria-label="Tự học"><i></i></button></div>
    <h3>Kỹ năng</h3><div class="nguoi" role="group" aria-label="Chọn thợ săn">${ds.map(x => `<button data-act="chhid:${x.id}" aria-pressed="${x === h}">${x.ten}<small>${tenNghe(x)}</small></button>`).join('')}</div>
    <div class="hocvien" data-h="${h.id}"><p>${tuiTien(h)}</p>${[0, 1, 2].map(i => oKyNang(h, i, nang(i))).join('')}${khoiNghe2(S, h, hoi)}</div>`;
}
