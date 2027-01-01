// Bản lưu: có số phiên bản và hàm chuyển đổi, để đổi cấu trúc không làm hỏng save cũ.
import { NGAY } from './thoigian.js';
import { CONG_TRINH } from '../data/congtrinh.js';
import { TU_DEN } from '../data/thosan.js';
import { THU_THUE, QUAI } from '../data/quai.js';
import { BOSS, HU } from '../data/boss.js';
import { docThoSan, docKho, bacCua, datCong } from './thosan.js';
import { csMoi, docCS } from './nangct.js';
import { thuocMoi, docThuoc } from './thuoc.js';
import { docMaQua } from './maqua.js';
import { cayMoi, docCay } from './danhvong.js';
import { btMoi, docBT } from './bangtin.js';
import { thuMoi, docThu } from './thucung.js';
import { nvMoi, docNV } from './nhiemvu.js';
import { thMoi, docTH } from './thamhiem.js';
import { vtMoi, docVT } from './vaythanh.js';
import { troiMoi, docTroi } from './troi.js';
import { skMoi, docSK, skCu } from './sotay.js';
import { muaMoi, docMua } from './mua.js';
import { tuanMoi, docTuan } from './tuan.js';
import { ruongMoi, docRuong } from './ruong.js';
import { ntMoi, docNT } from './ngoaitrang.js';
import { ddMoi, docDD } from './diemdanh.js';
import { ttMoi, docTT, ttCu } from './thanhtuu.js';
import { BP } from '../data/biphap.js';
import { docMon } from './trangbi.js';
import { bepMoi, docBep } from './bep.js';
import { nhipMoi } from './vangmat.js';
import { docBC, docDT, doiMauCu } from './bicanh.js';
import { KHO_DONG } from '../data/trangbi.js';
import { TG_MAX } from '../data/thegioi.js';
import { ngucMoi, docNguc, chiaBu } from './nguc.js';

