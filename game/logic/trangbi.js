// Trang bị: rèn, cộng chỉ số, mua, góp, cường hóa, phân rã. Không đụng giao diện.
// Một món: { id, k: khu, o: ô, l: loại, n?: nghề (vũ khí), b: bậc, q: chất lượng, p: [số của từng dòng phụ], nh?: nhóm quái của dòng stNhom, en: cường hóa, khoa?, moi?, d?: tên từng dòng nếu dòng ngẫu nhiên, dq và dd của logic/doidong.js, và th, pt, ta, tm của logic/nangdo.js }. Trong kho ở S.tb, đang mặc ở h.tb[ô].
// h.mua: id món đã trả tiền, đang tới Shop lấy; món đó vẫn nằm trong S.tb.
import { demNV } from './nhiemvu.js';
import { VU_KHI, NHOM_TB, nhomCua, KHU_TB, LOAI, DONG3, DONG6, DONG, KHONG_TANG, NHOM_QUAI, VK_HOP, HE_SO_O, HE_SO_NGHE, MOI_BAC, GIA_TB, CONG_THUC, NHAN_CT, NL_LOAI, CHAT, TEN_MON, THU_TRUOC, CH, DA_CH, tiLeCH, vangCH, nhanChinh, nhanPhu, GIA_CH, SHOP_SANG, VAT_PHAM, soDong, KHONG_REN } from '../data/trangbi.js';
import { tra, nhanVang } from './kinhte.js';
import { soLe } from './dinhdang.js';
import { BO7 } from '../data/nguyetthuc.js';
import { TUAN } from '../data/tuan.js';
import { CONG_TRAN } from './thosan.js';
import { nhanPT, congNang, chuNang, docNang } from './nangdo.js';

export const loaiCua = it => LOAI[it.k][nhomCua(it.o)][it.l];
export const dongCua = it => loaiCua(it).kho ? (it.d || []).map(d => [d, ...loaiCua(it).kho[d]]) : [...loaiCua(it).phu, ...(it.k === 'nui' && it.o === 'wpn' ? DONG3[it.n][it.l] : it.k === 'thu' ? DONG6[it.n] : [])];   // [dòng, thấp nhất, cao nhất]
export const quaySo = ([, a, b], R) => a + Math.floor(R() * (b - a + 1));
function quayTen(R, bang, n) { const kho = Object.keys(bang); return Array.from({ length: n }, () => kho.splice(Math.floor(R() * kho.length), 1)[0]); }
export const tenMon = it => (it.en ? `+${it.en} ` : '') + (it.o === 'wpn' ? VU_KHI[it.n] + ' ' : '') + TEN_MON[it.k][it.o][it.l][0];
export const moTaMon = it => { const t = TEN_MON[it.k][it.o][it.l][1]; return Array.isArray(t) ? t[it.id % t.length] : t[it.n] || t; };
const soBac = ({ so, bac, mot }, b) => mot ? mot : bac ? bac[Math.min(b, 4)] * MOI_BAC ** Math.max(0, b - 4) : so * MOI_BAC ** b;
const goc = it => Math.round(+((loaiCua(it).nghe ? loaiCua(it).nghe[it.n] : soBac(loaiCua(it), it.b) * (HE_SO_O[it.o] || 1) * (it.o === 'wpn' ? HE_SO_NGHE[it.n] : 1)) * CHAT[it.q][1]).toFixed(6));
export const chinh = (it, en = it.en) => Math.round(+(goc(it) * nhanChinh(en) * nhanPT(it)).toFixed(6));
// Số của dòng phụ thứ i sau cường hóa
export const phu = (it, i = 0, en = it.en) => +(it.p[i] * (KHONG_TANG.includes(dongCua(it)[i][0]) ? 1 : nhanPhu(en))).toFixed(2);
// Chữ các dòng: của một món, và của một công thức chưa rèn (khoảng có thể ra)
export const chuDong = it => [...dongCua(it).map(([d], i) => DONG[d](soLe(phu(it, i)), NHOM_QUAI[it.nh], it.n)), ...chuNang(it)];
export const chuDongRen = it => loaiCua(it).kho ? Array(soDong(it.o)).fill('????????????') : dongCua(it).map(([d, a, b]) => DONG[d](a + '–' + b, '', it.n));
export const giaTB = it => Math.round(+((loaiCua(it).gia || GIA_TB[it.o]) * KHU_TB[it.k].gia * CHAT[it.q][1] * (1 + GIA_CH * it.en) * MOI_BAC ** it.b).toFixed(6));
// Tổng cộng từ đồ đang mặc: c = cộng thẳng; p = tổng từng dòng phụ, phần trăm viết thành 0,05 (loiLuot là số lượt, dòng không có số là 1); n = sát thương thêm lên từng nhóm quái; bo = số món của bộ Nguyệt Thực
export function tongTB(h) {
  const T = { c: { atk: 0, def: 0, hp: 0 }, p: {}, n: [0, 0, 0], bo: 0 };
  for (const o in h.tb) {
    const it = h.tb[o]; T.c[loaiCua(it).cs] += chinh(it); if (it.k === BO7.k && BO7.o.includes(o)) T.bo++;
    dongCua(it).forEach(([d, , b], i) => { const v = b ? d === 'loiLuot' ? phu(it, i) : phu(it, i) / 100 : 1; if (d === 'stNhom') T.n[it.nh] += v; else if (d.startsWith('nhom')) T.n[+d[4]] += v; else T.p[d] = (T.p[d] || 0) + v; });
  } congNang(h, T.p); return T;
}

