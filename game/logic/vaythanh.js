// Quỷ Vây Thành. S.vt (có lưu): { muc: mức vây thành (0 là chưa đánh đêm nào), cao: mức cao nhất, cho: giây thật còn chờ, cap: cấp của 4 cổng, kq: kết quả đêm vừa rồi chưa nhận thưởng hoặc null }; h.cong: cổng người đó giữ (0 → 3), có lưu.
// S.r.vt (không lưu, tắt game giữa đêm thì lần sau có lại một đêm từ đầu): { t: giây từ 18:00, d: số đợt đã ra, muc, cho: { id: chỗ đứng }, cong: [{ hp, mhp, def, tt: giờ chờ của tháp, danh: đã bị đánh, vo }], ha: { id: số quái }, tong }
// Quái ở S.r.tran.quai, có vt: true, cg: cổng đang đánh. Người đang giữ cổng: h.r.st = 'vt', đứng yên một chỗ.
import { SO_TAY } from '../data/sotay.js';
import { ghiSK } from './sotay.js';
import { VT, HANG_VT, MUC_VT, KQ_VT, NANG_CONG, THUONG_VT, CONG_VT, LOI_VT } from '../data/vaythanh.js';
import { QUAI, NGUYEN_LIEU, TG_QUAI_MOI, QUAI_MOI, nhomQuai } from '../data/quai.js';
import { bacTG } from '../data/thegioi.js';
import { TOI, NGAY, laDem } from './thoigian.js';
import { luc, bay, trungDon, danhMotCon, danhGan, nhipDanh, satThuong, nhanEXP } from './san.js';
import { chiSo, dpsThe, trongTran, boViec, quyetDinh } from './thosan.js';
import { tongTB } from './trangbi.js';
import { demNV } from './nhiemvu.js';
import { demTT } from './thanhtuu.js';
import { chiaNL, quayDo, nhanDo } from './thamhiem.js';

const chon = (ds, R) => ds[Math.floor(R() * ds.length)], tong = (ds, f) => ds.reduce((a, x) => a + f(x), 0), GAN = h => danhGan(h, chiSo(h)), xaP = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
export const vtMoi = () => ({ muc: 0, cao: 0, cho: 0, cap: CONG_VT.map(() => 0), kq: null });
export const moVT = S => S.ct.hall >= VT.mo && trongTran(S).length >= VT.nguoi;
export const khoaVT = S => !!S.r?.vt;   // đang trong đêm vây thành: không gọi boss, xuống Ngục, vào bí cảnh, mở thế giới
export const theoVT = (S, h) => khoaVT(S) && h.o === 'tran' && !h.veCho && !h.r?.bc && !!S.r.vt.cho[h.id];
// Giây tới lúc trời tối kế tiếp, và tới đêm trăng máu kế tiếp
const denToi = S => (TOI - S.gio + NGAY) % NGAY;
export const denTM = S => { const d = denToi(S); return d + Math.ceil(Math.max(0, S.vt.cho - d) / NGAY - 1e-9) * NGAY; };
export const homNayTM = S => moVT(S) && !khoaVT(S) && !laDem(S.gio) && S.vt.cho <= denToi(S);

// --- mức ---
export const mauMuc = m => MUC_VT.hp * MUC_VT.tang ** (m - 1);
export function congMuc(m) { const A = MUC_VT.atk, i = A.findIndex(a => a[0] >= m), z = A[A.length - 1]; if (i < 0) return z[1] * MUC_VT.tang ** (m - z[0]); if (!i) return A[0][1]; const [a, x] = A[i - 1], [b, y] = A[i]; return x * (y / x) ** ((m - a) / (b - a)); }
export const mucVua = ds => Math.max(1, 1 + Math.round(Math.log(tong(ds, dpsThe) / ds.length / MUC_VT.dps) / Math.log(MUC_VT.tang)));

