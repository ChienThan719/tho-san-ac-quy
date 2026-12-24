// Nhiệm vụ ngày. S.nv = { ngay: số thứ tự ngày theo giờ trên máy (0 là chưa có), ds: [{ k: mã việc, co: đã làm, nhan: đã nhận quà }],
//   doi: số lượt đã đổi hôm nay, ruong: đã mở Rương ngày, cu: các việc hôm qua, bu: quà hôm qua tự cộng hoặc null, boss: đã từng hạ boss }
// Câu báo chờ hiện để ở S.r.nv (không lưu), giao diện hiện lần lượt để không đè lên thông báo khác.
import { NV, VIEC, LOI_NV } from '../data/nhiemvu.js';
import { TH } from '../data/thamhiem.js';
import { CH } from '../data/trangbi.js';
import { N2, N3, N4 } from '../data/kynang.js';
import { NANG_DUOC, xetNang } from './thitran.js';
import { DS_4CT, xetCS } from './nangct.js';
import { capToiDa, duAnKy } from './hocvien.js';
import { luc } from './san.js';
import { so, soGon } from './dinhdang.js';
import { motNgay } from './diemdanh.js';
import { demTT } from './thanhtuu.js';

export const nvMoi = () => ({ ngay: 0, ds: [], doi: 0, ruong: false, cu: [], bu: null, boss: false });
const lech = ms => new Date(ms).getTimezoneOffset() * 6e4, chon = (ds, R = Math.random) => ds[Math.floor(R() * ds.length)];
export const ngaySo = ms => Math.floor((ms - lech(ms)) / 864e5);
export const conGiay = ms => 86400 - Math.floor((ms - lech(ms)) % 864e5 / 1000);   // giây tới 0 giờ
export const tenViec = k => VIEC[k].ten.replace('{n}', String(VIEC[k].can));
export const xongNV = q => q.co >= VIEC[q.k].can;
export const coQuaNV = S => S.nv.ds.some(q => xongNV(q) && !q.nhan) || moDuoc(S);

// --- ra việc ---
const conHoc = S => S.thoSan.reduce((a, h) => a + [0, 1, 2].reduce((x, i) => x + Math.max(0, capToiDa(S, h, i) - h.kn[i]), 0) + (h.n2 ? N2.cap - h.n2.cap : +duAnKy(h)) + (h.n3 ? N3.cap - h.n3.cap : 0) + (h.n4 ? h.n4.cap.reduce((x, n) => x + N4.cap - n, 0) : 0), 0);
const conNang = S => NANG_DUOC.some(id => { const x = xetNang(S, id); return x && !x.chanTTC && (x.duNL || x.nguyenLieu.bac <= S.tg); }) || DS_4CT.some(id => [0, 1, 2].some(i => { const x = xetCS(S, id, i); return x.mo && x.n > 0; }));
// Việc này hôm nay làm được không; việc không có ở đây thì lúc nào cũng làm được. Ngục: có chìa, hoặc còn lượt thử thách tuần (sang ngày mới là có lại).
const DUOC = {
  dg: (S, ngay) => S.kho['chia.0'] > 0 || S.ng.ngay !== new Date(ngay * 864e5).toISOString().slice(0, 10), boss: S => S.nv.boss || S.huHa > 0, sk: S => conHoc(S) >= VIEC.sk.can,
  en: S => [...S.tb, ...S.thoSan.flatMap(h => Object.values(h.tb))].some(it => it.en < CH.max), ct: conNang, th: S => S.ct.hall >= TH.mo,
};
const lamDuoc = (S, nhom, tru, ngay) => Object.keys(VIEC).filter(k => VIEC[k].nhom === nhom && !tru.includes(k) && (!DUOC[k] || DUOC[k](S, ngay)));
// Mỗi nhóm luôn có ít nhất một việc hôm qua chưa ra, còn lại ngẫu nhiên
function raViec(S, nhom, ngay, R) {
  const con = lamDuoc(S, nhom, [], ngay), moi = con.filter(k => !S.nv.cu.includes(k)), ra = [];
  while (ra.length < NV[nhom] && con.length) { const k = chon(!ra.length && moi.length ? moi : con, R); con.splice(con.indexOf(k), 1); ra.push({ k, co: 0, nhan: false }); } return ra;
}
const cong = (S, q) => { S.da += q.da; S.tinhThe += q.tinhThe || 0; S.vang += q.vang || 0; return q; };
export const chuQuaNV = q => `${so(q.da)} đá quý${q.tinhThe ? `, ${q.tinhThe} Tinh thể cộng điểm` : ''}${q.vang ? `, ${soGon(q.vang)} vàng` : ''}`;
const baoNV = (S, t) => { (luc(S).nv ||= []).push(t); };
// Sang ngày mới thì cộng quà quên nhận, ra 5 việc mới và tính một ngày điểm danh. Đồng hồ lùi lại thì không ra; lỡ chỉnh tới xa quá 1 ngày rồi chỉnh về thì tính lại từ hôm nay.
export function sangNgay(S, nay = Date.now(), R = Math.random) {
  const N = S.nv, ngay = ngaySo(nay); if (N.ngay - ngay > 1) N.ngay = ngay; if (ngay <= N.ngay) { if (S.dd.tong) return false; motNgay(S, 0); return true; }
  const da = N.ds.filter(q => xongNV(q) && !q.nhan).length * NV.da, r = N.ds.length && N.ds.every(xongNV) && !N.ruong ? quaRuong(S) : null; N.bu = da || r ? cong(S, { da: da + (r?.da || 0), tinhThe: r?.tinhThe || 0, vang: r?.vang || 0 }) : null; if (r) demTT(S, 'rd');
  const vang = N.ngay ? ngay - N.ngay - 1 : 0; Object.assign(N, { ngay, cu: N.ds.map(q => q.k), doi: 0, ruong: false }); N.ds = [...raViec(S, 'san', ngay, R), ...raViec(S, 'tran', ngay, R)];
  if (N.bu) baoNV(S, `Quà nhiệm vụ hôm qua đã tự cộng: ${chuQuaNV(N.bu)}`); motNgay(S, vang); return true;
}