// --- rèn ---
// b: bậc. Tinh chất boss chỉ có một loại, bậc nào cũng cần như nhau.
export const canRen = (k, o, l, b = 0) => { const L = LOAI[k][nhomCua(o)][l], t = o === 'wpn' && KHU_TB[k].themVK; return L.can ? L.can.map(x => [...x]) : [...NL_LOAI[k][L.nl].map((x, i) => [x + '.' + b, Math.ceil((L.ct || CONG_THUC[o])[i] * NHAN_CT[b])]), ...(t ? [[t[0] + '.0', t[1]]] : [])]; };
export const renDuoc = (S, k, o, l, b = 0) => Math.min(...canRen(k, o, l, b).map(([k, n]) => Math.floor((S.kho[k] || 0) / n)));
const bot = (S, k, n) => { if (!(S.kho[k] -= n)) delete S.kho[k]; };
// Tạo một món với chất lượng, dòng phụ ngẫu nhiên rồi cất vào Kho. mau: { k, o, l, n?, b }, tu: chất lượng thấp nhất có thể ra
export function taoMon(S, mau, R, tu = 0) {
  let r = R() * CHAT.slice(tu).reduce((a, c) => a + c[3], 0), q = tu; while (q < CHAT.length - 1 && r >= CHAT[q][3]) r -= CHAT[q++][3];
  const it = { id: S.idTb++, ...mau, q, p: [], en: 0, moi: true }; if (loaiCua(it).kho) it.d = quayTen(R, loaiCua(it).kho, soDong(it.o)); for (const x of dongCua(it)) { it.p.push(quaySo(x, R)); if (x[0] === 'stNhom') it.nh = Math.floor(R() * NHOM_QUAI.length); }
  S.tb.push(it); return it;
}
export function ren(S, k, o, l, n, sl = 1, R = Math.random, b = 0) {
  const rieng = KHU_TB[k]?.bac; b = rieng ?? b;
  if (KHONG_REN[o] || !TEN_MON[k]?.[o]?.[l] || o === 'wpn' && !VU_KHI[n] || !Number.isInteger(sl) || sl < 1 || rieng == null && !(b in NHAN_CT) || renDuoc(S, k, o, l, b) < sl) return [];
  for (const [x, c] of canRen(k, o, l, b)) bot(S, x, c * sl); demNV(S, 'cr', sl);
  return Array.from({ length: sl }, () => taoMon(S, { k, o, l, ...(o === 'wpn' ? { n } : {}), b }, R));
}

