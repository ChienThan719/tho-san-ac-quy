// Quầy Rương trong Shop trang bị (quayRuong) và thẻ hiện những món vừa mở ra (theBoc). Luật ở logic/ruong.js.
import { RUONG, LOI_RUONG, giaRuong } from '../data/ruong.js';
import { BAC_NT, BO_NT, LOI_BO } from '../data/ngoaitrang.js';
import { conChacNT } from '../logic/ngoaitrang.js';
import { hinhNT, tenMau, chuNT } from './bangngoaitrang.js';
import { THU, DS_THU, BAC_THU, tenThu } from '../data/thucung.js';
import { conFree, conChac } from '../logic/ruong.js';
import { tenQua } from '../logic/diemdanh.js';
import { so, phanTram } from '../logic/dinhdang.js';
import { icon, hinhNL, hinhDD } from './icon.js';
import { hinhThu, chuThu } from './bangthu.js';

export const hinhRuong = (k, mo) => `<span class="hruong" aria-hidden="true" style="background-position:${RUONG[k].o * 50}% ${mo ? 50 : 0}%"></span>`;
export const hinhQua = k => k === 'tinhThe' ? hinhDD(0) : hinhNL(k);
const linh = c => `<div class="linhnv"><span class="anhlinh" aria-hidden="true"></span><p><b>Linh</b>${c}</p></div>`, chon = (ds, i) => ds[i % ds.length];
const tiLe = (hinh, ten, p) => `<div><span>${hinh}</span><span>${ten}</span><b>${phanTram(p)}</b></div>`;
const nutMo = (S, k) => RUONG[k].n.map(n => `<button class="nut chinh" data-act="boc:${k}/${n}" ${S.da < giaRuong(k, n) ? 'disabled' : ''} aria-label="Mở ${n} ${RUONG[k].ten}, ${so(giaRuong(k, n))} đá quý">Mở ${n} · ${icon('da')} ${so(giaRuong(k, n))}</button>`).join('');
const chacThu = S => `Còn ${conChac(S)} rương nữa chắc chắn ra 1 thú Huyền thoại.`;
const chacNT = S => { const [t, v] = conChacNT(S); return `Còn ${t} rương nữa chắc chắn ra 1 món Sử thi trở lên, ${v} rương nữa chắc chắn ra 1 món Huyền thoại.`; };

export function quayRuong(S) {
  const f = conFree(S), T = RUONG.tiepte, Q = RUONG.thu, rieng = DS_THU.filter(l => THU[l].ruong);
  const the = (k, ta, bang, duoi) => `<section class="theruong"><div class="dauruong">${hinhRuong(k)}<div><h3>${RUONG[k].ten}</h3><small>${ta}</small></div></div>${duoi}<div class="tile">${bang}</div></section>`;
  return `<div class="dong vidq"><span>Đá quý đang có</span><b>${icon('da')} ${so(S.da)}</b></div>${f ? linh(chon(LOI_RUONG.free, S.nv.ngay)) : ''}<div class="quayruong">
    ${the('tiepte', f ? 'Hôm nay còn 1 rương miễn phí.' : 'Hôm nay đã mở rương miễn phí.', T.ra.map(([k, n, p]) => tiLe(hinhQua(k), `${so(n)} ${tenQua(k)}`, p)).join(''), `${f ? '<button class="nut chinh" data-act="boc:tiepte/1/free">Mở miễn phí</button>' : ''}<div class="doi">${nutMo(S, 'tiepte')}</div>`)}
    ${the('thu', 'Nhận thú ngay, không phải ấp. ' + chacThu(S), Q.tiLe.map((p, b) => tiLe('', `<b style="color:${BAC_THU[b][1]}">Thú ${BAC_THU[b][0]}</b>`, p)).join('') + `<p class="phu">Ra đều ${DS_THU.filter(l => !THU[l].mua).length} loài. Ba loài chỉ có trong rương:</p><div class="thurieng">${rieng.map(l => `<span>${hinhThu({ l, b: 2 })}<b>${THU[l].ten}</b><small>${THU[l].chu}</small></span>`).join('')}</div>`, `<div class="doi">${nutMo(S, 'thu')}</div>`)}
    ${the('ngoai', chacNT(S), RUONG.ngoai.tiLe.map((p, b) => tiLe('', `<b style="color:${BAC_NT[b][1]}">Ngoại trang ${BAC_NT[b][0]}</b>`, p)).join('') + '<p class="phu">Sử thi và Huyền thoại ưu tiên món bạn chưa có.</p>', `<div class="doi">${nutMo(S, 'ngoai')}</div>`)}</div>`;
}
// kq = { k, n, ds: các món vừa ra, i: số để chọn câu của Linh }
export function theBoc(S, kq) {
  const hiem = kq.ds.some(x => x.hiem), bo = kq.ds.filter(x => x.bo != null).map(x => BO_NT[x.bo]), mon = x => x.nt != null ? [hinhNT(x.nt), tenMau(x.nt), x.moi ? 'Món mới' : chuNT(x.nt)] : x.thu ? [hinhThu(x.thu), `<b style="color:${BAC_THU[x.thu.b][1]}">${tenThu(x.thu)}</b>`, chuThu(x.thu)] : [hinhQua(x.k), `<b>${tenQua(x.k)}</b>`, '+' + so(x.n)];
  return { ten: RUONG[kq.k].ten, html: `<button class="bocra${kq.ds.length > 1 ? ' nhieu' : ''}" data-act="hienhet" aria-label="Các món vừa mở ra, chạm để hiện hết">${hinhRuong(kq.k, true)}<span class="monra">${kq.ds.map((x, i) => { const [h, t, c] = mon(x); return `<span class="${x.hiem ? 'hiem' : ''}" style="--i:${i}">${h}${t}<small>${c}</small></span>`; }).join('')}</span></button>
    ${linh(bo.length ? chon(LOI_BO, kq.i) : chon(LOI_RUONG[hiem ? 'hiem' : 'thuong'], kq.i))}${bo.map(B => `<p class="dubo"><b>Đủ bộ ${B.ten}!</b> Cả thị trấn ${B.chu}.</p>`).join('')}${kq.k === 'thu' ? `<p class="phu">Thú nằm ở Kho, ngăn Thú cưng. ${chacThu(S)}</p>` : kq.k === 'ngoai' ? `<p class="phu">Đồ nằm ở Kho, ngăn Ngoại trang. ${chacNT(S)}</p>` : ''}
    <p class="phu">Còn ${icon('da')} ${so(S.da)}</p><div class="chan"><div class="doi">${nutMo(S, kq.k)}</div><button class="nut" data-act="ve">Đóng</button></div>` };
}
