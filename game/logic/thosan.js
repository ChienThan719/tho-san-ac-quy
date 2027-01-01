// Luật của thợ săn: tạo người, chỉ số, nhu cầu, đi lại. Không đụng giao diện.
// h.r là trạng thái lúc chạy (vị trí, đường đi, đang làm gì), không ghi vào bản lưu.
import { TROI } from '../data/troi.js';
import { dangTroi, buocTroi } from './troi.js';
import { congSK } from './sotay.js';
import { demNV } from './nhiemvu.js';
import { CONG_TRINH, DICH_VU, DICH_VU_TG, GIA_DICH_VU, THANH_DAN } from '../data/congtrinh.js';
import { NGHE, BAC, TINH_CACH, TEN, DA, TOC, GOC, NHU_CAU, NC, NGUONG, KIET, HEN, TOC_DI, DI_THI_TRAN, HAO_THE_LUC, HET_THE_LUC, VANG_DAU, CAP_MAX, DIEM, TINH_THE, TRIEU_HOI, TU_DEN, PHONG_CHO, SUC_CHUA, LOI, KY_NANG } from '../data/thosan.js';
import { capCT, capTTC } from './thitran.js';
import { buocBep, conMon } from './bep.js';
import { duongDi, cua, CONG, CONG_SAN, MEP } from './duong.js';
import { tra, buocThue, banHang, coHang } from './kinhte.js';
import { ghiNhip } from './vangmat.js';
import { kTuan, buocTuan } from './tuan.js';
import { NGHI_TRAN } from '../data/linh.js';
import { BAN_TG, NGUYEN_LIEU, KHU, laKhu, VI_TRI, doiCho } from '../data/quai.js';
import { BOSS, BO } from '../data/boss.js';
import { dangBay, tongTB, nhanMon, docMon, laVatPham, tenMon } from './trangbi.js';
import { MUA_TG, HIEU_LUC, soLoai } from '../data/trangbi.js';
import { TT7, BO7, CDR_MAX } from '../data/nguyetthuc.js';
import { THUC_TINH, SAO_MAX, TAP } from '../data/thegioi.js';
import { sanDuoc, viecTG, duViec, xongViec, trongViec } from './thegioi.js';
import { phutGiay } from './dinhdang.js';
import { choSan, buocSan, buocKhu, khuCua, bay } from './san.js';
import { buocBC, buocDanhBC, canHoi, choBC, tenBC } from './bicanh.js';
import { CANH_RIENG } from '../data/bicanh.js';
import { buocNguc, buocDanhNg, choNg, congTran } from './nguc.js';
import { thamGia, choBoss, buocBoss, buocDanhBoss } from './boss.js';
import { HOC, N2, N3, N4 } from '../data/kynang.js';
import { kn, kn2, kn3, kn4, nutDong4, nutCuaMa, tenHoc } from './kynang.js';
import { buocKeo, buocN3, buocN4, buocCay } from './chieu.js';
import { nenHoc, datHoc, xongHoc } from './hocvien.js';
import { congCT } from './nangct.js';
import { congDV } from './danhvong.js';
import { buocBT } from './bangtin.js';
import { congThu, catThu, buocThu, docThuCua, moO2 } from './thucung.js';
import { catMu, buocMua, docMuCua } from './mua.js';
import { congNT, congBo, docNTCua, coiHetNT } from './ngoaitrang.js';
import { buocTH } from './thamhiem.js';
import { buocVT, buocGiu, theoVT, khoaVT } from './vaythanh.js';
import { CONG_VT } from '../data/vaythanh.js';
import { buocThuoc, nenMua, muaThuoc, giuLai, heThuoc, troiThuoc, uongThuoc, canThuoc, docChai } from './thuoc.js';
import { congBP, nhanBP, datLaiBP, quaTrieuHoi, docBP } from './biphap.js';
import { demTT } from './thanhtuu.js';
import { SACH } from '../data/cuahang.js';
import { coVP, botVP } from './cuahang.js';

const nguyen = (R, a, b) => a + Math.floor(R() * (b - a + 1)), chon = (R, ds) => ds[Math.floor(R() * ds.length)], kep = (v, a, b) => Math.max(a, Math.min(b, v));

