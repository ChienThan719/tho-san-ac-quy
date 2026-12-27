// Sự kiện cuối tuần. S.tuan (có lưu) = { k: loại đang diễn ra ('' là không có), bao: thứ Bảy của lần Linh đã báo }.
// sangTuan do giao diện gọi mỗi giây (như sangMua), không nằm trong buocTran, nên test logic không tự có sự kiện. datCong chép loại đang diễn ra vào CONG_TRAN.tuan:
// chỗ nào không có S (tỉ lệ cường hóa, giá học, % vàng) thì đọc ở đó.
import { TUAN, DS_TUAN, LOI_TUAN } from '../data/tuan.js';
import { ngaySo } from './nhiemvu.js';
import { luc } from './san.js';
import { noi, trongTran } from './thosan.js';

export const tuanMoi = () => ({ k: '', bao: 0 });
const DAU = Date.parse(TUAN.tu + 'T00:00:00Z') / 864e5, thu = ngay => ((ngay - DAU) % 7 + 7) % 7;   // số thứ tự ngày; 0 là thứ Bảy, 1 là Chủ nhật
const cua = t7 => t7 < DAU ? null : { k: DS_TUAN[(t7 - DAU) / 7 % DS_TUAN.length], t7 };
export const tuanCua = ngay => thu(ngay) < 2 ? cua(ngay - thu(ngay)) : null;   // sự kiện của ngày này: { k, t7: thứ Bảy } hoặc null
export const tuanToi = (ngay, n = 1) => cua(ngay - thu(ngay) + 7 * n);   // cuối tuần sắp tới, n: thứ mấy kể từ sau hôm nay
export const kTuan = S => S.tuan?.k || '';
export function sangTuan(S, nay = Date.now(), R = Math.random) {
  const T = S.tuan, x = tuanCua(ngaySo(nay)); if (T.k === (x?.k || '')) return false; T.k = x?.k || '';
  if (x && T.bao !== x.t7) { T.bao = x.t7; const ds = LOI_TUAN[x.k]; (luc(S).nv ||= []).push(`Linh: “${ds[Math.floor(R() * ds.length)]}”`); } return true;
}
// Từ lúc tu tới lúc den (mili giây) có bao nhiêu giây nằm trong sự kiện loại k
export function giayTuan(k, tu, den) {
  let g = 0; const luc0 = n => { const d = new Date(n * 864e5); return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()).getTime(); };
  for (let n = ngaySo(tu); n <= ngaySo(den); n++) if (tuanCua(n)?.k === k) g += Math.max(0, Math.min(den, luc0(n + 1)) - Math.max(tu, luc0(n))); return g / 1000;
}
const TIENG = 60;   // đi trong thị trấn vào cuối tuần có sự kiện, trung bình ngần này giây nói một câu
export function buocTuan(S, dt, R = Math.random) { const k = kTuan(S); if (k) for (const h of trongTran(S)) if (!h.chet && h.r?.c === 'tran' && h.r.st === 'di' && !h.r.noi && R() < dt / TIENG) noi(h, 'tuan_' + k, R); }
export function docTuan(x) { return { k: DS_TUAN.includes(x?.k) ? x.k : '', bao: Number.isInteger(x?.bao) && x.bao > 0 ? x.bao : 0 }; }
