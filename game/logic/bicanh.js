// Hai bí cảnh, đội tự lập vào đánh. k = 'bi': boss tuần Cự Thú Nuốt Trăng (S.bc, từ thế giới 6); k = 'dt': boss thế giới Cổ Thụ Diệt Thế (S.dt, từ thế giới 10). Không đụng giao diện.
// S.bc (có lưu): { tuan, hp, mhp, ruong: số mốc đã nhận, st: {id: sát thương}, ten: {id: tên}, nghi: {id: giây}, tat: không tự vào }. null khi chưa mở.
// S.dt (có lưu): như trên nhưng không có tuan; cho: giây còn chờ sống lại sau khi bị hạ, ha: số lần đã hạ.
// S.r[k] (không lưu): { quai, bay, luot }. luot: { ids, w: giây chờ gom, t: giây còn lại, m: boss hoặc null, vong: { t, ds: các vòng đỏ }, vung: các vũng độc }. h.r.bc: mã bí cảnh của đội đang ở.
import { ghiSK, SK } from './sotay.js';
import { BI_CANH, DIET_THE, TRANG_THAI, TT_DT, TG_BC, TG_DT, TUAN_DAU, CANH_BC } from '../data/bicanh.js';
import { heHP, heCong, TG_MAX, theoTG } from '../data/thegioi.js';
import { NC } from '../data/thosan.js';
import { chiSo, trongTran, quyetDinh, dpsThe, noi, coDat } from './thosan.js';
import { luc, trungDon, danhMotCon, nhipDanh } from './san.js';
import { duCap } from './boss.js';
import { themVien } from './nangct.js';
import { tenVP } from '../data/trangbi.js';
import { NGUC } from '../data/nguc.js';
import { N4 } from '../data/kynang.js';

