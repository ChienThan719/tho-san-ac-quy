// Ba khu săn: quái, đánh nhau, phần thưởng. Quái nằm trong S.r nên không vào bản lưu.
import { demNV } from './nhiemvu.js';
import { KHU, DS_KHU, QUAI, khuCuaQuai, khuTheoCap, HANG, TI_LE_BIEN_DI, TINH_ANH, THU_LINH, SO_QUAI, NHIP_QUAI, TAM_QUAI, CHAY_QUAI, DAO_QUAI, CHAM, DEM, EXP_DUNG_KHU, EXP_QUA_CAP, DA_ROI, NGUYEN_LIEU, ROI, TG_QUAI_MOI, QUAI_MOI, nhomQuai, TINH_CHAT, ROI_TC } from '../data/quai.js';
import { NGHE, TINH_CACH, CAP_MAX, HAO_THE_LUC, HET_THE_LUC } from '../data/thosan.js';
import { ROI_DA, HIEU_LUC, tenVP } from '../data/trangbi.js';
import { TT7, TEN_TT, BO7 } from '../data/nguyetthuc.js';
import { CHIEU8 } from '../data/vukhi8.js';
import { heHP, heCong, heVang, heRoi, THUC_TINH } from '../data/thegioi.js';
import { laDem } from './thoigian.js';
import { demYC } from './bangtin.js';
import { nhanVang } from './kinhte.js';
import { chiSo, dpsThuong, hao, canEXP, veLinhHon, noi, nhipChan, vungDon } from './thosan.js';
import { thangBoss } from './boss.js';
import { BOSS } from '../data/boss.js';
import { CANH_BC } from '../data/bicanh.js';
import { bacTG } from '../data/thegioi.js';
import { ROI_NANG, HIEU_TA } from '../data/nangdo.js';
import { tungChieu, noiTai, noiTai4, phanQuyet } from './chieu.js';
import { AN_KY, N3 } from '../data/kynang.js';
import { duAnKy } from './hocvien.js';
import { CONG_TRAN, troiCua } from './thosan.js';
import { ghiSK } from './sotay.js';
import { kMua, haLe } from './mua.js';
import { TUAN } from '../data/tuan.js';
import { kTuan } from './tuan.js';
import { LE, MUA } from '../data/mua.js';
import { themVien, themSach } from './nangct.js';
import { heNhat } from './thuoc.js';
import { NGUC, DS_NHANH3 } from '../data/nguc.js';

const BAI = { rx: 620, ry: 320 };   // bãi săn hình bầu dục quanh KHU[khu].bai
export const trongBai = (p, khu) => Math.hypot((p.x - KHU[khu].bai.x) / BAI.rx, (p.y - KHU[khu].bai.y) / BAI.ry) <= 1.001;
export const vaoBau = (p, B) => { const k = Math.hypot((p.x - B.x) / B.rx, (p.y - B.y) / B.ry); return k <= 1 ? p : { x: B.x + (p.x - B.x) / k, y: B.y + (p.y - B.y) / k }; };   // kéo p vào trong hình bầu dục B
const vaoBai = (p, khu) => vaoBau(p, { ...KHU[khu].bai, ...BAI });
export function choSan(R, khu) { const TAM = KHU[khu].bai, a = R() * 6.283, k = Math.sqrt(R()); return { x: TAM.x + Math.cos(a) * BAI.rx * k, y: TAM.y + Math.sin(a) * BAI.ry * k }; }

// S.r: id quái kế tiếp, tin chờ báo, trận boss (logic/boss.js), và mỗi khu { quai, sinh, bay }
export const luc = S => S.r ||= { id: 1, tin: [], boss: null, vt: null, tran: { quai: [], bay: [] }, bi: { quai: [], bay: [], luot: null }, dt: { quai: [], bay: [], luot: null }, ng: { quai: [], bay: [], luot: null, kq: null }, ...Object.fromEntries(DS_KHU.map(k => [k, { quai: [], sinh: 0, bay: [] }])) };
export const taiKhu = (S, k) => luc(S)[k];
export const khuCua = h => h.khu || khuTheoCap(h.cap);   // khu được giao, không thì tự chọn theo cấp
export const dangSan = (S, k) => S.thoSan.filter(h => h.r?.st === 'san' && (!k || h.r.c === k));
const xa = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const buocToi = (o, p, s) => { const d = xa(o, p); if (d < .5) return; const k = Math.min(1, s / d); if (Math.abs(p.x - o.x) > .5) o.mat = p.x > o.x ? 1 : -1; o.x += (p.x - o.x) * k; o.y += (p.y - o.y) * k; };
export const bay = (S, k, o, cao, chu, mau, to) => { const b = taiKhu(S, k).bay; if (b.length > 40) b.shift(); b.push({ x: o.x, y: o.y - cao, chu, mau, to, t: 0 }); };
export const satThuong = (atk, def) => atk * 1000 / (1000 + def);
export const tenQuai = m => m.mua ? MUA[m.mua].quai : m.ten ? m.ten : (m.hang === 'thuong' ? '' : HANG[m.hang].ten + ' ') + QUAI[m.loai];

