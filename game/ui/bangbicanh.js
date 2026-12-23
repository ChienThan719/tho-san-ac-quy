// Bảng của hai bí cảnh (k: 'bi' boss tuần, 'dt' boss thế giới): trạng thái tuần này, máu boss, rương, đội đang đánh, xếp hạng. Số chạy liên tục có data-bc, ghi bởi capNhatBC để bảng không phải dựng lại.
import { trangThaiTuan, trangThaiBC, thanhVien, hangTuan, dangTrongBC, BANG_BC, boBC } from '../logic/bicanh.js';
import { trongTran, trangThai } from '../logic/thosan.js';
import { duCap } from '../logic/boss.js';
import { tenVP } from '../data/trangbi.js';
import { so, soGon } from '../logic/dinhdang.js';
import { hinhNL } from './icon.js';
import { N4 } from '../data/kynang.js';

const dong = (a, b) => `<div class="dong"><span>${a}</span><b>${b}</b></div>`, phut = t => `${Math.floor(Math.ceil(t) / 60)}:${String(Math.ceil(t) % 60).padStart(2, '0')}`;
export const phanMau = W => { const p = W.hp / W.mhp * 100; return (p > 0 && p < .1 ? '<0,1' : (Math.ceil(p * 10) / 10).toString().replace('.', ',')) + '%'; };
// Một câu về lượt đang diễn ra
const gio = t => t >= 3600 ? `${Math.floor(t / 3600)} giờ ${Math.floor(t % 3600 / 60)} phút` : `${Math.max(1, Math.ceil(t / 60))} phút`;
export function chuLuot(S, k = 'bi') {
  const L = S.r?.[k]?.luot, W = boBC(S, k); if (W.hp <= 0) return k === 'dt' ? `Đã đổ, ${gio(W.cho)} nữa mọc lại` : 'Đã bị hạ gục, thứ Hai sẽ quay lại'; if (!L) return W.tat ? 'Đang tắt tự vào đánh' : 'Chưa có đội trong bí cảnh';
  const n = dangTrongBC(S, k).length; return L.m ? `Đội đang đánh, còn ${phut(L.t)} · ${n}/${L.ids.length} người` : `Chờ đội vào · ${n}/${L.ids.length} người đã tới`;
}
export function bangBiCanh(S, k = 'bi') {
  const W = boBC(S, k), B = BANG_BC[k], dt = k === 'dt', ten = dt ? 'Bí cảnh Diệt Thế' : 'Bí cảnh'; if (!W) return { ten, html: `<p>${ten} mở khi thị trấn tới thế giới ${dt ? 10 : 6}.</p>` };
  const T = trangThaiBC(S, k), sau = dt ? null : trangThaiTuan(W.tuan + 1), Q = B.qua, doi = thanhVien(S, k), top = hangTuan(S, k), du = trongTran(S).filter(h => duCap(S, h)).length, nghi = trongTran(S).filter(h => W.nghi[h.id] > 0).length;
  return { ten, html: `<h3 style="color:${T.mauSac}">${dt ? `Boss thế giới: ${B.ten}` : `Boss tuần: ${B.ten} · ${T.ten}`}</h3><p>${T.ta}</p>
    <div class="maubc" style="--m:${T.mauSac}"><i data-bc="thanh"></i></div>${dong('Máu còn lại', `<span data-bc="mau"></span>`)}
    <div class="ruongbc" aria-label="Đã nhận ${W.ruong} trên ${B.ruong} rương">${Array.from({ length: B.ruong }, (_, i) => `<span class="${i < W.ruong ? 'co' : ''}">${i < W.ruong ? '✓' : (i + 1) * 100 / B.ruong + '%'}</span>`).join('')}</div>
    <p class="phu">Boss mất thêm mỗi ${100 / B.ruong}% máu thì được 1 rương. ${dt ? 'Máu không hồi lại, đánh dần tới khi hạ được. Hạ xong 24 giờ sau nó mọc lại.' : 'Máu giữ nguyên tới thứ Hai.'}</p>
    <h3>Trong mỗi rương</h3>${dong(`${hinhNL(T.nl + '.0')} ${tenVP(T.nl + '.0')}`, Q.tiLe ? `${Q.tiLe * 100}% ra ${Q.nl[0]}` : Q.nl.join('–'))}${dong('Đá quý', Q.da.join('–'))}${dong(`${hinhNL('tthe.0')} Tinh thể cường hóa`, Q.tthe)}${dong(`${hinhNL('nangcap.0')} Đá Nâng Cấp`, Q.nangcap)}${dong('Hạ gục', `${B.haNL ? `+${B.haNL} ${tenVP(T.nl + '.0')}` : `+${B.haRuong} rương`}, +${B.haDa} đá quý`)}${dong(`${hinhNL('ngoctk.0')} ${tenVP('ngoctk.0')} khi hạ gục`, N4.roi[k])}
    <h3>Đội</h3><p data-bc="luot"></p>${doi.map(h => dong(h.ten, h.chet ? 'Đã gục' : trangThai(h))).join('')}${dong('Đủ sức tham chiến', `${du} người${nghi ? `, ${nghi} đang nghỉ` : ''}`)}
    <div class="dong"><span>Tự lập đội vào đánh<small>Đội ${B.doi} người, mỗi lượt ${B.danh / 60} phút, xong nghỉ ${B.nghi / 60} phút.</small></span><button class="gat" role="switch" data-act="tatbc:${k}" aria-checked="${!W.tat}" aria-label="Tự lập đội vào đánh"><i></i></button></div>
    <h3>Gây sát thương nhiều nhất ${dt ? 'lên cây này' : 'tuần'}</h3>${top.length ? top.map(([t], i) => dong(`${i + 1}. ${t}`, `<span data-bc="top${i}"></span>`)).join('') : '<p class="phu">Chưa có ai.</p>'}
    <p class="phu">${sau ? `Tuần sau: ${sau.ten}, rơi ${tenVP(sau.nl + '.0')}.` : `Đã hạ ${W.ha} lần.`}</p>` };
}
export function capNhatBC(S, goc) {
  const k = goc.querySelector('[data-act="tatbc:dt"]') ? 'dt' : 'bi', W = boBC(S, k); if (!W) return; const chu = (k, t) => { const e = goc.querySelector(`[data-bc="${k}"]`); if (e && e.textContent !== t) e.textContent = t; };
  chu('mau', `${soGon(Math.ceil(W.hp))} / ${soGon(W.mhp)} (${phanMau(W)})`); chu('luot', chuLuot(S, k)); hangTuan(S, k).forEach(([, v], i) => chu('top' + i, soGon(Math.round(v)))); const e = goc.querySelector('[data-bc="thanh"]'); if (e) e.style.width = W.hp / W.mhp * 100 + '%';
}
