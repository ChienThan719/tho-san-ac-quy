// Bảng Tiệm thuốc và phần nâng chỉ số của bốn công trình mới. Chỉ ghi số của cấp hiện tại.
import { THUOC, DS_THUOC, NANG_THUOC, MANG_THUOC } from '../data/thuoc.js';
import { NAU } from '../data/bep.js';
import { GIA_DICH_VU } from '../data/congtrinh.js';
import { bacThuoc, xetPha, hoiMau, xetNangThuoc } from '../logic/thuoc.js';
import { chiSo4CT } from '../logic/thitran.js';
import { xetCS } from '../logic/nangct.js';
import { so, soGon, phanTram } from '../logic/dinhdang.js';
import { icon } from './icon.js';
import { khoiPhucVu } from './bangthosan.js';

export const hinhThuoc = k => { const i = DS_THUOC.indexOf(k); return `<span class="hth" aria-hidden="true" style="background-position:${i % 3 * 50}% ${Math.floor(i / 3) * 50}%"></span>`; };
const x = n => '×' + String(n).replace('.', ','), gat = (act, bat, ten) => `<button class="gat" role="switch" data-act="${act}" aria-checked="${bat}" aria-label="${ten}"><i></i></button>`;
const TA = {
  mau: (S, b) => `Hồi ${so(hoiMau(S, b))} HP`, tocDo: (S, b) => `Tốc đánh, tốc chạy ${x(THUOC.tocDo.x[b])} trong ${THUOC.tocDo.tg} giây`,
  sucManh: (S, b) => `ATK +${phanTram(THUOC.sucManh.he[b])} trong ${THUOC.sucManh.tg} giây`, phongNgu: (S, b) => `DEF +${phanTram(THUOC.phongNgu.he[b])} trong ${THUOC.phongNgu.tg} giây`,
  mayMan: (S, b) => `Nguyên liệu nhặt được +100% trong ${THUOC.mayMan.tg[b]} giây`,
};
const KHI = { mau: `Uống khi HP dưới ${phanTram(MANG_THUOC.uongKhi)}`, tocDo: 'Uống khi đánh Thủ lĩnh, boss, bí cảnh, Ngục', sucManh: 'Uống khi đánh Thủ lĩnh, boss, bí cảnh, Ngục', phongNgu: 'Uống khi đánh Thủ lĩnh, boss, bí cảnh, Ngục', mayMan: 'Uống khi đi săn' };
const nut2 = (act, v, n, mua) => [1, 10].map(k => { const q = mua(k); return `<button class="nut" data-act="${act}:${v}${k}" aria-label="Nâng ${k} cấp ${n}" ${q.duoc && (k === 1 || q.n > 1) ? '' : 'disabled'}>+${k}<small>${icon('vang')} ${soGon(q.gia)}</small></button>`; }).join('');

export function bangThuoc(S, U) {
  const cao = bacThuoc(S), b = Math.min(U.bacT ?? cao, cao), q = S.thuoc, v = xetNangThuoc(S);
  const chon = cao ? `<div class="chon rong" role="group" aria-label="Bậc thuốc">${Array.from({ length: cao }, (_, i) => `<button data-act="bacth:${i + 1}" aria-pressed="${(b || cao) === i + 1}">Bậc ${i + 1}</button>`).join('')}</div>` : '', c = cao ? b || cao : 0;
  const nut = (k, me) => `<button class="nut" data-act="pha:${k}/${c}/${me}" aria-label="Pha ${NAU.phan * me} chai ${THUOC[k].ten}" ${xetPha(S, c, me).duoc ? '' : 'disabled'}>+${NAU.phan * me}</button>`;
  return `<h3>Thuốc đang bán: bậc ${c}</h3>${chon}${DS_THUOC.map(k => `<div class="monan">${hinhThuoc(k)}<div><b>${THUOC[k].ten}</b><small class="so">${TA[k](S, c)}</small><small>Chờ ${THUOC[k].cd} giây · ${icon('vang')} ${so(GIA_DICH_VU[c])}</small></div>
      <div class="ben">${c ? `<b>${so(q.co[k][c])}<small> chai</small></b><div>${nut(k, 1)}${nut(k, 10)}</div>` : '<small>Bán vô hạn</small>'}</div></div>`).join('')}
    ${c ? `<div class="dong"><span>Nguyên liệu thường bậc ${c}</span><b>${so(xetPha(S, c).co)}</b></div><div class="dong"><span>Tự pha<small>Loại đang cho mua mà còn dưới ${NAU.tuDuoi} chai thì tự pha, luôn chừa lại ${NAU.chuaLai} nguyên liệu mỗi bậc</small></span>${gat('tupha', q.tu, 'Tự pha')}</div><p class="phu">Cứ ${NAU.nl} nguyên liệu thường cùng bậc pha được ${NAU.phan} chai, xong ngay.</p>` : ''}
    <h3>Cho thợ săn mua</h3>${DS_THUOC.map(k => `<div class="dong"><span>${THUOC[k].ten}<small>${KHI[k]}</small></span>${gat('muath:' + k, q.bat[k], 'Cho mua ' + THUOC[k].ten)}</div>`).join('')}
    <p class="phu">Uống xong phải chờ mới uống lại được loại đó. Thợ săn tự ghé mua bằng vàng riêng khi ở thị trấn, mang tối đa ${MANG_THUOC.mang} chai mỗi loại, luôn chừa tiền cho ${MANG_THUOC.giuLuot} lượt dịch vụ.</p>
    <h3>Nâng cấp thuốc</h3><div class="nangcs"><div><b>Thuốc hồi máu</b><small>Cấp ${v.cap} / ${NANG_THUOC.max} · hồi thêm ${phanTram(v.cap * NANG_THUOC.moi)} ở mọi bậc</small></div>${v.n ? `<div class="nut2">${nut2('nangth', '', 'thuốc', k => xetNangThuoc(S, k))}</div>` : '<b>Tối đa</b>'}</div>${khoiPhucVu('shop')}`;
}
export function bangChiSo(S, id) {
  const ds = chiSo4CT(S, id); if (!ds.length) return '';
  return '<h3>Cộng cho mọi thợ săn</h3>' + ds.map((c, i) => { const v = xetCS(S, id, i); return !c.mo ? `<div class="dong khoa"><span>${c.ten}</span><b>${icon('khoa')} Cần Tòa thị chính cấp ${c.moO}</b></div>`
    : `<div class="nangcs"><div><b>${c.ten}</b><small>Cấp ${v.cap} / ${c.maxLv} · ${v.cap ? 'đang +' + phanTram(v.dang) : 'chưa nâng'}</small></div>${v.n ? `<div class="nut2">${nut2('nangcs', id + '/' + i + '/', c.ten, k => xetCS(S, id, i, k))}</div>` : '<b>Tối đa</b>'}</div>`; }).join('') + '<p class="phu">Trả bằng vàng thị trấn.</p>';
}