// --- mua và mặc ---
export const nguoiMua = (S, it) => S.thoSan.find(h => h.mua === it.id);
export const hopNghe = (h, it) => it.o !== 'wpn' || it.n === h.nghe;
export const loaiHop = (h, it) => it.o === 'wpn' ? it.l === (VK_HOP[it.k][h.nghe] || VK_HOP[it.k]['']) : it.l === 'tuy' || (it.l === 'thu') === THU_TRUOC.includes(h.nghe);
export const dangBay = (S, h, nhom) => S.tb.filter(it => !it.khoa && hopNghe(h, it) && (!nhom || NHOM_TB[nhom][1].includes(it.o)) && (!nguoiMua(S, it) || h.mua === it.id));
// Lý do chưa ra lệnh mua được, '' là được. Không xét tiền.
export function chanMua(S, h, it) {
  if (h.o !== 'tran') return 'Đang ở Phòng chờ'; if (h.veCho) return 'Đang về Phòng chờ'; if (h.chet) return 'Đang chờ hồi sinh';
  if (h.mua != null) return h.mua === it.id ? 'Đang tới lấy' : 'Đang đi lấy món khác';
  if (!S.tb.includes(it)) return 'Không còn trong Kho'; if (it.khoa) return 'Món này đang khóa'; if (!hopNghe(h, it)) return 'Không hợp nghề'; return nguoiMua(S, it) ? 'Có người đang mua' : '';
}
// Trả tiền ngay lúc ra lệnh, để dọc đường có tốn tiền ăn hay hồi sinh cũng không hụt.
export function datMua(S, h, it) { if (!it || chanMua(S, h, it) || h.vang < giaTB(it)) return false; tra(S, h, giaTB(it)); h.mua = it.id; return true; }
// Thị trấn góp cho đủ 'can' vàng trong túi: phần trả nợ quay về thị trấn ngay.
export const thieu = (h, can) => h.vang >= can ? 0 : Math.ceil((h.no || 0) + can - h.vang);
export function gopDu(S, h, can) { const v = thieu(h, can); if (S.vang < v) return false; S.vang -= v; if (v) nhanVang(S, h, v); return true; }
// Đồ đổi thì giữ nguyên phần trăm HP
export function mac(S, h, it, chiSo) {
  const k = h.hp / chiSo(h).hp, cu = h.tb[it.o]; S.tb = S.tb.filter(x => x !== it); if (cu) S.tb.push(cu); delete it.moi; h.tb[it.o] = it; h.hp = chiSo(h).hp * k;
}
export function thao(S, h, o, chiSo) { const it = h.tb[o]; if (!it) return false; const k = h.hp / chiSo(h).hp; delete h.tb[o]; S.tb.push(it); h.hp = chiSo(h).hp * k; return true; }
// Tới nơi lấy món đã trả tiền và mặc vào.
export function nhanMon(S, h, chiSo) { const it = S.tb.find(x => x.id === h.mua); delete h.mua; if (it) mac(S, h, it, chiSo); return it || null; }

// --- cường hóa ---
export const canCH = (it, sang) => it.en >= CH.max ? null : { vang: vangCH(it.en + 1, it.b), da: DA_CH[it.en], tiLe: Math.min(1, tiLeCH(it.en + 1) + (sang ? CH.sang : 0) + (CONG_TRAN.tuan === 'ren' ? TUAN.ren : 0)) };
export function chanCH(S, h, it, sang) {   // không xét tiền
  if (!it || h.tb[it.o] !== it) return 'Phải có người mặc trước'; const c = canCH(it, sang); if (!c) return 'Đã đạt +' + CH.max;
  return (S.kho['cuong.0'] || 0) < c.da ? 'Thiếu đá cường hóa' : sang && !S.kho['sang.0'] ? 'Hết Đá Ánh Sáng' : '';
}
// Trả về { duoc, truoc, sau } hoặc null nếu chưa làm được.
export function cuongHoa(S, h, it, sang, chiSo, R = Math.random) {
  if (chanCH(S, h, it, sang)) return null; const c = canCH(it, sang), truoc = it.en, k = h.hp / chiSo(h).hp; if (h.vang < c.vang) return null;
  tra(S, h, c.vang); bot(S, 'cuong.0', c.da); if (sang) bot(S, 'sang.0', 1);
  const duoc = R() < c.tiLe; if (duoc) { it.en++; demNV(S, 'en'); } else if (it.en >= CH.tut) it.en--; h.hp = chiSo(h).hp * k; return { duoc, truoc, sau: it.en };
}
export function muaSang(S, ngay) {
  const d = S.sang.ngay === ngay ? S.sang.n : 0; if (d >= SHOP_SANG.moiNgay || S.vang < SHOP_SANG.gia) return false;
  S.vang -= SHOP_SANG.gia; S.sang = { ngay, n: d + 1 }; S.kho['sang.0'] = (S.kho['sang.0'] || 0) + 1; return true;
}

