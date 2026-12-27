// Thành tựu. S.tt = { so: { mã: đã đếm được, hoặc mức cao nhất từng đạt }, nhan: { mã: số mốc đã nhận thưởng }, dat: { mã: số mốc Linh đã báo }, thu: các loài thú cưng từng có }
// Hai loại: DEM cộng dần tại chỗ xảy ra (demTT; demNV gọi hộ các việc trùng mã), NAY đo từ những gì đang có, chỉ tăng nên đã đạt thì không mất.
import { THANH_TUU, LOI_TT } from '../data/thanhtuu.js';
import { DS_THU } from '../data/thucung.js';
import { BAC } from '../data/thosan.js';
import { O_TB, KHONG_REN } from '../data/trangbi.js';
import { NANG_DUOC } from './thitran.js';
import { bacCua, trongTran } from './thosan.js';
import { nhanMoc } from './diemdanh.js';
import { luc } from './san.js';
import { soGon } from './dinhdang.js';

export const DS_TT = Object.keys(THANH_TUU), TONG_MOC = DS_TT.reduce((a, k) => a + THANH_TUU[k].moc.length, 0);
const DEM = ['el', 'ld', 'boss', 'aw', 'die', 'gold', 'rd', 'bt', 'th', 'sg'], SAU_O = Object.keys(O_TB).filter(o => !KHONG_REN[o]);
export const ttMoi = () => ({ so: {}, nhan: {}, dat: {}, thu: [] });
export function demTT(S, k, n = 1) { if (S.tt && DEM.includes(k)) S.tt.so[k] = (S.tt.so[k] || 0) + n; }

const cao = (ds, f) => ds.reduce((a, x) => Math.max(a, f(x)), 0), mon = S => [...S.tb, ...S.thoSan.flatMap(h => Object.values(h.tb))];
export const soMon = (S, bac) => cao(S.thoSan, h => SAU_O.filter(o => h.tb[o]?.b >= bac).length);   // người mặc nhiều món từ bậc này nhất có mấy món
const NAY = {
  dg: S => S.ng.cao.reduce((a, n) => a + (n || 0), 0), wd: S => S.tg, hn: S => trongTran(S).length, lv: S => cao(S.thoSan, h => h.cap), tr: S => cao(S.thoSan, bacCua),
  j3: S => S.thoSan.filter(h => h.n3).length, j4: S => S.thoSan.filter(h => h.n4).length, bl: S => NANG_DUOC.reduce((a, id) => a + S.ct[id], 0), st: S => cao(mon(S), it => it.b), en: S => cao(mon(S), it => it.en),
  set: S => THANH_TUU.set.bac.findLastIndex((b, i) => !i || soMon(S, b) === SAU_O.length), pet: S => { const T = S.tt; for (const l of DS_THU) if (!T.thu.includes(l) && (S.thu.co[l].some(n => n > 0) || S.thoSan.some(h => h.thu?.l === l || h.thu2?.l === l))) T.thu.push(l); return T.thu.length; },
};
export const soTT = (S, k) => k === 'kill' ? S.haQuai : k === 'dd' ? S.dd.tong : S.tt.so[k] || 0;
export const daNhan = (S, k) => k === 'dd' ? S.dd.moc : S.tt.nhan[k] || 0;
export const datTT = (S, k) => { const v = soTT(S, k); return THANH_TUU[k].moc.filter(m => v >= m[0]).length; };
export const choTT = (S, k) => Math.max(0, datTT(S, k) - daNhan(S, k));   // số mốc đang chờ nhận
export const coQuaTT = S => DS_TT.some(k => choTT(S, k) > 0);
export const mocTT = (S, k) => THANH_TUU[k].moc[daNhan(S, k)] || null;   // mốc đang làm; null là đã nhận hết
export const viecTT = (k, i) => { const T = THANH_TUU[k], n = T.moc[i][0]; return T.viec.replace('{n}', T.chu ? T.chu[n] : soGon(n)); };
// Đã làm tới đâu của mốc đang làm: phan 0 → 1 và chữ trên thanh
export function tienTT(S, k) {
  const can = mocTT(S, k)[0], v = soTT(S, k), phan = Math.min(1, v / can); if (k === 'tr') return { phan, chu: 'Đang có: ' + BAC[v][1] };
  if (k === 'set') { const n = v >= can ? SAU_O.length : soMon(S, THANH_TUU.set.bac[can]); return { phan: n / SAU_O.length, chu: `${n} / ${SAU_O.length} món` }; } return { phan, chu: `${soGon(v)} / ${soGon(can)}` };
}
// Huy chương theo phần mốc đã nhận: -1 chưa có, 0 đồng, 1 bạc, 2 vàng, 3 kim cương (nhận hết)
export const huyChuong = (S, k) => { const n = daNhan(S, k), t = THANH_TUU[k].moc.length; return n >= t ? 3 : Math.ceil(n / t * 3) - 1; };