// --- tự chia cổng ---
export const nguoiCong = (S, i) => trongTran(S).filter(h => h.cong === i);
const thuong = h => chiSo({ ...h, r: null });   // chỉ số lúc thường, không tính chiêu đang bật
const suc = h => { const c = thuong(h); return Math.sqrt(dpsThe(h) * c.hp * (1 + c.def / 1000)); };
export const sucCong = S => CONG_VT.map((_, i) => tong(nguoiCong(S, i), suc));
function xep(S, ds) {   // người chưa có cổng, mạnh xếp trước: cổng nào cũng có người, có người đánh gần, rồi vào cổng đang yếu nhất
  const T = sucCong(S), cho = ds.map(h => [h, suc(h)]).sort((a, b) => b[1] - a[1]), vao = (x, i) => { x[0].cong = i; T[i] += x[1]; cho.splice(cho.indexOf(x), 1); }, thieu = f => { for (const i of CONG_VT.keys()) if (!nguoiCong(S, i).some(f)) { const x = cho.find(x => f(x[0])); if (x) vao(x, i); } };
  thieu(GAN); thieu(() => true);
  while (cho.length) { const x = cho[0], n = tongTB(x[0]).n, uu = n?.some(v => v > 0) ? n.indexOf(Math.max(...n)) : -1; vao(x, T.reduce((a, t, i) => t * (CONG_VT[i].nhom === uu ? .85 : 1) < T[a] * (CONG_VT[a].nhom === uu ? .85 : 1) ? i : a, 0)); }
}
export function chiaCong(S) { const ds = trongTran(S).filter(h => !(h.cong >= 0)); if (ds.length) xep(S, ds); }
// Trước đêm trăng máu: cổng yếu nhất chưa bằng một nửa cổng mạnh nhất thì chia lại từ đầu, chỉ giữ cách mới khi đều hơn
export function canCong(S) {
  chiaCong(S); const ti = () => { const T = sucCong(S); return Math.min(...T) / Math.max(...T); }, a = ti(); if (a >= VT.lech) return false;
  const ds = trongTran(S), cu = ds.map(h => h.cong); for (const h of ds) delete h.cong; xep(S, ds); if (ti() > a + .02) return true; ds.forEach((h, i) => { h.cong = cu[i]; }); return false;
}

// --- cổng và tháp canh ---
export const giaCong = n => ({ vang: NANG_CONG.vang * 2 ** (n - 1), thuong: NANG_CONG.thuong * n, hiem: NANG_CONG.hiem * n });
const loaiNL = (nhom, hiem) => Object.keys(NGUYEN_LIEU).filter(k => (nhom == null || NGUYEN_LIEU[k].quai >> 1 === nhom) && !!NGUYEN_LIEU[k].hiem === hiem);
const khoNL = (S, i, hiem) => loaiNL(CONG_VT[i].nhom, hiem).flatMap(k => Object.keys(S.kho).filter(id => id.startsWith(k + '.'))).sort((a, b) => a.split('.')[1] - b.split('.')[1]);   // bậc thấp đứng trước
export function xetCong(S, i) { const cap = S.vt.cap[i]; if (cap >= NANG_CONG.max) return null; const g = giaCong(cap + 1), co = h => tong(khoNL(S, i, h), id => S.kho[id]), a = co(false), b = co(true); return { ...g, coThuong: a, coHiem: b, duoc: moVT(S) && S.vang >= g.vang && a >= g.thuong && b >= g.hiem }; }
export function nangCong(S, i) {
  const x = CONG_VT[i] && xetCong(S, i); if (!x?.duoc) return false; S.vang -= x.vang;
  for (const [hiem, n] of [[false, x.thuong], [true, x.hiem]]) { let can = n; for (const id of khoNL(S, i, hiem)) { const l = Math.min(can, S.kho[id]); can -= l; if (!(S.kho[id] -= l)) delete S.kho[id]; if (!can) break; } }
  S.vt.cap[i]++; return true;   // đang trong đêm thì đêm sau mới tính
}
// Máu cổng, DEF, ATK mỗi phát của tháp theo những người giữ
export function soCong(S, i, ds = nguoiCong(S, i)) { const C = ds.map(thuong), cap = S.vt.cap[i], n = ds.length || 1; return { hp: Math.round(tong(C, c => c.hp) * (1 + NANG_CONG.mau * cap)), def: tong(C, c => c.def) / n, thap: Math.round(tong(C, c => c.atk) / n * NANG_CONG.thap * cap) }; }