export const BANG_BC = { bi: BI_CANH, dt: DIET_THE }, tenBC = k => k === 'ng' ? 'quái trong Ngục Sâu' : BANG_BC[k]?.ten || '';
export const boBC = (S, k) => k === 'dt' ? S.dt : S.bc;   // phần có lưu của một bí cảnh
const loi = k => k === 'dt' ? 'dt' : 'bc';               // tiền tố lời thoại
// ngày trên máy → số thứ tự tuần, tuần bắt đầu thứ Hai
export const tuanCua = (ms, lech = new Date(ms).getTimezoneOffset()) => Math.floor((Math.floor((ms - lech * 60000) / 864e5) + 3) / 7);
export const trangThaiTuan = tuan => TRANG_THAI[((tuan - TUAN_DAU) % 4 + 4) % 4];
export const trangThaiBC = (S, k) => k === 'dt' ? TT_DT : trangThaiTuan(S.bc.tuan);
// Nghỉ của từng người và giờ sống lại của boss thế giới, chạy cả khi vắng mặt
export const tatNghi = (S, giay) => { for (const W of [S.bc, S.dt]) if (W) { for (const k in W.nghi) if ((W.nghi[k] -= giay) <= 0) delete W.nghi[k]; if (W.cho > 0) W.cho = Math.max(0, W.cho - giay); } };
// Máu, công boss tuần ở thế giới đang mở: thế giới 6 → 10 mỗi nơi một số riêng, sau đó tăng theo hệ số của thế giới. Boss thế giới: số gốc × hệ số.
export const mauTuan = S => theoTG(BI_CANH.hp, S, heHP, TG_BC), congBoss = (S, k) => k === 'dt' ? DIET_THE.atk * heCong(S) : theoTG(BI_CANH.atk, S, heCong, TG_BC);
export function tuanMoi(S, tuan) {
  if (S.r?.bi?.luot) ketLuot(S, 'bi'); const mhp = Math.round(mauTuan(S) * (trangThaiTuan(tuan).mau || 1));
  return S.bc = { tuan, hp: mhp, mhp, ruong: 0, st: {}, ten: {}, nghi: S.bc?.nghi || {}, tat: !!S.bc?.tat };
}
export function songLai(S) { const mhp = Math.round(DIET_THE.hp * heHP(S)), W = S.dt; return S.dt = { hp: mhp, mhp, ruong: 0, st: {}, ten: {}, nghi: W?.nghi || {}, tat: !!W?.tat, cho: 0, ha: W?.ha || 0 }; }
export const vaoDuoc = (S, h, k = 'bi') => duCap(S, h) && !h.chet && !h.goi && !h.r?.hen && !coDat(h) && !h.diBan && !h.r?.ve && !h.r?.nghi && !h.r?.bc && !boBC(S, k).nghi[h.id];
export const thanhVien = (S, k = 'bi') => { const L = S.r?.[k]?.luot; return L ? S.thoSan.filter(h => L.ids.includes(h.id) && h.r?.bc === k) : []; };
export const dangTrongBC = (S, k = 'bi') => thanhVien(S, k).filter(h => h.r.st === 'bc');
function choVao(S, k, h, R) { h.r.bc = k; boBC(S, k).ten[h.id] = h.ten; if (h.r.st === 'san' || h.r.st === 'ranh' || h.r.st === 'di') quyetDinh(S, h, R); }
// Lập đội: người mạnh trước; thị trấn có ít người hơn thì đi hết. Đang có boss khác thì để mọi người đánh boss đó trước.
// Hai bí cảnh không đánh cùng lúc. Boss thế giới cần gần cả thị trấn nên rảnh 6 phần 10 là đi, ai rảnh sau thì vào thêm trong lúc chờ.
export function lapDoi(S, R, k = 'bi') {
  const B = BANG_BC[k], W = boBC(S, k), L = luc(S)[k], du = trongTran(S).filter(h => duCap(S, h)), can = Math.min(B.doi, du.length); if (CANH_BC.some(c => S.r[c].luot) || W.tat || W.hp <= 0 || S.r.boss || S.r.vt || !can) return false;
  const du6 = n => Math.ceil(Math.min(DIET_THE.doi, n) * .6), D = S.dt; if (k === 'bi' && D?.hp > 0 && !D.tat && du.filter(h => !D.nghi[h.id]).length >= du6(du.length)) return false;   // còn đủ người cho boss thế giới thì nhường
  const ds = du.filter(h => h.r && vaoDuoc(S, h, k)); if (ds.length < (k === 'dt' ? du6(du.length) : can)) return false;
  const doi = ds.map(h => [dpsThe(h), h]).sort((a, b) => b[0] - a[0]).slice(0, can).map(x => x[1]); L.luot = { ids: doi.map(h => h.id), w: B.gom, t: B.danh, m: null, vong: null, vung: [] };
  for (const h of doi) choVao(S, k, h, R); return true;
}
export const choBC = (h, k = 'bi') => { const a = h.id * 2.4, { bai } = BANG_BC[k] || NGUC; return { x: bai.x + Math.cos(a) * bai.rx * .6, y: bai.y + 40 + Math.sin(a) * bai.ry * .7 }; };
// Người trong đội cần hồi gì trước khi vào; undefined là đủ
export const canHoi = h => { const c = chiSo(h); return NC.filter(k => h[k] < c[k] * .9).sort((a, b) => h[a] / c[a] - h[b] / c[b])[0]; };
export function buocDanhBC(S, h, dt, R) { const r = h.r, k = r.bc, m = S.r[k].luot.m;
  r.t = Math.max(0, r.t - dt); r.cho = !m; if (!m) { r.mat = r.x < BANG_BC[k].bai.x ? 1 : -1; if (!r.noi && R() < dt * .06) noi(h, loi(k) + 'Cho', R); return; }
  if (!r.noi && R() < dt * .03) noi(h, loi(k) + 'Danh', R); danhMotCon(S, h, m, dt, R); }