// --- quái ---
export function sinhQuai(S, R = Math.random, ep, khu = ep ? khuCuaQuai(ep.loai) : 'rung') {
  const g = taiKhu(S, khu), K = KHU[khu], loai = ep?.loai ?? (S.tg >= TG_QUAI_MOI ? QUAI_MOI + Math.floor(R() * 3) : DS_KHU.indexOf(khu) * 2 + (R() < .5 ? 0 : 1)), con = k => g.quai.filter(m => m.hang === k).length; let hang = ep?.hang || 'thuong';
  if (!ep) for (const [so, L, k] of [[S.demTL, THU_LINH, 'thulinh'], [S.dem, TINH_ANH, 'tinhanh']]) if (hang === 'thuong' && so[loai] >= L.moi) { so[loai] = 0; if (R() < L.tiLe && con(k) < L.toiDa) hang = k; }
  const mua = ep ? ep.mua || '' : hang === 'thuong' && kMua(S) && R() < LE.quai.tiLe ? kMua(S) : '';   // quái mùa thay chỗ một con thường
  if (!ep && !mua && hang === 'thuong') { const x = R(), p = TI_LE_BIEN_DI * (CONG_TRAN.troi?.bienDi || 1); hang = x < p ? 'xanh' : x < 2 * p ? 'do' : 'thuong'; }
  const H = HANG[hang], bac = heCong(S), dem = laDem(S.gio) ? DEM : 1, n = dem * bac, hp = Math.round(K.hp * H.hp * (mua ? LE.quai.hp : 1) * dem * heHP(S)), p = choSan(R, khu);
  const m = { id: S.r.id++, khu, loai, hang, hp, mhp: hp, atk: K.atk * H.atk * n, def: K.def * bac, x: p.x, y: p.y, mat: R() < .5 ? 1 : -1, t: 1, dao: 0, di: null, bam: null, st: {}, trung: 0, danh: 0, buoc: 0, nguyen: 0, ...(mua && { mua }) };
  g.quai.push(m); if (mua) S.r.tin.push(`${tenQuai(m)} chạy lạc vào ${K.ten}!`); else if (hang !== 'thuong') S.r.tin.push(`${tenQuai(m)} xuất hiện ở ${K.ten}!`); return m;
}
// Giây trôi qua cho nhịp đánh của quái: 0 khi đang choáng (hoaDa: choáng do hóa đá, để vẽ) hoặc hoảng loạn (m.hoang), chậm lại khi bị giảm tốc đánh. m.cham: { t, he }; m.them: { t, he } nhận thêm sát thương; m.yeu: { t, he } giảm ATK và né tránh; m.neGiam: giảm thêm né tránh; m.loa: lóa mắt, đòn thường dễ đánh trượt
export function nhipDanh(m, dt) {
  if (m.them && (m.them.t -= dt) <= 0) m.them = null; if (m.yeu && (m.yeu.t -= dt) <= 0) m.yeu = null; if (m.hoaDa > 0) m.hoaDa -= dt; const hoang = m.hoang > 0, k = m.cham ? 1 - m.cham.he : 1; if (m.cham && (m.cham.t -= dt) <= 0) m.cham = null; for (const k of ['suy', 'chu', 'loa', 'neGiam']) if (m[k] && (m[k].t -= dt) <= 0) m[k] = null;
  if (hoang) m.hoang -= dt; if (m.choang > 0) { m.choang -= dt; return 0; } return hoang ? 0 : dt * k;
}
// Quái hoảng loạn chạy xa người gần nhất, không ra khỏi bãi B. Gọi khi nhipDanh trả về 0.
export function chayTron(m, ds, dt, B) {
  if (!(m.hoang > 0) || m.choang > 0) return; const h = ds.reduce((a, h) => h.chet || a && xa(a.r, m) <= xa(h.r, m) ? a : h, null); if (!h) return;
  const dx = m.x - h.r.x || 1, dy = m.y - h.r.y, d = Math.hypot(dx, dy), p = vaoBau({ x: m.x + dx / d * CHAY_QUAI * dt, y: m.y + dy / d * CHAY_QUAI * dt }, B); m.mat = dx > 0 ? 1 : -1; m.x = p.x; m.y = p.y; m.buoc += dt * 8;
}
// Quái đánh trúng (ai: con quái thật, khi m là bản sao đòn lớn của boss): né, giảm sát thương, rồi lá chắn đỡ trước HP.
export function trungDon(S, m, h, R) {
  const c = chiSo(h), t = TINH_CACH[h.tc][2], r = h.r, P = c.n4.p; if (m.loa && !m.ai && R() < m.loa.he) return bay(S, m.khu, r, 50, 'Trượt', '#bfe3ff'); if (R() * 100 < c.eva) return bay(S, m.khu, r, 50, 'Né', '#bfe3ff');
  if (!(r.mien > 0) && c.db.hySinh && R() < c.db.hySinh) r.mien = HIEU_TA.mien; if (r.mien > 0) return bay(S, m.khu, r, 50, 'Miễn nhiễm', '#ffe9a8');
  let d = satThuong(m.atk * (1 - Math.max(m.yeu?.he || 0, m.suy?.he || 0)), c.def) * (1 + (t.taken || 0)) * (1 - (c.db.giamThan || 0)) * (1 - (c.db.danhDu || 0)); if (c.db.giamST && R() < c.db.giamST) d *= 1 - HIEU_LUC.giamST;
  if (c.giap) (m.ai || m).cham = { t: c.kn[1].tgGiam, he: c.giap }; if (c.kn[2].tiLeChan && R() < c.kn[2].tiLeChan) d *= 1 - c.kn[2].chanPhan; d *= (1 - (c.n2.giamSTNhan || 0)) * (1 - (r.n3 > 0 && c.n3.giamSTNhan || 0)) * (1 - (r.kg?.he || 0)) * (1 - (r.xt?.he || 0)) * (1 - (c.n4.giamSTNhan || 0)) * (1 - (r.kien?.he || 0)) * (1 - (r.hap?.giam || 0)) * (1 - (c.tt.giamSTNhan || 0)) * (1 - (c.n3.giamTT || 0)) * (r.ng?.nhan ?? 1);
  d *= (1 - (r.hl?.[1] > 0 && P.giamKN2 || 0)) * (1 - (P.giamQuy || 0)); for (const k of ['luc', 'bong', 'thoat', 'satDa']) if (r[k]) d *= 1 - r[k].he;   // nút nghề 4
  for (const k of ['khien', 'lop']) if (r[k]) { const do_ = Math.min(r[k].hp, d); d -= do_; if ((r[k].hp -= do_) <= 0) r[k] = null; }
  h.hp -= d; h.mood = Math.max(0, h.mood - hao(h, c, 'moodD'));
  bay(S, m.khu, r, 50, d ? '-' + Math.round(d) : 'Đỡ', d ? '#ff9a8c' : '#8fd0ff'); khienTrang(S, h, c); if (h.hp <= 0) veLinhHon(S, h, R, tenQuai(m));
}
function buocQuai(S, m, dt, R, ds) {
  const nhip = nhipDanh(m, dt); m.t -= nhip; for (const k of ['trung', 'danh', 'nguyen']) m[k] = Math.max(0, m[k] - dt); if (!nhip) return chayTron(m, ds, dt, { ...KHU[m.khu].bai, ...BAI }); if (m.mua) return buocLac(m, nhip, R);
  let h = ds.find(h => h.id === m.bam); if (!h) { m.bam = null; h = ds.find(h => xa(h.r, m) < TAM_QUAI); if (h) m.bam = h.id; }
  if (!h) {
    if ((m.dao -= dt) <= 0) { m.dao = 2 + 3 * R(); m.di = vaoBai({ x: m.x + (R() - .5) * 100, y: m.y + (R() - .5) * 70 }, m.khu); }
    if (m.di && xa(m, m.di) > 1) { buocToi(m, m.di, DAO_QUAI * dt); m.buoc += dt * 4; } return;
  }
  const H = HANG[m.hang]; if (xa(m, h.r) > (CHAM + 4) * H.to) { buocToi(m, { x: h.r.x + (m.x < h.r.x ? -1 : 1) * CHAM * H.to, y: h.r.y + (m.id % 3 - 1) * 12 }, CHAY_QUAI * dt); m.buoc += dt * 8; return; }
  m.mat = h.r.x > m.x ? 1 : -1; if (m.t > 0) return; m.t = NHIP_QUAI; m.danh = .45; trungDon(S, m, h, R);
}