// --- đêm trăng máu ---
const TRUOC = i => CONG_VT[i].ra[1] < 0 ? 60 : 34;   // người đánh gần đứng trước cổng chừng này; Cổng Tây Bắc quay lưng về phía người xem nên đứng xa hơn mới không bị cổng che
const cho = (i, k, n, ngoai) => { const C = CONG_VT[i], hang = Math.floor(k / 4), so = Math.min(4, n - hang * 4), le = (k % 4 - (so - 1) / 2) * (ngoai ? 28 : 34), ra = ngoai ? TRUOC(i) : -(C.ra[1] < 0 ? 34 : 62) - hang * 32; return { x: C.x + C.ra[0] * ra + C.doc[0] * le, y: C.y + C.ra[1] * ra + C.doc[1] * le, ngoai }; };
export function batDau(S, R = Math.random) {
  const W = S.vt, L = luc(S); if (khoaVT(S)) return false; if (W.kq) nhanKQ(S); canCong(S); const ds = trongTran(S); if (!W.muc) W.cao = W.muc = mucVua(ds);
  L.tran.quai = []; L.vt = { t: 0, d: 0, muc: W.muc, cho: {}, cong: [], ha: {}, tong: 0 };
  for (const i of CONG_VT.keys()) { const N = nguoiCong(S, i).sort((a, b) => a.id - b.id), ngoai = N.filter(GAN).slice(0, 4), trong = N.filter(h => !ngoai.includes(h)), c = soCong(S, i, N); L.vt.cong.push({ hp: c.hp, mhp: c.hp, def: c.def, thap: c.thap, tt: 1 + i * .3, danh: false, vo: false, rung: 0 }); for (const ds of [ngoai, trong]) ds.forEach((h, k) => { L.vt.cho[h.id] = cho(i, k, ds.length, ds === ngoai); }); }
  for (const h of ds) if (h.r && !h.r.bc && !h.veCho) { boViec(S, h, R); if (!h.chet) quyetDinh(S, h, R); }
  L.nv = [...(L.nv || []).filter(c => c !== L.cauTM), `Linh: “${chon(LOI_VT.toi, R)}”`]; return true;
}
const loaiVT = (S, nhom, R) => { const ds = Array.from({ length: S.tg >= TG_QUAI_MOI ? 9 : QUAI_MOI }, (_, i) => i).filter(l => nhom == null || nhomQuai(l) === nhom); return chon(ds, R); };
function raDot(S, V, d, R) {
  const T = S.r.tran; if (d) for (const h of trongTran(S)) if (h.r?.st === 'vt' && !h.chet) { const c = chiSo(h); h.hp = Math.min(c.hp, h.hp + c.hp * VT.hoi); bay(S, 'tran', h.r, 66, '+30% HP', '#8df0b0'); }
  V.cong.forEach((C, i) => {
    const n = nguoiCong(S, i).filter(h => theoVT(S, h)).length, G = CONG_VT[i]; if (C.vo || !n) return; C.danh = true;
    [...VT.them[d], ...Array(n * VT.moiNguoi).fill('thuong')].forEach((hang, k) => {
      const H = HANG_VT[hang], hp = Math.round(mauMuc(V.muc) * H.hp * (hang === 'thuong' ? 1 : n / VT.chuan)), xa = G.xa + (k / 3 | 0) * (G.xa < 200 ? 6 : 26), le = (k % 3 - 1) * 26 + (R() - .5) * 14;
      T.quai.push({ vt: true, cg: i, id: S.r.id++, khu: 'tran', loai: loaiVT(S, G.nhom, R), hang, hp, mhp: hp, atk: congMuc(V.muc) * H.atk, def: VT.def, x: G.x + G.ra[0] * xa + G.doc[0] * le, y: G.y + G.ra[1] * xa + G.doc[1] * le, hien: 0, o: 99, mat: 1, t: 1 + R(), bam: null, nham: null, st: {}, trung: 0, danh: 0, buoc: 0, nguyen: 0 });
    });
  });
  const n = V.cong.filter(C => C.danh && !C.vo).length; if (n) S.r.tin.push(`Đợt ${d + 1}: quỷ kéo tới ${n} cổng!`);
}
const giuCong = (S, i) => S.thoSan.filter(h => h.cong === i && h.r?.st === 'vt' && !h.chet);
function danhCong(S, C, i, m) {   // đứng sát thì đập, ở hàng sau thì ném đá
  const G = CONG_VT[i], n = (m.id % 5 - 2) * 11; if (xaP(m, G) > 45) S.r.tran.bay.push({ x: G.x + G.doc[0] * n, y: G.y + G.doc[1] * n - 26, tu: { x: m.x, y: m.y - 34 }, kieu: 'nemda', mau: '#8a8278', chu: '', vong: 1, t: 0 });
  C.hp -= satThuong(m.atk * (1 - Math.max(m.yeu?.he || 0, m.suy?.he || 0)), C.def) * VT.dap; C.rung = .25; if (C.hp > 0) return; C.hp = 0; C.vo = true; S.r.tin.push(`${G.ten} đã vỡ!`); if (S.r.vt.cong.filter(C => C.vo).length === 1) (S.r.nv ||= []).push(`Linh: “${chon(LOI_VT.vo, Math.random)}”`);
}
function buocQuaiVT(S, C, i, dt, R) {
  const G = CONG_VT[i], T = S.r.tran, ds = T.quai.filter(m => m.cg === i && m.hp > 0), N = giuCong(S, i), dau = N.some(h => S.r.vt.cho[h.id].ngoai) ? TRUOC(i) + 40 : 22;   // còn người đứng ngoài thì quái dừng trước mặt họ, không thì tới tận cổng
  ds.forEach((m, k) => {
    const nhip = nhipDanh(m, dt); m.hien += dt; for (const x of ['trung', 'danh', 'nguyen']) m[x] = Math.max(0, m[x] - dt); if (!nhip) return; m.t -= nhip;
    if (C.vo) { m.o = 99; m.nham = null; m.tan = (m.tan || 0) + dt; const s = 90 * dt; m.x -= G.ra[0] * s; m.y -= G.ra[1] * s; m.buoc += dt * 8; m.mat = G.ra[0] ? -Math.sign(G.ra[0]) : m.mat; return; }   // cổng vỡ: chạy vào cướp phá rồi rút
    const hang = Math.floor(k / 3), xa = Math.min(dau + hang * 28, G.xa + 5), cot = [0, -1, 1][k % 3] * 30 + (hang ? (m.id % 5 - 2) * 4 : 0), p = { x: G.x + G.ra[0] * xa + G.doc[0] * cot, y: G.y + G.ra[1] * xa + G.doc[1] * cot }, d = xaP(m, p); m.o = k;
    if (d > 4) { const s = Math.min(d, 105 * dt); if (Math.abs(p.x - m.x) > 2) m.mat = p.x > m.x ? 1 : -1; m.x += (p.x - m.x) / d * s; m.y += (p.y - m.y) / d * s; m.buoc += dt * 8; if (d > 30) return; }
    m.mat = G.ra[0] ? -Math.sign(G.ra[0]) : m.id % 2 ? 1 : -1; m.nham ??= 1; if (m.t > 0) return; m.t = VT.nhip; m.danh = .45;
    const h = k < Math.min(VT.hang, N.length) && (N.find(h => h.id === m.bam && !h.chet) || N.reduce((a, h) => h.chet || a && xaP(a.r, m) <= xaP(h.r, m) ? a : h, null)); if (h) { m.bam = h.id; trungDon(S, m, h, R); } else danhCong(S, C, i, m);
  });
  if (C.rung > 0) C.rung -= dt; if (!(C.thap > 0) || C.vo || (C.tt -= dt) > 0) return; const m = ds.filter(m => m.o < 12 && m.hp > 0)[0]; if (!m) return;   // tháp canh bắn con đứng đầu
  C.tt = NANG_CONG.nhipThap; C.ben = !C.ben; const [x, y] = G.thap[+C.ben], d = satThuong(C.thap, m.def); m.hp -= d; m.trung = .15; T.bay.push({ x: m.x, y: m.y - 20, tu: { x, y: y - 95 }, kieu: 'thap', mau: '#ffd9a0', chu: '', vong: 1, t: 0 }); bay(S, 'tran', m, 60, String(Math.round(d)), '#ffd9a0');
}
const loiHop = (h, ds) => danhGan(h, chiSo(h)) ? ds : ds.filter(c => !/kiếm|khiên/i.test(c));   // cung, trượng thì không nói chuyện kiếm, khiên
// Người đang giữ cổng: đứng yên, đánh con gần nhất; đánh gần chỉ với tới hai hàng quái đầu, đánh xa thì chờ quái lên tới cầu. No đủ, tâm trạng, thể lực không tụt.
export function buocGiu(S, h, dt, R) {
  const r = h.r, G = CONG_VT[h.cong], p = S.r.vt.cho[h.id]; r.t = Math.max(0, r.t - dt); r.x = p.x; r.y = p.y; r.giu ||= { sat: h.sat, mood: h.mood, sta: h.sta }; Object.assign(h, r.giu);
  const D = S.r.tran.quai.filter(m => m.cg === h.cong && m.hp > 0 && !m.tan && (GAN(h) ? xaP(m, r) < (p.ngoai ? 95 : 150) : xaP(m, G) < 175)); let m = D.find(m => m.id === r.mt) || D.reduce((a, q) => !a || xaP(q, r) < xaP(a, r) ? q : a, null); r.mt = m?.id; r.cho = !m;
  if (!r.noi && R() < dt * (m ? .02 : .012)) r.noi = { chu: chon(loiHop(h, LOI_VT[m ? 'danh' : 'doi']), R), t: 4 }; if (!m) { r.mat = G.ra[0] ? Math.sign(G.ra[0]) : h.id % 2 ? 1 : -1; return; }
  danhMotCon(S, h, m, dt, R); r.x = p.x; r.y = p.y; Object.assign(h, r.giu);
}
function ket(S, R) {
  const V = S.r.vt, W = S.vt, n = S.nhip, giu = V.cong.map(C => C.danh ? !C.vo : null), so = giu.filter(x => x).length, vo = giu.filter(x => x === false).length, du = so === CONG_VT.length, b = bacTG(S), nl = {}, them = (id, x) => { nl[id] = (nl[id] || 0) + x; };
  const muc = Math.max(1, V.muc + (du ? V.cong.every(C => C.hp >= C.mhp * KQ_VT.trangVen) ? KQ_VT.tron : KQ_VT.du : vo && so < 2 ? KQ_VT.thua : 0)), moi = muc > W.cao;
  giu.forEach((x, i) => { if (x) for (const [hiem, sl] of [[false, THUONG_VT.thuong], [true, THUONG_VT.hiem]]) for (const [id, k] of chiaNL(sl, loaiNL(CONG_VT[i].nhom ?? Math.floor(R() * 3), hiem), R)) if (k) them(id + '.' + b, k); });
  const gan = n.t < 60 ? 0 : VT.buGio / n.t, nhat = Object.entries(V.ha).sort((a, b) => b[1] - a[1])[0], ten = nhat && S.thoSan.find(h => h.id === +nhat[0])?.ten;
  for (const h of trongTran(S)) { const cu = n.xp[h.id]; if (!(cu > 0) || !gan) continue; nhanEXP(S, h, cu * gan); n.xp[h.id] = cu; }   // bù EXP cả đêm không đi săn, không tính vào thu nhập gần đây
  W.kq = { muc: V.muc, moi: muc, giu, mau: V.cong.map(C => +(C.hp / C.mhp).toFixed(3)), tong: V.tong, nhat: ten ? [ten, nhat[1]] : null, vang: Math.max(0, Math.round(n.vang * gan)), da: so * THUONG_VT.da + (du ? THUONG_VT.duDa : 0) + (moi ? THUONG_VT.mucDa : 0), nl, quy: du ? quayDo(THUONG_VT.quy, R) : {}, kyLuc: moi };
  W.muc = muc; if (moi) W.cao = muc; W.cho = VT.cho; if (du) demTT(S, 'sg'); for (const m of S.r.tran.quai) m.hp = Math.min(m.hp, 0); S.r.tran.quai = []; S.r.vt = null;
  for (const h of S.thoSan) if (h.r && (h.r.st === 'vt' || h.r.st === 'di' && h.r.dich === 'cong')) Object.assign(h.r, { st: 'ranh', d: [], t: .5 + R() * 2, cho: false, giu: null, mt: null });
  (S.r.nv ||= []).push(du ? `Linh: “${chon(LOI_VT.thang, R)}”` : `Trời sáng, giữ được ${so} trên ${so + vo} cổng`);
}
export function nhanKQ(S) { const k = S.vt.kq; if (!k) return null; S.vang += k.vang; S.da += k.da; nhanDo(S, [...Object.entries(k.nl), ...Object.entries(k.quy)]); S.vt.kq = null; return k; }

