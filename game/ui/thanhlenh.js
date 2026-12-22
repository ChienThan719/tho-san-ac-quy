// Thanh lệnh của Linh ở mép dưới màn hình. Chỉ dựng lại khi mở nhóm khác hoặc sau một lệnh; dòng trạng thái thì ghi chữ khi đổi.
import { nutCua } from '../logic/lenh.js';
import { trangThai } from '../logic/thosan.js';

const IC_NHOM = ['do', 'di', 'hoc', 'song', 'quan'];   // thứ tự trong art/linh-nhom.webp
const nut = b => `<button class="${b.nhom ? 'nhom' : ''}${b.lk ? ' cheo' : ''}${b.chon ? ' dang' : ''}${b.nguy ? ' nguy' : ''}${b.lui ? ' lui' : ''}" data-act="lenh:${b.v}" ${b.tat ? 'disabled' : ''} ${b.chon ? 'aria-pressed="true"' : ''}${b.lk ? ' aria-label="' + b.ten + ': chưa mở"' : ''}>${b.nhom ? `<span class="icn" aria-hidden="true" style="background-position:${IC_NHOM.indexOf(b.nhom) * 25}% 0"></span>` : b.lui ? '‹ ' : ''}${b.ten}</button>`;

// L = { id, nhom, linh, dap, hoi }
export const dauNut = (S, h, L) => nutCua(S, h, L.nhom, L.hoi).map(b => b.v + b.ten + (b.tat ? 1 : 0) + (b.chon ? 1 : 0)).join();
export const htmlNut = (S, h, L) => nutCua(S, h, L.nhom, L.hoi).map(nut).join('');
export const htmlLenh = (S, h, L) => `
  <div class="linh"><span class="anhlinh" aria-hidden="true"></span><p><b>Linh</b>${L.linh}</p></div>
  <div class="dap"><p><b>${h.ten}</b> <small data-tt>${trangThai(h)}</small></p><p class="noi">“${L.dap}”</p></div>
  <div class="nutlenh" role="group" aria-label="Lệnh">${htmlNut(S, h, L)}</div>
  <div class="chanlenh"><button class="nut" data-act="lenhthe">Thẻ</button><button class="nut" data-act="lenhdong">Đóng</button></div>`;
