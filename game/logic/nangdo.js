// Tăng bậc, cường hóa Thần, phát triển, tiềm ẩn cho món đang mặc. Thợ săn đang mặc trả vàng, lần sau đắt hơn lần trước.
// Trên món: th = Thần 1–5, pt = số lần phát triển, ta = dòng tiềm ẩn, tm = dòng vừa tẩy ra đang chờ chọn.
import { TANG_BAC, THAN, PHAT_TRIEN, TIEM_AN, DONG_TA, LA_MA, DOI } from '../data/nangdo.js';
import { nhomCua, MOI_BAC, LOAI } from '../data/trangbi.js';
import { DS_KHU, TINH_CHAT } from '../data/quai.js';
import { tra } from './kinhte.js';
import { bacTG, BAC_MAX } from '../data/thegioi.js';

export const viecDuoc = it => it.b < BAC_MAX ? ['bac', 'than'] : ['than', 'pt', 'ta', ...(it.b >= DOI.tuBac ? ['doi'] : [])];   // doi: logic/doidong.js
// dung: có dùng vật phẩm tăng tỉ lệ không. Trả về { can: [[vật phẩm, số]], them: vật phẩm tăng tỉ lệ, vang, tiLe, chan: lý do chưa làm được (không xét vàng), '' là được }
export function xetNang(S, h, it, viec, dung) {
  const X = { bac: xBac, than: xThan, pt: xPT, ta: xTA }[viec](S, it), them = X.them && dung ? [X.them] : []; let chan = X.chan || '';
  if (!it || h.tb[it.o] !== it) chan = 'Phải có người mặc trước'; const can = [...X.can, ...them];
  if (!chan && can.some(([k, n]) => (S.kho[k] || 0) < n)) chan = 'Thiếu vật phẩm';
  return { ...X, can, chan, tiLe: Math.min(1, X.tiLe + (them.length ? X.cong : 0)) };
}
const xBac = (S, it) => it.b >= BAC_MAX ? { can: [], tiLe: 0, chan: 'Đã đạt bậc cao nhất' } : { can: [['nangcap.0', TANG_BAC.da[it.b]]], them: ['bong.0', 1], cong: TANG_BAC.them, vang: TANG_BAC.vang[it.b], tiLe: TANG_BAC.tiLe[it.b], chan: it.b >= bacTG(S) ? `Cần mở thế giới ${it.b + 1}` : '' };
const xThan = (S, it) => { const n = it.th || 0; return n >= THAN.tiLe.length ? { can: [], tiLe: 0, chan: 'Đã đạt Thần V' } : { can: [['tthe.0', THAN.tinhThe]], them: ['dathan.' + n, THAN.daThan], cong: THAN.them, vang: THAN.vang[n] * MOI_BAC ** it.b, tiLe: THAN.tiLe[n], chan: it.en < THAN.tuEn ? `Cần cường hóa +${THAN.tuEn}` : '' }; };
const tcPT = (L, k) => L.pt || TINH_CHAT[DS_KHU.indexOf(k)][L.nl];   // tinh chất quái cần để phát triển
const xPT = (S, it) => ({ can: (it.pt || 0) >= PHAT_TRIEN.max ? [] : [[tcPT(LOAI[it.k][nhomCua(it.o)][it.l], it.k) + '.0', PHAT_TRIEN.tc[it.pt || 0]], [PHAT_TRIEN.nl[nhomCua(it.o)] + '.0', PHAT_TRIEN.hiem[it.pt || 0]]], vang: PHAT_TRIEN.vang[it.pt || 0], tiLe: 1, chan: it.b < PHAT_TRIEN.tuBac ? 'Cần đồ bậc 5' : (it.pt || 0) >= PHAT_TRIEN.max ? 'Đã phát triển hết' : '' });
const xTA = (S, it) => ({ can: [['hyvong.0', TIEM_AN.da]], them: ['hukhong.0', TIEM_AN.tinh], cong: 1, vang: TIEM_AN.vang, tiLe: TIEM_AN.tiLe, chan: it.b < TIEM_AN.tuBac ? 'Cần đồ bậc 5' : it.tm ? 'Chọn dòng vừa tẩy trước' : '' });
// Trả về { duoc } hoặc null nếu chưa làm được. Trượt chỉ mất vật phẩm và vàng. Giữ nguyên phần trăm HP.
export function nangDo(S, h, it, viec, dung, chiSo, R = Math.random) {
  const x = xetNang(S, h, it, viec, dung); if (x.chan || h.vang < x.vang) return null; tra(S, h, x.vang); for (const [k, n] of x.can) if (!(S.kho[k] -= n)) delete S.kho[k];
  if (R() >= x.tiLe) return { duoc: false }; const k = h.hp / chiSo(h).hp;
  if (viec === 'bac') it.b++; else if (viec === 'than') it.th = (it.th || 0) + 1; else if (viec === 'pt') it.pt = (it.pt || 0) + 1;
  else { const ds = Object.keys(DONG_TA), d = ds[Math.floor(R() * ds.length)]; if (it.ta) it.tm = d; else it.ta = d; }
  h.hp = chiSo(h).hp * k; return { duoc: true };
}
export function chonTA(h, it, moi, chiSo) { if (!it?.tm) return false; const k = h.hp / chiSo(h).hp; if (moi) it.ta = it.tm; delete it.tm; h.hp = chiSo(h).hp * k; return true; }
// --- tác dụng ---
export const nhanPT = it => PHAT_TRIEN.he ** (it.pt || 0);
export const soThan = (it, n = it.th || 0) => n ? THAN.so[nhomCua(it.o)][n - 1] : 0;
export const mucTA = n => TIEM_AN.moc.filter(m => n >= m).length;   // 0 là chưa đủ món
export const demTA = (h, d) => Object.values(h.tb).filter(it => it.ta === d).length;
// Cộng vào phần dòng phụ của tongTB: than (sát thương), giamThan, hp, và năm dòng tiềm ẩn
export function congNang(h, p) {
  for (const it of Object.values(h.tb)) { const v = soThan(it), k = { wpn: 'than', giap: 'giamThan', suc: 'hp' }[nhomCua(it.o)]; if (v) p[k] = (p[k] || 0) + v; }
  for (const d in DONG_TA) { const m = mucTA(demTA(h, d)); if (m) p[d] = DONG_TA[d].so[m - 1]; }
}
const TEN_THAN = { wpn: v => `+${v}% tổng sát thương`, giap: v => `Giảm ${v}% sát thương phải chịu`, suc: v => `+${v}% tổng HP` };
export const chuThan = (it, n = it.th) => TEN_THAN[nhomCua(it.o)](String(+(soThan(it, n) * 100).toFixed(1)).replace('.', ','));
export const chuTA = (d, muc) => `${DONG_TA[d].ten}: ${DONG_TA[d].ta(Math.round(DONG_TA[d].so[muc - 1] * 100))}`;
export const chuNang = it => [...(it.th ? [`Thần ${LA_MA[it.th - 1]}: ${chuThan(it)}`] : []), ...(it.pt ? [`Đã phát triển ${it.pt} / ${PHAT_TRIEN.max} lần`] : []), ...(it.ta ? [`Tiềm ẩn ${DONG_TA[it.ta].ten}, cần mặc ${TIEM_AN.moc[0]} món cùng dòng`] : [])];
export function docNang(x, it) {
  const so = (v, b) => Number.isInteger(v) && v > 0 ? Math.min(b, v) : 0, co = d => typeof d === 'string' && Object.hasOwn(DONG_TA, d);
  if (it.en >= THAN.tuEn && so(x.th, 5)) it.th = so(x.th, 5); if (it.b >= PHAT_TRIEN.tuBac) { if (so(x.pt, PHAT_TRIEN.max)) it.pt = so(x.pt, PHAT_TRIEN.max); if (co(x.ta)) { it.ta = x.ta; if (co(x.tm)) it.tm = x.tm; } }
}
