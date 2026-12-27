// Đợt 20: đi tới nơi rồi mới tương tác. Không đụng giao diện.
// h.r.hen (không lưu): 'mua' tới Shop trang bị, 'hoc' và 'bp' tới Học viện. Đi tới nơi thì h.r.st = 'hen', đứng chờ người chơi h.r.t giây; h.r.giu > 0 là đang mở thẻ của người đó nên giờ chờ đứng lại; h.r.xong là đã mua hoặc học, thẻ đóng thì đi.
import { HEN } from '../data/thosan.js';
import { CONG_TRINH } from '../data/congtrinh.js';
import { boViec, di, noi, chiSo, trongTran } from './thosan.js';
import { cua } from './duong.js';
import { theoVT } from './vaythanh.js';
import { datMua, nhanMon, tenMon } from './trangbi.js';
import { datHoc } from './hocvien.js';
import { datBP } from './biphap.js';

const o = k => HEN.o[k], tai = (h, k) => !!h.r?.hen && o(h.r.hen) === o(k);
// Đang có mặt để làm việc k: đứng chờ, hoặc đang ngồi học
export const taiCho = (h, k) => tai(h, k) && (h.r.st === 'hen' || h.r.st === 'trong');
export const dangToi = (h, k) => tai(h, k) && h.r.st === 'di';
export const noiHen = k => CONG_TRINH[o(k)].ten;
export const dsHen = S => trongTran(S).filter(h => h.r?.st === 'hen' && !h.r.xong);   // những người có biểu tượng trên đầu
// Gọi tới nơi. Trả về lý do nếu không gọi được, rỗng là được.
export function goiToi(S, h, k, R = Math.random) {
  if (!o(k) || h.o !== 'tran' || !h.r) return `${h.ten} không ở trong thị trấn`; if (h.chet) return `${h.ten} đang chờ hồi sinh`; if (theoVT(S, h)) return `${h.ten} phải giữ cổng tới sáng`;
  if (taiCho(h, k) || dangToi(h, k)) { h.r.hen = k; return ''; }
  boViec(S, h, R); const p = cua(o(k)), cho = trongTran(S).filter(x => x !== h && tai(x, k)).map(x => x.r.cho_), i = [0, 1, -1, 2, -2, 3, -3, 4, -4].find(i => !cho.includes(i)) ?? 0;   // mỗi người một chỗ đứng trước cửa
  Object.assign(h.r, { hen: k, xong: false, giu: 0, cho_: i, boBoss: !!S.r?.boss }); if (k !== 'mua') noi(h, 'hocDi', R); di(h, o(k), { x: p.x + i * 46, y: p.y + Math.abs(i) * 6 }); return '';
}
const xong = h => { h.r.xong = true; h.r.t = HEN.xong; };
export function muaTaiCho(S, h, it, R = Math.random) { if (!taiCho(h, 'mua') || !datMua(S, h, it)) return false; nhanMon(S, h, chiSo); noi(h, 'doMoi', R); xong(h); return `${h.ten} đã mặc ${tenMon(it)}`; }
export function hocTaiCho(S, h, i) { if (!taiCho(h, 'hoc') || !datHoc(S, h, i)) return false; xong(h); return true; }
export function bpTaiCho(S, h, k, n) { const m = taiCho(h, 'bp') ? datBP(S, h, k, n) : 0; if (m) xong(h); return m; }
