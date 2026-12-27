// Sự kiện cuối tuần: ngăn trong bảng Sự kiện và dòng nhắc ở bảng Hằng ngày.
import { LOAI_TUAN, LOI_TUAN } from '../data/tuan.js';
import { kTuan, tuanCua, tuanToi } from '../logic/tuan.js';
import { ngaySo } from '../logic/nhiemvu.js';

export const hinhTuan = k => { const o = LOAI_TUAN[k].o; return `<span class="htuan" aria-hidden="true" style="background-position:${o % 3 * 50}% ${Math.floor(o / 3) * 100}%"></span>`; };
const ngayThang = n => { const d = new Date(n * 864e5); return d.getUTCDate() + '/' + (d.getUTCMonth() + 1); };

export function bangTuan(S, linh) {
  const k = kTuan(S), L = LOAI_TUAN[k], nay = ngaySo(Date.now());
  return { ten: L.ten, html: `${linh(LOI_TUAN[k][nay % LOI_TUAN[k].length])}
    <div class="ruongnv tuannay">${hinhTuan(k)}<div><b>${L.ta}</b><small>Tới hết Chủ nhật</small></div></div><p class="phu">${L.phu}</p>
    <h3>Những cuối tuần tới</h3>${[1, 2, 3].map(n => tuanToi(nay, n)).map(x => `<div class="hang tuantoi"><span class="ohang">${hinhTuan(x.k)}</span><div><b>${LOAI_TUAN[x.k].ten}</b><small>${LOAI_TUAN[x.k].ta}</small></div><small>Từ thứ Bảy ${ngayThang(x.t7)}</small></div>`).join('')}` };
}
// Từ thứ Hai tới thứ Sáu nhắc cuối tuần này có gì
export function dongTuan() { const nay = ngaySo(Date.now()), x = !tuanCua(nay) && tuanToi(nay); return x ? `<div class="nhactuan">${hinhTuan(x.k)}<p><b>Cuối tuần này: ${LOAI_TUAN[x.k].ten}</b><small>${LOAI_TUAN[x.k].ta}</small></p></div>` : ''; }
