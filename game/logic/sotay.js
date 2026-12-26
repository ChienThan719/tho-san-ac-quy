// Sổ tay quái vật: S.sk (có lưu) { ha: số đã hạ của 14 trang, nhan: số mốc đã nhận }. Đọc được chuyện khi đạt mốc, còn thưởng thì bấm nhận mới có.
import { SO_TAY, CHUYEN } from '../data/sotay.js';
import { QUAI, nhomQuai } from '../data/quai.js';

export const SO_TRANG = CHUYEN.length, SK = { nui: 9, hu: 10, bi: 11, chua: 12, dt: 13 };   // trang của từng boss
const khong = () => Array(SO_TRANG).fill(0);
export const skMoi = () => ({ ha: khong(), nhan: khong() });
export const mocSK = i => i < QUAI.length ? SO_TAY.quai : SO_TAY.boss;
export const datSK = (S, i) => mocSK(i).filter(m => S.sk.ha[i] >= m[0]).length;
export const choSK = (S, i) => datSK(S, i) - S.sk.nhan[i];
export const coQuaSK = S => S.sk.ha.some((_, i) => choSK(S, i) > 0);
export function ghiSK(S, i, ten, n = 1) { if (!S.sk || !(i in S.sk.ha)) return; const cu = datSK(S, i); S.sk.ha[i] += n; if (S.r && datSK(S, i) > cu) S.r.tin.push(`Sổ tay mở thêm chuyện về ${ten}`); }
export const daSK = (S, i) => mocSK(i).slice(S.sk.nhan[i], datSK(S, i)).reduce((a, m) => a + m[1], 0);   // đá quý đang chờ nhận ở trang i
// Nhận mọi mốc đang chờ của trang i, không ghi i là cả sổ. Trả về số đá quý.
export function nhanSK(S, i) { let da = 0; for (const j of i == null ? S.sk.ha.keys() : [i]) { da += daSK(S, j); S.sk.nhan[j] = Math.max(S.sk.nhan[j], datSK(S, j)); } S.da += da; return da; }
// Sát thương thêm lên từng nhóm quái, cộng chung với dòng phụ cùng loại trên trang bị
export function congSK(S) {
  const n = [0, 0, 0], d = S.sk?.nhan; if (!d) return n; let tong = 0; for (let i = 0; i < QUAI.length; i++) { n[nhomQuai(i)] += d[i]; tong += d[i]; }
  return tong >= QUAI.length * SO_TAY.quai.length ? n.map(() => SO_TAY.du) : n.map(x => Math.round(x * SO_TAY.cong * 100) / 100);
}
// Quái hạ lúc vắng mặt: chia đều cho các loài ở những khu có người săn
export function vangSK(S, ds, n) { ds.forEach((l, j) => ghiSK(S, l, QUAI[l], Math.floor(n / ds.length) + (j < n % ds.length ? 1 : 0))); }
// Bản lưu trước đợt 17b: số quái đã hạ chia đều cho các loài đã gặp; boss lấy từ những gì còn ghi
export function skCu(S) {
  const M = skMoi(), so = x => Math.floor(Number(x) > 0 && Number.isFinite(+x) ? +x : 0), gap = QUAI.map((_, i) => i).filter(i => so(S.dem?.[i]) || so(S.demTL?.[i])), ds = gap.length ? gap : [0, 1], n = so(S.haQuai);
  ds.forEach((l, j) => { M.ha[l] = Math.floor(n / ds.length) + (j < n % ds.length ? 1 : 0); });
  M.ha[SK.hu] = so(S.huHa); M.ha[SK.nui] = Math.max(0, so(S.tt?.so?.boss) - so(S.huHa)); M.ha[SK.dt] = so(S.dt?.ha); M.ha[SK.chua] = (Array.isArray(S.ng?.cao) ? S.ng.cao : []).filter(t => t >= 50).length; return M;
}
export function docSK(x) {
  const M = skMoi(); for (let i = 0; i < SO_TRANG; i++) { const h = x?.ha?.[i], n = x?.nhan?.[i]; if (Number.isFinite(h) && h > 0) M.ha[i] = Math.floor(h); if (Number.isInteger(n) && n > 0) M.nhan[i] = Math.min(n, mocSK(i).filter(m => M.ha[i] >= m[0]).length); } return M;
}
