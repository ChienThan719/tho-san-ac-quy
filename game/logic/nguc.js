// Ngục Sâu: đội do người chơi chọn, đánh từng tầng. Không đụng giao diện.
// S.ng (có lưu): { cao: [tầng cao nhất đã qua của từng bậc], doi: 3 đội hình [id…], chon: đội hình đang dùng, bac, tu: tầng bắt đầu (0: tầng kế chưa qua), nhanh: nhánh Cổ Thư 0 → 14, auto: tự xuống tầng tiếp, tuVao: có chìa là tự vào, huy: Huy hiệu, ngay: ngày đánh thử thách gần nhất, dang: 1 đang đánh tốn chìa, 2 đang đánh thử thách (tắt game giữa chừng thì trả lại) }
// S.r.ng (không lưu): { quai, bay, luot, kq: tổng kết lượt trước }. luot: { ids, b: bậc, tang, qua: tầng cao nhất đã qua, st: 'cho' | 'danh' | 'nghi' | 'doi', vao: đã bắt đầu, w: giây chờ gom, t: giây còn lại, luat: luật tuần hoặc null, giu: no đủ, tâm trạng, thể lực lúc vào, guc: id người đã gục, nhat, dai, da, vang, xp, moi }
// Trên thợ săn lúc chạy: h.r.bc = 'ng', h.r.ng { gay, nhan } hệ số sát thương gây ra và phải chịu, h.r.doc trúng độc, h.r.ne đang chạy khỏi vòng đỏ.
import { demNV } from './nhiemvu.js';
import { TRUNG } from '../data/thucung.js';
import { N4 } from '../data/kynang.js';
import { LOI, TINH_CACH } from '../data/thosan.js';
import { NGUC, QUAI_NG, MAU_CHUA, TANG_NG, HANG_NG, SO_NG, DOC_NG, NE_NG, DO_NG, THUONG_NG, THU_THACH, DS_NHANH3 } from '../data/nguc.js';
import { DAI_CHUA } from '../data/trangbi.js';
import { QUAI, NHIP_QUAI, CHAY_QUAI, CHAM, HANG } from '../data/quai.js';
import { heCong, heVang, TG_MAX } from '../data/thegioi.js';
import { ghiSK, SK } from './sotay.js';
import { luc, trungDon, danhMotCon, danhGan, chayTron, nhipDanh, nhanEXP, heVangRieng, bay, khienTrang } from './san.js';
import { chiSo, trongTran, quyetDinh, veLinhHon, noi, dpsThe, coDat, boViec, dangHoi, CONG_TRAN, nhipChan } from './thosan.js';
import { thanhVien, tuanCua } from './bicanh.js';
import { sanDuoc } from './thegioi.js';
import { nhanVang } from './kinhte.js';
import { themSach } from './nangct.js';
import { taoMon } from './trangbi.js';
import { khoaVT } from './vaythanh.js';

const B = NGUC.bai, LANH_DAO = TINH_CACH.findIndex(t => t[0] === 'Nhà lãnh đạo'), GANH_NANG = TINH_CACH.findIndex(t => t[0] === 'Gánh nặng');
export const ngucMoi = () => ({ cao: [], doi: Array.from({ length: NGUC.soDoi }, () => []), chon: 0, bac: 0, tu: 0, nhanh: 0, auto: true, tuVao: false, huy: 0, ngay: '', dang: 0 });

// --- bậc, mốc, phần cộng ---
export const daQua = (S, b) => S.ng.cao[b] || 0;
export const bacCao = S => { let b = 0; while (b < S.tg && daQua(S, b) >= NGUC.tang) b++; return b; };   // bậc cao nhất đã mở: tới thế giới b và đã qua hết bậc trước
export const congTran = S => +((S.ng?.cao || []).reduce((a, t, b) => a + (b >= NGUC.tuCong ? t || 0 : 0), 0) * NGUC.cong).toFixed(4);
export const tangKe = (S, b) => { const t = daQua(S, b) + 1; return t > NGUC.tang ? 1 : t; };
export const mocCua = (S, b) => NGUC.moc.filter(m => m === 1 || daQua(S, b) >= m - 1);
export const tangDau = (S, b = S.ng.bac) => mocCua(S, b).includes(S.ng.tu) ? S.ng.tu : tangKe(S, b);