// thue: thuế đang cộng dồn, thueT: giây tới lần thu; dem, demTL: số quái đã hạ từng loại từ lần xét Tinh anh, Thủ lĩnh trước
const TIEN = { thue: 0, thueT: THU_THUE, dem: [0, 0], haQuai: 0 };
const demMoi = d => QUAI.map((_, i) => Math.floor(soDuong(d?.[i], 0))), monCu = it => it && typeof it === 'object' ? { ...it, k: 'rung', p: [it.p] } : it;
// Dòng sát thương kỹ năng (skd, 20–35%) đã bỏ: đổi tại chỗ sang một dòng món chưa có, giữ mức cao thấp trong khoảng.
function boSkd(it) {
  const i = Array.isArray(it?.d) ? it.d.indexOf('skd') : -1; if (i < 0) return it; const d = Object.keys(KHO_DONG).find(k => !it.d.includes(k)), [a, b] = KHO_DONG[d];
  return { ...it, d: it.d.map((x, j) => j === i ? d : x), p: it.p.map((x, j) => j === i ? Math.round(a + (b - a) * Math.min(1, Math.max(0, (x - 20) / 15))) : x) };
}
export const PHIEN_BAN = 35;
export const KHOA = 'tsaq-luu';
// CHUYEN_DOI[n] đổi bản lưu phiên bản n thành n + 1.
export const CHUYEN_DOI = {
  1: S => ({ ...S, thoSan: [], idMoi: 1, den: TU_DEN }),   // Đợt 2: có thợ săn
  2: S => ({ ...S, ...TIEN }),   // Đợt 3a: đi săn, thuế
  3: S => ({ ...S, kho: {}, nhip: nhipMoi() }),   // Đợt 3b: nguyên liệu, vắng mặt
  4: S => ({ ...S, tinhThe: 0 }),   // Tinh thể cộng điểm
  5: S => ({ ...S, tb: [], idTb: 1, sang: { ngay: '', n: 0 }, thoSan: (Array.isArray(S.thoSan) ? S.thoSan : []).map(h => ({ ...h, tb: {} })) }),   // Đợt 5: trang bị
  6: S => ({ ...S, dem: demMoi(S.dem), demTL: demMoi(), tb: (Array.isArray(S.tb) ? S.tb : []).map(monCu), thoSan: (Array.isArray(S.thoSan) ? S.thoSan : []).map(h => h && ({ ...h, tb: Object.fromEntries(Object.entries(h.tb || {}).map(([o, it]) => [o, monCu(it)])) })) }),   // Đợt 6: ba khu, đồ cũ là đồ Rừng Sương
  7: S => ({ ...S, bossCho: 0 }),   // boss Núi Lửa
  8: S => ({ ...S, tg: 0 }),   // bậc thế giới, thức tỉnh
  9: S => ({ ...S, huCho: 0, huHa: 0 }),   // boss Hư Không
  10: S => ({ ...S, loi: S.kho?.['loitg.0'] > 0 && S.tg >= 5 ? S.tg : 0 }),   // mỗi thế giới một Lõi riêng, không còn nằm trong kho
  11: S => ({ ...S, bep: bepMoi() }),   // nấu món
  12: S => S,   // món có thêm th, pt, ta (logic/nangdo.js), món cũ chưa có thì thôi
  13: S => ({ ...S, bc: null }),   // Bí cảnh
  14: S => ({ ...S, tuHoc: true }),   // Học viện; cấp kỹ năng của từng người do docThoSan đặt là 1
  15: S => ({ ...S, tb: (Array.isArray(S.tb) ? S.tb : []).map(boSkd), thoSan: (Array.isArray(S.thoSan) ? S.thoSan : []).map(h => h && ({ ...h, tb: Object.fromEntries(Object.entries(h.tb || {}).map(([o, it]) => [o, boSkd(it)])) })) }),   // nghề 2 (h.n2, h.ak chưa có thì thôi), bỏ dòng skd
  16: S => ({ ...S, ng: ngucMoi() }),   // Ngục Sâu
  17: S => S,   // nghề 3 (h.n3 chưa có thì thôi)
  18: S => { const n = (Array.isArray(S.thoSan) ? S.thoSan : []).reduce((a, h) => a + (Array.isArray(h?.diem) ? BP.trieuHoi[bacCua(h)] || 0 : 0), 0); return { ...S, kho: { ...S.kho, ...(n ? { 'biphap.0': (S.kho?.['biphap.0'] || 0) + n } : {}) } }; },   // Bí Pháp: tính bù điểm triệu hồi cho người đang có
  19: S => S,   // nghề 4 (h.n4 chưa có thì thôi)
  20: doiMauCu,   // máu mới của boss tuần, boss thế giới
  21: S => ({ ...S, cs: csMoi(), thuoc: thuocMoi() }),   // Đợt 11a: bốn công trình mới, Tiệm thuốc
  22: S => ({ ...S, maQua: [] }),   // mã quà đã nhận
  23: S => ({ ...S, dv: 0, cay: cayMoi(), bt: btMoi() }),   // Danh vọng, Bảng tin làng
  24: S => ({ ...S, thu: thuMoi() }),   // thú cưng (h.thu chưa có thì thôi)
  25: S => ({ ...S, nv: nvMoi() }),   // nhiệm vụ ngày
  26: S => ({ ...S, dd: ddMoi() }),   // điểm danh
  27: S => ({ ...S, tt: ttCu(S) }),   // thành tựu
  28: S => ({ ...S, th: thMoi() }),   // thám hiểm
  29: S => ({ ...S, vt: vtMoi() }),   // Quỷ Vây Thành (h.cong chưa có thì thôi)
  30: S => ({ ...S, troi: troiMoi(), sk: skCu(S) }),   // thời tiết, Sổ tay quái vật
  31: S => ({ ...S, mua: muaMoi() }),   // sự kiện theo mùa (h.mu, h.hm, h.dh chưa có thì thôi)
  32: S => ({ ...S, tuan: tuanMoi() }),   // sự kiện cuối tuần
  33: S => ({ ...S, ruong: ruongMoi() }),   // rương, món bán có hạn mỗi ngày (h.thu2 chưa có thì thôi)
  34: S => ({ ...S, nt: ntMoi() }),   // ngoại trang (h.nt, h.ntAn chưa có thì thôi)
};

