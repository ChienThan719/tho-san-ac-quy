// Tung chiêu khi đánh quái và boss. Không đụng giao diện.
// h.r.cd: giây hồi còn lại của kỹ năng 1, 2 và kỹ năng nghề 2. h.r.hl: giây hiệu lực còn lại. h.r.keo: chiêu nhiều đợt đang chạy. h.r.an: Thánh Ân. h.r.choN2: giây chờ giữa hai lần nội tại nghề 2. h.r.nghiC: nghỉ giữa hai chiêu. Đều không lưu.
import { HOC, N2, PHONG_THU, MAU_CHIEU } from '../data/kynang.js';
import { KY_NANG, NGHE2 } from '../data/thosan.js';
import { HIEU_LUC } from '../data/trangbi.js';
import { kn } from './kynang.js';
import { noi } from './thosan.js';
import { bay, taiKhu, quanh, matMau, nhanMT, defCon, neDon, satThuong, chieu, haGuc, lamChoang, datMuc } from './san.js';

const chung = c => (1 + (c.db.stThem || 0)) * (1 + (c.db.than || 0)) * (1 + (c.db.congLy || 0)) * (1 + c.skd);   // như đòn thường, thêm sát thương kỹ năng
const motDon = (h, m, c, he, R) => { if (neDon(m)) return 0; const cm = R() * 100 < c.crit; return satThuong(c.atk * he, defCon(m, c)) * (cm ? 1 + c.cdmg / 100 : m.giam || 1) * nhanMT(h, m, c) * chung(c); };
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
  kni(S, h, m, c, x, mau, R) { const he = [1, c.db.anhSang ? HIEU_LUC.anhSang : 0, c.n2.anhSangThanDonThem || 0].filter(Boolean).map(k => x.atk * k), ds = quanh(S, m.khu, m); for (const q of ds) gay(S, h, q, c, he, mau, R); return ds; },
  ass(S, h, m, c, x, mau) { const ds = quanh(S, m.khu, m); for (const q of ds) chieu(S, h, q, c, x.dps * (1 + c.skd) * (1 + (c.n2.chemVongCungDonThem || 0)), mau); return ds; },
};
// --- nghề 2 ---
// Hình của từng kỹ năng, vẽ ở veChieu (ui/bando.js); rỗng là không có hình riêng
const HINH2 = { war: ['', 'vong', 'bua'], arc: ['tenmua', 'xuyen', 'chim'], mag: ['bang', 'da', 'thienthach'], kni: ['', '', 'hac'], ass: ['', 'anh', 'xoay'] }, MAU2 = { vong: '#ff5a5a', bua: '#ffb35a', tenmua: '#ffd45a', xuyen: '#fff0a0', chim: '#ff8a3c', bang: '#bfe6ff', da: '#c79bff', thienthach: '#ff7a3c', hac: '#b58cff', anh: '#b58cff', xoay: '#e6efe9' };
const hinh2 = (S, h, k, p) => { const kieu = HINH2[h.nghe][h.n2.i], mau = MAU2[kieu]; if (kieu) taiKhu(S, k).bay.push({ x: p.x, y: p.y, tu: { x: h.r.x, y: h.r.y }, kieu, vong: HIEU_LUC.tam, mau, chu: '', t: 0 }); return mau; };
const lan = (S, h, k, p, c, he, xuyen, mau) => { const ds = quanh(S, k, p); for (const q of ds) chieu(S, h, q, c, he * (1 + c.skd), mau, xuyen ? 0 : undefined); return ds; };
// Chiêu chủ động. Trả về các con trúng ngay.
function danh2(S, h, m, c, x) {
  const r = h.r; if (x.mienNhiem) { r.mien = Math.max(r.mien || 0, x.mienNhiem); r.an = { t: x.mienNhiem, hoi: x.hoiHPMoiGiay }; return []; }
  if (x.dot) { r.keo = { k: m.khu, p: { x: m.x, y: m.y }, n: x.dot, nhip: N2.nhipDot, t: 0, he: x.dpsMoiDot, cham: x.giamTocDanh && [x.tgGiam, x.giamTocDanh] }; return []; }
  const mau = hinh2(S, h, m.khu, m); if (x.vung) return lan(S, h, m.khu, m, c, x.dps, false, mau);
  const con = m.hp, d = chieu(S, h, m, c, x.dps * (1 + c.skd), mau, undefined, x.boQuaNe); if (x.hoiHPTheoST) h.hp = Math.min(c.hp, h.hp + Math.min(d, con) * x.hoiHPTheoST); if (d && (x.choang || x.hoaDa)) lamChoang(m, x.choang || x.hoaDa, !!x.hoaDa); return [m];
}
// Một đợt của Vạn Tiễn, Băng Phong Bão (đứng yên ở p) hoặc Toàn Phong Thương (theo người xoay, p rỗng)
export function buocKeo(S, h, c, dt, R) {
  const r = h.r, k = r.keo; if (h.chet || r.c !== k.k || !h.n2) { r.keo = null; return; } if ((k.t -= dt) > 1e-9) return; k.t += k.nhip;
  const p = k.p || r, ds = lan(S, h, k.k, p, c, k.he, k.xuyen, hinh2(S, h, k.k, p)); if (k.cham) for (const q of ds) datMuc(q, 'cham', ...k.cham); if (--k.n <= 0) r.keo = null; haGuc(S, ds, h, R);
}
// Nội tại chạy sau mỗi đòn thường. Trả về các con trúng thêm.
export function noiTai(S, h, m, c, R) {
  const x = c.n2, r = h.r, k = m.khu; if (x.lanAtk) { const ds = quanh(S, k, m), them = ds.filter(q => q !== m); if (them.length) hinh2(S, h, k, m); for (const q of them) matMau(S, h, q, c, motDon(h, q, c, x.lanAtk, R), '', MAU2.hac); for (const q of ds) datMuc(q, 'them', x.tgNhanThem, x.stThemNhan); return them; }
  if (!x.tiLe || r.choN2 > 0 || R() >= x.tiLe) return []; r.choN2 = (x.tgXoay || 0) + (x.cho || 0);
  if (x.tgXoay) { bay(S, k, r, 108, 'Toàn Phong Thương', MAU2.xoay, true); r.keo = { k, p: null, n: Math.round(x.tgXoay / x.nhip), nhip: x.nhip, t: 0, he: x.dpsMoiNhip, xuyen: true }; return []; }
  if (x.vung) return lan(S, h, k, m, c, x.dps, x.boQuaDEF, hinh2(S, h, k, m)); if (m.hp <= 0) return [];
  bay(S, k, r, 108, 'Gọi Chu Tước', MAU2.chim, true); chieu(S, h, m, c, x.dps * (1 + c.skd), hinh2(S, h, k, m)); datMuc(m, 'them', x.tgNhanThem, x.stThemNhan); return [m];
}
// Dùng chiêu đã hồi xong: phòng thủ khi HP thấp, còn lại khi đã tới tầm đánh. Trả về true nếu vừa tung chiêu.
export function tungChieu(S, h, m, c, toiTam, R) {
  const r = h.r, mau = MAU_CHIEU[h.nghe]; if (r.nghiC > 0) return false; r.cd ||= [0, 0, 0]; r.hl ||= [0, 0];
  // Thánh Ân cứu mạng nên xét trước; chiêu nghề 2 khác đi sau chiêu tăng sức
  for (const i of c.n2.mienNhiem ? [2, 1, 0] : [1, 0, 2]) {
    const x = i === 2 ? c.n2 : kn(h, i); if (!x.cd) continue; const thu = i === 2 ? !!x.mienNhiem : i === 1 && PHONG_THU.includes(h.nghe); if (r.cd[i] > 0 || (thu ? h.hp >= c.hp * (i === 2 ? N2.thu : HOC.thu) : !toiTam)) continue;
    const tg = x.tg || x.mienNhiem || (x.dot ? (x.dot - 1) * N2.nhipDot : 0); r.cd[i] = x.cd + tg; if (i < 2) r.hl[i] = tg; r.nghiC = HOC.giua; bay(S, m.khu, r, 108, i === 2 ? NGHE2[h.nghe][h.n2.i][0] : KY_NANG[h.nghe][i][0], i === 2 ? MAU2[HINH2[h.nghe][h.n2.i]] || mau : mau, true); if (!r.noi && R() < .1) noi(h, thu ? 'chieuThu' : 'chieu', R);
    if (i === 2) { if (!thu) { r.danh = .5; r.mat = m.x > r.x ? 1 : -1; } haGuc(S, danh2(S, h, m, c, x), h, R); }
    if (i === 0 && DANH[h.nghe]) { r.danh = .5; r.mat = m.x > r.x ? 1 : -1; taiKhu(S, m.khu).bay.push({ x: m.x, y: m.y, tu: { x: r.x, y: r.y }, kieu: h.nghe, vong: HIEU_LUC.tam, mau, chu: '', t: 0 }); haGuc(S, DANH[h.nghe](S, h, m, c, x, mau, R), h, R); }
    return true;
  }
  return false;
}
