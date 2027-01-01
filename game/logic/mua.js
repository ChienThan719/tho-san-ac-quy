// Sự kiện theo mùa. S.mua (có lưu) = { ma: mùa đang diễn ra, ví dụ 'xmas-2026' ('' là không có), ngay: số thứ tự ngày đã xét, quai: vật phẩm từ quái hôm nay, hop: đã mở hộp quà hôm nay,
//   dau: đã nhận mũ tặng đầu mùa, nhac: Linh đã nhắc sắp hết mùa, da: số lần đã mua từng món ở quầy trong mùa này, mu: số mũ đang rảnh từng mùa }
// Trên thợ săn: h.mu mã mùa của mũ đang đội, h.hm số quái mùa đã tự tay hạ, h.dh mã mùa của danh hiệu mới nhất.
// sangMua do giao diện gọi (như sangNgay), không nằm trong buocTran, nên test logic không tự có mùa nào.
import { LE, MUA, MUNG_1, DS_MUA, QUAY, LOI_MUA, BAC_THU_MUA } from '../data/mua.js';
import { tenVP } from '../data/trangbi.js';
import { luc, bay } from './san.js';
import { noi, trongTran } from './thosan.js';
import { coiNT } from './ngoaitrang.js';
import { ngaySo } from './nhiemvu.js';

export const muaMoi = () => ({ ma: '', ngay: 0, quai: 0, hop: false, dau: false, nhac: false, da: {}, mu: Object.fromEntries(DS_MUA.map(k => [k, 0])) });
const soNgay = (n, t, d) => Date.UTC(n, t - 1, d) / 864e5, chon = (ds, R = Math.random) => ds[Math.floor(R() * ds.length)], bao = (S, t) => { (luc(S).nv ||= []).push(t); };
// Mùa k của năm nam: [ngày đầu, ngày cuối] theo số thứ tự ngày, null nếu bảng chưa có năm đó
export function lichMua(k, nam) {
  const M = MUA[k]; if (M.moc) { const m = M.moc[nam]; if (!m) return null; const g = soNgay(...m.split('-').map(Number)); return [g - M.truoc, g + M.sau]; }
  return [soNgay(nam, ...M.tu), soNgay(nam + (M.den[0] < M.tu[0]), ...M.den)];
}
// Mùa đang diễn ra vào ngày này: { k, ma, den } hoặc null
export function muaCua(ngay) {
  const n = new Date(ngay * 864e5).getUTCFullYear();
  for (const k of DS_MUA) if (MUA[k].mo) for (const nam of [n, n - 1]) { const L = lichMua(k, nam); if (L && ngay >= L[0] && ngay <= L[1]) return { k, ma: `${k}-${nam}`, den: L[1] }; } return null;
}
export const kMua = S => S.mua?.ma ? S.mua.ma.split('-')[0] : '';   // mã mùa đang diễn ra, '' là không có
export const vpMua = k => MUA[k].vp + '.0';
export const coVPMua = S => kMua(S) && S.kho[vpMua(kMua(S))] || 0;   // không có mùa thì là 0
export const conMua = S => lichMua(...S.mua.ma.split('-').map((x, i) => i ? +x : x))[1] - S.mua.ngay + 1;   // còn mấy ngày, tính cả hôm nay
export const ngayTet = S => kMua(S) === 'tet' ? S.mua.ngay - soNgay(...MUNG_1[S.mua.ma.split('-')[1]].split('-').map(Number)) + 1 : -99;   // hôm nay mùng mấy: 1 là mùng 1, 0 là giao thừa, -99 là không phải mùa Tết
export const coLiXi = S => ngayTet(S) >= 1 && ngayTet(S) <= LE.lixi.den;

// Hết mùa: vật phẩm thừa tự đổi thành Đá Nâng Cấp, lẻ thì bỏ
function hetMua(S) {
  const k = kMua(S), id = vpMua(k), n = S.kho[id] || 0, da = Math.floor(n / LE.doi); delete S.kho[id]; if (da) S.kho['nangcap.0'] = (S.kho['nangcap.0'] || 0) + da;
  bao(S, `Mùa ${MUA[k].ten} đã hết${da ? `, ${n} ${tenVP(id)} đổi thành ${da} Đá Nâng Cấp` : ''}`); S.mua.ma = '';
}
// Gọi mỗi giây; sang ngày mới thì mở lại hộp quà, bắt đầu hoặc kết thúc mùa. Đồng hồ lùi lại 1 ngày thì không tính, lùi xa hơn thì tính lại từ hôm nay.
export function sangMua(S, nay = Date.now(), R = Math.random) {
  const M = S.mua, ngay = ngaySo(nay); if (ngay === M.ngay || M.ngay - ngay === 1) return false; const L = muaCua(ngay);
  if (M.ma && M.ma !== L?.ma) hetMua(S); if (L && !M.ma) { Object.assign(M, { ma: L.ma, dau: false, nhac: false, da: {} }); bao(S, `Linh: “${chon(LOI_MUA[L.k].dau, R)}”`); }
  Object.assign(M, { ngay, quai: 0, hop: false }); if (L && !M.nhac && L.den - ngay < LE.nhac) { M.nhac = true; bao(S, `Linh: “${chon(LOI_MUA[L.k].het, R)}”`); } return true;
}

