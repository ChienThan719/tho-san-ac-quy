// Luật Bí Pháp. Không đụng giao diện. h.bp: cấp từng dòng đã học { hp: 12 }; h.bpCho: số cấp đã trả điểm, đang tới Học viện nhận (có lưu).
// Điểm chung của thị trấn nằm ở S.kho['biphap.0'].
import { BI_PHAP, BP } from '../data/biphap.js';
import { chiSo, noi } from './thosan.js';
import { luc } from './san.js';

const KHONG = Object.freeze({}), ID = 'biphap.0';
export const diemBP = S => S.kho[ID] || 0;
const themDiem = (S, n) => { if (n && !(S.kho[ID] = diemBP(S) + n)) delete S.kho[ID]; };
export const capBP = (h, k) => h.bp?.[k] || 0, choBP = (h, k) => h.bpCho?.[k] || 0;
// Phần cộng của các dòng: '%' thành phần lẻ (.15 là 15%), 'điểm %' giữ nguyên
export function congBP(h) { if (!h.bp) return KHONG; const o = {}; for (const k in h.bp) { const [, , moi, dv] = BI_PHAP[k]; o[k] = h.bp[k] * moi / (dv === '%' ? 100 : 1); } return o; }
export const giaCap = n => BP.gia[Math.ceil(n / BP.nac) - 1];   // điểm để lên cấp n
export const giaTu = (tu, n) => { let g = 0; for (let i = 1; i <= n; i++) g += giaCap(tu + i); return g; };
// Thêm được mấy cấp, tối đa n, với số điểm đang có
export function muaDuoc(S, h, k, n) { const tu = capBP(h, k) + choBP(h, k), co = diemBP(S); let m = 0, gia = 0; while (m < n && tu + m < BP.cap && gia + giaCap(tu + m + 1) <= co) gia += giaCap(tu + ++m); return { n: m, gia }; }
export const chanBP = h => h.o !== 'tran' ? 'Đang ở Phòng chờ' : h.veCho ? 'Đang về Phòng chờ' : h.chet ? 'Đang chờ hồi sinh' : '';
// Trả điểm ngay, thợ săn tới Học viện nhận. Trả về số cấp đã đặt.
export function datBP(S, h, k, n) {
  if (!Object.hasOwn(BI_PHAP, k) || !BP.mua.includes(n) || chanBP(h)) return 0; const m = muaDuoc(S, h, k, n); if (!m.n) return 0;
  themDiem(S, -m.gia); h.bpCho = { ...h.bpCho, [k]: choBP(h, k) + m.n }; return m.n;
}
// Giữ nguyên phần trăm bốn thanh khi chỉ số tối đa đổi
const giuThanh = (h, doi) => { const a = chiSo(h), NC = ['hp', 'sat', 'mood', 'sta'], p = NC.map(k => h[k] / a[k]); doi(); const b = chiSo(h); NC.forEach((k, i) => { h[k] = b[k] * p[i]; }); };
export function nhanBP(S, h, R = Math.random) {
  const cho = h.bpCho; if (!cho) return; let n = 0; giuThanh(h, () => { h.bp = { ...h.bp }; for (const k in cho) { h.bp[k] = capBP(h, k) + cho[k]; n += cho[k]; } delete h.bpCho; });
  if (h.r) noi(h, 'hocXong', R); luc(S).tin.push(`${h.ten} đã học thêm ${n} cấp Bí Pháp`);
}
export const daDungBP = h => Object.keys(BI_PHAP).reduce((a, k) => a + giaTu(0, capBP(h, k) + choBP(h, k)), 0);
// Trả lại đủ điểm, miễn phí, lúc nào cũng được
export function datLaiBP(S, h) { const n = daDungBP(h); if (!n) return 0; giuThanh(h, () => { delete h.bp; delete h.bpCho; }); themDiem(S, n); return n; }
export const quaTrieuHoi = (S, ds, bac) => { const n = ds.reduce((a, h) => a + BP.trieuHoi[bac(h)], 0); themDiem(S, n); return n; };
// Đọc từ bản lưu
export function docBP(o, h) {
  for (const f of ['bp', 'bpCho']) { if (!h[f] || typeof h[f] !== 'object' || f === 'bpCho' && o.o !== 'tran') continue; const x = Object.fromEntries(Object.keys(BI_PHAP).map(k => [k, Number.isInteger(h[f][k]) ? Math.max(0, Math.min(BP.cap - (f === 'bpCho' ? capBP(o, k) : 0), h[f][k])) : 0]).filter(([, n]) => n)); if (Object.keys(x).length) o[f] = x; }
}