// --- đếm và nhận ---
export function demNV(S, k, n = 1) {   // thành tựu cũng đếm ở đây
  demTT(S, k, n); if (k === 'boss' && S.nv) S.nv.boss = true; const q = S.nv?.ds.find(q => q.k === k); if (!q || xongNV(q)) return;
  q.co = Math.min(VIEC[k].can, q.co + n); if (xongNV(q)) baoNV(S, `Xong nhiệm vụ: ${tenViec(k)}. Linh: “${chon(LOI_NV.xong)}”`);
}
// Trả về số đá quý nhận được; không ghi i là nhận hết
export function nhanNV(S, i) { const ds = S.nv.ds.filter((q, j) => (i == null || i === j) && xongNV(q) && !q.nhan); for (const q of ds) q.nhan = true; S.da += ds.length * NV.da; return ds.length * NV.da; }
const tron2 = v => { const m = 10 ** Math.max(0, Math.floor(Math.log10(v)) - 1); return Math.round(v / m) * m; };   // giữ 2 chữ số đầu, để số trên bảng không nhảy liên tục
export const quaRuong = S => { const n = S.nhip, B = NV.ruong, v = n.t < 60 ? 0 : n.vang / n.t * 60 * B.phut; return { da: B.da, tinhThe: B.tinhThe, vang: Math.max(B.vangIt, v > 0 ? tron2(v) : 0) }; };
export const moDuoc = S => S.nv.ds.length > 0 && !S.nv.ruong && S.nv.ds.every(q => q.nhan);
export function moRuong(S) { if (!moDuoc(S)) return null; S.nv.ruong = true; demTT(S, 'rd'); return cong(S, quaRuong(S)); }
const doiRa = (S, q) => lamDuoc(S, VIEC[q.k].nhom, S.nv.ds.map(x => x.k), S.nv.ngay);
export const doiDuocNV = (S, q) => S.nv.doi < NV.doi && !xongNV(q) && doiRa(S, q).length > 0;
export function doiNV(S, i, R = Math.random) { const q = S.nv.ds[i]; if (!q || !doiDuocNV(S, q)) return false; S.nv.ds[i] = { k: chon(doiRa(S, q), R), co: 0, nhan: false }; S.nv.doi++; return true; }

const ma = ds => (Array.isArray(ds) ? ds : []).filter(k => Object.hasOwn(VIEC, k));
export function docNV(x) {
  const M = nvMoi(); if (!x || typeof x !== 'object' || !Number.isInteger(x.ngay) || x.ngay < 0) return M; const nguyen = (v, b) => Number.isFinite(v) ? Math.min(b, Math.max(0, Math.floor(v))) : 0, co = new Set();
  const ds = (Array.isArray(x.ds) ? x.ds : []).filter(q => q && Object.hasOwn(VIEC, q.k) && !co.has(q.k) && co.add(q.k)).map(q => { const n = nguyen(q.co, VIEC[q.k].can); return { k: q.k, co: n, nhan: q.nhan === true && n >= VIEC[q.k].can }; }), du = ds.length === NV.san + NV.tran, b = x.bu;
  return { ngay: du ? x.ngay : 0, ds: du ? ds : [], doi: nguyen(x.doi, NV.doi), ruong: x.ruong === true, cu: ma(x.cu), bu: b && b.da > 0 ? { da: nguyen(b.da, 1e4), tinhThe: nguyen(b.tinhThe, 100), vang: nguyen(b.vang, 1e15) } : null, boss: x.boss === true };
}