export const banMoi = () => ({
  v: PHIEN_BAN,
  vang: 500, da: 250, tinhThe: 0,   // như game cũ
  gio: 60,                       // giây trong chu kỳ ngày đêm; bắt đầu lúc trời đã sáng
  ct: Object.fromEntries(Object.keys(CONG_TRINH).filter(k => CONG_TRINH[k].coCap).map(k => [k, 0])),
  ...TIEN, dem: demMoi(), demTL: demMoi(), kho: {}, nhip: nhipMoi(),   // kho nguyên liệu, thu nhập gần đây
  tg: 0,        // thế giới đang ở, 0 → 50
  loi: 0,       // đang giữ Lõi của thế giới nào, 0 là chưa có
  bossCho: 0, huCho: 0, huHa: 0,   // giây còn chờ để gọi boss Núi Lửa, boss Hư Không; số lần đã hạ boss Hư Không
  bc: null,        // Bí cảnh boss tuần, xem logic/bicanh.js
  dt: null,        // Bí cảnh boss thế giới, cùng file
  ng: ngucMoi(),   // Ngục Sâu, xem logic/nguc.js
  bep: bepMoi(),   // món đã nấu ở bốn nơi phục vụ
  cs: csMoi(),     // cấp 12 chỉ số của bốn công trình mới, xem logic/nangct.js
  thuoc: thuocMoi(),   // Tiệm thuốc, xem logic/thuoc.js
  dv: 0, cay: cayMoi(),   // Danh vọng và cấp 9 nút ở Cây Thế Giới, xem logic/danhvong.js
  bt: btMoi(),     // Bảng tin làng, xem logic/bangtin.js
  thu: thuMoi(),   // trứng đang ấp và thú cưng đang rảnh, xem logic/thucung.js
  nv: nvMoi(),     // nhiệm vụ ngày, xem logic/nhiemvu.js
  dd: ddMoi(),     // điểm danh, xem logic/diemdanh.js
  tt: ttMoi(),     // thành tựu, xem logic/thanhtuu.js
  th: thMoi(),     // ba con thú thám hiểm và chuyến đang đi, xem logic/thamhiem.js
  vt: vtMoi(),     // Quỷ Vây Thành: mức, giờ chờ, cấp 4 cổng, xem logic/vaythanh.js
  troi: troiMoi(), // thời tiết của hôm nay, xem logic/troi.js
  sk: skMoi(),     // Sổ tay quái vật, xem logic/sotay.js
  mua: muaMoi(), tuan: tuanMoi(), ruong: ruongMoi(), nt: ntMoi(),   // ngoại trang xem logic/ngoaitrang.js; sự kiện theo mùa, sự kiện cuối tuần, rương, xem logic/mua.js, logic/tuan.js, logic/ruong.js
  maQua: [],       // số riêng của các mã quà đã nhận, xem logic/maqua.js
  tuHoc: true,     // đủ vàng thì thợ săn tự đi học kỹ năng
  tb: [], idTb: 1, sang: { ngay: '', n: 0 },   // trang bị trong kho, số thứ tự món, số Đá Ánh Sáng đã mua hôm nay
  thoSan: [], idMoi: 1, den: TU_DEN,   // thợ săn, số thứ tự kế tiếp, giây tới khi có người tự đến
  caiDat: { chu: 1, giamHieuUng: false, soKhung: false, nhac: 1, tieng: 2 },
  lucLuu: 0,
});

export function nangPhienBan(S, bang = CHUYEN_DOI, dich = PHIEN_BAN) {
  if (!Number.isInteger(S?.v) || S.v < 1) throw new Error('Đây không phải bản lưu của game');
  if (S.v > dich) throw new Error('Bản lưu này từ phiên bản game mới hơn');
  while (S.v < dich) {
    if (!bang[S.v]) throw new Error('Không đọc được bản lưu cũ này');
    S = { ...bang[S.v](S), v: S.v + 1 };
  }
  return S;
}

const soDuong = (x, macDinh) => Number.isFinite(x) && x >= 0 ? x : macDinh;

