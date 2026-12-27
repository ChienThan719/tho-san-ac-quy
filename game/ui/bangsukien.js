// Bảng Sự kiện theo mùa (mở từ nút ở thanh trên hoặc cây ở quảng trường), và phần Mũ trên thẻ thợ săn.
import { LE, MUA, DS_MUA, QUAY, LOI_MUA, BAC_THU_MUA } from '../data/mua.js';
import { VAT_PHAM, tenVP } from '../data/trangbi.js';
import { tenThu } from '../data/thucung.js';
import { kMua, vpMua, coVPMua, conMua, conMuaDuoc, ngayTet, coLiXi } from '../logic/mua.js';
import { so } from '../logic/dinhdang.js';
import { hinhNL, icon } from './icon.js';
import { hinhThu, chuThu } from './bangthu.js';
import { LOAI_TUAN } from '../data/tuan.js';
import { kTuan } from '../logic/tuan.js';
import { bangTuan } from './bangtuan.js';

// art/icon-mua.webp 3 × 3: hàng 0 vật phẩm, 1 hộp quà, 2 mũ; cột theo mùa
export const hinhMua = (k, hang) => `<span class="hmua" aria-hidden="true" style="background-position:${DS_MUA.indexOf(k) * 50}% ${hang * 50}%"></span>`;
const vpNho = k => `<span class="vpmua">${hinhMua(k, 0)}</span>`, linh = loi => `<div class="linhnv"><span class="anhlinh" aria-hidden="true"></span><p><b>Linh</b>${loi}</p></div>`;
export const dauSuKien = S => JSON.stringify([S.mua, coVPMua(S), kTuan(S)]);

// Trùng mùa lễ và cuối tuần thì bảng có hai ngăn, tam.nganSK là ngăn đang xem
export function bangSuKien(S, tam = {}) {
  const km = kMua(S), kt = kTuan(S), n = !km ? 'tuan' : kt && tam.nganSK === 'tuan' ? 'tuan' : 'mua', b = n === 'tuan' ? bangTuan(S, linh) : bangMua(S, tam), nut = (k, ten) => `<button data-act="ngansk:${k}" aria-pressed="${n === k}"${k === 'mua' && !S.mua.hop ? ` class="cocham" aria-label="${ten}, có hộp quà chưa mở"` : ''}>${ten}</button>`;
  return km && kt ? { ...b, html: `<div class="chon rong" role="group" aria-label="Phần đang xem">${nut('mua', 'Mùa ' + MUA[km].ten)}${nut('tuan', LOAI_TUAN[kt].ten)}</div>${b.html}` } : b;
}
function bangMua(S, { hop } = {}) {
  const k = kMua(S), M = MUA[k], T = S.mua, co = coVPMua(S), con = conMua(S), ten = tenVP(vpMua(k)), L = LOI_MUA[k], ds = !T.hop ? L.hop : con <= LE.nhac ? L.het : L.dau, thu = { l: M.thu, b: BAC_THU_MUA };
  const mon = (q, i) => {
    const m = conMuaDuoc(S, q), v = VAT_PHAM[q.id.split('.')[0]], [hinh, tenM, ta, dang] = q.id === 'mu' ? [hinhMua(k, 2), M.mu, 'Đội cho thợ săn nào cũng được. Chỉ để đẹp, không cộng chỉ số.', T.mu[k]] : q.id === 'thu' ? [hinhThu(thu), tenThu(thu), `${chuThu(thu)} cho người dắt theo. Ba con ghép thành một con Huyền thoại.`, S.thu.co[M.thu][BAC_THU_MUA]] : [hinhNL(q.id), (q.sl > 1 ? q.sl + ' ' : '') + tenVP(q.id), v.ta, S.kho[q.id] || 0];
    return `<div class="hang"><span class="ohang">${hinh}</span><div><b>${tenM}</b><small>${ta}</small></div><div class="hangnut"><small>Đang có ${so(dang)}${q.max ? `<br>${m ? `Còn mua được ${m} lần` : 'Đã mua hết trong mùa này'}` : ''}</small>${m > 0 ? `<button class="nut chinh" data-act="muask:${i}" ${co < q.gia ? 'disabled' : ''} aria-label="Đổi ${q.gia} ${ten} lấy ${tenM}">${vpNho(k)} ${q.gia}</button>` : ''}</div></div>`;
  };
  return { ten: 'Mùa ' + M.ten, html: `${linh(ds[T.ngay % ds.length])}
    <div class="dong vidq"><span>${ten} đang có</span><b>${vpNho(k)} ${so(co)}</b></div>
    <div class="ruongnv ${T.hop ? '' : 'san'}">${hinhMua(k, 1)}<div><b>Hộp quà hôm nay</b><p class="quanv"><span>${vpNho(k)} ${LE.hop} ${ten}</span>${coLiXi(S) ? `<span>${icon('da')} ${LE.lixi.da} đá quý lì xì</span>` : ''}${T.dau ? '' : `<span class="vpmua2">${hinhMua(k, 2)} 1 ${M.mu}</span>`}</p></div>${T.hop ? `<b class="hop">${hop?.mu ? 'Đã mở, có cả ' + M.mu : 'Đã mở hôm nay'}</b>` : '<button class="nut chinh" data-act="mohop">Mở hộp quà</button>'}</div>${k === 'tet' && ngayTet(S) < LE.lixi.den ? `<p class="phu">Từ mùng 1 tới mùng ${LE.lixi.den}, hộp quà có thêm ${LE.lixi.da} đá quý lì xì đầu năm.</p>` : ''}
    <div class="tiennv" role="img" aria-label="Hôm nay đã nhặt ${T.quai} trên ${LE.ngay} ${ten} từ quái"><i style="width:${T.quai / LE.ngay * 100}%"></i><b>Hôm nay nhặt từ quái: ${T.quai} / ${LE.ngay}</b></div>
    <p class="phu">${M.quai} thỉnh thoảng chạy lạc vào ba khu săn, hạ được một con thì nhặt được 1 ${ten}.</p>
    <h3>Quầy quà</h3><div class="quay">${QUAY.map(mon).join('')}</div>
    <p class="phu">${con > 1 ? `Mùa ${M.ten} còn ${con} ngày` : `Hôm nay là ngày cuối của mùa ${M.ten}`}. Hết mùa thì cứ ${LE.doi} ${ten} còn thừa tự đổi thành 1 Đá Nâng Cấp. Mũ, thú cưng và danh hiệu giữ mãi.</p>` };
}

// Mục Mũ trên thẻ thợ săn, nằm dưới phần thú cưng
export function mucMu(S, h) {
  const ds = DS_MUA.filter(k => S.mua.mu[k] > 0); if (!h.mu && !ds.length && !kMua(S)) return '';
  const o = (k, phu, nut) => `<div class="monan">${hinhMua(k, 2)}<div><b>${MUA[k].mu}</b><br><small>${phu}</small></div><div class="ben">${nut}</div></div>`;
  return `<h3>Mũ</h3>${h.mu ? o(h.mu, 'Đang đội', `<button class="nut" data-act="mucat:${h.id}">Tháo mũ</button>`) : ''}${ds.filter(k => k !== h.mu).map(k => o(k, `Đang rảnh ${so(S.mua.mu[k])} cái`, `<button class="nut" data-act="mudoi:${h.id}/${k}" aria-label="Đội ${MUA[k].mu} cho ${h.ten}">Đội</button>`)).join('')}<p class="phu">Mũ chỉ để đẹp, che mũ giáp chứ không làm mất chỉ số.${!ds.length && !h.mu ? ' Có ở Quầy quà của mùa lễ.' : ''}</p>`;
}