// Quái mùa không đánh ai: đi thơ thẩn, trúng đòn thì chạy trốn một đoạn, đứng thở rồi mới chạy tiếp
function buocLac(m, dt, R) {
  const Q = LE.quai, dau = m.hp < (m.hpCu ?? m.hp); m.hpCu = m.hp; m.t = 9; m.nghi = Math.max(0, (m.nghi || 0) - dt); if (dau && !(m.chay > 0) && !(m.nghi > 0)) { m.chay = Q.chay; m.nghi = Q.chay + Q.nghi; m.di = choSan(R, m.khu); }
  if (m.chay > 0) { m.chay -= dt; if (xa(m, m.di) < 4) m.di = choSan(R, m.khu); buocToi(m, m.di, Q.toc * dt); m.buoc += dt * 8; return; }
  if ((m.dao -= dt) <= 0) { m.dao = 2 + 3 * R(); m.di = vaoBai({ x: m.x + (R() - .5) * 100, y: m.y + (R() - .5) * 70 }, m.khu); } if (m.di && m.bam == null && xa(m, m.di) > 1) { buocToi(m, m.di, DAO_QUAI * dt); m.buoc += dt * 4; }
}

// --- thợ săn ---
// Một cú trúng quái: chí mạng, dòng phụ trang bị, hút máu. Trả về sát thương gây ra.
// Nhân theo mục tiêu, chung cho đòn thường và chiêu vũ khí; bỏ qua một phần DEF.
export const nhanMT = (h, m, c) => { const E = c.db; return (1 + (m.boss || m.de || m.mua ? 0 : c.nhom[nhomQuai(m.loai)])) * (1 + (m.boss ? E.stBoss || 0 : E.stQuai || 0)) * (m.nguyen > 0 ? 1 + HIEU_LUC.nguyen.them : 1) * (E.tracAn && h.hp < c.hp * E.tracAn ? 1 + HIEU_TA.tracAn : 1) * (m.cham ? 1 + (c.kn[2].stThemQuaiBiCham || 0) : 1) * (m.them ? 1 + m.them.he : 1) * (c.n4.p.dietMa && !m.boss && !m.de && !m.mua ? 1 + (nhomQuai(m.loai) ? c.n4.p.dietMa2 : c.n4.p.dietMa) : 1) * (h.r?.ng?.gay ?? 1); };
export const neDon = m => m.ne > 0 && Math.random() < m.ne * (1 - (m.yeu?.he || 0) - (m.neGiam?.he || 0));   // chỉ quái trong Ngục Sâu biết né
export const cdMT = (m, c) => c.cdmg / 100 + (m.chu?.he || 0);   // chu: đất nguyền rủa của Huyết Chú Thương
export const datKhien = (r, hp, t, k = 'khien') => { if (!r[k] || hp >= r[k].hp) r[k] = { hp, t }; };   // khiên không cộng dồn, giữ khiên lớn hơn; 'lop' là lớp bảo vệ riêng của Ánh Sáng của Sự Sống, mất sau khiên
// Bộ Nguyệt Thực 3 món: HP xuống thấp thì có khiên. Gọi sau mỗi lần mất máu.
export function khienTrang(S, h, c) {
  const r = h.r, b = BO7[3], hp = c.hp * b.khien; if (c.bo < 3 || h.hp <= 0 || h.hp >= c.hp * b.nguong || r.choTrang > 0 || r.khien?.hp >= hp) return;
  r.choTrang = b.cho; datKhien(r, hp, b.tg); bay(S, r.c, r, 82, 'Khiên trăng', '#d9d0ff');
}
export const defCon = (m, c) => m.def * (1 - (c.db.xuyen || 0));
export const matMau = (S, h, m, c, d, chu, mau, to) => { if (!d) { bay(S, m.khu, m, 52 * HANG[m.hang].to, 'Né', '#bfe3ff'); return 0; } if (c.db.hutMau) h.hp = Math.min(c.hp, h.hp + Math.min(d, m.hp) * c.db.hutMau); m.hp -= d; m.trung = .15; m.st[h.id] = (m.st[h.id] || 0) + d; m.bam ??= h.id; bay(S, m.khu, m, 52 * HANG[m.hang].to, chu + Math.round(d), mau, to); return d; };
function trung(S, h, m, c, R) {
  const xuyen = c.xuyen3 > 0 && R() < c.xuyen3; if (!xuyen && neDon(m)) return matMau(S, h, m, c, 0);
  const tr = troiCua(h); if (tr && !xuyen && R() < tr.truot) { bay(S, m.khu, m, 52 * HANG[m.hang].to, 'Trượt', '#bfe3ff'); return 0; }   // trời xấu thì đòn thường dễ trượt
  const P = c.n4.p, E = c.db, cm = E.luonCrit || R() * 100 < c.crit, x3 = E.x3 && R() < E.x3;
  const d = satThuong(c.atk + (xuyen ? c.atkGoc * (P.atkXuyen || 0) : 0), xuyen ? 0 : defCon(m, c)) * (cm ? 1 + cdMT(m, c) : 1) * (1 + (E.stThem || 0)) * nhanMT(h, m, c) * (x3 ? 3 : 1) * (cm ? 1 : m.giam || 1) * (1 + (E.than || 0)) * (1 + (E.congLy || 0)) * (1 + (c.stThuong || 0)) * (c.n3.stDon || 1), z = c.kn[2];
  if (z.hutMau) h.hp = Math.min(c.hp, h.hp + Math.min(d, m.hp) * z.hutMau); if (cm && z.congDon) h.r.satY = { n: Math.min(z.congDon, (h.r.satY?.n || 0) + 1), t: z.tgTocDanh };
  if (c.choang && !m.boss && R() < c.choang) { m.choang = c.kn[1].choang; bay(S, m.khu, m, 66 * HANG[m.hang].to, 'Choáng', '#ffe07a'); }
  if (cm && E.tamLinh && !(h.r.tamLinh > 0) && R() < E.tamLinh) { h.r.tamLinh = HIEU_TA.tamLinh.cho; h.hp = Math.min(c.hp, h.hp + c.hp * HIEU_TA.tamLinh.hp); bay(S, m.khu, h.r, 66, 'Tâm Linh', '#8df0b0'); }
  matMau(S, h, m, c, d, x3 ? '×3 ' : '', x3 ? '#ff9f43' : cm ? '#ffd45a' : '#ffffff', cm || x3);
  if (c.n2.donTayTrai && m.hp > 0) { const t = d * c.n2.donTayTrai; if (z.hutMau) h.hp = Math.min(c.hp, h.hp + Math.min(t, m.hp) * z.hutMau); matMau(S, h, m, c, t, '', '#ffb08a'); }   // Song Thủ Kiếm
  if (xuyen && P.vetThuong) datMuc(m, 'them', P.tgVet, P.vetThuong);
}
// Chiêu của vũ khí bậc 6 và kỹ năng tính theo DPS, không ăn theo Cuồng nộ (def: DEF còn lại, 0 là bỏ qua): he lần DPS đòn thường (đã gồm chí mạng trung bình), vẫn trừ DEF và tính dòng theo mục tiêu.
// chac: bỏ qua né tránh
export function chieu(S, h, m, c, he, mau, def = defCon(m, c), chac = false) {
  if (!chac && neDon(m)) return matMau(S, h, m, c, 0);
  const p = Math.min(100, c.crit) / 100, cd = cdMT(m, c), giam = (p * (1 + cd) + (1 - p) * (m.giam || 1)) / (1 + p * cd);
  return matMau(S, h, m, c, satThuong(dpsThuong({ ...c, cdmg: cd * 100, aspd: c.aspdGoc, stThuong: 0 }) * he, def) * nhanMT(h, m, c) * giam, '', mau, true);
}
// Mọi con còn sống quanh điểm p, kể cả boss và đệ
export const quanh = (S, k, p, hep = 1) => [...taiKhu(S, k).quai, ...(k === BOSS.khu && S.r.boss ? [S.r.boss.m, ...S.r.boss.de] : CANH_BC.includes(k) ? [S.r[k].luot?.m] : [])].filter(m => m && m.hp > 0 && Math.hypot(m.x - p.x, (m.y - p.y) / .6) <= HIEU_LUC.tam * hep);
function danhLan(S, h, k, p, c, he, mau) { const ds = quanh(S, k, p), b = taiKhu(S, k).bay; for (const m of ds) chieu(S, h, m, c, he, mau); b.push({ x: p.x, y: p.y, vong: HIEU_LUC.tam, mau, chu: '', t: 0 }); return ds; }
// Đệ của boss, quái trong Ngục và quái vây thành tính riêng, ở logic/boss.js, logic/nguc.js, logic/vaythanh.js
export const haGuc = (S, ds, h, R) => { for (const m of new Set(ds)) if (m.hp <= 0 && !m.de && !m.ng && !m.vt) (m.boss ? thangBoss : haQuai)(S, m, h, R); };
// Choáng, hóa đá, hoảng loạn: boss miễn. Giảm tốc đánh và nhận thêm sát thương: không cộng dồn, giữ mức mạnh hơn.
export const lamChoang = (m, tg, da) => { if (m.boss) return; m.choang = Math.max(m.choang || 0, tg); if (da) m.hoaDa = tg; };
export const lamHoang = (S, m, tg) => { if (m.boss || m.hp <= 0) return; m.hoang = Math.max(m.hoang || 0, tg); bay(S, m.khu, m, 66 * HANG[m.hang].to, 'Hoảng loạn', '#c79bff'); };
export const datMuc = (m, k, t, he) => { if (!m[k] || he >= m[k].he) m[k] = { t: he === m[k]?.he ? Math.max(t, m[k].t) : t, he }; };
// Chiêu Diệt Thế của vũ khí bậc 8: đánh lan quanh m, kèm phần riêng của nghề. p: chỗ vẽ, Tường Tro Tàn dựng quanh Hiệp sĩ khi đứng gần
function dietThe(S, h, m, c) {
  const x = CHIEU8[h.nghe], ds = quanh(S, m.khu, m), p = x.khien && xa(h.r, m) < 60 ? h.r : m; taiKhu(S, m.khu).bay.push({ x: p.x, y: p.y, tu: { x: h.r.x, y: h.r.y }, kieu: x.kieu, vong: HIEU_LUC.tam, mau: x.mau, chu: '', t: 0 });
  for (const q of ds) { if (!chieu(S, h, q, c, CHIEU8.dps * (x.nhan && !q.boss && q.hp < q.mhp * x.nguong ? x.nhan : 1), x.mau)) continue; if (x.them) datMuc(q, 'them', x.tg, x.them); if (x.giamAtk) datMuc(q, 'suy', x.tg, x.giamAtk); if (x.choang) lamChoang(q, x.choang); }
  if (x.khien) datKhien(h.r, c.hp * x.khien, x.tg); return ds;
}
// Đòn đánh thường: có dòng đòn kép thì trúng 2 lần, mỗi lần 100% sát thương (kỹ năng không tính).
export function danhThuong(S, h, m, c, R) {
  const r = h.r, E = c.db, L = HIEU_LUC, bao = (chu, mau) => bay(S, m.khu, r, 66, chu, mau);
  if (E.laChan && R() < E.laChan) { datKhien(r, c.hp * L.laChan.hp, L.laChan.tg); bao('Lá chắn', '#8fd0ff'); }
  if (E.nguyen && R() < E.nguyen) { m.nguyen = L.nguyen.tg; bay(S, m.khu, m, 66 * HANG[m.hang].to, 'Nguyền rủa', '#c79bff'); }
  if (E.cuongNo && R() < E.cuongNo) { if (!(r.cuong > 0)) bao('Cuồng nộ', '#ff8a5c'); r.cuong = L.cuongNo.tg; }
  if (E.trangThai && R() < E.trangThai) { if (!(r.tt > 0)) bao(TEN_TT[h.nghe], '#d9d0ff'); r.tt = TT7.tg; }
  if (E.auraDoc && R() < E.auraDoc) { if (r.aura) r.aura.t = L.auraDoc.tg; else { r.aura = { t: L.auraDoc.tg, nhip: L.auraDoc.nhip }; bao('Aura độc', '#8fe06a'); } }
  trung(S, h, m, c, R); if (E.kep && m.hp > 0) trung(S, h, m, c, R); const ds = [m], z = c.kn[2];
  if (z.tiLeMuiThem && m.hp > 0 && R() < z.tiLeMuiThem) trung(S, h, m, c, R);   // mũi tên thêm của Thiện Xạ
  if (c.n4.p.vuDieu && m.hp > 0 && R() < c.n4.p.vuDieu) { bao('Vũ Điệu Kiếm', '#ffe9a8'); for (let i = 0; i < c.n4.p.soDon && m.hp > 0; i++) trung(S, h, m, c, R); }
  if (E.muaDoc && R() < E.muaDoc) { bao('Mưa độc', '#8fe06a'); ds.push(...danhLan(S, h, m.khu, m, c, L.muaDoc.he, '#8fe06a')); }
  if (E.lanNguyen && R() < E.lanNguyen) { bao('Nguyền rủa', '#c79bff'); ds.push(...danhLan(S, h, m.khu, m, c, L.lanNguyen.he, '#c79bff')); }
  if (E.nanhDoc && m.hp > 0 && R() < E.nanhDoc) { bao('Nanh độc', '#8fe06a'); chieu(S, h, m, c, L.nanhDoc.he, '#8fe06a'); }
  if (E.dietThe && R() < E.dietThe) { bao(CHIEU8[h.nghe].ten, CHIEU8[h.nghe].mau); ds.push(...dietThe(S, h, m, c)); }
  if (h.n2) ds.push(...noiTai(S, h, m, c, R)); if (h.n4) ds.push(...noiTai4(S, h, m, c, R));
  haGuc(S, ds, h, R);
}
export function buocSan(S, h, dt, R) {
  const r = h.r, g = taiKhu(S, r.c); r.t = Math.max(0, r.t - dt);
  let m = g.quai.find(m => m.id === r.mt && m.hp > 0);
  if (!m || m.bam !== h.id) { const D = g.quai.filter(m => m.hp > 0), gan = D.filter(m => m.bam === h.id), tot = (gan.length ? gan : m ? [m] : D).reduce((a, b) => !a || xa(b, r) < xa(a, r) ? b : a, null); m = tot; if (tot && r.mt !== tot.id && HANG[tot.hang].mau) noi(h, tot.hang === 'thulinh' ? 'thuLinh' : 'to', R); if (tot?.mua && r.mt !== tot.id && !r.noi) noi(h, 'gap_' + tot.mua, R); r.mt = m?.id; }
  if (m) danhMotCon(S, h, m, dt, R);
}
// Lại gần rồi đánh một con quái hoặc boss.
export const danhGan = (h, c) => c.n3.canChien || !c.n3.danhXa && NGHE[h.nghe].tam < 40;
export function danhMotCon(S, h, m, dt, R) {
  const r = h.r, c = chiSo(h), gan = danhGan(h, c), tam = gan ? CHAM : c.n3.danhXa ? N3.xa : (NGHE[h.nghe].tam + (c.kn[2].tamDanh || 0)) * (1 - (troiCua(h)?.tam || 0)), to = HANG[m.hang].to;
  if (r.aura && (r.aura.nhip -= dt) <= 0) { const A = HIEU_LUC.auraDoc; r.aura.nhip += A.nhip; haGuc(S, danhLan(S, h, r.c, r, c, A.he, '#8fe06a'), h, R); if (m.hp <= 0) return; }
  const toiTam = r.st === 'vt' || xa(r, m) <= tam * (gan ? to : 1) + 2; if (r.n3 > 0 && c.n3.tiLeMoiGiay && (r.n3t -= dt) <= 1e-9) { r.n3t += 1; if (toiTam && R() < c.n3.tiLeMoiGiay) { phanQuyet(S, h, m, c, R); if (m.hp <= 0) return; } }
  if (tungChieu(S, h, m, c, toiTam, R)) return;
  if (!toiTam) {
    // đánh gần thì mỗi người chọn một chỗ quanh con quái, khỏi đứng chồng lên nhau
    const s = r.x < m.x ? -1 : 1, dich = gan ? { x: m.x + s * (CHAM - 2) * to, y: m.y + (h.id % 3 - 1) * 9 * to } : m;
    h.sta = Math.max(0, h.sta - dt * HAO_THE_LUC * hao(h, c, 'staD')); const buoc = c.spd * (h.sta > 0 ? 1 : HET_THE_LUC) * dt; buocToi(r, dich, buoc); nhipChan(r, buoc, dt); r.chay = .12; return;
  }
  // chờ đòn sau thì lấy đà trước (r.lay còn dương), hết giờ chờ là vừa tới khung trúng đòn
  const D = Math.min(.6, c.aspd * .85), da = r.lay > 0 && !(r.danh > 0); r.gan = gan; r.mat = m.x > r.x ? 1 : -1; if (r.t > 0) { r.lay = .12; r.tgDon = D; return; }
  r.t = c.aspd; vungDon(r, D, da ? NGHE[h.nghe].trung / NGHE[h.nghe].khung : 0); h.sat = Math.max(0, h.sat - hao(h, c, 'satD'));
  if (!gan) r.ban = { x: m.x, y: m.y - 22, t: .18, ...(c.n3.danhXa ? { kiem: true } : {}) }; danhThuong(S, h, m, c, R);
}
// them: phần EXP thêm của riêng lần này (thời tiết), cộng chung với phần của Thư viện
export function nhanEXP(S, h, x, them = 0) {
  if (duAnKy(h)) { S.nhip.xp[h.id] = (S.nhip.xp[h.id] || 0) + x; h.ak = (h.ak || 0) + x * (h.sao > S.tg ? THUC_TINH.xpDu : 1) / AN_KY.exp * (1 + (CONG_TRAN.p.ak || 0) + them); return 0; }   // hết cấp để lên: EXP đổi thành Ấn Ký
  if (h.cap >= CAP_MAX) return 0; S.nhip.xp[h.id] = (S.nhip.xp[h.id] || 0) + x; h.xp += x * (h.sao > S.tg ? THUC_TINH.xpDu : 1) * (1 + (CONG_TRAN.p.exp || 0) + them); const cu = h.cap;   // nhip ghi EXP trước khi giảm, lúc nhận bù sẽ tự giảm
  while (h.cap < CAP_MAX && h.xp >= canEXP(h.cap)) { h.xp -= canEXP(h.cap); h.cap++; } if (h.cap >= CAP_MAX) h.xp = 0;
  if (h.cap > cu && h.r) { if (h.r.c !== 'tran') bay(S, h.r.c, h.r, 66, 'Lên cấp ' + h.cap, '#ffd45a', true); if (h.cap % 5 === 0) noi(h, 'cap', Math.random); }
  return h.cap - cu;
}
// Đúng khu của cấp mình thì nhiều EXP hơn, săn ở khu thấp hơn cấp thì ít đi.
export const heSoEXP = (cap, khu) => { const d = DS_KHU.indexOf(khuTheoCap(cap)) - DS_KHU.indexOf(khu); return d > 0 ? EXP_QUA_CAP : d < 0 ? 1 : EXP_DUNG_KHU; };
// Người ra đòn cuối nhặt nguyên liệu; ban đêm rơi nhiều hơn. Loài mới rơi cả 6 loại của khu cùng nhóm, mỗi loại một nửa.
// q: hệ số rơi của thế giới, Tuần Săn Báu thì nhân thêm; tỉ lệ vượt 100% thì phần dư là cơ hội rơi thêm lần nữa. Thứ chắc chắn rơi thì q nhân vào số lượng, còn lại nhân vào tỉ lệ.
export function roiDo(S, m, h, R) {
  const q = heRoi(S) * (kTuan(S) === 'bau' ? TUAN.bau : 1), lan = x => Math.floor(x) + (R() < x % 1), soLg = (p, n) => p >= 1 ? Math.floor(n * q + R()) : n * lan(p * q), them = (laDem(S.gio) ? ROI.dem : 1) * (1 + (CONG_TRAN.troi?.nl || 0)) * q, T = ROI[m.hang], moi = m.loai >= QUAI_MOI, nua = moi ? .5 : 1, nhieu = !!T?.thuong; h.tui ||= {};   // Tinh anh, Thủ lĩnh rơi chắc chắn
  for (const [k, v] of Object.entries(NGUYEN_LIEU)) {
    if (moi ? nhomQuai(v.quai) !== nhomQuai(m.loai) : v.quai !== m.loai) continue; let n = 0;
    if (nhieu) { const [a, b] = v.hiem ? T.hiem : T.thuong; n = Math.floor((a + Math.floor(R() * (b - a + 1))) * them * nua + (them * nua !== 1 ? R() : 0)); }
    else for (let i = 0; i < (m.hang === 'xanh' ? ROI.xanh : 1); i++) n += lan((v.hiem ? ROI.hiem : ROI.thuong) * them * nua);
    if (n) { const id = k + '.' + bacTG(S); h.tui[id] = (h.tui[id] || 0) + n * heNhat(h); }
  }
  if (moi) for (const t of TINH_CHAT[nhomQuai(m.loai)]) { const n = soLg(...ROI_TC[m.hang]); if (n) h.tui[t + '.0'] = (h.tui[t + '.0'] || 0) + n; }
  if (moi) {   // Cổ Thư vào túi để bán ở Chợ, ngẫu nhiên trong 15 nhánh
    const id = 'cothu.' + Math.floor(R() * DS_NHANH3.length), n = themSach(soLg(1, N3.roi[m.hang]), R); if (n) { h.tui[id] = (h.tui[id] || 0) + n; if (RIENG.includes(m.hang)) bay(S, m.khu || khuCuaQuai(m.loai), m, 76, `+${n} ${tenVP(id)}`, '#e8c58a'); }
  }
  // đá cường hóa vào túi để bán ở Chợ; Đá Ánh Sáng vào thẳng Kho
  const [pc, ps, tu, den] = ROI_DA[m.hang], khu = m.khu || khuCuaQuai(m.loai);
  const nCuong = soLg(pc, tu + Math.floor(R() * (den - tu + 1))); if (nCuong) { const n = nCuong + themVien('cuong.0', R); h.tui['cuong.0'] = (h.tui['cuong.0'] || 0) + n; bay(S, khu, m, 40, `+${n} đá cường hóa`, '#7fd4ff'); }
  if (R() < ps * q) { S.kho['sang.0'] = (S.kho['sang.0'] || 0) + 1; S.nhip.nl['sang.0'] = (S.nhip.nl['sang.0'] || 0) + 1; luc(S).tin.push(`${h.ten} nhặt được Đá Ánh Sáng`); }
  for (const [id, p] of ROI_NANG[m.hang]) { let n = soLg(p, 1); if (!n) continue; n += themVien(id, R); S.kho[id] = (S.kho[id] || 0) + n; S.nhip.nl[id] = (S.nhip.nl[id] || 0) + n; if (id.startsWith('dathan')) luc(S).tin.push(`${h.ten} nhặt được ${tenVP(id)}`); else bay(S, khu, m, 58, `+${n} ${tenVP(id)}`, '#d9b8ff'); }   // vật phẩm nâng đồ vào thẳng Kho
}
export const heVangRieng = h => 1 + (TINH_CACH[h.tc][2].gold || 0) + (chiSo(h).db.gold || 0) + (CONG_TRAN.p.gold || 0) + (CONG_TRAN.tuan === 'vang' ? TUAN.vang : 0);   // tính cách, dòng vàng, Ngân hàng, Tuần Vàng
// Chia vàng và EXP theo sát thương; thuế về thị trấn.
export function haQuai(S, m, ke, R = Math.random) {
  const H = HANG[m.hang], K = KHU[m.khu], g = heVang(S), tong = Object.values(m.st).reduce((a, b) => a + b, 0); if (!m.mua) { S.dem[m.loai]++; S.demTL[m.loai]++; } S.haQuai++; ke.ha++; S.thue += K.thue * H.thue * g * (1 + (CONG_TRAN.p.thue || 0)); demYC(S, m); demNV(S, 'kill'); if (m.hang === 'tinhanh') demNV(S, 'el'); else if (m.hang === 'thulinh') demNV(S, 'ld');
  for (const h of S.thoSan) {
    const q = (m.st[h.id] || 0) / tong; if (!q) continue;
    const v = nhanVang(S, h, K.vang * H.vang * g * q * heVangRieng(h)); if (h.r?.c === m.khu && !h.chet) bay(S, m.khu, h.r, 34, '+' + v, '#e9b44c');
    nhanEXP(S, h, K.xp * H.xp * g * q * heSoEXP(h.cap, m.khu), CONG_TRAN.troi?.exp);
  }
  if (m.mua) return haLe(S, m, ke);   // chỉ rơi vật phẩm mùa, không vào Sổ tay
  ghiSK(S, m.loai, QUAI[m.loai]); if (m.hang === 'thulinh') luc(S).tin.push(`${ke.ten} hạ gục ${tenQuai(m)}!`);
  roiDo(S, m, ke, R); if (ke.r && !ke.chet && R() < .08) noi(ke, ['vang', 'bau'].includes(kTuan(S)) && R() < .5 ? 'tuan_' + kTuan(S) : 'ha', R);
  const [p, n] = DA_ROI[m.hang]; if (R() < p) { S.da += n; luc(S).tin.push(`${ke.ten} nhặt được ${n} đá quý`); }
  if (m.hang === 'thulinh' && R() < NGUC.chia) { S.kho['chia.0'] = (S.kho['chia.0'] || 0) + 1; luc(S).tin.push(`${ke.ten} nhặt được Chìa khóa Ngục`); }   // không nhân tỉ lệ rơi của thế giới
}
const RIENG = ['tinhanh', 'thulinh'];   // không tính vào số quái của khu
export function buocKhu(S, dt, R = Math.random) {
  for (const k of DS_KHU) {
    const g = taiKhu(S, k), ds = dangSan(S, k); for (const m of g.quai) buocQuai(S, m, dt, R, ds.filter(h => !h.chet && h.r.st === 'san'));
    g.quai = g.quai.filter(m => m.hp > 0); for (const b of g.bay) b.t += dt; g.bay = g.bay.filter(b => b.t < .9);
    g.sinh -= dt; if (g.sinh <= 0 && !(S.r.boss && k === BOSS.khu) && g.quai.filter(m => !RIENG.includes(m.hang)).length < Math.min(SO_QUAI.toiDa, SO_QUAI.goc + SO_QUAI.moiNguoi * ds.length)) { sinhQuai(S, R, null, k); g.sinh = SO_QUAI.moi; }
  }
}
