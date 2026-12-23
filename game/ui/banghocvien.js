// Bảng Học viện: chọn thợ săn, xem và nâng 3 kỹ năng. Người đang chọn là U.hid, dùng chung với Lò rèn.
import { KY_NANG, NGHE } from '../data/thosan.js';
import { trongTran } from '../logic/thosan.js';
import { moTaKN } from '../logic/kynang.js';
import { chanHoc, giaHoc } from '../logic/hocvien.js';
import { so } from '../logic/dinhdang.js';
import { icon, hinhKN } from './icon.js';
import { nutTra, tuiTien } from './bangtrangbi.js';

// Một kỹ năng: icon, tên, cấp, mô tả của đúng cấp đang có. duoi: phần thêm bên dưới.
export const oKyNang = (h, i, duoi = '') => { const k = KY_NANG[h.nghe][i]; return `<div class="kn">${hinhKN(h.nghe, i)}<div><p><b>${k[0]}</b> <small>${k[1]} · cấp&nbsp;${h.kn[i]}/${k[2]}</small></p><p class="phu">${moTaKN(k, h.kn[i])}</p>${duoi}</div></div>`; };
export function bangHocVien(S, U) {
  const ds = trongTran(S); if (!ds.length) return '<p class="phu">Chưa có thợ săn trong thị trấn.</p>'; const h = ds.find(x => x.id === U.hid) || ds[0];
  const nang = i => { const g = giaHoc(h, i), chan = chanHoc(S, h, i); return `${g ? `<p class="phu gia">Lên cấp ${h.kn[i] + 1}: ${icon('vang')} ${so(g)}</p>` : ''}${nutTra(S, h, g, `hoc:${h.id}/${i}`, 'Nâng', chan)}`; };
  return `<div class="dong"><span>Tự học<small>Thợ săn ở thị trấn có đủ vàng thì tự đi học kỹ năng thấp cấp nhất</small></span><button class="gat" role="switch" data-act="tuhoc" aria-checked="${S.tuHoc}" aria-label="Tự học"><i></i></button></div>
    <h3>Kỹ năng</h3><div class="nguoi" role="group" aria-label="Chọn thợ săn">${ds.map(x => `<button data-act="chhid:${x.id}" aria-pressed="${x === h}">${x.ten}<small>${NGHE[x.nghe].ten}</small></button>`).join('')}</div>
    <div class="hocvien" data-h="${h.id}"><p>${tuiTien(h)}</p>${[0, 1, 2].map(i => oKyNang(h, i, nang(i))).join('')}</div>`;
}
