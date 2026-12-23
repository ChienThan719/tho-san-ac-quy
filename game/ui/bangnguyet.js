// Giao diện riêng của đồ bậc 7 Nguyệt Thực: trạng thái của vũ khí (bậc 8 cũng có) và hiệu ứng bộ trên bảng món đồ, thẻ Đổi viên Cự Thú.
// U.doi (không lưu): { lay: loại muốn lấy, tu: các loại đem đổi }, số lượng dùng chung U.sl.
import { TT7, TEN_TT, BO7, DOI_CT } from '../data/nguyetthuc.js';
import { VAT_PHAM, KHU_TB } from '../data/trangbi.js';
import { chuTT, chuKNTT, CHU_BO, demBo, giaDoi, nguonDoi, toiDaDoi, tinhDoi } from '../logic/nguyetthuc.js';
import { loaiCua } from '../logic/trangbi.js';
import { so } from '../logic/dinhdang.js';
import { hinhNL } from './icon.js';

// h: người đang mặc, không có thì hiện đủ mọi hướng
export function khoiTT(it, h) {
  if (!loaiCua(it).phu.some(([d]) => d === 'trangThai')) return ''; const ds = chuKNTT(it.n, h);
  return `<div class="dongphu trang"><p class="chinh">Trạng thái ${TEN_TT[it.n]}, ${TT7.tg} giây</p><p>◆ ${chuTT(it.n)}</p>${ds.map(([ten, chu]) => `<p>◆ ${ten}: ${chu}</p>`).join('')}${ds.length ? '' : '<p class="phu">Có nghề 2, nghề 3 thì kỹ năng đó cũng mạnh lên.</p>'}</div>`;
}
export function khoiBo(it, h) {
  if (it.k !== BO7.k || !BO7.o.includes(it.o)) return ''; const n = h ? demBo(h) : 0;
  return `<div class="dongphu trang"><p class="chinh">Bộ ${KHU_TB[BO7.k].ten}${h ? ` · đang mặc ${n} / ${BO7.o.length} món` : ''}</p>${[3, 5].map(m => `<p class="${h && n < m ? 'chuadu' : ''}">◆ ${m} món: ${CHU_BO[m]}</p>`).join('')}</div>`;
}

const ten = k => VAT_PHAM[k].ten, co = (S, k) => S.kho[k + '.0'] || 0;
export const chuTon = (S, U) => { const t = tinhDoi(S, U.doi.lay, U.doi.tu, U.sl); return t ? Object.entries(t).map(([k, n]) => so(n) + ' ' + ten(k)).join(', ') : 'Không đủ viên'; };
export function theDoi(S, U) {
  const { lay, tu } = U.doi, max = toiDaDoi(S, lay, tu);
  return { ten: 'Đổi viên Cự Thú', html: `<h3>Muốn lấy</h3><div class="luoi">${[...DOI_CT.loai, 'nguyettinh'].map(k => `<button class="o" data-act="doilay:${k}" aria-pressed="${k === lay}">${hinhNL(k + '.0')}<b>${ten(k)}</b><small>${so(co(S, k))}</small></button>`).join('')}</div>
    <p class="phu">Cứ ${giaDoi(lay)} viên đổi được 1 viên.${lay === 'nguyettinh' ? ' Nguyệt Tinh không đổi ngược lại được.' : ''}</p>
    <h3>Đem đổi loại nào</h3>${nguonDoi(lay).map(k => `<div class="dong"><span>${hinhNL(k + '.0')} ${ten(k)}<small>Đang có ${so(co(S, k))}</small></span><button class="gat" role="switch" data-act="doitu:${k}" aria-checked="${tu.includes(k)}" aria-label="Đem đổi ${ten(k)}"><i></i></button></div>`).join('')}
    <label for="soluong">Số lượng nhận: <span id="slchu">1</span></label><input id="soluong" type="range" min="1" max="${Math.max(1, max)}" value="1" ${max > 1 ? '' : 'disabled'}>
    <div class="dong"><span>Sẽ dùng</span><b data-doivien></b></div>
    <div class="chan doi"><button class="nut chinh" data-act="doingay" ${max ? '' : 'disabled'}>${max ? 'Đổi' : 'Không đủ viên'}</button><button class="nut" data-act="ve">Đóng</button></div>` };
}