const chon = (ds, R) => ds[Math.floor(R() * ds.length)];
// Mỗi giây: đo lại, có mốc mới đạt thì Linh báo; nhiều mốc cùng lúc thì báo gộp một câu
export function xetTT(S, R = Math.random) {
  const T = S.tt, moi = []; for (const k in NAY) { const v = NAY[k](S); if (v > (T.so[k] || 0)) T.so[k] = v; }
  for (const k of DS_TT) { const n = datTT(S, k); for (let i = T.dat[k] || 0; i < n; i++) moi.push(viecTT(k, i)); if (n > (T.dat[k] || 0)) T.dat[k] = n; } if (!moi.length) return false;
  (luc(S).nv ||= []).push(`${moi.length > 1 ? `Đạt ${moi.length} mốc thành tựu mới` : 'Thành tựu mới: ' + moi[0]}. Linh: “${chon(moi.length > 1 ? LOI_TT.dat.filter(c => !c.includes(' một ')) : LOI_TT.dat, R)}”`); return true;
}
// Nhận mốc thấp nhất đang chờ của một thành tựu: { da: đá quý, het: đã nhận hết mốc } hoặc null
export function nhanTT(S, k) {
  if (!Object.hasOwn(THANH_TUU, k) || !choTT(S, k)) return null; const da = mocTT(S, k)[1]; if (k === 'dd') nhanMoc(S); else { S.tt.nhan[k] = daNhan(S, k) + 1; S.da += da; } return { da, het: !mocTT(S, k) };
}
export function nhanHetTT(S) { let n = 0, da = 0; for (const k of DS_TT) for (let q; (q = nhanTT(S, k)); n++) da += q.da; return n ? { n, da } : null; }

export function docTT(x) {
  const M = ttMoi(); if (!x || typeof x !== 'object') return M; const nguyen = (v, b) => Number.isFinite(v) ? Math.min(b, Math.max(0, Math.floor(v))) : 0;
  for (const k of DS_TT) { const n = THANH_TUU[k].moc.length, a = nguyen(x.so?.[k], k === 'tr' ? BAC.length - 1 : 1e15), b = nguyen(x.nhan?.[k], n), c = nguyen(x.dat?.[k], n); if (a) M.so[k] = a; if (b) M.nhan[k] = b; if (c) M.dat[k] = c; }
  M.thu = [...new Set(Array.isArray(x.thu) ? x.thu : [])].filter(l => DS_THU.includes(l)); return M;
}
// Bản lưu trước đợt 14: boss, thức tỉnh, yêu cầu của dân làng tính lại từ những gì còn ghi; phần NAY tự đo khi mở game
export function ttCu(S) {
  const cong = (ds, f) => (Array.isArray(ds) ? ds : []).reduce((a, x) => a + (Number(f(x)) || 0), 0); return { ...ttMoi(), so: { boss: Math.max(Number(S.huHa) || 0, +!!S.nv?.boss), aw: cong(S.thoSan, h => h?.sao), bt: cong(S.bt?.chuyen, n => n) } };
}