// --- tạo người và chỉ số ---
export const tongDiem = h => h.diem.reduce((a, b) => a + b, 0);
export const bacCua = h => { const n = tongDiem(h); return BAC.findLastIndex(b => n >= b[0]); };
// kh: khoảng điểm của Sách triệu hồi; không có thì theo tỉ lệ DIEM
function chiaDiem(R, kh) {
  let r = R(), i = 0; while (i < DIEM.length - 1 && r >= DIEM[i][0]) r -= DIEM[i++][0];
  let n = kh ? nguyen(R, ...kh) : nguyen(R, DIEM[i][1], DIEM[i][2]); const p = Array(10).fill(0);
  while (n > 0) { const k = nguyen(R, 0, 9); if (p[k] < 3) { p[k]++; n--; } }
  return p;
}
// db: tổng các dòng phụ, nhom: sát thương thêm lên từng nhóm quái (xem tongTB)
// kn: số của 3 kỹ năng, n2, n3: của kỹ năng nghề 2, nghề 3; xuyen3: tỉ lệ một đòn bỏ qua DEF và né tránh nhờ nghề 3; skd: sát thương kỹ năng cộng thêm; stThuong: sát thương đòn thường cộng thêm; choang, giap: tỉ lệ choáng, mức giảm tốc đánh khi Thét xông trận, Giáp băng còn hiệu lực
// Mọi % ATK, HP, DEF (đồ, Bí Pháp, Ngục, kỹ năng, chiêu, nghề 2, 3, 4) cộng hết với nhau rồi nhân một lần lên chỉ số gốc, không % nào nhân lên % nào (người dùng chốt 23/12/2026). atkGoc: ATK gốc chưa có %.
// Né và CRIT từ chiêu cộng sau giới hạn.
// aspdGoc: tốc đánh khi không có Cuồng nộ, để tính chiêu theo % DPS.
// diem: hp, no đủ, tâm trạng, thể lực, atk, def, crit, st chí mạng, tốc đánh, né
// bp: phần cộng của Bí Pháp; HP, no đủ, tâm trạng, thể lực, ATK, DEF cộng chung với % dòng phụ trang bị, thưởng Ngục Sâu, CRIT và né cộng trước giới hạn
// tt: phần chung của nghề khi đang trong trạng thái của vũ khí bậc 7 (h.r.tt giây); bo: số món của bộ Nguyệt Thực; cdr: giảm hồi chiêu
// B gồm cả thú cưng (congThu) và ngoại trang đang mặc (congNT, có cả st chí mạng); bộ ngoại trang đủ món nằm ở CONG_TRAN.p (congBo)
// n4: số của cây nghề 4 (kn4); atk, hp của dòng 3 và Thiết Kỵ Xung Phong
// CONG_TRAN: phần cộng cho cả thị trấn, đặt lại mỗi bước vì chiSo không nhận S. v: ATK, DEF từ Ngục Sâu (congTran của logic/nguc.js); p: bốn công trình (congCT của logic/nangct.js), khóa như KHOA_CS; troi: thời tiết đang diễn ra hoặc null (data/troi.js); n: Sổ tay quái vật cộng sát thương lên từng nhóm quái.
// Thuốc sức mạnh, phòng ngự cộng chung với các % khác; thuốc tốc độ nhân tốc đánh, tốc chạy, không vào aspdGoc.
export const CONG_TRAN = { v: 0, p: {}, troi: null, n: [0, 0, 0], tuan: '' };
export const troiCua = h => h.r?.st === 'san' ? CONG_TRAN.troi : null;   // thời tiết chỉ ảnh hưởng người đang săn
export const datCong = S => { CONG_TRAN.v = congTran(S); CONG_TRAN.p = congBo(S, congDV(S, congCT(S))); CONG_TRAN.troi = TROI[dangTroi(S)] || null; CONG_TRAN.n = congSK(S); CONG_TRAN.tuan = kTuan(S); };
const KHONG_TT = Object.freeze({}), CHE = BO7[5].chuKy - BO7[5].tg;
export const dangChe = r => r?.pha > CHE;   // đang trong 5 giây Trăng che của bộ 5 món; r.pha: giây trong chu kỳ, 0 khi không đánh
export function chiSo(h) {
  const b = NGHE[h.nghe].b, t = TINH_CACH[h.tc][2], P = i => h.diem[i], cong = k => (b[k] || 0) + (t[k] || 0);
  const A = h.sao || 0, E = tongTB(h), B = congNT(h, congThu(h, congBP(h))), u = kn4(h), goc = (k, i) => GOC[k] * (1 + A) * (1 + .1 * P(i)) * (1 + .01 * (h.cap - 1)) * (1 + cong(k)) + (E.c[k] || 0), f = (k, i, them = 0) => Math.round(goc(k, i) * (1 + (E.p[k] || 0) + (B[k] || 0) + (u[k] || 0) + (k === 'atk' || k === 'def' ? CONG_TRAN.v : 0) + (CONG_TRAN.p[k] || 0) + them));
  const r = h.r, U = heThuoc(r), tt = r?.tt > 0 ? TT7.nghe[h.nghe] : KHONG_TT, che = E.bo >= 5 && dangChe(r); if (tt.hutMau) E.p.hutMau = (E.p.hutMau || 0) + tt.hutMau;
  const an = u.k?.atkMoiAn && r?.an4?.n || 0, K = [kn(h, 0), kn(h, 1), kn(h, 2)], hl = r?.hl, x = hl && hl[0] > 0 ? K[0] : {}, y = hl && hl[1] > 0 ? K[1] : {}, z = K[2], w = kn2(h), v = kn3(h), atk3 = v.tiLeBoQuaNeVaDEF || v.tiLeMoiGiay && r?.n3 > 0 ? v.atk : 0, nhip = (nhanh, cham = 0) => Math.max(.25, 2.5 / nhanh / (1 - cham + .1 * P(8) + cong('aspd') + (E.p.aspd || 0) + (B.aspd || 0) + (r?.cuong > 0 ? HIEU_LUC.cuongNo.aspd : 0) + (r?.satY ? r.satY.n * z.tocDanhMoiLan : 0))), hp = f('hp', 0, z.hp);
  const qua = u.p.camKiem && x.tg ? Math.min(Math.ceil(x.tg), Math.floor(x.tg - hl[0] + 1e-6) + 1) : 0;   // Cấm Kiếm: số giây đã qua của Cuồng nộ
  const atkThem = qua * (u.p.camKiem || 0) + (r?.mong?.he || 0) + (z.nguongHP && h.hp < hp * z.nguongHP ? z.atkKhiThapMau : 0) + (w.atk || 0) + atk3 + (r?.lenh?.he || 0) + (an && an * (u.k.atkMoiAn + (u.b?.atkThem || 0))) + (r?.thanh?.he || 0) + (r?.hap?.he || 0) + U.atk;
  return { hp, sat: f('sat', 1), mood: f('mood', 2), sta: f('sta', 3), atk: f('atk', 4, atkThem), atkGoc: goc('atk', 4), def: f('def', 5, (r?.aura ? HIEU_LUC.auraDoc.def : 0) + (y.def || 0) + (tt.def || 0) + U.def),
    crit: E.p.luonCrit || che ? 100 : kep(5 + P(6) + THUC_TINH.crit * A + cong('crit') + (E.p.crit || 0) * 100 + (B.crit || 0), 0, 100) + ((y.crit || 0) + (r?.set?.he || 0) + (tt.crit || 0)) * 100, cdmg: Math.min(E.p.luonCrit ? HIEU_LUC.tranSTCrit : Infinity, 50 + 5 * P(7) + THUC_TINH.cdmg * A + (E.p.cdmg || 0) * 100 + (z.stChiMang || 0) * 100 + (CONG_TRAN.p.cdmg || 0) * 100 + (B.cdmg || 0) + (che ? BO7[5].cdmg * 100 : 0) + ((u.cdmg || 0) + (r?.trieu?.he || 0) + (an >= u.k?.toiDa && u.b?.cdmg || 0)) * 100),
    aspd: nhip((x.tocDanhX || 1) * (tt.tocDanhX || 1) * U.toc, troiCua(h)?.cham), aspdGoc: nhip(1), eva: kep(5 + P(9) + THUC_TINH.eva * A + cong('eva') + (E.p.eva || 0) * 100 + (B.eva || 0), 0, 50) + (y.ne || 0) * 100, spd: TOC_DI * (1 + cong('spd') + (E.p.spd || 0) + (B.spd || 0) + (CONG_TRAN.p.spd || 0)) * U.toc, bp: B, db: E.p, nhom: E.n.map((v, i) => v + CONG_TRAN.n[i]), tt, bo: E.bo, cdr: Math.min(CDR_MAX, E.p.cdr || 0),
    kn: K, n2: w, n3: v, n4: u, xuyen3: v.dpsX ? 0 : v.tiLeBoQuaDEFvaNe || v.tiLeBoQuaNeVaDEF || 0, skd: z.stKyNang || 0, stThuong: x.stDonThuong && !u.p.camKiem ? x.stDonThuong + (u.p.stThuong || 0) : 0, choang: y.tiLeChoang || 0, giap: y.giamTocDanhKeDanh || 0 };
}
// Mức hao no đủ, tâm trạng, thể lực (satD, moodD, staD): tính cách, dòng phụ, Bí Pháp và Danh vọng (không giảm thể lực), không xuống dưới 0
export const hao = (h, c, k) => Math.max(0, 1 + (TINH_CACH[h.tc][2][k] || 0) - (c.db[k] || 0) + (c.bp[k] || 0) + (k !== 'staD' && CONG_TRAN.p.haoNC || 0) + (k === 'staD' && troiCua(h)?.hao || 0));
export const canEXP = cap => Math.round(10 * cap ** 1.7);   // EXP để lên cấp, như game cũ
// sát thương mỗi giây khi đánh thường, chưa trừ thủ và chưa tính dòng theo nhóm quái
export const dpsThuong = c => c.atk * (1 + Math.min(100, c.crit) / 100 * c.cdmg / 100) * (1 + (c.stThuong || 0)) * (1 + (c.db.stThem || 0)) * (1 + (c.db.than || 0)) * (1 + (c.db.congLy || 0)) * (1 + 2 * Math.min(1, c.db.x3 || 0)) * (c.db.kep ? 2 : 1) / c.aspd;
// DPS trên thẻ, cũng để xếp đội tự chọn: chỉ đòn thường, không tính kỹ năng và chiêu của vũ khí (người dùng chốt), không đổi theo máu còn lại hay hiệu ứng đang chạy
export const dpsThe = h => dpsThuong(chiSo({ ...h, hp: Infinity, r: null }));
export function taoThoSan(S, R = Math.random, kh = null) {
  const h = { id: S.idMoi++, ten: chon(R, TEN), gt: R() < .5 ? 'male' : 'female', nghe: chon(R, Object.keys(NGHE)), tc: nguyen(R, 0, TINH_CACH.length - 1), diem: chiaDiem(R, kh), cap: 1, sao: 0, xp: 0, vang: VANG_DAU, no: 0, ha: 0, da: chon(R, DA), toc: chon(R, TOC), o: 'tran', kn: [1, 1, 1], tb: {} };
  const c = chiSo(h); for (const k of NC) h[k] = c[k]; h.tui = {}; return h;
}

