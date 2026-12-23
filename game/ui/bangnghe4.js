// Nghề 4 ở Học viện: chọn 1 trong 2 hướng, cây kỹ năng 7 dòng, Lệnh Hoàn Nghề 4; và ô nghề 4 trên thẻ thợ săn.
// Nút đang xem là U.n4 = 'dòng/nút' (đánh số từ 0), '' là không xem nút nào.
import { NGHE4 } from '../data/thosan.js';
import { N4 } from '../data/kynang.js';
import { moTaKN, nutDong4, maNut4, tenHoc } from '../logic/kynang.js';
import { chanN4, giaN4, ngocCo, akDaDung4, chanHoan4, chanDoiNut } from '../logic/hocvien.js';
import { so } from '../logic/dinhdang.js';
import { icon, hinhKN, hinhKN2, hinhKN3, hinhKN4, hinhNL } from './icon.js';
import { hinhO } from './odo.js';
import { oMot, anKy, hoiCua, nut, hai } from './banghocvien.js';

// Dòng 1 và 7 dùng hình của kỹ năng nghề 4, dòng 2, 4, 6 dùng hình của kỹ năng được cường hóa, dòng chung dùng hình tự vẽ
const HINH = { 2: ['wpn', 'tim'], 4: ['sao', 'khien'] };
const hinhNut = (h, r, c) => HINH[r] ? `<span class="hkn o4" aria-hidden="true">${hinhO(HINH[r][c])}</span>` : r === 1 ? hinhKN(h.nghe, nutDong4(h, 1)[c][4]) : r === 3 ? hinhKN2(h.nghe, h.n2.i) : r === 5 ? hinhKN3(h.nghe, h.n3.i) : hinhKN4(h.nghe, h.n4.i);
export const oNghe4 = h => oMot(hinhKN4(h.nghe, h.n4.i), nutDong4(h, 0)[0], h.n4.cap[0], [1, 2, 3, 4, 5, 6].filter(r => h.n4.cap[r] && nutDong4(h, r)[h.n4.chon[r]]).map(r => { const k = nutDong4(h, r)[h.n4.chon[r]]; return `<p class="nut4phu"><b>${k[0]}</b> <small>cấp&nbsp;${h.n4.cap[r]}/${k[2]}</small><br><span class="phu">${moTaKN(k, h.n4.cap[r])}</span></p>`; }).join(''));