// Nói một câu của nhóm k, có khi lấy ở nhóm phụ hợp cảnh; nhóm nhiều câu thì hay được chọn hơn
const noiNg = (h, k, R, them = []) => { const ds = [k, ...them]; let n = R() * ds.reduce((a, x) => a + LOI[x].length, 0); noi(h, ds.find(x => (n -= LOI[x].length) < 0) || k, R); };

// --- quái ---
const mauChua = b => { const i = Math.max(1, MAU_CHUA.findIndex(m => m[0] >= b)), [a, x] = MAU_CHUA[i - 1], [c, y] = MAU_CHUA[i]; return x + (y - x) * (b - a) / (c - a); };
export function soQuai(b, t, hang) {
  const he = 1 + TANG_NG.moi * (t - 1), H = HANG_NG[hang], cao = b >= QUAI_NG.length, goc = cao ? mauChua(b) * TANG_NG.thuong : QUAI_NG[b][0], cong = cao ? TANG_NG.cong * (1 + TANG_NG.congBac * (b - NGUC.tuCong)) : QUAI_NG[b][1];
  return { hp: Math.round(cao && hang === 'chua' ? mauChua(b) : cao && hang === 'cai' ? mauChua(b) * t / 500 : goc * H.hp * he), atk: cong * H.atk * he, def: TANG_NG.def * heCong({ tg: b }) };
}
export const quaiTang = t => t === NGUC.tang ? ['chua'] : t % 5 === 0 ? ['cai', ...Array(SO_NG.cai).fill('thuong')] : [...(t >= SO_NG.tuTinhAnh ? ['tinhanh'] : []), ...Array(SO_NG.dau + Math.round((SO_NG.cuoi - SO_NG.dau) * (t - 1) / 48)).fill('thuong')];
function raTang(S, L, R) {
  const V = S.r.ng, t = L.tang; L.st = 'danh'; L.t = t === NGUC.tang ? NGUC.giayChua : NGUC.giay;
  V.quai = quaiTang(t).map((hang, i) => {
    const s = soQuai(L.b, t, hang), hp = Math.round(s.hp * (L.luat === 0 ? 1.5 : 1)), H = HANG_NG[hang], a = R() * 6.283;
    return { id: S.r.id++, ng: true, khu: 'ng', loai: H.ten ? 7 : 6 + i % 3, hang, ...(H.ten ? { ten: H.ten, boss: true } : {}), hp, mhp: hp, atk: s.atk * (L.luat === 2 ? 1.5 : 1), def: s.def, ne: NE_NG.quai[0] + (NE_NG.quai[1] - NE_NG.quai[0]) * (t - 1) / 49,
      x: B.x + (H.ten ? 170 : 150 + Math.cos(a) * 170), y: B.y + (H.ten ? 0 : Math.sin(a) * 150), mat: -1, t: 1 + R(), v: H.nhip ? H.nhip * (.5 + .3 * R()) : 0, vong: null, nham: null, nhin: 0, bam: null, st: {}, trung: 0, danh: 0, no: 0, buoc: 0, nguyen: 0 };
  });
  const ds = trongNg(S); if (t % 5 === 0 && ds.length) noiNg(ds[Math.floor(R() * ds.length)], 'ngTo', R, [t === NGUC.tang ? 'ngChua' : 'ngCai']);
}

