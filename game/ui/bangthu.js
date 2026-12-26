// Thú cưng: ngăn trong Kho và mục trên thẻ thợ săn. Chỉ ghi số của bậc đang có.
import { THU, DS_THU, BAC_THU, TRUNG, tenThu } from '../data/thucung.js';
import { ghepDuoc } from '../logic/thucung.js';
import { so, phanTram } from '../logic/dinhdang.js';
import { hinhNL } from './icon.js';

export const hinhThu = t => `<span class="hthu" aria-hidden="true" style="--q:${BAC_THU[t.b][1]};background-position:0 ${DS_THU.indexOf(t.l) / (DS_THU.length - 1) * 100}%"></span>`;
export const chuThu = t => `+${phanTram(THU[t.l].so[t.b])} ${THU[t.l].chu}`;
const trung = b => `<span class="hth" aria-hidden="true" style="background-position:${b * 50}% 100%"></span>`;
const ten = t => `<b style="color:${BAC_THU[t.b][1]}">${tenThu(t)}</b>`;
const ranh = S => DS_THU.flatMap(l => [2, 1, 0].filter(b => S.thu.co[l][b] > 0).map(b => ({ l, b, n: S.thu.co[l][b] })));
const NOI = `Trứng rơi ở Ngục Sâu, mỗi tầng vượt qua có ${phanTram(TRUNG.roi)} cơ hội.`;

export function khoThu(S) {
  const cho = S.kho['trung.0'] || 0, ap = S.thu.ap, phut = Math.ceil(ap / 60), di = S.thoSan.filter(h => h.thu), ds = ranh(S);
  return `<h3>Trứng</h3>${ap > 0 ? `<div class="monan">${trung(0)}<div><b>Đang ấp</b><small>Còn ${phut} phút${cho ? `, chờ ấp ${so(cho)} quả` : ''}</small><div class="ap" role="img" aria-label="Đã ấp ${Math.round((1 - ap / TRUNG.ap) * 100)}%"><i style="width:${Math.round((1 - phut * 60 / TRUNG.ap) * 100)}%"></i></div></div></div>` : `<p>Chưa có quả nào. ${NOI}</p>`}
    <p class="phu">Có trứng thì tự ấp, mỗi lúc 1 quả, ${TRUNG.ap / 60} phút một quả, tắt game vẫn tính giờ.${ap > 0 ? ' ' + NOI : ''}</p>
    <div class="nora">${BAC_THU.map(([t], b) => `<span>${trung(b)}<b>${phanTram(TRUNG.tiLe[b])}</b><small>${t}</small></span>`).join('')}</div>
    <h3>Thú đang rảnh</h3>${ds.map(t => `<div class="monan">${hinhThu(t)}<div>${ten(t)}<small class="so">${chuThu(t)}</small><small>Đang có ${so(t.n)} con</small></div>${t.b < 2 ? `<div class="ben"><button class="nut" data-act="thughep:${t.l}/${t.b}" aria-label="Ghép ${TRUNG.ghep} ${tenThu(t)} thành ${tenThu({ l: t.l, b: t.b + 1 })}" ${ghepDuoc(S, t.l, t.b) ? '' : 'disabled'}>Ghép ${TRUNG.ghep} con</button></div>` : ''}</div>`).join('') || '<p class="phu">Chưa có con nào rảnh.</p>'}
    <p class="phu">Ghép ${TRUNG.ghep} con cùng loài, cùng bậc thành 1 con bậc trên. Giao thú cho ai thì mở thẻ người đó, mục Thú cưng.</p>
    ${di.length ? `<h3>Đang đi cùng thợ săn</h3>${di.map(h => `<div class="monan">${hinhThu(h.thu)}<div>${ten(h.thu)}<small class="so">${chuThu(h.thu)}</small><small>Đi cùng ${h.ten}</small></div><div class="ben"><button class="nut" data-act="xemthu:${h.id}" aria-label="Mở thẻ ${h.ten}">Mở thẻ</button></div></div>`).join('')}` : ''}`;
}
export function mucThu(S, h) {
  const t = h.thu, ds = ranh(S);
  return `${t ? `<div class="monan">${hinhThu(t)}<div>${ten(t)}<small class="so">${chuThu(t)}</small></div><div class="ben"><button class="nut" data-act="thucat:${h.id}">Cất về Kho</button></div></div>` : `<p>${h.ten} chưa có thú cưng.</p>`}
    ${ds.length ? `<h4>${t ? 'Đổi con khác' : 'Chọn một con'}</h4>${ds.map(x => `<div class="monan">${hinhThu(x)}<div>${ten(x)}<small class="so">${chuThu(x)}</small><small>Đang rảnh ${so(x.n)} con</small></div><div class="ben"><button class="nut" data-act="thugiao:${h.id}/${x.l}/${x.b}" aria-label="Giao ${tenThu(x)} cho ${h.ten}">Dắt theo</button></div></div>`).join('')}` : `<p class="phu">Không còn con nào rảnh. ${NOI}</p>`}
    <button class="nut" data-act="khothu">Xem trứng và ghép thú ở Kho</button>`;
}