function chiTiet(S, h, r, c, dang) {
  const { cap, chon } = h.n4, k = nutDong4(h, r)[c], co = cap[r], dung = co && chon[r] === c, ma = maNut4(r, c); if (!k) return '';
  const chan = chanN4(S, h, ma), doi = co && !dung ? chanDoiNut(S, h, r, c) : '';
  const duoi = co && !dung ? dang === 'cdoi' ? `<p>Đổi dòng ${r + 1} sang ${k[0]}, giữ nguyên cấp ${co}. Dùng ${N4.doiNut} đá quý?</p>${hai('Để sau', `doinut4:${h.id}/${r}/${c}`, 'Đổi nút')}` : nut(`hoin2:${h.id}/cdoi`, `Đổi sang nút này · ${icon('da')} ${N4.doiNut}`, doi)
    : `${co < N4.cap ? `<p class="phu gia">${co ? `Lên cấp ${co + 1}` : 'Học'}: ${so(giaN4(h, ma))} Ấn Ký</p>` : ''}${nut(`hoc:${h.id}/${ma}`, co ? 'Nâng' : r === 3 || r === 5 ? 'Học' : 'Chọn nút này', chan)}`;
  return `<div class="ct4"><p><b>${k[0]}</b> <small>${k[1]} · ${dung || r === 0 ? `cấp&nbsp;${co}/${k[2]}` : co ? 'chưa chọn' : 'chưa học'}</small></p><p class="phu">${moTaKN(k, co || 1)}</p>${duoi}</div>`;
}
function cay(S, U, h, dang) {
  const [xr, xc] = (U.n4 ?? '0/0').split('/').map(Number), { cap, chon } = h.n4;
  return `<div class="cay4">${Array.from({ length: 7 }, (_, r) => {
    const nuts = nutDong4(h, r); if (!nuts.length) return `<div class="dong4 khoa"><small>Dòng ${r + 1}</small><p class="phu">Cần có nghề ${r === 3 ? 2 : 3}</p></div>`;
    const khoa = !cap[r] && r > 0 && cap[r - 1] < N4.moDong;
    return `<div class="dong4 ${khoa ? 'khoa' : ''}"><small>Dòng ${r + 1}${khoa ? `: cần dòng ${r} cấp ${N4.moDong}` : cap[r] || nuts.length < 2 ? '' : ': chọn 1'}</small><div class="nut4s${nuts.length > 2 ? ' ba' : ''}">${nuts.map((k, c) => { const co = cap[r] && chon[r] === c; return `<button data-act="nut4:${r}/${c}" class="${co ? 'co' : ''}" aria-expanded="${xr === r && xc === c && U.n4 !== ''}">${hinhNut(h, r, c)}<span><b>${k[0]}</b><small>${co ? `cấp ${cap[r]}/${N4.cap}` : cap[r] ? 'chưa chọn' : 'chưa học'}</small></span></button>`; }).join('')}</div></div>${xr === r && U.n4 !== '' ? chiTiet(S, h, xr, xc, dang) : ''}`;
  }).join('')}</div>`;
}
export function khoiNghe4(S, U, h, hoi) {
  const dang = hoiCua(h, hoi), ds = NGHE4[h.nghe];
  if (h.n4) {
    const ch = chanHoan4(S, h), dangHoc = h.hoc > 12 ? `<p>${h.ten} đang tới ${tenHoc(h, h.hoc)}.</p>` : '';
    return `<h3>Nghề 4: ${ds[h.n4.i].ten}</h3>${anKy(h)}${dangHoc}${cay(S, U, h, dang)}
      ${dang === 'choan' ? `<p>${h.ten} sẽ bỏ nghề ${ds[h.n4.i].ten} và cả cây kỹ năng, nhận lại đủ ${so(akDaDung4(h))} Ấn Ký. ${N4.ngoc} Ngọc Truyền Kỳ không trả lại. Dùng ${N4.doi} đá quý mua Lệnh Hoàn Nghề 4?</p>${hai('Giữ nghề này', 'hoannghe4:' + h.id, 'Đổi nghề')}` : nut(`hoin2:${h.id}/choan`, `Lệnh Hoàn Nghề 4 · ${icon('da')} ${N4.doi}`, ch && `Lệnh Hoàn Nghề 4: ${ch.toLowerCase()}`).replace('nut chinh', 'nut')}`;
  }
  if (!h.n2 || !h.n3) return `<h3>Nghề 4</h3><p class="phu">Cần có nghề ${h.n2 ? '3' : '2 và nghề 3'} trước.</p>`;
  const di = h.hoc === 11 || h.hoc === 12;
  return `<h3>Nghề 4</h3>${di ? `<p>${h.ten} đang tới ${tenHoc(h, h.hoc)}.</p>` : `<p class="phu">Chọn 1 trong 2 hướng, không phụ thuộc nghề 2 và nghề 3. Cần ${so(N4.mo)} Ấn Ký và ${N4.ngoc} Ngọc Truyền Kỳ. Nhận nghề là có luôn kỹ năng dòng 1.</p>`}${anKy(h)}<p>${hinhNL('ngoctk.0')} Kho có <b>${so(ngocCo(S))}</b> / ${N4.ngoc} Ngọc Truyền Kỳ</p>
    <div class="n2luoi hai4">${ds.map((d, i) => `<div>${hinhKN4(h.nghe, i)}<p><b>${d.ten}</b><br><small>${d.k[0]} · ${d.k[1]}</small></p><p class="phu">${moTaKN(d.k, 1)}</p>${di ? '' : dang === 'c' + i ? `<p>Nhận nghề này tốn ${so(N4.mo)} Ấn Ký và ${N4.ngoc} Ngọc Truyền Kỳ. Đổi hướng sau này không lấy lại được Ngọc.</p>${hai('Để sau', `hoc:${h.id}/${i + 11}`, 'Nhận nghề')}` : nut(`hoin2:${h.id}/c${i}`, 'Chọn', chanN4(S, h, i + 11))}</div>`).join('')}</div>`;
}