// --- chỗ ở ---
export const sucChua = S => SUC_CHUA.dau + SUC_CHUA.moiCap * capTTC(S);
export const trongTran = S => S.thoSan.filter(h => h.o === 'tran');
export const phongCho = S => S.thoSan.filter(h => h.o === 'cho');
export const phongMax = S => PHONG_CHO + (S.cay?.phong || 0);
export const choTrong = S => Math.max(0, sucChua(S) - trongTran(S).length) + phongMax(S) - phongCho(S).length;
function nhan(S, R, kh) { const h = taoThoSan(S, R, kh); h.o = trongTran(S).length < sucChua(S) ? 'tran' : 'cho'; if (h.o === 'tran') { vaoCong(h, R); h.r.t = S.thoSan.filter(x => x.r?.st === 'ranh' && x.r.y > CONG.y - 20).length * .7; }  S.thoSan.push(h); return h; }
function vaoCong(h, R) { h.r = { ...moiR({ x: CONG.x + (R() - .5) * 50, y: CONG.y + (R() - .5) * 30 }) }; noi(h, 'den', R); }

export function trieuHoi(S, n, R = Math.random) {
  if (S.da < TRIEU_HOI[n]) return { loi: 'Không đủ đá quý' };
  if (choTrong(S) < n) return { loi: 'Hết chỗ. Hãy cho bớt người ở Phòng chờ đi' };
  S.da -= TRIEU_HOI[n]; demNV(S, 'sum', n); const moi = Array.from({ length: n }, () => nhan(S, R)); return { moi, bp: quaTrieuHoi(S, moi, bacCua) };
}
// Dùng 1 Sách triệu hồi (sachah, sachht): gọi chắc chắn 1 người đúng bậc, tính như một lần triệu hồi
export function docSach(S, k, R = Math.random) {
  if (!SACH[k] || !coVP(S, k)) return { loi: 'Chưa có sách này' };
  if (choTrong(S) < 1) return { loi: 'Hết chỗ. Hãy cho bớt người ở Phòng chờ đi' };
  botVP(S, k); demNV(S, 'sum', 1); const moi = [nhan(S, R, SACH[k])]; return { moi, bp: quaTrieuHoi(S, moi, bacCua) };
}
export function vaoTran(S, h, R = Math.random) { if (h.o === 'tran' || trongTran(S).length >= sucChua(S)) return false; h.o = 'tran'; h.r = moiR(cua('hall')); noi(h, 'den', R); return true; }
export function vePhong(S, h, R = Math.random) { if (h.o !== 'tran' || theoVT(S, h) || phongCho(S).length >= phongMax(S)) return false; boViec(S, h, R); h.veCho = true; if (h.r && !h.chet) { noi(h, 'cho', R); di(h, 'hall'); } return true; }
export const nhanTinhThe = h => tongDiem(h) >= TINH_THE.tu;   // người này rời đi thì được 1 Tinh thể cộng điểm
export function congDiem(S, h, i) { if (!(S.tinhThe > 0) || !(h.diem[i] < TINH_THE.max)) return false; S.tinhThe--; h.diem[i]++; return true; }
// người đã khóa (h.khoa) thì không cho rời đi được
export const choDi = (S, h) => { if (h.khoa || theoVT(S, h)) return false; datLaiBP(S, h); catThu(S, h); catThu(S, h, 1); catMu(S, h); coiHetNT(S, h); S.tb.push(...Object.values(h.tb)); if (nhanTinhThe(h)) S.tinhThe++; S.thoSan = S.thoSan.filter(x => x !== h); return true; };