function moRuong(S, k, n, R, themNL = 0) {
  const T = trangThaiBC(S, k), Q = BANG_BC[k].qua, ng = ([a, b]) => a + Math.floor(R() * (b - a + 1)), them = (k, v) => { if (v) S.kho[k] = (S.kho[k] || 0) + v; }; let nl = themNL, da = 0, tthe = Q.tthe * n;
  for (let i = 0; i < n; i++) { if (!Q.tiLe || R() < Q.tiLe) nl += ng(Q.nl); da += ng(Q.da); tthe += themVien('tthe.0', R); } them(T.nl + '.0', nl); them('tthe.0', tthe); them('nangcap.0', Q.nangcap * n); S.da += da;
  return '+' + [...(nl ? [`${nl} ${tenVP(T.nl + '.0')}`] : []), ...(n ? [`${da} đá quý`, `${tthe} Tinh thể cường hóa`, `${Q.nangcap * n} Đá Nâng Cấp`] : [])].join(', ');
}
// Ghi máu và sát thương của lượt đang đánh vào phần có lưu, phát rương theo mốc
function ghiMau(S, k, m, R) {
  const W = boBC(S, k), B = BANG_BC[k]; W.hp = Math.max(0, m.hp); for (const id in m.st) { W.st[id] = (W.st[id] || 0) + m.st[id]; } m.st = {};
  const moc = Math.min(B.ruong, Math.floor((1 - W.hp / W.mhp) * B.ruong + 1e-9)), n = moc - W.ruong; if (n > 0) { W.ruong = moc; S.r.tin.push(`${B.ten} mất ${moc * 100 / B.ruong}% máu! Nhận ${n} rương: ${moRuong(S, k, n, R)}`); }
  if (W.hp <= 0) { ghiSK(S, SK[k], B.ten); S.da += B.haDa; S.kho['ngoctk.0'] = (S.kho['ngoctk.0'] || 0) + N4.roi[k]; S.r.tin.push(`Đã hạ gục ${B.ten}! +${B.haDa} đá quý, ${N4.roi[k]} Ngọc Truyền Kỳ, ${B.haRuong ? B.haRuong + ' rương: ' : ''}${moRuong(S, k, B.haRuong, R, B.haNL)}`); if (k === 'dt') { W.cho = B.hoi; W.ha++; } }
}
// som: bỏ dở vì có boss được gọi, chỉ nghỉ theo phần thời gian đã đánh
export function ketLuot(S, k, chu, R = Math.random, som = false) {
  const L = S.r[k].luot; if (!L) return; const ds = thanhVien(S, k); S.r[k].luot = null; const nghi = BANG_BC[k].nghi * (som ? 1 - Math.max(0, L.t) / BANG_BC[k].danh : 1); if (L.m && nghi > 0) for (const id of L.ids) boBC(S, k).nghi[id] = nghi; if (chu) S.r.tin.push(chu);
  for (const h of ds) { h.r.bc = false; if (h.r.st === 'bc' || h.r.st === 'di' && h.r.dich === 'bicanh') quyetDinh(S, h, R); }
}
export function buocBC(S, dt, R = Math.random, tuan = tuanCua(Date.now())) {
  if (S.tg < TG_BC) return; if (S.bc?.tuan !== tuan) tuanMoi(S, tuan); if (S.tg >= TG_DT && (!S.dt || S.dt.hp <= 0 && !(S.dt.cho > 0) && !luc(S).dt.luot)) songLai(S); tatNghi(S, dt);
  for (const k of CANH_BC) if (boBC(S, k)) buocMot(S, k, dt, R);
}
function buocMot(S, k, dt, R) {
  const V = luc(S)[k], W = boBC(S, k), B = BANG_BC[k]; for (const b of V.bay) b.t += dt; V.bay = V.bay.filter(b => b.t < .9);
  if (!V.luot) { if ((V.xet = (V.xet || 0) - dt) <= 0) { V.xet = 1; lapDoi(S, R, k); } return; }
  const L = V.luot, T = trangThaiBC(S, k), ds = thanhVien(S, k), trong = ds.filter(h => h.r.st === 'bc' && !h.chet);
  if (!L.m) {   // chờ cả đội tới; hết giờ chờ thì ai có mặt đánh trước
    L.w -= dt; if (!ds.length || L.w <= 0 && !trong.length) return ketLuot(S, k, null, R);
    if (k === 'dt' && L.w > 0) { const du = trongTran(S).filter(h => duCap(S, h)); if (L.ids.length < B.doi) for (const h of du) if (L.ids.length < B.doi && !L.ids.includes(h.id) && h.r && vaoDuoc(S, h, k)) { L.ids.push(h.id); choVao(S, k, h, R); } if (trong.length < Math.min(B.doi, du.length)) return; }
    if (trong.length < ds.length && L.w > 0) return;
    for (const h of ds) if (!trong.includes(h)) h.r.bc = false; L.ids = trong.map(h => h.id); const g = heCong(S);
    L.m = { boss: true, bc: true, k: k === 'dt' ? 'dt' : 'bc', ten: B.ten, id: 0, khu: k, loai: -1, hang: 'boss', hp: W.hp, mhp: W.mhp, atk: congBoss(S, k), def: B.def * g, giam: T.giam || 1, x: B.bai.x, y: B.bai.y, mat: -1, t: 3, st: {}, bam: null, trung: 0, danh: 0, no: 0, buoc: 0, nguyen: 0 }; if (trong.length === B.doi) noi(trong[0], loi(k) + 'Vao', R); return;
  }
  const m = L.m; for (const x of ['trung', 'danh', 'nguyen', 'no']) m[x] = Math.max(0, m[x] - dt); ghiMau(S, k, m, R);
  if (m.hp <= 0) { ketLuot(S, k, null, R); for (const h of trong) noi(h, loi(k) + 'Ha', R); return; } const pt = Math.round(W.hp / W.mhp * 1000) / 10 + '%';
  if (!trong.length) return ketLuot(S, k, `Cả đội gục trước ${B.ten}, boss còn ${pt.replace('.', ',')} máu`, R); if ((L.t -= dt) <= 0) { ketLuot(S, k, `Hết ${B.danh / 60} phút, đội rời bí cảnh. Boss còn ${pt.replace('.', ',')} máu`, R); for (const h of trong) if (R() < .5) noi(h, loi(k) + (trong.length === L.ids.length && R() < .2 ? 'Nguyen' : 'Het'), R); return; }
  // ds: các vòng cùng nổ một lúc, mỗi người chỉ trúng một lần
  const trungVung = (ds, he, doc) => { for (const h of trong) if (!h.chet && !(doc && h.r.kien?.t > 0) && ds.some(v => Math.hypot(h.r.x - v.x, (h.r.y - v.y) / .6) <= B.tam)) trungDon(S, { ...m, ai: m, atk: m.atk * he }, h, R); }, nhip = nhipDanh(m, dt);
  for (const v of L.vung) { v.t -= dt; if ((v.nhip -= dt) <= 0) { v.nhip += 1; trungVung([v], T.doc.he, true); } } L.vung = L.vung.filter(v => v.t > 0);
  if (L.vong) { if ((L.vong.t -= dt) <= 0) { const v = L.vong; L.vong = null; m.danh = .6; m.no = .45; m.noTai = v.ds; trungVung(v.ds, 1); if (T.doc) for (const { x, y } of v.ds) L.vung.push({ x, y, t: T.doc.tg, nhip: 1 }); } }
  else if ((m.t -= nhip) <= 0) {
    m.t = (T.nhip || B.nhip) - B.bao; const con = [...trong], nham = Array.from({ length: Math.min(B.vong || 1, con.length) }, () => con.splice(Math.floor(R() * con.length), 1)[0]); m.mat = nham[0].r.x > m.x ? 1 : -1;
    L.vong = { t: B.bao, ds: nham.map(h => ({ x: h.r.x, y: h.r.y })) }; if (R() < .4) noi(nham[0], loi(k) + 'Ne', R);
  }
}
export const hangTuan = (S, k = 'bi') => { const W = boBC(S, k); return Object.entries(W.st).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([id, v]) => [W.ten[id] || 'Người cũ', v]); };
function docChung(x, B) {
  if (!x || !(x.mhp > 0) || !Number.isFinite(x.mhp)) return null; const so = o => Object.fromEntries(Object.entries(o && typeof o === 'object' ? o : {}).filter(([k, v]) => /^\d+$/.test(k) && Number.isFinite(v) && v > 0));
  return { mhp: x.mhp, hp: Number.isFinite(x.hp) ? Math.max(0, Math.min(x.mhp, x.hp)) : x.mhp, ruong: Number.isInteger(x.ruong) ? Math.max(0, Math.min(B.ruong, x.ruong)) : 0, st: so(x.st), ten: Object.fromEntries(Object.entries(x.ten || {}).filter(([k, v]) => /^\d+$/.test(k) && typeof v === 'string' && !/[<>&"]/.test(v)).map(([k, v]) => [k, v.slice(0, 30)])), nghi: Object.fromEntries(Object.entries(so(x.nghi)).map(([k, v]) => [k, Math.min(B.nghi, v)])), tat: x.tat === true };
}
// Bản lưu cũ (phiên bản 20): đổi máu hai boss sang số mới, giữ nguyên phần trăm máu còn lại. Thế giới lúc boss hiện ra suy từ máu cũ.
export function doiMauCu(S) {
  const doi = (x, mhp) => ({ ...x, mhp, hp: Number.isFinite(x.hp) ? Math.max(0, x.hp) / x.mhp * mhp : mhp }), dung = x => x?.mhp > 0 && Number.isFinite(x.mhp), b = S.bc, d = S.dt, kq = { ...S };
  if (dung(b) && Number.isInteger(b.tuan)) { const mau = trangThaiTuan(b.tuan).mau || 1, he = b.mhp / mau / 5e8; let tg = TG_BC; for (let i = TG_BC; i <= TG_MAX; i++) if (Math.abs(heHP({ tg: i }) - he) < Math.abs(heHP({ tg }) - he)) tg = i; kq.bc = doi(b, Math.round(mauTuan({ tg }) * mau)); }
  if (dung(d)) kq.dt = doi(d, d.mhp * 1000); return kq;
}
export function docBC(x) { const W = Number.isInteger(x?.tuan) && docChung(x, BI_CANH); return W ? { tuan: x.tuan, ...W } : null; }
export function docDT(x) { const W = docChung(x, DIET_THE); return W && { ...W, cho: x.cho > 0 ? Math.min(DIET_THE.hoi, x.cho) : 0, ha: Number.isInteger(x.ha) && x.ha > 0 ? x.ha : 0 }; }
