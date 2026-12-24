// Thám hiểm. S.th = { con: ba con thú [{ cap, xp, diem: [điểm theo DS_KN_TH] }], di: chuyến đang đi { noi, xa, con: giây còn lại, 0 là đã về, rương chờ mở } hoặc null,
//   noi, xa: lựa chọn lần trước, ngay, nang: số lần dùng đá quý nâng EXP trong ngày đó (ngày theo S.nv.ngay) }. Số chuyến đã xong là S.tt.so.th.
import { TH, CON_TH, KN_TH, DS_KN_TH, NOI_TH, DO_QUY, LOI_TH } from '../data/thamhiem.js';
import { DS_KHU, NGUYEN_LIEU } from '../data/quai.js';
import { bacTG } from '../data/thegioi.js';
import { luc } from './san.js';
import { demNV } from './nhiemvu.js';

const conMoi = () => ({ cap: 1, xp: 0, diem: DS_KN_TH.map(() => 0) }), chon = (ds, R) => ds[Math.floor(R() * ds.length)], tong = ds => ds.reduce((a, b) => a + b, 0);
export const thMoi = () => ({ con: CON_TH.map(conMoi), di: null, noi: 0, xa: false, ngay: 0, nang: 0 });
export const moTH = S => S.ct.hall >= TH.mo;
export const canXP = cap => Math.round(TH.lenCap.goc + cap ** 3 / TH.lenCap.chia);   // EXP để từ cấp này lên cấp kế
export const conDiem = c => c.cap - 1 - tong(c.diem);
export const capTB = S => tong(S.th.con.map(c => c.cap)) / S.th.con.length;
export const daMoNoi = (S, i) => capTB(S) >= NOI_TH[i].cap;
export const noiCao = S => NOI_TH.findLastIndex((_, i) => daMoNoi(S, i));
export const congTH = S => Object.fromEntries(DS_KN_TH.map((k, j) => [k, tong(S.th.con.map(c => c.diem[j])) / S.th.con.length * KN_TH[k].diem]));   // trung bình cộng của ba con
export const choMo = S => !!S.th.di && !(S.th.di.con > 0), dangDi = S => !!S.th.di && S.th.di.con > 0;
export const gioDi = (i, xa) => NOI_TH[i].giay * (xa ? TH.xa.gio : 1);
export const tron2 = v => { const m = 10 ** Math.max(0, Math.floor(Math.log10(v)) - 1); return Math.round(v / m) * m; };

// Một chuyến tới nơi i được gì, đã cộng điểm của cả nhóm; nl là của một rương, them là tỉ lệ có rương nguyên liệu thứ hai
export function thuongTH(S, i, xa) {
  const N = NOI_TH[i], C = congTH(S), he = xa ? TH.xa.thuong : 1, n = S.nhip, moiGiay = n.t < 60 ? 0 : Math.max(0, n.vang / n.t);
  return { giay: gioDi(i, xa), da: N.da, xp: Math.round(N.xp * he * (1 + C.xp)), vang: tron2(Math.max(N.vang[1], moiGiay * N.vang[0]) * he * (1 + C.vang)), nl: N.nl.map(x => Math.round(x * he)), them: C.nl, khu: N.khu, quy: N.quy * he * (1 + C.quy) };
}
export function diTH(S, i, xa) { if (!moTH(S) || S.th.di || !NOI_TH[i] || !daMoNoi(S, i)) return false; Object.assign(S.th, { noi: i, xa: !!xa, di: { noi: i, xa: !!xa, con: gioDi(i, xa) } }); return true; }
export function goiVe(S) { if (!dangDi(S)) return false; S.th.di = null; return true; }
// Lúc vắng mặt cũng gọi hàm này với số giây đã vắng
export function buocTH(S, giay, R = Math.random) { const d = S.th.di; if (!d || !(d.con > 0)) return; d.con = Math.max(0, d.con - giay); if (!d.con) (luc(S).nv ||= []).push(`Linh: “${chon(LOI_TH.ve, R)}”`); }