// Gọi đi làm việc k (hp, sat, mood, sta). Trả về câu trả lời, hoặc null nếu người này không gọi được.
export function goi(S, h, k, R = Math.random) {
  if (h.o !== 'tran') return null; const o = NHU_CAU[k].o, ten = CONG_TRINH[o].ten; if (theoVT(S, h)) return `${h.ten} phải giữ cổng tới sáng`;
  if (!h.chet && h[k] >= chiSo(h)[k] * .99) return `${h.ten} ${NHU_CAU[k].du} rồi`;
  if (!h.chet && h.r?.st === 'trong' && h.r.dich === o) { h.goi = k; return `${h.ten} đang ở ${ten} rồi`; }
  boViec(S, h, R); h.goi = k; if (h.chet) return `${h.ten} sống lại sẽ tới ${ten}`;
  if (h.r) { noi(h, k, R); di(h, o); } return `${h.ten} sẽ tới ${ten}`;
}
// Người chơi vừa ra lệnh, hoặc boss được gọi: bỏ ngay việc đang làm và lệnh cũ, rồi bên gọi đặt lệnh mới. Lệnh sau luôn thắng lệnh trước.
// Đồ đã mua, kỹ năng và Bí Pháp đã trả thì nhận luôn, khỏi mất; đang thức tỉnh hay luyện cấp thì tạm dừng: h.viec giữ số giây còn lại, xong lệnh quay lại làm tiếp.
export function boViec(S, h, R = Math.random) {
  for (const k of ['veCho', 'goi', 'diBan', 'diThuoc']) delete h[k]; const r = h.r; if (!r) return; Object.assign(r, { ve: false, nghi: false, ep: false, bc: false, cho: false, hen: null }); if (h.chet) return;
  if (r.st === 'trong' && r.dich === 'market') r.ban1 = false;   // chưa bán xong
  const it = h.mua != null && nhanMon(S, h, chiSo); if (it) S.r?.tin.push(`${h.ten} đã mặc ${tenMon(it)}`); if (h.hoc != null) xongHoc(S, h, R); if (h.bpCho) nhanBP(S, h, R);
}
// Đang ngồi hồi đúng thứ còn thiếu: cứ hồi nốt (tối đa 10 giây), vì đó cũng là chuẩn bị
export const dangHoi = h => { const k = h.r?.st === 'trong' && viecTai(h.r.dich); return !!k && h[k] < chiSo(h)[k] * .9; };
// Góp vàng cho người này đi thức tỉnh hoặc luyện cấp: đi ngay
export function diViec(S, h, R = Math.random) { const v = viecTG(S, h); if (!v || h.viec || theoVT(S, h) || h.o !== 'tran' || h.vang < v.gia) return false; boViec(S, h, R); if (h.r && !h.chet) { h.r.boBoss = true; di(h, v.o); } return true; }

