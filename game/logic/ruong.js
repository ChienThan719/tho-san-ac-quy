// Rương và các món bán có hạn mỗi ngày. S.ruong = { ngay: số thứ tự ngày (theo S.nv.ngay), free: rương miễn phí đã mở hôm nay, mua: { mã: số đã mua hôm nay }, dem: số rương Thú cưng đã mở từ lần ra Huyền thoại trước }
import { RUONG, HIEM_RA, giaRuong } from '../data/ruong.js';
import { DS_THU, THU } from '../data/thucung.js';
import { bocNT } from './ngoaitrang.js';

export const ruongMoi = () => ({ ngay: 0, free: 0, mua: {}, dem: 0 });
const nguyen = (x, max) => Number.isInteger(x) && x > 0 ? Math.min(x, max) : 0;
export function docRuong(x) { const o = ruongMoi(); if (!x || typeof x !== 'object') return o; o.ngay = nguyen(x.ngay, 1e6); o.free = nguyen(x.free, 99); o.dem = nguyen(x.dem, RUONG.thu.chac - 1); for (const [k, n] of Object.entries(x.mua || {})) if (nguyen(n, 99)) o.mua[k] = nguyen(n, 99); return o; }
// Phần đếm của hôm nay; sang ngày thì về 0
export function homNay(S) { const M = S.ruong; if (M.ngay !== S.nv.ngay) Object.assign(M, { ngay: S.nv.ngay, free: 0, mua: {} }); return M; }
export const conFree = S => Math.max(0, RUONG.tiepte.free - homNay(S).free);
export const conChac = S => RUONG.thu.chac - S.ruong.dem;   // còn mấy rương nữa thì chắc chắn ra Huyền thoại
export const themQua = (S, k, n) => { if (k === 'tinhThe') S.tinhThe += n; else S.kho[k] = (S.kho[k] || 0) + n; };

const DS_RUONG = DS_THU.filter(k => !THU[k].mua);   // năm loài của trứng và ba loài riêng của rương
const bocDo = (S, R) => { let x = R(), i = 0; const ra = RUONG.tiepte.ra; while (i < ra.length - 1 && x >= ra[i][2]) x -= ra[i++][2]; const [k, n, p] = ra[i]; themQua(S, k, n); return { k, n, hiem: p <= HIEM_RA }; };
const bocThu = (S, R) => {
  const { tiLe, chac } = RUONG.thu; let x = R(), b = 0; while (b < 2 && x >= tiLe[b]) x -= tiLe[b++]; if (++S.ruong.dem >= chac) b = 2; if (b === 2) S.ruong.dem = 0;
  const l = DS_RUONG[Math.floor(R() * DS_RUONG.length)]; S.thu.co[l][b]++; return { thu: { l, b }, hiem: b === 2 };
};
// Mở n rương, trả về danh sách món theo thứ tự; free là dùng rương miễn phí. Không mở được thì trả về null
export function moRuongS(S, k, n, free = false, R = Math.random) {
  const Q = Object.hasOwn(RUONG, k) && RUONG[k]; if (!Q || (free ? k !== 'tiepte' || n !== 1 || !conFree(S) : !Q.n.includes(n) || S.da < giaRuong(k, n))) return null;
  if (free) homNay(S).free++; else S.da -= giaRuong(k, n); return Array.from({ length: n }, () => ({ thu: bocThu, ngoai: bocNT }[k] || bocDo)(S, R));
}
