// Bảng Bí cảnh: trạng thái tuần này, máu boss, rương, đội đang đánh, xếp hạng. Số chạy liên tục có data-bc, ghi bởi capNhatBC để bảng không phải dựng lại.
import { BI_CANH as B, TRANG_THAI } from '../data/bicanh.js';
import { trangThaiTuan, thanhVien, hangTuan, dangTrongBC } from '../logic/bicanh.js';
import { trongTran, trangThai } from '../logic/thosan.js';
import { duCap } from '../logic/boss.js';
import { tenVP } from '../data/trangbi.js';
import { so, soGon } from '../logic/dinhdang.js';
import { hinhNL } from './icon.js';

const dong = (a, b) => `<div class="dong"><span>${a}</span><b>${b}</b></div>`, phut = t => `${Math.floor(Math.ceil(t) / 60)}:${String(Math.ceil(t) % 60).padStart(2, '0')}`;
export const phanMau = W => { const p = W.hp / W.mhp * 100; return (p > 0 && p < .1 ? '<0,1' : (Math.ceil(p * 10) / 10).toString().replace('.', ',')) + '%'; };
// Một câu về lượt đang diễn ra
export function chuLuot(S) {
  const L = S.r?.bi?.luot, W = S.bc; if (W.hp <= 0) return 'Đã bị hạ gục, thứ Hai sẽ quay lại'; if (!L) return W.tat ? 'Đang tắt tự vào đánh' : 'Chưa có đội trong bí cảnh';
  const n = dangTrongBC(S).length; return L.m ? `Đội đang đánh, còn ${phut(L.t)} · ${n}/${L.ids.length} người` : `Chờ đội vào · ${n}/${L.ids.length} người đã tới`;
}
export function bangBiCanh(S) {
  const W = S.bc; if (!W) return { ten: 'Bí cảnh', html: '<p>Bí cảnh mở khi thị trấn tới thế giới 6.</p>' };
  const T = trangThaiTuan(W.tuan), sau = trangThaiTuan(W.tuan + 1), Q = B.qua, doi = thanhVien(S), top = hangTuan(S), du = trongTran(S).filter(h => duCap(S, h)).length, nghi = trongTran(S).filter(h => W.nghi[h.id] > 0).length;
  return { ten: 'Bí cảnh', html: `<h3 style="color:${T.mauSac}">Boss tuần: ${B.ten} · ${T.ten}</h3><p>${T.ta}</p>
    <div class="maubc" style="--m:${T.mauSac}"><i data-bc="thanh"></i></div>${dong('Máu còn lại', `<span data-bc="mau"></span>`)}
    <div class="ruongbc" aria-label="Đã nhận ${W.ruong} trên ${B.ruong} rương">${Array.from({ length: B.ruong }, (_, i) => `<span class="${i < W.ruong ? 'co' : ''}">${i < W.ruong ? '✓' : (i + 1) * 100 / B.ruong + '%'}</span>`).join('')}</div>
    <p class="phu">Boss mất thêm mỗi ${100 / B.ruong}% máu thì được 1 rương. Máu giữ nguyên tới thứ Hai.</p>
    <h3>Trong mỗi rương</h3>${dong(`${hinhNL(T.nl + '.0')} ${tenVP(T.nl + '.0')}`, Q.nl.join('–'))}${dong('Đá quý', Q.da.join('–'))}${dong(`${hinhNL('tthe.0')} Tinh thể cường hóa`, Q.tthe)}${dong(`${hinhNL('nangcap.0')} Đá Nâng Cấp`, Q.nangcap)}${dong('Hạ gục', `+${B.haRuong} rương, +${B.haDa} đá quý`)}
    <h3>Đội</h3><p data-bc="luot"></p>${doi.map(h => dong(h.ten, h.chet ? 'Đã gục' : trangThai(h))).join('')}${dong('Đủ sức tham chiến', `${du} người${nghi ? `, ${nghi} đang nghỉ` : ''}`)}
    <div class="dong"><span>Tự lập đội vào đánh<small>Đội ${B.doi} người, mỗi lượt ${B.danh / 60} phút, xong nghỉ ${B.nghi / 60} phút.</small></span><button class="gat" role="switch" data-act="tatbc" aria-checked="${!W.tat}" aria-label="Tự lập đội vào đánh"><i></i></button></div>
    <h3>Gây sát thương nhiều nhất tuần</h3>${top.length ? top.map(([t], i) => dong(`${i + 1}. ${t}`, `<span data-bc="top${i}"></span>`)).join('') : '<p class="phu">Chưa có ai.</p>'}
    <p class="phu">Tuần sau: ${sau.ten}, rơi ${tenVP(sau.nl + '.0')}.</p>` };
}
export function capNhatBC(S, goc) {
  if (!S.bc) return; const chu = (k, t) => { const e = goc.querySelector(`[data-bc="${k}"]`); if (e && e.textContent !== t) e.textContent = t; };
  chu('mau', `${soGon(Math.ceil(S.bc.hp))} / ${soGon(S.bc.mhp)} (${phanMau(S.bc)})`); chu('luot', chuLuot(S)); hangTuan(S).forEach(([, v], i) => chu('top' + i, soGon(Math.round(v)))); const e = goc.querySelector('[data-bc="thanh"]'); if (e) e.style.width = S.bc.hp / S.bc.mhp * 100 + '%';
}