export function buocVT(S, dt, R = Math.random) {
  const L = luc(S), T = L.tran, W = S.vt, dem = laDem(S.gio), toi = dem && L.demCu === false; L.demCu = dem; W.cho = Math.max(0, W.cho - dt); if (T.bay.length) { for (const b of T.bay) b.t += dt; T.bay = T.bay.filter(b => b.t < .9); }
  if (!L.vt) {
    if ((L.xetVT = (L.xetVT || 0) - dt) <= 0) { L.xetVT = 1; if (moVT(S)) { chiaCong(S); const nay = homNayTM(S); if (nay && !L.baoTM) { canCong(S); (L.nv ||= []).push(L.cauTM = `Linh: “${chon(LOI_VT.sang, R)}”`); } L.baoTM = nay; } }
    if (toi && W.cho <= 0 && !L.boss && moVT(S)) batDau(S, R); return;   // đang đánh boss thì dời sang đêm sau
  }
  const V = L.vt; V.t += dt; if (V.d < VT.dot.length && V.t >= VT.dot[V.d]) raDot(S, V, V.d++, R); V.cong.forEach((C, i) => buocQuaiVT(S, C, i, dt, R));
  for (const m of T.quai) if (m.hp <= 0) { V.tong++; S.haQuai++; demNV(S, 'kill'); ghiSK(S, m.loai, QUAI[m.loai], SO_TAY.vay); if (m.hang === 'tinhanh') demNV(S, 'el'); else if (m.hang === 'thulinh') demNV(S, 'ld'); const ke = Object.entries(m.st).sort((a, b) => b[1] - a[1])[0], h = ke && S.thoSan.find(h => h.id === +ke[0]); if (h) { h.ha++; V.ha[h.id] = (V.ha[h.id] || 0) + 1; } }
  T.quai = T.quai.filter(m => m.hp > 0 && !(m.tan > 2.5)); if (V.t >= VT.het || V.cong.every(C => C.vo) || V.d === VT.dot.length && !T.quai.length) ket(S, R);   // đánh lui hết đợt cuối thì xong sớm
}