// --- đội ---
export const doiDang = S => S.ng.doi[S.ng.chon].map(id => S.thoSan.find(h => h.id === id)).filter(Boolean);
export const trongNg = S => thanhVien(S, 'ng').filter(h => h.r.st === 'bc' && !h.chet);
// Lý do một người chưa đi Ngục được, '' là đi được. tu: đội tự vào khi có chìa thì chỉ lấy người rảnh; người chơi bấm thì ai cũng bỏ việc đang làm mà đi.
export function chanNguoi(S, h, tu = false) {
  if (h.o !== 'tran') return 'không ở thị trấn'; if (!sanDuoc(S, h)) return 'chưa thức tỉnh đủ'; if (h.chet) return 'đang chờ hồi sinh'; if (!tu) return '';
  if (h.veCho) return 'đang về Phòng chờ'; if (h.viec) return h.viec.o === 'tree' ? 'đang thức tỉnh' : 'đang luyện cấp';
  if (h.r?.bc) return 'đang trong bí cảnh'; if (S.r?.boss) return 'đang đánh boss'; return coDat(h) || h.r?.hen || h.goi || h.diBan || h.r?.ve ? 'đang bận việc khác' : '';
}
export const coTheChon = S => trongTran(S).filter(h => !h.veCho && sanDuoc(S, h));
export function goiY(S, n = NGUC.doi) {
  const ds = coTheChon(S), khoe = h => { const c = chiSo(h); return c.hp * (1 + c.def / 1000); }, do_ = ['kni', 'war'].map(k => ds.filter(h => h.nghe === k).sort((a, b) => khoe(b) - khoe(a))[0]).find(Boolean);
  return [...(do_ ? [do_] : []), ...ds.filter(h => h !== do_).map(h => [dpsThe(h), h]).sort((a, b) => b[0] - a[0]).map(x => x[1])].slice(0, n).map(h => h.id);
}
export const luatTuan = nay => ((tuanCua(nay) % 4) + 4) % 4, ngayCua = nay => new Date(nay - new Date(nay).getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
export function chanVao(S, thu = false, nay = Date.now(), tu = false) {
  if (S.r?.ng?.luot) return 'Đội đang ở trong Ngục'; if (khoaVT(S)) return 'Đêm nay mọi người phải giữ cổng'; const ds = doiDang(S); if (!ds.length) return 'Chưa chọn ai vào đội';
  const ban = ds.find(h => chanNguoi(S, h, tu)); if (ban) return `${ban.ten} ${chanNguoi(S, ban, tu)}`;
  if (thu) return S.ng.ngay === ngayCua(nay) ? 'Hôm nay đã đánh rồi' : luatTuan(nay) === 3 && ds.length > 3 ? 'Tuần này đội tối đa 3 người' : '';
  return S.ng.bac > bacCao(S) ? 'Bậc này chưa mở' : S.kho['chia.0'] > 0 ? '' : 'Hết Chìa khóa Ngục';
}
export function vaoNguc(S, R = Math.random, thu = false, nay = Date.now(), tu = false) {
  if (chanVao(S, thu, nay, tu)) return false; const N = S.ng, ds = doiDang(S), b = thu ? bacCao(S) : N.bac;
  if (thu) { N.ngay = ngayCua(nay); N.dang = 2; } else { if (!--S.kho['chia.0']) delete S.kho['chia.0']; N.dang = 1; }
  luc(S).ng.luot = { ids: ds.map(h => h.id), b, tang: thu ? 1 : tangDau(S), qua: 0, st: 'cho', vao: false, w: NGUC.gom, t: 0, luat: thu ? luatTuan(nay) : null, giu: {}, guc: [], nhat: {}, dai: 0, dai6: 0, da: 0, vang: 0, xp: 0, moi: 0 };
  for (const h of ds) if (h.r) { const hoi = dangHoi(h); boViec(S, h, R); h.r.bc = 'ng'; if (!hoi) quyetDinh(S, h, R); if (!h.r.noi && R() < .4) noiNg(h, 'ngDi', R, ds.length === NGUC.doi ? ['ngDu'] : []); } return true;
}
export const choNg = h => ({ x: B.x - 130 + (h.id * 37 % 5 - 2) * 22, y: B.y + (h.id * 53 % 7 - 3) * 26 });
const traChia = S => { if (S.ng.dang === 1) S.kho['chia.0'] = (S.kho['chia.0'] || 0) + 1; else if (S.ng.dang === 2) S.ng.ngay = ''; };
export function ketNguc(S, vi, R = Math.random) {
  const V = S.r.ng, L = V.luot; if (!L) return; const ds = thanhVien(S, 'ng'); if (!L.vao) traChia(S); S.ng.dang = 0; V.luot = null; V.quai = [];
  if (L.vao) V.kq = { b: L.b, vi, qua: L.qua, luat: L.luat, guc: L.guc.length, nhat: L.nhat, dai: L.dai, dai6: L.dai6, da: L.da, vang: L.vang, xp: L.xp, moi: L.moi, id: S.r.id++ };
  S.r.tin.push(L.vao ? `${vi}. ${L.qua ? `Đội đã qua tầng ${L.qua}` : 'Đội chưa qua được tầng nào'} ở Ngục bậc ${L.b}` : 'Đội không tới được Ngục, đã trả lại lượt');
  for (const h of ds) { h.r.bc = false; if (h.r.st === 'bc' || h.r.st === 'di' && h.r.dich === 'bicanh') quyetDinh(S, h, R); }
}
export const rutLui = (S, R) => ketNguc(S, 'Đội đã rút lui', R);
export const danhTiep = S => { const L = S.r?.ng?.luot; if (L?.st !== 'doi') return false; L.st = 'nghi'; L.n = .1; return true; };

// --- từng bước ---
const trongVong = (p, v, them = 0) => Math.hypot(p.x - v.x, (p.y - v.y) / .6) <= v.tam + them;
// Thợ săn đang ở trong Ngục: đứng chờ, chạy khỏi vòng đỏ, hoặc đánh con gần nhất.
export function buocDanhNg(S, h, dt, R) {
  const r = h.r, L = S.r.ng.luot, D = S.r.ng.quai.filter(m => m.hp > 0); r.t = Math.max(0, r.t - dt); r.cho = !L?.vao;
  const toi = (p, s) => { const dx = p.x - r.x, dy = p.y - r.y, d = Math.hypot(dx, dy); if (d < 2) return; const k = Math.min(1, s / d); if (Math.abs(dx) > 1) r.mat = dx > 0 ? 1 : -1; r.x += dx * k; r.y += dy * k; nhipChan(r, s, dt); r.chay = .12; };
  if (!D.length) return toi(choNg(h), 90 * dt);
  if (r.ne) {
    const v = r.ne, dx = r.x - v.x || (h.id % 2 ? 1 : -1), dy = (r.y - v.y) / .6, d = Math.hypot(dx, dy); if (d <= v.tam + 12) { const k = (v.tam + 30) / d; return toi({ x: v.x + dx * k, y: v.y + dy * k * .6 }, 130 * dt); }
    if (danhGan(h, chiSo(h))) return;   // đánh gần thì đợi vòng nổ xong mới vào lại
  }
  let m = D.find(m => m.id === r.mt); if (!m) { m = D.reduce((a, q) => Math.hypot(q.x - r.x, q.y - r.y) < Math.hypot(a.x - r.x, a.y - r.y) ? q : a); r.mt = m.id; }
  if (!r.noi && R() < dt * .025) noi(h, r.doc ? 'ngDoc' : h.hp < chiSo(h).hp * .3 ? 'ngSap' : D.length > 1 ? 'ngDanh' : 'ngTo', R); danhMotCon(S, h, m, dt, R);
}
const NE_GAN = ['war', 'kni', 'ass'];
function buocQuaiNg(S, L, m, ds, dt, R) {
  const nhip = nhipDanh(m, dt), H = HANG_NG[m.hang]; for (const k of ['trung', 'danh', 'nguyen', 'no']) m[k] = Math.max(0, m[k] - dt); if (!nhip) return chayTron(m, ds, dt, B); m.t -= nhip;
  if (m.vong) {   // đứng dậm, vòng đỏ đang hiện
    if ((m.vong.t -= dt) > 0) return; const v = m.vong; m.vong = null; m.danh = .6; m.no = .45; m.noTai = v; m.t = Math.max(m.t, .6);
    for (const h of ds) { const ne = h.r.ne?.id === m.id; if (ne) h.r.ne = null; if (!ne && !h.chet && trongVong(h.r, v)) trungDon(S, { ...m, ai: m, atk: m.atk * H.he }, h, R); } return;
  }
  if ((m.nhin -= dt) <= 0 || !ds.some(h => h.id === m.nham && !h.chet)) {
    m.nhin = 1; const coDo = ds.some(h => DO_NG[h.nghe] && !h.chet), keo = h => (DO_NG[h.nghe] || (!coDo && NE_GAN.indexOf(h.nghe) < 0 ? DO_NG.xa : 1)) / (Math.hypot(h.r.x - m.x, h.r.y - m.y) + 80);
    m.nham = ds.filter(h => !h.chet).reduce((a, h) => !a || keo(h) > keo(a) ? h : a, null)?.id ?? null;
  }
  const h = ds.find(h => h.id === m.nham && !h.chet); if (!h) return; m.mat = h.r.x > m.x ? 1 : -1;
  if (H.nhip && (m.v -= nhip) <= 0) {
    m.v = H.nhip - NE_NG.bao; const v = m.vong = { t: NE_NG.bao, x: h.r.x, y: h.r.y, tam: H.tam }; for (const q of ds) if (!q.chet && trongVong(q.r, v) && R() < NE_NG.nguoi) q.r.ne = { ...v, id: m.id }; return;
  }
  const a = m.id * 2.4, tam = CHAM * (H.ten ? 1.5 : 1 + m.id % 3 * .3), p = { x: h.r.x + Math.cos(a) * tam, y: h.r.y + Math.sin(a) * tam * .6 }, d = Math.hypot(p.x - m.x, p.y - m.y);
  if (Math.hypot(h.r.x - m.x, h.r.y - m.y) > tam + 12) { const s = Math.min(CHAY_QUAI * 1.6 * dt, d); if (d > 0) { m.x += (p.x - m.x) / d * s; m.y += (p.y - m.y) / d * s; } m.buoc += dt * 8; return; }
  if (m.t > 0) return; m.t = NHIP_QUAI; m.danh = .45; const cu = h.hp; trungDon(S, m, h, R);
  if (m.hang === 'thuong' && L.tang >= DOC_NG.tu && !h.chet && h.hp < cu && !(h.r.kien?.t > 0)) h.r.doc = { t: DOC_NG.tg, n: h.r.doc?.n ?? 1 };
}
const tay = (S, L, id, n) => { if (n) { S.kho[id] = (S.kho[id] || 0) + n; L.nhat[id] = (L.nhat[id] || 0) + n; } };
// Đai rơi ở Ngục: bậc món theo bậc Ngục, tối đa bậc 5; riêng Chúa Ngục từ bậc DAI_CHUA ra Đai Cự Thú bậc 6
export const taoDai = (S, b, R, tu = 0) => taoMon(S, { k: b <= 1 ? 'rung' : b <= 3 ? 'dam' : 'nui', o: 'belt', l: R() < .5 ? 'cong' : 'thu', b: Math.min(5, b) }, R, tu);
export const sachNg = (b, hang) => { const T = THUONG_NG[hang], n = Math.min(THUONG_NG.bacSach, b); return { sach: b >= NGUC.tuSach ? T.sach * n : 0, toanNang: b >= NGUC.tuSach ? (T.toanNang || 0) * n : 0 }; };
function thuong(S, L, m, R) {
  if (m.hang === 'chua') ghiSK(S, SK.chua, m.ten); else if (QUAI[m.loai] && m.hang !== 'cai') ghiSK(S, m.loai, QUAI[m.loai]);
  const ds = thanhVien(S, 'ng').filter(h => !h.chet), g = heVang({ tg: L.b }), v = THUONG_NG.vang * HANG_NG[m.hang].vang * g, x = THUONG_NG.xp * g;
  for (const h of ds) {   // không tính vào thu nhập lúc vắng mặt
    const cu = S.nhip.xp[h.id]; L.vang += nhanVang(S, h, v / ds.length * heVangRieng(h)); nhanEXP(S, h, x / ds.length); L.xp += x / ds.length; if (cu == null) delete S.nhip.xp[h.id]; else S.nhip.xp[h.id] = cu;
  }
  const T = THUONG_NG[m.hang]; if (!T) return; const s = sachNg(L.b, m.hang); for (const id in T.do) tay(S, L, id, T.do[id]);
  tay(S, L, 'cothu.' + S.ng.nhanh, themSach(s.sach, R)); tay(S, L, 'toanthu.0', s.toanNang); if (m.hang === 'chua' && L.b >= N4.roi.tuBac) tay(S, L, 'ngoctk.0', N4.roi.chua); if (L.b >= NGUC.tuSach && R() < T.thucTinh) tay(S, L, 'thuctinh.' + S.ng.nhanh, 1);
  if (R() < T.dai) { if (m.hang === 'chua' && L.b >= DAI_CHUA) { taoMon(S, { k: 'thu', o: 'belt', l: 'tuy', b: 6 }, R); L.dai6++; } else { taoDai(S, L.b, R); L.dai++; } } bay(S, 'ng', m, 150, `Hạ ${m.ten}!`, '#ffd45a', true);
}
function quaTang(S, L, R) {
  const t = L.tang, N = S.ng, trong = trongNg(S); if (!L.qua) demNV(S, 'dg'); L.qua = t; if (R() < TRUNG.roi) { tay(S, L, 'trung.0', 1); luc(S).tin.push('Nhặt được Trứng thú cưng trong Ngục Sâu!'); }
  if (L.luat == null && daQua(S, L.b) < t) { for (let i = N.cao.length; i <= L.b; i++) N.cao[i] = 0; N.cao[L.b] = t; if (L.b >= NGUC.tuCong) L.moi++; const T = t === NGUC.tang ? THUONG_NG.chua : t % 5 === 0 && THUONG_NG.cai; if (T) { S.da += T.da; L.da += T.da; } CONG_TRAN.v = congTran(S); }
  if (L.luat != null && t >= THU_THACH.tang) { N.huy++; return ketNguc(S, 'Xong thử thách tuần, nhận 1 Huy hiệu', R); } if (t >= NGUC.tang) return ketNguc(S, 'Đã hạ Chúa Ngục', R);
  if (L.luat !== 1) for (const h of trong) { const c = chiSo(h); h.hp = Math.min(c.hp, h.hp + c.hp * NGUC.hoi); bay(S, 'ng', h.r, 66, '+30% HP', '#8df0b0'); }
  if (trong.length && R() < .3) noiNg(trong[Math.floor(R() * trong.length)], 'ngQua', R, trong.length > 1 && !L.guc.length ? ['ngNguyen'] : []); L.st = N.auto ? 'nghi' : 'doi'; L.n = NGUC.nghi;
}
export function buocNguc(S, dt, R = Math.random) {
  const V = luc(S).ng, N = S.ng, L = V.luot; for (const b of V.bay) b.t += dt; V.bay = V.bay.filter(b => b.t < .9);
  if (!L) { if (N.tuVao && (V.xet = (V.xet || 0) - dt) <= 0) { V.xet = 2; if (!chanVao(S, false, Date.now(), true)) vaoNguc(S, R, false, Date.now(), true); } return; }
  for (const h of thanhVien(S, 'ng')) if (h.chet) { h.r.bc = false; h.r.doc = h.r.ne = null; h.sta = chiSo(h).sta * NGUC.sta; if (L.vao) L.guc.push(h.id); }
  const ds = thanhVien(S, 'ng'), trong = trongNg(S);
  if (!L.vao) {   // chờ cả đội tới cửa; hết giờ chờ thì ai có mặt đi trước
    L.w -= dt; if (!ds.length || L.w <= 0 && !trong.length) return ketNguc(S, '', R); if (trong.length < ds.length && L.w > 0) return;
    for (const h of ds) if (!trong.includes(h)) h.r.bc = false; L.vao = true; L.ids = trong.map(h => h.id); for (const h of trong) L.giu[h.id] = { sat: h.sat, mood: h.mood, sta: h.sta }; return raTang(S, L, R);
  }
  if (!trong.length) return ketNguc(S, L.guc.length ? 'Cả đội đã gục' : 'Đội đã rời Ngục', R);
  const cong = trong.reduce((a, h) => a + (h.tc === LANH_DAO) - (h.tc === GANH_NANG), 0) * DO_NG.doi; for (const h of trong) { Object.assign(h, L.giu[h.id]); h.r.ng = { gay: 1 + cong, nhan: (1 - cong) * (h.nghe === 'kni' ? DO_NG.nhan : 1) }; }
  if (L.st === 'doi') { if (N.auto) danhTiep(S); return; } if (L.st === 'nghi') { if ((L.n -= dt) <= 0) { L.tang++; raTang(S, L, R); } return; }
  for (const h of trong) { const d = h.r.doc; if (!d) continue; d.t -= dt; if ((d.n -= dt) <= 1e-9) { d.n += 1; if (!(h.r.mien > 0)) { const c = chiSo(h), m = c.hp * DOC_NG.he; h.hp -= m; bay(S, 'ng', h.r, 38, '-' + Math.round(m), '#8fe06a'); khienTrang(S, h, c); if (h.hp <= 0) veLinhHon(S, h, R, 'chất độc trong Ngục'); } } if (d.t <= 1e-9) h.r.doc = null; }
  for (const m of V.quai) if (m.hp > 0) buocQuaiNg(S, L, m, trong, dt, R);
  for (const m of V.quai) if (m.hp <= 0) { for (const h of trong) if (h.r.ne?.id === m.id) h.r.ne = null; thuong(S, L, m, R); } V.quai = V.quai.filter(m => m.hp > 0);
  if (!V.quai.length) return quaTang(S, L, R); if ((L.t -= dt) <= 0) ketNguc(S, `Hết giờ ở tầng ${L.tang}`, R);
}
// Đổi Huy hiệu lấy 1 Đai từ Hiếm trở lên, bậc theo bậc Ngục cao nhất đã mở
export function doiHuy(S, R = Math.random) { if (S.ng.huy < THU_THACH.doi) return null; S.ng.huy -= THU_THACH.doi; return taoDai(S, bacCao(S), R, 3); }

export function docNguc(x) {
  const M = ngucMoi(); if (!x || typeof x !== 'object') return M; const nguyen = (v, a, b, m) => Number.isInteger(v) && v >= a && v <= b ? v : m;
  return { cao: (Array.isArray(x.cao) ? x.cao : []).slice(0, TG_MAX + 1).map(v => nguyen(v, 0, NGUC.tang, 0)), doi: M.doi.map((_, i) => [...new Set((Array.isArray(x.doi?.[i]) ? x.doi[i] : []).filter(Number.isInteger))].slice(0, NGUC.doi)), chon: nguyen(x.chon, 0, NGUC.soDoi - 1, 0), bac: nguyen(x.bac, 0, TG_MAX, 0),
    tu: NGUC.moc.includes(x.tu) ? x.tu : 0, nhanh: nguyen(x.nhanh, 0, DS_NHANH3.length - 1, 0), auto: x.auto !== false, tuVao: x.tuVao === true, huy: nguyen(x.huy, 0, 1e6, 0), ngay: x.dang === 2 ? '' : String(x.ngay || '').slice(0, 10), dang: 0 };
}
export const chiaBu = x => +(x?.dang === 1);   // tắt game giữa lượt thì trả lại chìa
