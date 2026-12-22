// Bí cảnh: đội tự lập vào đánh Cự Thú Nuốt Trăng. Không đụng giao diện.
// S.bc (có lưu): { tuan, hp, mhp, ruong: số mốc đã nhận, st: {id: sát thương}, ten: {id: tên}, nghi: {id: giây}, tat: không tự vào }. null khi chưa tới thế giới 6.
// S.r.bi (không lưu): { quai, bay, luot }. luot: { ids, w: giây chờ gom, t: giây còn lại, m: boss hoặc null, vong: vòng đỏ, vung: các vũng độc }. h.r.bc: đang trong đội.
import { BI_CANH as B, TRANG_THAI, TG_BC, TUAN_DAU } from '../data/bicanh.js';
import { heHP, heCong } from '../data/thegioi.js';
import { NC } from '../data/thosan.js';
import { chiSo, trongTran, quyetDinh, dps, noi } from './thosan.js';
import { luc, trungDon, danhMotCon } from './san.js';
import { duCap } from './boss.js';
import { tenVP } from '../data/trangbi.js';

// ngày trên máy → số thứ tự tuần, tuần bắt đầu thứ Hai
export const tuanCua = (ms, lech = new Date(ms).getTimezoneOffset()) => Math.floor((Math.floor((ms - lech * 60000) / 864e5) + 3) / 7);
export const trangThaiTuan = tuan => TRANG_THAI[((tuan - TUAN_DAU) % 4 + 4) % 4];
export const tatNghi = (S, giay) => { if (S.bc) for (const k in S.bc.nghi) if ((S.bc.nghi[k] -= giay) <= 0) delete S.bc.nghi[k]; };
export function tuanMoi(S, tuan) {
  if (S.r?.bi?.luot) ketLuot(S); const mhp = Math.round(B.hp * (trangThaiTuan(tuan).mau || 1) * heHP(S));
  return S.bc = { tuan, hp: mhp, mhp, ruong: 0, st: {}, ten: {}, nghi: S.bc?.nghi || {}, tat: !!S.bc?.tat };
}
export const vaoDuoc = (S, h) => duCap(S, h) && !h.chet && !h.goi && h.mua == null && !h.diBan && !h.r?.ve && !h.r?.nghi && !h.r?.bc && !S.bc.nghi[h.id];
export const thanhVien = S => { const L = S.r?.bi?.luot; return L ? S.thoSan.filter(h => L.ids.includes(h.id) && h.r?.bc) : []; };
export const dangTrongBC = S => thanhVien(S).filter(h => h.r.st === 'bc');
// Lập đội: người mạnh trước; thị trấn có ít hơn 4 người đủ sức thì đi hết. Đang có boss khác thì để mọi người đánh boss đó trước.
export function lapDoi(S, R) {
  const L = luc(S).bi, du = trongTran(S).filter(h => duCap(S, h)), can = Math.min(B.doi, du.length); if (L.luot || S.bc.tat || S.bc.hp <= 0 || S.r.boss || !can) return false;
  const ds = du.filter(h => h.r && vaoDuoc(S, h)); if (ds.length < can) return false;
  const doi = ds.map(h => [dps(chiSo(h)), h]).sort((a, b) => b[0] - a[0]).slice(0, can).map(x => x[1]); L.luot = { ids: doi.map(h => h.id), w: B.gom, t: B.danh, m: null, vong: null, vung: [] };
  for (const h of doi) { h.r.bc = true; S.bc.ten[h.id] = h.ten; if (h.r.st === 'san' || h.r.st === 'ranh' || h.r.st === 'di') quyetDinh(S, h, R); } return true;
}
export const choBC = h => { const a = h.id * 2.4; return { x: B.bai.x + Math.cos(a) * B.bai.rx * .6, y: B.bai.y + 40 + Math.sin(a) * B.bai.ry * .7 }; };
// Người trong đội cần hồi gì trước khi vào; undefined là đủ
export const canHoi = h => { const c = chiSo(h); return NC.filter(k => h[k] < c[k] * .9).sort((a, b) => h[a] / c[a] - h[b] / c[b])[0]; };
export function buocDanhBC(S, h, dt, R) { const r = h.r, m = S.r.bi.luot.m; 
  r.t = Math.max(0, r.t - dt); r.cho = !m; if (!m) { r.mat = r.x < B.bai.x ? 1 : -1; if (!r.noi && R() < dt * .06) noi(h, 'bcCho', R); return; }
  if (!r.noi && R() < dt * .03) noi(h, 'bcDanh', R); danhMotCon(S, h, m, dt, R); }