// --- quái mùa ---
// Vật phẩm từ quái, không quá mức mỗi ngày. Trả về số thật sự nhận được.
export function themVPMua(S, n) { const k = kMua(S); if (!k) return 0; n = Math.max(0, Math.min(n, LE.ngay - S.mua.quai)); if (n) { S.mua.quai += n; const id = vpMua(k); S.kho[id] = (S.kho[id] || 0) + n; } return n; }
export function haLe(S, m, ke) {
  const n = m.mua === kMua(S) ? themVPMua(S, 1) : 0; if (n) bay(S, m.khu, m, 62, `+${n} ${tenVP(vpMua(m.mua))}`, MUA[m.mua].mau, true);
  ke.hm = { ...ke.hm, [m.mua]: (ke.hm?.[m.mua] || 0) + 1 }; if (ke.hm[m.mua] === LE.danhHieu) { ke.dh = m.mua; luc(S).tin.push(`${ke.ten} được gọi là “${MUA[m.mua].danhHieu}”`); }
}
export const danhHieu = h => h.dh ? MUA[h.dh].danhHieu : '';

// --- hộp quà, quầy quà ---
export const coHop = S => !!kMua(S) && !S.mua.hop;
// Cả thị trấn chúc Tết: ai đang đi lại trong thị trấn thì đứng lại, ai đang săn thì vừa săn vừa chúc. r.chuc: còn đứng bao nhiêu giây
export function chucTet(S, R = Math.random) { if (S.r?.vt) return; for (const h of trongTran(S)) { const r = h.r; if (h.chet || !r || !['di', 'ranh', 'san'].includes(r.st)) continue; noi(h, 'chucTet', R); r.noi.t = LE.lixi.tg; if (r.c === 'tran') r.chuc = LE.lixi.tg; } }
// Mở hộp quà hôm nay, trả về { n: số vật phẩm, mu: có mũ tặng đầu mùa, da: đá quý lì xì đầu năm nếu có } hoặc null
export function moHop(S, R = Math.random) { const k = kMua(S), M = S.mua; if (!coHop(S)) return null; M.hop = true; const id = vpMua(k), mu = !M.dau; S.kho[id] = (S.kho[id] || 0) + LE.hop; if (mu) { M.dau = true; M.mu[k]++; } const q = { n: LE.hop, mu }; if (coLiXi(S)) { S.da += q.da = LE.lixi.da; chucTet(S, R); } return q; }
export const conMuaDuoc = (S, q) => q.max ? q.max - (S.mua.da[q.id] || 0) : Infinity;
export function muaQuay(S, i) {
  const k = kMua(S), q = QUAY[i]; if (!k || !q || conMuaDuoc(S, q) <= 0 || coVPMua(S) < q.gia) return null; const id = vpMua(k); if (!(S.kho[id] -= q.gia)) delete S.kho[id]; S.mua.da[q.id] = (S.mua.da[q.id] || 0) + 1;
  if (q.id === 'mu') S.mua.mu[k] += q.sl; else if (q.id === 'thu') S.thu.co[MUA[k].thu][BAC_THU_MUA] += q.sl; else S.kho[q.id] = (S.kho[q.id] || 0) + q.sl; return q;
}

// --- mũ ---
export function catMu(S, h) { if (!h?.mu) return false; S.mua.mu[h.mu]++; delete h.mu; return true; }
export function doiMu(S, h, k, R = Math.random) { if (!h || !(S.mua.mu[k] > 0)) return false; S.mua.mu[k]--; catMu(S, h); coiNT(S, h, 'phukien'); h.mu = k; noi(h, 'mu_' + k, R); return true; }

const TIENG = 45;   // đi trong thị trấn vào mùa, trung bình ngần này giây nói một câu
export function buocMua(S, dt, R = Math.random) { const k = kMua(S); if (k) for (const h of trongTran(S)) if (!h.chet && h.r?.c === 'tran' && h.r.st === 'di' && !h.r.noi && R() < dt / TIENG) noi(h, coLiXi(S) && R() < .5 ? 'chucTet' : 'dao_' + k, R); }

// --- đọc bản lưu ---
const nguyen = (v, b) => Number.isFinite(v) ? Math.min(b, Math.max(0, Math.floor(v))) : 0;
export function docMua(x) {
  const M = muaMoi(); if (!x || typeof x !== 'object') return M; const [k, n] = String(x.ma || '').split('-'); for (const q of DS_MUA) M.mu[q] = nguyen(x.mu?.[q], 1e6);
  if (Number.isInteger(x.ngay) && x.ngay > 0) M.ngay = x.ngay; if (!Object.hasOwn(MUA, k) || !lichMua(k, +n)) return M;
  return Object.assign(M, { ma: `${k}-${+n}`, quai: nguyen(x.quai, LE.ngay), hop: x.hop === true, dau: x.dau === true, nhac: x.nhac === true, da: Object.fromEntries(QUAY.map(q => [q.id, nguyen(x.da?.[q.id], q.max || 1e6)]).filter(([, v]) => v)) });
}
export function docMuCua(h, o) {   // phần trên một thợ săn
  if (Object.hasOwn(MUA, h.mu)) o.mu = h.mu; const hm = Object.fromEntries(DS_MUA.map(k => [k, nguyen(h.hm?.[k], 1e9)]).filter(([, v]) => v)); if (Object.keys(hm).length) o.hm = hm; if (hm[h.dh] >= LE.danhHieu) o.dh = h.dh;
}