// --- từng bước ---
// Hai hàm động tác, chỉ để vẽ. Nhịp chân theo quãng đường s vừa đi để chân khỏi trượt; tối đa 20 khung hình mỗi giây.
export const nhipChan = (r, s, dt) => { r.buoc += Math.min(s * .18, dt * 20); };
// Vung một đòn dài tg giây; tu > 0 là đã lấy đà xong, vung tiếp từ phần đó.
export const vungDon = (r, tg, tu = 0) => { r.danhTg = tg; r.danh = tg * (1 - tu); };
const moiR = p => ({ x: p.x, y: p.y, c: 'tran', st: 'ranh', d: [], dich: null, t: 0, mat: 1, buoc: 0, danh: 0, noi: null });   // c: cảnh đang đứng, 'tran' hoặc mã khu; khien, cuong, aura: lá chắn, cuồng nộ, Aura độc từ vũ khí
export function noi(h, k, R) { if (h.r) h.r.noi = { chu: chon(R, NGHE[h.nghe].tam > 40 ? LOI[k].filter(c => !c.startsWith('Kiếm ta')) : LOI[k]), t: 4 }; }
// Đường đi qua các mảnh bản đồ: tới điểm có 'sang' thì tính tọa độ theo mảnh kia (vẫn đứng đúng chỗ đó). dich 'boss' nằm trong Núi Lửa.
const qua = (p, tu, den) => ({ ...p, sang: { c: den, ...doiCho(p, tu, den) } }), veManh = (p, c) => ({ x: p.x - VI_TRI[c].x, y: p.y - VI_TRI[c].y });
export function di(h, dich, toi) {
  const r = h.r; if (CANH_RIENG.includes(r.c)) Object.assign(r, cua('tree'), { c: 'tran', ng: null, doc: null, ne: null });   // rời bí cảnh, Ngục Sâu thì ra ở Cây Thế Giới
  const khu = dich === 'boss' ? BOSS.khu : laKhu(dich) && dich; r.st = 'di'; r.dich = dich; r.mt = null; toi ||= khu ? null : cua(dich);
  const lx = (h.id * 37 % 5 - 2) * 7, ly = (h.id * 53 % 7 - 3) * 4, lech = d => d.map((p, i) => i < d.length - 1 ? { ...p, x: p.x + lx, y: p.y + ly } : p);   // mỗi người đi lệch một chút
  if (r.c === khu) { r.d = [toi]; return; }
  if (khu && r.c !== 'tran') { r.d = [qua(veManh(MEP[`${r.c}/${khu}`] || MEP[`${khu}/${r.c}`], r.c), r.c, khu), toi]; return; }
  const cu = r.c !== 'tran' && CONG_SAN[r.c], ra = cu ? [qua(KHU[r.c].cong, r.c, 'tran'), cu.trong] : [], tu = cu ? cu.trong : r;
  if (khu) { const { trong, ngoai } = CONG_SAN[khu]; r.d = [...lech(duongDi(tu, trong)), qua(ngoai, 'tran', khu), toi]; }
  else r.d = [...ra, ...lech(duongDi(tu, toi))];
}
export function quyetDinh(S, h, R = Math.random) {
  h.r.nghi = h.r.doi = h.r.cb = false; h.r.chuc = 0; h.r.hen = null;
  if (h.chet) return di(h, 'altar');
  if (h.veCho) return di(h, 'hall');
  if (theoVT(S, h)) return S.r.vt.t < 20 && h.hp < chiSo(h).hp * .5 ? di(h, 'temple') : di(h, 'cong', S.r.vt.cho[h.id]);   // đêm vây thành: ra đúng chỗ ở cổng của mình, trời vừa tối mà yếu máu thì ghé Điện thờ trước
  if (h.mua != null) return di(h, 'eq');   // lệnh Mua đồ
  if (h.hoc != null || h.bpCho) return di(h, 'aca');   // đã trả tiền học, điểm Bí Pháp
  if (h.r.ve) return di(h, 'hall');   // lệnh Về thị trấn
  if (h.r.bc) { const L = S.r[h.r.bc].luot; if (L && !L.m && !L.vao) { const k = canHoi(h); return di(h, k ? NHU_CAU[k].o : 'bicanh', k ? null : cua('tree')); } h.r.bc = false; }   // trong đội bí cảnh: hồi đầy rồi vào; boss đã ra thì thôi
  if (thamGia(S, h) && !h.goi && !h.diBan && !h.diThuoc) {   // boss được gọi: hồi đầy 4 thanh rồi tới; boss đã ra thì chỉ về chữa khi dưới ngưỡng
    const c = chiSo(h), k = NC.filter(k => h[k] < c[k] * (S.r.boss.m ? k === 'hp' && BO[S.r.boss.k].hoi || NGUONG : .9)).sort((a, b) => h[a] / c[a] - h[b] / c[b])[0];
    if (k) { h.r.cb = !S.r.boss.m; return di(h, NHU_CAU[k].o); } return di(h, 'boss', choBoss(h));
  }
  if (h.diBan && coHang(h)) return di(h, 'market');   // lệnh Bán nguyên liệu
  delete h.diBan;
  const c = chiSo(h), k = h.goi || NC.find(k => h[k] < c[k] * nguong(h.r, k)), r = h.r;
  if (k && !h.goi && coHang(h) && !h.r.ban1) return di(h, 'market');   // về thị trấn thì ghé Chợ bán nguyên liệu trước
  if (k) { r.ep = false; noi(h, k, R); return di(h, NHU_CAU[k].o); }
  if (h.diThuoc) return di(h, coHang(h) && !h.r.ban1 ? 'market' : 'shop');   // lệnh Mua thuốc, bán túi trước cho có tiền
  if (h.viec && !r.ep) return di(h, h.viec.o);   // quay lại làm tiếp việc đang tạm dừng
  const v = viecTG(S, h); if (v && !r.ep && h.vang >= v.gia) return di(h, v.o);   // đủ vàng thì đi thức tỉnh hoặc luyện cấp
  if (h.r.c === 'tran' && !r.ep) { const i = nenHoc(S, h); if (i >= 0 && datHoc(S, h, i)) { noi(h, 'hocDi', R); return di(h, 'aca'); } }   // đang ở thị trấn, xong việc khác thì ghé học
  if (h.r.c === 'tran' && !r.ep) { if (nenMua(S, h)) return di(h, 'shop'); if (!h.no && h.vang < giuLai(S) && canThuoc(S, h).some(k => !h.chai?.[k]?.length) && R() < .1) noi(h, 'thieuThuoc', R); }
  if (!sanDuoc(S, h)) {   // chưa săn được ở thế giới này và thiếu vàng: bán túi rồi chờ ở thị trấn
    if (coHang(h) && !h.r.ban1) return di(h, 'market');
    if (h.r.c !== 'tran') return di(h, 'hall', { x: CONG_TRINH.hall.x + (h.id * 37 % 11 - 5) * 24, y: 925 + h.id * 23 % 70 });
    h.r.st = 'ranh'; h.r.t = 1; h.r.doi = true; return;
  }
  // đang nợ mà Shop có món cho ô còn trống: đôi khi than, để người chơi biết mà góp
  if (h.no > 0 && dangBay(S, h).some(it => !h.tb[it.o]) && R() < .4) noi(h, 'themDo', R); else if (R() < .4) noi(h, { dam: 'sanDam', nui: 'sanNui' }[khuCua(h)] || 'san', R);
  di(h, khuCua(h), choSan(R, khuCua(h)));
}
export function veLinhHon(S, h, R, ai) {
  h.hp = 0; h.chet = true; h.r.noi = null; h.r.ep = false; h.r.hen = null; demTT(S, 'die'); delete h.goi; S.r?.tin.push(`${h.ten} gục trước ${ai}, linh hồn về Thánh đàn`); di(h, 'altar');
}
export const coDat = h => h.mua != null || h.hoc != null || !!h.bpCho;   // đã trả tiền mua đồ hoặc học, phải tới nơi nhận
const nguong = (r, k) => r.ep && k !== 'hp' ? KIET : NGUONG;   // r.ep: đang đi săn theo lệnh, chưa đói mệt lắm thì chưa về
const viecTai = o => NC.find(k => NHU_CAU[k].o === o);