// --- phân rã: trả một nửa nguyên liệu và một nửa đá đã dùng ---
export const raDuoc = (S, it) => !it.khoa && !nguoiMua(S, it);
export function phanRa(S, ids) {
  const kq = { n: 0, nl: {} };
  for (const it of S.tb.filter(x => ids.includes(x.id) && raDuoc(S, x))) {
    const add = (k, n) => { if (n > 0) { S.kho[k] = (S.kho[k] || 0) + n; kq.nl[k] = (kq.nl[k] || 0) + n; } };
    for (const [k, c] of canRen(it.k, it.o, it.l, it.b)) add(k, k === 'tinh.0' ? 0 : Math.max(1, Math.floor(c / 2))); add('cuong.0', Math.floor(DA_CH.slice(0, it.en).reduce((a, b) => a + b, 0) / 2));
    S.tb = S.tb.filter(x => x !== it); kq.n++;
  } return kq;
}
export const doKem = S => S.tb.filter(it => it.q <= 1 && raDuoc(S, it)).map(it => it.id);

// --- đọc bản lưu ---
export function docMon(x, co) {
  if (!x || !Number.isInteger(x.id) || x.id < 1 || co.has(x.id) || !Object.hasOwn(KHU_TB, x.k) || !Object.hasOwn(TEN_MON[x.k], x.o) || !Object.hasOwn(TEN_MON[x.k][x.o], x.l) || x.o === 'wpn' && !Object.hasOwn(VU_KHI, x.n)) return null;
  const so = (v, a, b, m) => Number.isInteger(v) && v >= a && v <= b ? v : m; co.add(x.id);
  const it = { id: x.id, k: x.k, o: x.o, l: x.l, ...(x.o === 'wpn' ? { n: x.n } : {}), b: KHU_TB[x.k].bac ?? so(x.b, 0, 5, 0), q: so(x.q, 0, CHAT.length - 1, 2), p: [], en: so(x.en, 0, CH.max, 0) };
  const { kho } = loaiCua(it); if (kho) { const n = soDong(it.o), ds = [...new Set(Array.isArray(x.d) ? x.d.filter(d => typeof d === 'string' && Object.hasOwn(kho, d)) : [])]; it.d = (ds.length === n && x.d.length === n ? ds : [...ds, ...Object.keys(kho).filter(d => !ds.includes(d))]).slice(0, n); }
  dongCua(it).forEach(([d, a, b], i) => { it.p.push(so(x.p?.[i], a, b, a)); if (d === 'stNhom') it.nh = so(x.nh, 0, NHOM_QUAI.length - 1, 0); }); if (x.khoa === true) it.khoa = true; if (x.moi === true) it.moi = true; docNang(x, it);
  if (it.b >= 6 && Number.isInteger(x.dq) && x.dq >= 0 && x.dq < it.q) it.dq = x.dq; const m = x.dd; if (it.d && m && it.d[m.i] && typeof m.d === 'string' && Object.hasOwn(kho, m.d) && !it.d.includes(m.d)) it.dd = { i: m.i, d: m.d, p: so(m.p, ...kho[m.d], kho[m.d][0]) };
  return it;
}
export const laVatPham = k => Object.hasOwn(VAT_PHAM, k);