export function docVT(x) {
  const M = vtMoi(); if (!x || typeof x !== 'object') return M; const so = (v, b = 1e15) => Number.isFinite(v) ? Math.min(b, Math.max(0, Math.floor(v))) : 0, k = x.kq, cao = so(x.cao, 1000);
  M.muc = Math.min(so(x.muc, 1000), cao); M.cao = cao; M.cho = Number.isFinite(x.cho) ? Math.min(VT.cho, Math.max(0, x.cho)) : 0; M.cap = M.cap.map((_, i) => so(x.cap?.[i], NANG_CONG.max));
  if (k && typeof k === 'object' && Array.isArray(k.giu)) { const do_ = o => Object.fromEntries(Object.entries(o && typeof o === 'object' ? o : {}).filter(([id, n]) => /^[a-zA-Z]+(\.\d{1,2})?$/.test(id) && Number.isInteger(n) && n > 0)); M.kq = { muc: so(k.muc), moi: so(k.moi), giu: M.cap.map((_, i) => typeof k.giu[i] === 'boolean' ? k.giu[i] : null), mau: M.cap.map((_, i) => Number.isFinite(k.mau?.[i]) ? k.mau[i] : 0), tong: so(k.tong), nhat: Array.isArray(k.nhat) ? [String(k.nhat[0]).slice(0, 20).replace(/[<>&"]/g, ''), so(k.nhat[1])] : null, vang: so(k.vang), da: so(k.da, 1e4), nl: do_(k.nl), quy: do_(k.quy), kyLuc: k.kyLuc === true }; }
  return M;
}