// Trả về số cấp vừa lên
export function themXP(c, x) { const cu = c.cap; c.xp += x; while (c.cap < TH.capMax && c.xp >= canXP(c.cap)) c.xp -= canXP(c.cap++); if (c.cap >= TH.capMax) c.xp = 0; return c.cap - cu; }
export const chiaNL = (n, ds, R) => { const o = ds.map(() => Math.floor(n / ds.length)); for (let d = n - tong(o); d > 0; d--) o[Math.floor(R() * o.length)]++; return ds.map((id, i) => [id, o[i]]); };   // chia đều, phần lẻ ngẫu nhiên
// Quay n món đồ quý, cộng vào quy: { mã: số }; nhận đồ vào Kho
export function quayDo(n, R, quy = {}) { for (; n > 0; n--) { let x = R(), i = 0; while (i < DO_QUY.length - 1 && x >= DO_QUY[i][2]) x -= DO_QUY[i++][2]; quy[DO_QUY[i][0]] = (quy[DO_QUY[i][0]] || 0) + DO_QUY[i][1]; } return quy; }
export const nhanDo = (S, ds) => { for (const [k, v] of ds) if (k === 'tinhThe') S.tinhThe += v; else S.kho[k] = (S.kho[k] || 0) + v; };
// Mở rương: { noi, xa, da, vang, xp, nl: { mã: số }, ruong: số rương nguyên liệu, quy: { mã: số }, len: [[con, cấp cũ, cấp mới]], ke: [con, câu chuyện], linh } hoặc null. Vàng là quà nên không tính vào thu nhập gần đây.
export function moRuongTH(S, R = Math.random) {
  if (!choMo(S)) return null; const { noi, xa } = S.th.di, T = thuongTH(S, noi, xa), b = bacTG(S), nl = {}, quy = {}, ruong = 1 + (R() < T.them), len = [];
  for (let r = 0; r < ruong; r++) { const q = DS_KHU.indexOf(T.khu || chon(DS_KHU, R)) * 2, loai = hiem => Object.keys(NGUYEN_LIEU).filter(k => NGUYEN_LIEU[k].quai >> 1 === q >> 1 && !!NGUYEN_LIEU[k].hiem === hiem); [false, true].forEach((h, i) => { for (const [k, n] of chiaNL(T.nl[i], loai(h), R)) if (n) nl[k + '.' + b] = (nl[k + '.' + b] || 0) + n; }); }
  let n = Math.floor(T.quy + 1e-9); n += R() < T.quy - n; quayDo(n, R, quy);
  S.da += T.da; S.vang += T.vang; nhanDo(S, [...Object.entries(nl), ...Object.entries(quy)]);
  S.th.con.forEach((c, i) => { const cu = c.cap; if (themXP(c, T.xp)) len.push([i, cu, c.cap]); }); S.th.di = null; demNV(S, 'th');
  const i = Math.floor(R() * CON_TH.length), ke = [i, chon(LOI_TH.ke[i], R).replace('{P}', NOI_TH[noi].ten)]; return { noi, xa, da: T.da, vang: T.vang, xp: T.xp, nl, ruong, quy, len, ke, linh: len.length ? loiLen(chon(len, R)[0], R) : '' };
}
export const loiLen = (i, R = Math.random) => chon(LOI_TH.len, R).replace('{T}', CON_TH[i].ten);
export const loiDi = (R = Math.random) => chon(LOI_TH.di, R);

// --- điểm, đá quý nâng EXP ---
export function chiaDiem(S, i, k) { const c = S.th.con[i], j = DS_KN_TH.indexOf(k); if (!c || j < 0 || conDiem(c) < 1 || c.diem[j] >= KN_TH[k].max) return false; c.diem[j]++; return true; }
export const datLaiDuoc = (S, i) => tong(S.th.con[i].diem) > 0 && S.da >= TH.datLai;
export function datLaiTH(S, i) { if (!S.th.con[i] || !datLaiDuoc(S, i)) return 0; const c = S.th.con[i], n = tong(c.diem); S.da -= TH.datLai; c.diem = c.diem.map(() => 0); return n; }
const daNang = S => S.th.ngay === S.nv.ngay ? S.th.nang : 0;
export const conNang = S => TH.nang.length - daNang(S), giaNang = S => TH.nang[daNang(S)] ?? null;   // null: hết lượt hôm nay
export const xpNang = S => Math.round(NOI_TH[noiCao(S)].xp * TH.xa.thuong);   // bằng một chuyến Đi xa hơn ở nơi cao nhất đã mở, không tính Ham học
export const chanNang = (S, i) => S.th.con[i].cap >= TH.capMax ? 'Đã đạt cấp tối đa' : giaNang(S) == null ? 'Hôm nay đã dùng hết lượt' : S.da < giaNang(S) ? 'Không đủ đá quý' : !moTH(S) ? 'Chưa mở' : '';
export function nangXP(S, i) { if (!S.th.con[i] || chanNang(S, i)) return null; const x = xpNang(S), c = S.th.con[i], n = daNang(S); S.da -= TH.nang[n]; S.th.ngay = S.nv.ngay; S.th.nang = n + 1; return { xp: x, len: themXP(c, x) }; }

export function docTH(x) {
  const M = thMoi(); if (!x || typeof x !== 'object') return M; const nguyen = (v, b, a = 0) => Number.isFinite(v) ? Math.min(b, Math.max(a, Math.floor(v))) : a, noi = nguyen(x.noi, NOI_TH.length - 1);
  M.con = M.con.map((_, i) => { const c = x.con?.[i] || {}, cap = nguyen(c.cap, TH.capMax, 1), diem = DS_KN_TH.map((k, j) => nguyen(c.diem?.[j], KN_TH[k].max)); return { cap, xp: cap < TH.capMax ? nguyen(c.xp, canXP(cap) - 1) : 0, diem: tong(diem) < cap ? diem : diem.map(() => 0) }; });
  const d = x.di; if (d && typeof d === 'object' && Number.isInteger(d.noi) && NOI_TH[d.noi]) M.di = { noi: d.noi, xa: d.xa === true, con: Number.isFinite(d.con) ? Math.min(gioDi(d.noi, d.xa === true), Math.max(0, d.con)) : 0 };
  return { ...M, noi, xa: x.xa === true, ngay: nguyen(x.ngay, 1e9), nang: nguyen(x.nang, TH.nang.length) };
}