const DANG_DANH = ['san', 'boss', 'bc', 'vt'];
export function buocThoSan(S, dt, R = Math.random) {
  for (const h of trongTran(S)) {
    const r = h.r ||= h.viec ? { ...moiR(cua(h.viec.o)), st: 'trong', dich: h.viec.o, t: h.viec.t, tg: h.viec.t } : moiR({ x: CONG_TRINH.hall.x + (R() - .5) * 220, y: 925 + R() * 70 }), c = chiSo(h);
    if (r.noi && (r.noi.t -= dt) <= 0) r.noi = null;
    if (r.khien && (r.khien.t -= dt) <= 0) r.khien = null; if (r.aura && (r.aura.t -= dt) <= 0) r.aura = null; for (const k of ['tt', 'choTrang', 'cuong', 'mien', 'tamLinh', 'nghiC', 'choN2', 'n3', 'ca', 'linh', 'phuc']) if (r[k] > 0) r[k] -= dt; for (const k of ['lop', 'lenh', 'kg', 'xt', 'trieu', 'kien', 'thanh', 'song', 'hap', 'an4', 'cau', 'ngon', 'luc', 'bong', 'thoat', 'satDa', 'set', 'mong']) if (r[k] && (r[k].t -= dt) <= 0) r[k] = null; if (r.satY && (r.satY.t -= dt) <= 0) r.satY = null;
    if (c.bo >= 5 && DANG_DANH.includes(r.st)) { const cu = dangChe(r); r.pha = ((r.pha || 0) + dt) % BO7[5].chuKy; if (!cu && dangChe(r)) bay(S, r.c, r, 82, 'Trăng che', '#d9d0ff', true); } else r.pha = 0;
    if (r.cd) for (const i of [0, 1, 2, 3, 4]) { if (r.cd[i] > 0) r.cd[i] -= dt; if (r.hl[i] > 0) r.hl[i] -= dt; }
    troiThuoc(r, dt); if (h.chai && !h.chet && DANG_DANH.includes(r.st)) uongThuoc(S, h, c, R);
    if (r.keo) buocKeo(S, h, c, dt, R); if (r.keo3) buocKeo(S, h, c, dt, R, 'keo3'); if (h.n3) buocN3(S, h, c, dt, R); if (r.keo4) buocKeo(S, h, c, dt, R, 'keo4'); if (r.ngon) buocN4(S, h, c, dt, R); if (h.n4) buocCay(S, h, c, dt, R); if (r.song && !h.chet) h.hp = Math.min(c.hp, h.hp + c.hp * r.song.he * dt); if (r.an) { if (h.chet) r.an = null; else { h.hp = Math.min(c.hp, h.hp + c.hp * r.an.hoi * Math.min(dt, r.an.t)); if ((r.an.t -= dt) <= 1e-9) r.an = null; } }
    r.danh = Math.max(0, r.danh - dt); if (r.chay > 0) r.chay -= dt; if (r.lay > 0) r.lay -= dt; if (r.ban && (r.ban.t -= dt) <= 0) r.ban = null;
    if (coDat(h) && !h.chet && !h.veCho && !theoVT(S, h) && (r.st === 'di' || r.st === 'trong') && !['eq', 'aca'].includes(r.dich)) { if (r.dich === 'market') r.ban1 = false; quyetDinh(S, h, R); }   // vừa có lệnh mua, học: đi ngay
    if (r.chuc > 0 && (r.st === 'ranh' || r.st === 'di')) r.chuc -= dt;   // đang đứng chúc Tết hội trưởng
    else if (r.st === 'ranh') { if ((r.t -= dt) <= 0 || r.nghi && (h.goi || coDat(h) || h.diBan || h.diThuoc || h.veCho || NC.some(k => h[k] < c[k] * NGUONG))) quyetDinh(S, h, R); } else if (r.st === 'di') {
      if (!h.chet) h.sta = Math.max(0, h.sta - dt * HAO_THE_LUC * hao(h, c, 'staD'));
      let s = c.spd * (r.c === 'tran' || h.chet ? DI_THI_TRAN : 1) * (h.sta > 0 || h.chet ? 1 : HET_THE_LUC) * dt; nhipChan(r, s, dt);
      while (s > 0 && r.d.length) {
        const p = r.d[0], dx = p.x - r.x, dy = p.y - r.y, d = Math.hypot(dx, dy); if (Math.abs(dx) > .5) r.mat = dx > 0 ? 1 : -1;
        if (d <= s) { r.x = p.x; r.y = p.y; r.d.shift(); s -= d; if (p.sang) { r.c = p.sang.c; r.x = p.sang.x; r.y = p.sang.y; } } else { r.x += dx / d * s; r.y += dy / d * s; s = 0; }
      }
      if (!r.d.length) toiNoi(S, h, R);
    } else if (r.st === 'trong') {
      const k = viecTai(r.dich); if (k) { const nay = Math.min(dt, r.t); h[k] = Math.min(c[k], h[k] + r.hoi * (k === 'sta' ? 1 + (CONG_TRAN.p.hoiSta || 0) : 1) * nay / DICH_VU_TG); }
      r.t -= dt; const lam = trongViec(h); if (lam) h.viec.t = r.t;
      if (r.t <= 0) {
        if (lam) xongViec(S, h, R);
        if (r.dich === 'altar') { h.chet = false; h.hp = c.hp * r.hoi; noi(h, 'song', R); }
        if (r.dich === 'market') banHang(S, h);
        if (r.dich === 'eq') { const it = nhanMon(S, h, chiSo); if (it) noi(h, 'doMoi', R); if (it) S.r?.tin.push(`${h.ten} đã mặc ${tenMon(it)}`); }
        if (r.dich === 'shop') { const n = muaThuoc(S, h, h.diThuoc ? 0 : giuLai(S)); delete h.diThuoc; if (n && R() < .4) noi(h, 'muaThuoc', R); }
        if (r.dich === 'aca') { xongHoc(S, h, R); nhanBP(S, h, R); }
        if (h.goi === k) delete h.goi; if (r.hen && r.dich === 'aca') { r.st = 'hen'; r.t = HEN.xong; } else { r.st = 'ranh'; r.t = .3; }   // học xong vẫn đứng đó, còn mở thẻ thì học tiếp được
      }
    } else if (r.st === 'hen') {
      if (r.dich === 'aca' && (h.hoc != null || h.bpCho)) { r.st = 'trong'; r.tg = r.t = HOC.tg; }
      else if (h.veCho || h.goi || coDat(h) || h.diBan || h.diThuoc || r.ve) quyetDinh(S, h, R);
      else if (r.giu > 0) r.giu -= dt; else if ((r.t -= dt) <= 0) { if (!r.xong) S.r?.tin.push(`${h.ten} chờ lâu quá nên đi làm việc khác`); quyetDinh(S, h, R); }
    } else if (r.st === 'san') {
      if (h.veCho || h.goi || coDat(h) || h.diBan || h.diThuoc || r.ve || khuCua(h) !== r.c || thamGia(S, h) || !sanDuoc(S, h) || !r.ep && (h.viec || duViec(S, h)) || NC.some(k => h[k] < c[k] * nguong(r, k))) quyetDinh(S, h, R); else buocSan(S, h, dt, R);
    } else if (r.st === 'boss') {
      if (!thamGia(S, h) || h.goi || coDat(h) || r.ve || S.r.boss.m && NC.some(k => h[k] < c[k] * (k === 'hp' && BO[S.r.boss.k].rut || NGUONG))) quyetDinh(S, h, R); else buocDanhBoss(S, h, dt, R);
    } else if (r.st === 'vt') { if (theoVT(S, h)) buocGiu(S, h, dt, R); else quyetDinh(S, h, R); }
    else if (r.st === 'bc') {
      if (!r.bc || h.veCho || r.ve || h.goi || coDat(h)) { r.bc = false; quyetDinh(S, h, R); } else (r.bc === 'ng' ? buocDanhNg : buocDanhBC)(S, h, dt, R);
    }
  }
}
// Bậc hàng sẽ mua: cao nhất còn hàng mà đủ tiền; không đủ tiền món nào thì bậc 0, thiếu ghi nợ.
export const bacMua = (S, h, id) => { let b = Math.min(5, capCT(S, id)); while (b > 0 && (h.vang < GIA_DICH_VU[b] || !conMon(S, id, b))) b--; return b; };
function toiNoi(S, h, R) {
  const r = h.r, cap = bacMua(S, h, r.dich);
  if (r.dich === 'cong') { if (!theoVT(S, h)) return quyetDinh(S, h, R); Object.assign(r, { st: 'vt', t: .3, cho: true, giu: null, mt: null }); return; }
  if (r.dich === 'boss') { if (!thamGia(S, h)) return quyetDinh(S, h, R); r.st = 'boss'; r.t = .3; r.ban1 = false; return; }
  if (r.dich === 'bicanh') { const L = r.bc && S.r[r.bc].luot; if (!L || L.m || L.vao) return quyetDinh(S, h, R); Object.assign(r, r.bc === 'ng' ? choNg(h) : choBC(h, r.bc), { c: r.bc, st: 'bc', t: .3, cho: true, ban1: false }); return; }
  if (laKhu(r.dich)) { r.st = 'san'; r.t = .3; r.ban1 = false; return; }
  if (r.dich === 'market') { r.st = 'trong'; r.tg = r.t = BAN_TG; r.ban1 = true; delete h.diBan; return; }
  if (r.hen && HEN.o[r.hen] === r.dich) { Object.assign(r, { st: 'hen', t: HEN.tg, noi: null }); S.r?.tin.push(`${h.ten} đã tới ${CONG_TRINH[r.dich].ten}, bấm biểu tượng trên đầu để ${r.hen === 'mua' ? 'chọn đồ' : 'chọn thứ muốn học'}`); return; }   // gọi tới để mua, học: đứng chờ người chơi
  if (r.dich === 'eq' || r.dich === 'shop') { r.st = 'trong'; r.tg = r.t = MUA_TG; return; }
  if (r.dich === 'aca') { if (h.hoc == null && !h.bpCho) { r.st = 'ranh'; r.t = .3; return; } r.st = 'trong'; r.tg = r.t = HOC.tg; r.noi = null; return; }
  if (r.dich === 'hall' && h.veCho) { delete h.veCho; if (h.mua != null) nhanMon(S, h, chiSo); xongHoc(S, h, R); nhanBP(S, h, R); h.o = 'cho'; delete h.r; return; }
  if (r.dich === 'hall' && r.ve) { r.ve = false; r.st = 'ranh'; r.t = NGHI_TRAN; r.nghi = true; return; }
  if (r.dich === 'tree' || r.dich === 'train') {   // trả tiền rồi vào trong; quay lại làm tiếp thì không trả nữa
    const v = viecTG(S, h); if (h.viec?.o === r.dich) { r.st = 'trong'; r.t = h.viec.t; r.tg = Math.max(v?.tg || 0, r.t); r.noi = null; return; } if (v?.o !== r.dich || h.vang < v.gia) { r.st = 'ranh'; r.t = .3; return; }
    tra(S, h, v.gia); h.viec = { o: v.o, t: v.tg }; r.st = 'trong'; r.tg = r.t = v.tg; r.noi = null; return;
  }
  const v = DICH_VU[r.dich], dan = r.dich === 'altar' && h.chet; if (!v && !dan) { r.st = 'ranh'; r.t = .3; return; }
  const no = h.no || 0; if (!dan && cap) S.bep[r.dich].co[cap]--; tra(S, h, GIA_DICH_VU[cap]); if ((h.no || 0) > no && !dan) noi(h, 'no', R);
  r.st = 'trong'; r.tg = r.t = dan ? THANH_DAN.tg[cap] : DICH_VU_TG; r.hoi = dan ? THANH_DAN.hp[cap] : v.luong[cap];
}
// Cả thị trấn và các khu săn, cùng người mới tự tìm đến. Trả về người vừa đến, nếu có.
export function buocTran(S, dt, R = Math.random) {
  buocTroi(S, dt, R); datCong(S); const v = S.vang, q = S.haQuai; buocThoSan(S, dt, R); buocKhu(S, dt, R); buocBoss(S, dt, R); buocBC(S, dt, R); buocNguc(S, dt, R); buocVT(S, dt, R); buocBep(S); buocThuoc(S); buocBT(S, dt, R); buocThu(S, dt, R); buocMua(S, dt, R); buocTuan(S, dt, R); buocTH(S, dt, R); buocThue(S, dt); if (!khoaVT(S)) ghiNhip(S, dt, v, q); S.den -= dt; if (S.den > 0) return null;
  S.den += TU_DEN; if (!choTrong(S)) return null; const h = nhan(S, R); quaTrieuHoi(S, [h], bacCua); return h;
}