// Đọc chuỗi JSON thành trạng thái hợp lệ; thiếu trường nào thì lấy giá trị mặc định.
export function docLuu(chuoi) {
  let S;
  try { S = JSON.parse(chuoi); } catch { throw new Error('Mã sao lưu bị thiếu hoặc sai'); }
  S = nangPhienBan(S);
  const M = banMoi(), ct = {}, cd = S.caiDat || {};
  for (const k in M.ct) ct[k] = Math.min(CONG_TRINH[k].capMax ?? Infinity, Math.floor(soDuong(S.ct?.[k], 0)));
  const cs = docCS(S.cs), ng = docNguc(S.ng), cay = docCay(S.cay), sk = docSK(S.sk), nt = docNT(S.nt); datCong({ cs, ng, cay, nt });   // để HP, No đủ… không bị cắt về mức chưa cộng công trình
  const coTb = new Set(), co = new Set(), thoSan = (Array.isArray(S.thoSan) ? S.thoSan : []).map(h => docThoSan(h, coTb)).filter(h => h && !co.has(h.id) && co.add(h.id));
  const idMoi = Math.max(1, ...thoSan.map(h => h.id + 1), Number.isInteger(S.idMoi) ? S.idMoi : 1), den = Math.min(TU_DEN, soDuong(S.den, TU_DEN));
  const tb = (Array.isArray(S.tb) ? S.tb : []).map(x => docMon(x, coTb)).filter(Boolean), idTb = Math.max(1, ...[...coTb].map(i => i + 1), Number.isInteger(S.idTb) ? S.idTb : 1), giu = new Set();
  for (const h of thoSan) if (h.mua != null && (!tb.some(x => x.id === h.mua) || giu.has(h.mua))) delete h.mua; else if (h.mua != null) giu.add(h.mua);
  const sang = { ngay: String(S.sang?.ngay || '').slice(0, 10), n: Math.floor(soDuong(S.sang?.n, 0)) };
  delete S.r; const n = S.nhip || {}, so = o => Object.fromEntries(Object.entries(o && typeof o === 'object' ? o : {}).filter(([, v]) => Number.isFinite(v) && v > 0));
  const nhip = { t: soDuong(n.t, 0), vang: Number.isFinite(n.vang) ? n.vang : 0, ha: soDuong(n.ha, 0), xp: so(n.xp), nl: so(n.nl), tv: soDuong(n.tv, 0), tn: soDuong(n.tn, 0) };
  const kho = docKho(S.kho); if (chiaBu(S.ng)) kho['chia.0'] = (kho['chia.0'] || 0) + 1;
  return { ...M, ...S, tg: Math.min(TG_MAX, Math.floor(soDuong(S.tg, 0))), loi: S.loi === S.tg && S.tg >= 5 ? S.tg : 0, tb, idTb, sang, thoSan, idMoi, den, kho, ng, cs, cay, dv: Math.floor(soDuong(S.dv, 0)), bt: docBT(S.bt), thu: docThu(S.thu), nv: docNV(S.nv), dd: docDD(S.dd), tt: docTT(S.tt), th: docTH(S.th), vt: docVT(S.vt), troi: docTroi(S.troi), sk, mua: docMua(S.mua), tuan: docTuan(S.tuan), ruong: docRuong(S.ruong), nt, maQua: docMaQua(S.maQua), thuoc: docThuoc(S.thuoc), bep: docBep(S.bep), tuHoc: S.tuHoc !== false, bc: docBC(S.bc), dt: docDT(S.dt), nhip, tinhThe: Math.floor(soDuong(S.tinhThe, 0)), lucLuu: soDuong(S.lucLuu, 0), thue: soDuong(S.thue, 0), thueT: Math.min(THU_THUE, soDuong(S.thueT, THU_THUE)), haQuai: Math.floor(soDuong(S.haQuai, 0)), bossCho: Math.min(BOSS.nghi, soDuong(S.bossCho, 0)), huCho: Math.min(HU.nghi, soDuong(S.huCho, 0)), huHa: Math.floor(soDuong(S.huHa, 0)), dem: demMoi(S.dem), demTL: demMoi(S.demTL), vang: soDuong(S.vang, M.vang), da: soDuong(S.da, M.da), gio: soDuong(S.gio, 0) % NGAY, ct,
    caiDat: { chu: [0, 1, 2].includes(cd.chu) ? cd.chu : 1, giamHieuUng: !!cd.giamHieuUng, soKhung: !!cd.soKhung, nhac: [0, 1, 2, 3].includes(cd.nhac) ? cd.nhac : 1, tieng: [0, 1, 2, 3].includes(cd.tieng) ? cd.tieng : 2 } };
}

// Trạng thái lúc chạy của thợ săn (h.r) không ghi vào bản lưu.
export const chuoiLuu = S => JSON.stringify(S, (k, v) => k === 'r' ? undefined : v);

// Mã sao lưu để người chơi chép đi nơi khác.
const DAU = 'TSAQ1.';
export function taoMa(S) {
  const b = new TextEncoder().encode(chuoiLuu(S));
  return DAU + btoa(Array.from(b, c => String.fromCharCode(c)).join(''));
}
export function docMa(ma) {
  ma = String(ma).replace(/\s+/g, '');
  if (!ma.startsWith(DAU)) throw new Error('Đây không phải mã sao lưu của game');
  let t;
  try { t = new TextDecoder().decode(Uint8Array.from(atob(ma.slice(DAU.length)), c => c.charCodeAt(0))); }
  catch { throw new Error('Mã sao lưu bị thiếu hoặc sai'); }
  return docLuu(t);
}