function moRuong(S, n, R) {
  const T = trangThaiTuan(S.bc.tuan), Q = B.qua, ng = ([a, b]) => a + Math.floor(R() * (b - a + 1)), them = (k, v) => { S.kho[k] = (S.kho[k] || 0) + v; }; let nl = 0, da = 0;
  for (let i = 0; i < n; i++) { nl += ng(Q.nl); da += ng(Q.da); } them(T.nl + '.0', nl); them('tthe.0', Q.tthe * n); them('nangcap.0', Q.nangcap * n); S.da += da;
  return `+${nl} ${tenVP(T.nl + '.0')}, ${da} đá quý, ${Q.tthe * n} Tinh thể cường hóa, ${Q.nangcap * n} Đá Nâng Cấp`;
}
// Ghi máu và sát thương của lượt đang đánh vào S.bc, phát rương theo mốc
function ghiMau(S, m, R) {
  const W = S.bc; W.hp = Math.max(0, m.hp); for (const id in m.st) { W.st[id] = (W.st[id] || 0) + m.st[id]; } m.st = {};
  const moc = Math.min(B.ruong, Math.floor((1 - W.hp / W.mhp) * B.ruong + 1e-9)), n = moc - W.ruong; if (n > 0) { W.ruong = moc; S.r.tin.push(`${B.ten} mất ${moc * 100 / B.ruong}% máu! Nhận ${n} rương: ${moRuong(S, n, R)}`); }
  if (W.hp <= 0) { S.da += B.haDa; S.r.tin.push(`Đã hạ gục ${B.ten}! +${B.haDa} đá quý, ${B.haRuong} rương: ${moRuong(S, B.haRuong, R)}`); }
}
export function ketLuot(S, chu, R = Math.random) {
  const L = S.r.bi.luot; if (!L) return; const ds = thanhVien(S); S.r.bi.luot = null; if (L.m) for (const id of L.ids) S.bc.nghi[id] = B.nghi; if (chu) S.r.tin.push(chu);
  for (const h of ds) { h.r.bc = false; if (h.r.st === 'bc' || h.r.st === 'di' && h.r.dich === 'bicanh') quyetDinh(S, h, R); }
}
export function buocBC(S, dt, R = Math.random, tuan = tuanCua(Date.now())) {
  if (S.tg < TG_BC) return; if (S.bc?.tuan !== tuan) tuanMoi(S, tuan); tatNghi(S, dt);
  const V = luc(S).bi; for (const b of V.bay) b.t += dt; V.bay = V.bay.filter(b => b.t < .9);
  if (!V.luot) { if ((V.xet = (V.xet || 0) - dt) <= 0) { V.xet = 1; lapDoi(S, R); } return; }
  const L = V.luot, T = trangThaiTuan(S.bc.tuan), ds = thanhVien(S), trong = ds.filter(h => h.r.st === 'bc' && !h.chet);
  if (!L.m) {   // chờ cả đội tới; hết giờ chờ thì ai có mặt đánh trước
    L.w -= dt; if (!ds.length || L.w <= 0 && !trong.length) return ketLuot(S, null, R); if (trong.length < ds.length && L.w > 0) return;
    for (const h of ds) if (!trong.includes(h)) h.r.bc = false; L.ids = trong.map(h => h.id); const g = heCong(S);
    L.m = { boss: true, bc: true, k: 'bc', ten: B.ten, id: 0, khu: 'bi', loai: -1, hang: 'boss', hp: S.bc.hp, mhp: S.bc.mhp, atk: B.atk * g, def: B.def * g, giam: T.giam || 1, x: B.bai.x, y: B.bai.y, mat: -1, t: 3, st: {}, bam: null, trung: 0, danh: 0, no: 0, buoc: 0, nguyen: 0 }; if (trong.length === B.doi) noi(trong[0], 'bcVao', R); return;
  }
  const m = L.m; for (const k of ['trung', 'danh', 'nguyen', 'no']) m[k] = Math.max(0, m[k] - dt); ghiMau(S, m, R);
  if (m.hp <= 0) { ketLuot(S, null, R); for (const h of trong) noi(h, 'bcHa', R); return; } const pt = Math.round(S.bc.hp / S.bc.mhp * 1000) / 10 + '%';
  if (!trong.length) return ketLuot(S, `Cả đội gục trước ${B.ten}, boss còn ${pt.replace('.', ',')} máu`, R); if ((L.t -= dt) <= 0) { ketLuot(S, `Hết 3 phút, đội rời bí cảnh. Boss còn ${pt.replace('.', ',')} máu`, R); for (const h of trong) if (R() < .5) noi(h, trong.length === L.ids.length && R() < .2 ? 'bcNguyen' : 'bcHet', R); return; }
  const trungVung = (v, he) => { for (const h of trong) if (!h.chet && Math.hypot(h.r.x - v.x, (h.r.y - v.y) / .6) <= B.tam) trungDon(S, { ...m, atk: m.atk * he }, h, R); };
  for (const v of L.vung) { v.t -= dt; if ((v.nhip -= dt) <= 0) { v.nhip += 1; trungVung(v, T.doc.he); } } L.vung = L.vung.filter(v => v.t > 0);
  if (L.vong) { if ((L.vong.t -= dt) <= 0) { const v = L.vong; L.vong = null; m.danh = .6; m.no = .45; m.noTai = { x: v.x, y: v.y }; trungVung(v, 1); if (T.doc) L.vung.push({ x: v.x, y: v.y, t: T.doc.tg, nhip: 1 }); } }
  else if ((m.t -= dt) <= 0) { m.t = (T.nhip || B.nhip) - B.bao; const h = trong[Math.floor(R() * trong.length)]; m.mat = h.r.x > m.x ? 1 : -1; L.vong = { x: h.r.x, y: h.r.y, t: B.bao }; if (R() < .4) noi(h, 'bcNe', R); }
}
export const hangTuan = S => Object.entries(S.bc.st).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([id, v]) => [S.bc.ten[id] || 'Người cũ', v]);
export function docBC(x) {
  if (!x || !Number.isInteger(x.tuan) || !(x.mhp > 0) || !Number.isFinite(x.mhp)) return null; const so = o => Object.fromEntries(Object.entries(o && typeof o === 'object' ? o : {}).filter(([k, v]) => /^\d+$/.test(k) && Number.isFinite(v) && v > 0));
  return { tuan: x.tuan, mhp: x.mhp, hp: Number.isFinite(x.hp) ? Math.max(0, Math.min(x.mhp, x.hp)) : x.mhp, ruong: Number.isInteger(x.ruong) ? Math.max(0, Math.min(B.ruong, x.ruong)) : 0, st: so(x.st), ten: Object.fromEntries(Object.entries(x.ten || {}).filter(([k, v]) => /^\d+$/.test(k) && typeof v === 'string' && !/[<>&"]/.test(v)).map(([k, v]) => [k, v.slice(0, 30)])), nghi: Object.fromEntries(Object.entries(so(x.nghi)).map(([k, v]) => [k, Math.min(B.nghi, v)])), tat: x.tat === true };
}
