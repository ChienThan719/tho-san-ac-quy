// Mục Bí Pháp trên thẻ thợ săn: 15 dòng, nút +1, +10, Tối đa, đặt lại.
import { BI_PHAP, BP } from '../data/biphap.js';
import { diemBP, capBP, choBP, muaDuoc, chanBP, daDungBP } from '../logic/biphap.js';
import { so, soLe } from '../logic/dinhdang.js';
import { hinhNL } from './icon.js';

const TEN_NUT = { 1: '+1', 10: '+10', 100: 'Tối đa' };
export function mucBiPhap(S, h, hoi) {
  const chan = chanBP(h), dung = daDungBP(h);
  const dong = k => {
    const [ten, chiSo, moi, dv] = BI_PHAP[k], cap = capBP(h, k), cho = choBP(h, k), v = Math.round(cap * moi * 100) / 100;
    const nut = n => { const m = muaDuoc(S, h, k, n); return `<button class="nut" data-act="bp:${h.id}/${k}/${n}" aria-label="${ten} ${TEN_NUT[n]}" ${chan || !m.n ? 'disabled' : ''}>${TEN_NUT[n]}<small>${m.n ? so(m.gia) + ' điểm' : '–'}</small></button>`; };
    return `<div class="bphap"><p><b>${ten}</b> <small>cấp ${cap}/${BP.cap}</small><br><small>${chiSo} ${moi < 0 ? '−' : '+'}${soLe(Math.abs(v))}${dv}${cho ? ` · đang tới học ${cho} cấp` : ''}</small></p>${cap + cho >= BP.cap ? '' : `<div>${BP.mua.map(nut).join('')}</div>`}</div>`;
  };
  return `<p class="bpdiem">${hinhNL('biphap.0')} Thị trấn có <b>${so(diemBP(S))}</b> điểm</p><p class="phu">${chan ? chan + ', chưa học thêm được.' : `Điểm dùng chung cho mọi thợ săn. Bấm xong, ${h.ten} tự tới Học viện nhận.`}</p>${Object.keys(BI_PHAP).map(dong).join('')}
    ${!dung ? '' : hoi === 'bp' ? `<p>Bỏ hết Bí Pháp của ${h.ten} và lấy lại đủ ${so(dung)} điểm?</p><div class="doi"><button class="nut" data-act="datlaibp:${h.id}/khong">Giữ nguyên</button><button class="nut chinh" data-act="datlaibp:${h.id}/co">Đặt lại</button></div>` : `<button class="nut" data-act="datlaibp:${h.id}/hoi">Đặt lại, nhận ${so(dung)} điểm</button>`}`;
}