export function trangThai(h) {
  if (h.o === 'cho') return 'Ở Phòng chờ';
  const r = h.r, giay = () => `còn ${Math.max(1, Math.ceil(r.t))} giây`;
  if (h.chet) return r?.st === 'trong' ? 'Đang hồi sinh, ' + giay() : 'Linh hồn đang về Thánh đàn';
  if (r?.nghi) return 'Đang nghỉ ở thị trấn';
  if (h.viec && (!r || trongViec(h))) return (h.viec.o === 'tree' ? 'Đang thức tỉnh' : 'Đang luyện cấp') + ', còn ' + phutGiay(h.viec.t);
  if (r?.doi) return h.cap >= CAP_MAX ? 'Đang chờ đủ vàng để thức tỉnh' : 'Đang chờ đủ vàng để luyện cấp';
  if (!r || r.st === 'ranh') return 'Đang nghĩ xem làm gì';
  if (r.st === 'hen') return `Đang chờ hội trưởng ở ${CONG_TRINH[r.dich].ten}`;
  if (r.st === 'vt') return (r.cho ? 'Đang canh ' : 'Đang giữ ') + CONG_VT[h.cong].ten; if (r.st === 'di' && r.dich === 'cong') return 'Đang chạy về ' + CONG_VT[h.cong].ten;
  if (r.st === 'boss') return r.cho ? 'Đang chờ boss xuất hiện' : 'Đang đánh ' + r.boss;
  if (r.st === 'bc') return r.cho ? `Đang chờ đồng đội ${r.bc === 'ng' ? 'ở cửa Ngục' : 'trong bí cảnh'}` : 'Đang đánh ' + tenBC(r.bc);
  if (r.st === 'di' && r.cb) return 'Hồi sức để đánh boss';
  if (r.st === 'di' && r.dich === 'bicanh') return r.bc === 'ng' ? 'Đang xuống Ngục Sâu' : 'Đang vào bí cảnh';
  if (r.st === 'di' && r.dich === 'boss') return 'Đang kéo tới chỗ boss';
  if (r.st === 'di') return r.dich === 'hall' ? (h.veCho ? 'Đang về Phòng chờ' : 'Đang về thị trấn') : laKhu(r.dich) ? 'Đang tới ' + KHU[r.dich].ten : 'Đang tới ' + CONG_TRINH[r.dich].ten;
  if (r.st === 'san') return 'Đang săn ở ' + KHU[r.c].ten;
  if (r.dich === 'market') return 'Đang bán nguyên liệu ở Chợ';
  if (r.dich === 'eq') return 'Đang nhận đồ ở Shop trang bị';
  if (r.dich === 'shop') return 'Đang mua thuốc';
  if (r.dich === 'aca') return 'Đang ' + (h.hoc == null ? h.bpCho ? 'học Bí Pháp' : 'học' : tenHoc(h, h.hoc));
  const k = viecTai(r.dich); return k ? `${NHU_CAU[k].viec}, ${giay()}` : 'Đang nghĩ xem làm gì';   // trạng thái lạ thì không ném lỗi, kẻo cả game đứng hình
}
export const dangTrong = (S, id) => trongTran(S).filter(h => h.r?.st === 'trong' && h.r.dich === id);

