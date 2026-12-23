// Tung chiêu khi đánh quái và boss. Không đụng giao diện.
// h.r.cd: giây hồi còn lại của kỹ năng 1, 2. h.r.hl: giây hiệu lực còn lại. h.r.nghiC: nghỉ giữa hai chiêu. Đều không lưu.
import { HOC, PHONG_THU, MAU_CHIEU } from '../data/kynang.js';
import { KY_NANG } from '../data/thosan.js';
import { HIEU_LUC } from '../data/trangbi.js';
import { kn } from './kynang.js';
import { noi } from './thosan.js';
import { bay, taiKhu, quanh, matMau, nhanMT, defCon, satThuong, chieu, haGuc } from './san.js';

const chung = c => (1 + (c.db.stThem || 0)) * (1 + (c.db.than || 0)) * (1 + (c.db.congLy || 0)) * (1 + c.skd);   // như đòn thường, thêm sát thương kỹ năng
const motDon = (h, m, c, he, R) => { const cm = R() * 100 < c.crit; return satThuong(c.atk * he, defCon(m, c)) * (cm ? 1 + c.cdmg / 100 : m.giam || 1) * nhanMT(h, m, c) * chung(c); };
// Mỗi số trong he là một đòn theo ATK, chí mạng riêng; hiện một số tổng.
const gay = (S, h, m, c, he, mau, R) => matMau(S, h, m, c, he.reduce((a, x) => a + motDon(h, m, c, x, R), 0), '', mau, true);
const DANH = {
  // hết máu con này thì các phát còn lại bắn con gần đó
  arc(S, h, m, c, x, mau, R) {
    const g = new Map(), gan = quanh(S, m.khu, m); let q = m;
    for (let i = 0; i < x.soPhat && q; i++) { g.set(q, (g.get(q) || 0) + motDon(h, q, c, x.atkMoiPhat, R)); if (g.get(q) >= q.hp) q = gan.find(o => (g.get(o) || 0) < o.hp); }
    for (const [o, d] of g) matMau(S, h, o, c, d, '', mau, true); return [...g.keys()];
  },
  mag(S, h, m, c, x, mau, R) { const he = Array(x.soLan + (c.db.loiLuot || 0)).fill(x.atkMoiLan * (1 + (c.db.loiST || 0))), ds = quanh(S, m.khu, m); for (const q of ds) gay(S, h, q, c, he, mau, R); return ds; },
  kni(S, h, m, c, x, mau, R) { const he = c.db.anhSang ? [x.atk, x.atk * HIEU_LUC.anhSang] : [x.atk], ds = quanh(S, m.khu, m); for (const q of ds) gay(S, h, q, c, he, mau, R); return ds; },
  ass(S, h, m, c, x, mau) { const ds = quanh(S, m.khu, m); for (const q of ds) chieu(S, h, q, c, x.dps * (1 + c.skd), mau); return ds; },
};
// Dùng chiêu đã hồi xong: phòng thủ khi HP thấp, còn lại khi đã tới tầm đánh. Trả về true nếu vừa tung chiêu.
export function tungChieu(S, h, m, c, toiTam, R) {
  const r = h.r, mau = MAU_CHIEU[h.nghe]; if (r.nghiC > 0) return false; r.cd ||= [0, 0]; r.hl ||= [0, 0];
  for (const i of [1, 0]) {
    const thu = i === 1 && PHONG_THU.includes(h.nghe); if (r.cd[i] > 0 || (thu ? h.hp >= c.hp * HOC.thu : !toiTam)) continue;
    const x = kn(h, i); r.cd[i] = x.cd + (x.tg || 0); r.hl[i] = x.tg || 0; r.nghiC = HOC.giua; bay(S, m.khu, r, 108, KY_NANG[h.nghe][i][0], mau, true); if (!r.noi && R() < .1) noi(h, thu ? 'chieuThu' : 'chieu', R);
    if (i === 0 && DANH[h.nghe]) { r.danh = .5; r.mat = m.x > r.x ? 1 : -1; taiKhu(S, m.khu).bay.push({ x: m.x, y: m.y, tu: { x: r.x, y: r.y }, kieu: h.nghe, vong: HIEU_LUC.tam, mau, chu: '', t: 0 }); haGuc(S, DANH[h.nghe](S, h, m, c, x, mau, R), h, R); }
    return true;
  }
  return false;
}