const duong = x => Number.isFinite(x) && x > 0 ? x : 0;
export const docKho = o => Object.fromEntries(Object.entries(o && typeof o === 'object' ? o : {}).filter(([k, n]) => { const [t, b] = k.split('.'); return (Object.hasOwn(NGUYEN_LIEU, t) || laVatPham(t)) && /^\d{1,2}$/.test(b) && +b < Math.max(6, soLoai(t)) && Number.isInteger(n) && n > 0; }));
// Kiểm tra dữ liệu người khi đọc bản lưu; hỏng thì bỏ người đó.
export function docThoSan(h, co = new Set()) {
  if (!h || !Number.isInteger(h.id) || !Object.hasOwn(NGHE, h.nghe) || !TINH_CACH[h.tc] || !Array.isArray(h.diem) || h.diem.length !== 10 || !h.diem.every(d => Number.isInteger(d) && d >= 0 && d <= TINH_THE.max)) return null;
  const o = { id: h.id, ten: TEN.includes(h.ten) ? h.ten : TEN[0], gt: h.gt === 'female' ? 'female' : 'male', nghe: h.nghe, tc: h.tc, diem: h.diem, cap: Number.isInteger(h.cap) ? kep(h.cap, 1, CAP_MAX) : 1, sao: Number.isInteger(h.sao) ? kep(h.sao, 0, SAO_MAX) : 0, xp: duong(h.xp),
    vang: duong(h.vang), no: Math.floor(duong(h.no)), ha: Math.floor(duong(h.ha)), da: DA.includes(h.da) ? h.da : DA[0], toc: TOC.includes(h.toc) ? h.toc : TOC[0], o: h.o === 'cho' ? 'cho' : 'tran',
    kn: KY_NANG[h.nghe].map(([, , max], i) => Number.isInteger(h.kn?.[i]) ? kep(h.kn[i], 1, max) : 1) };
  if (o.o === 'tran' && [0, 1, 2].includes(h.hoc) && o.kn[h.hoc] < KY_NANG[h.nghe][h.hoc][2]) o.hoc = h.hoc;
  if (h.ak > 0 && Number.isFinite(h.ak)) o.ak = h.ak; if ([0, 1, 2].includes(h.n2?.i)) o.n2 = { i: h.n2.i, cap: Number.isInteger(h.n2.cap) ? kep(h.n2.cap, 1, N2.cap) : 1 }; if ([0, 1, 2].includes(h.n3?.i)) o.n3 = { i: h.n3.i, cap: Number.isInteger(h.n3.cap) ? kep(h.n3.cap, 1, N3.cap) : 1 };
  if (o.o === 'tran' && (h.hoc === 3 ? o.n2?.cap < N2.cap : h.hoc === 7 ? o.n3?.cap < N3.cap : [4, 5, 6].includes(h.hoc) && !o.n2 || [8, 9, 10].includes(h.hoc) && !o.n3)) o.hoc = h.hoc;
  if ([0, 1].includes(h.n4?.i) && Array.isArray(h.n4.cap) && Array.isArray(h.n4.chon)) {
    const so = (v, a, b) => Number.isInteger(v) ? kep(v, a, b) : a; o.n4 = { i: h.n4.i, cap: Array.from({ length: 7 }, (_, r) => so(h.n4.cap[r], r ? 0 : 1, N4.cap)), chon: Array(7).fill(0) }; for (let r = 0; r < 7; r++) o.n4.chon[r] = so(h.n4.chon[r], 0, Math.max(0, nutDong4(o, r).length - 1));
  }
  if (o.o === 'tran' && Number.isInteger(h.hoc) && h.hoc > 10) { const [r, c] = nutCuaMa(h.hoc); if (h.hoc < 13 ? !o.n4 : o.n4 && nutDong4(o, r)[c] && o.n4.cap[r] < N4.cap && (!o.n4.cap[r] || o.n4.chon[r] === c)) o.hoc = h.hoc; }
  docBP(o, h); const thu = docThuCua(h.thu); if (thu) o.thu = thu; const thu2 = moO2(o) && docThuCua(h.thu2); if (thu2 && thu2.l !== o.thu?.l) o.thu2 = thu2; docMuCua(h, o); docNTCua(h, o);
  if (h.khoa === true) o.khoa = true; if (typeof h.khu === 'string' && laKhu(h.khu)) o.khu = h.khu; if (CONG_VT[h.cong]) o.cong = h.cong; if (h.veCho === true) o.veCho = true; if (NC.includes(h.goi)) o.goi = h.goi;
  o.tb = {}; for (const k of Object.keys(h.tb && typeof h.tb === 'object' ? h.tb : {})) { const it = docMon(h.tb[k], co); if (it && it.o === k && (k !== 'wpn' || it.n === o.nghe)) o.tb[k] = it; }
  if (Number.isInteger(h.mua) && o.o === 'tran') o.mua = h.mua;
  if (['tree', 'train'].includes(h.viec?.o) && h.viec.t > 0 && (h.viec.o === 'train' || o.sao < SAO_MAX)) o.viec = { o: h.viec.o, t: Math.min(h.viec.t, (h.viec.o === 'tree' ? THUC_TINH : TAP).tg * (o.sao + 1)) };
  const c = chiSo(o); for (const k of NC) o[k] = Number.isFinite(h[k]) ? kep(h[k], k === 'hp' ? 1 : 0, c[k]) : c[k];
  o.tui = docKho(h.tui); const chai = docChai(h.chai); if (Object.keys(chai).length) o.chai = chai;
  if (h.chet === true) { o.chet = true; o.hp = 0; }
  return o;
}
