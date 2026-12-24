// Thức tỉnh ở Cây Thế Giới, luyện cấp ở Khu tập luyện, mở thế giới mới. Không đụng giao diện.
// h.viec: { o: 'tree' | 'train', t: giây còn lại }, đã trả tiền; có lưu, lúc vắng mặt vẫn trôi. Người chơi ra lệnh khác hoặc gọi boss thì tạm dừng (không ở trong đó thì t đứng yên).
import { TG_MAX, SAO_MAX, CAN_TG, THUC_TINH, TAP } from '../data/thegioi.js';
import { CAP_MAX, NC } from '../data/thosan.js';
import { laKhu, DS_KHU } from '../data/quai.js';
import { chiSo, quyetDinh, noi } from './thosan.js';
import { luc } from './san.js';
import { nhipMoi } from './vangmat.js';
import { demTT } from './thanhtuu.js';

export const sanDuoc = (S, h) => h.sao >= Math.min(SAO_MAX, S.tg);
// Việc người này cần làm để mạnh thêm một bậc: thức tỉnh khi đủ cấp, hoặc luyện cấp khi không săn được ở thế giới này. null nếu không cần.
export function viecTG(S, h) {
  if (h.cap >= CAP_MAX) return h.sao < SAO_MAX ? { o: 'tree', gia: THUC_TINH.vang[h.sao], tg: THUC_TINH.tg * (h.sao + 1) } : null;
  return sanDuoc(S, h) ? null : { o: 'train', gia: Math.round(TAP.vang[h.sao] * (CAP_MAX - h.cap) / CAP_MAX), tg: TAP.tg * (h.sao + 1) };
}
export const trongViec = h => !!h.viec && h.r?.st === 'trong' && h.r.dich === h.viec.o;   // đang ở trong đó
export const tamDung = h => !!h.viec && !!h.r && !trongViec(h);
export const duViec = (S, h) => { const v = viecTG(S, h); return !!v && h.vang >= v.gia; };
export function xongViec(S, h, R = Math.random) {
  const { o } = h.viec, cu = chiSo(h), k = NC.map(x => h[x] / cu[x]); delete h.viec; h.xp = 0;
  if (o === 'tree') { h.sao++; h.cap = 1; demTT(S, 'aw'); } else h.cap = CAP_MAX;
  const c = chiSo(h); NC.forEach((x, i) => { h[x] = o === 'tree' ? c[x] : c[x] * k[i]; });
  if (o === 'tree') noi(h, 'thucTinh', R); luc(S).tin.push(o === 'tree' ? `${h.ten} đã thức tỉnh lần ${h.sao}!` : `${h.ten} đã luyện tới cấp ${CAP_MAX}`);
}
export function quaViec(S, giay) {   // lúc vắng mặt
  for (const h of S.thoSan) if (h.viec && h.o === 'tran') { const lam = trongViec(h); h.viec.t -= giay; if (lam) h.r.t = Math.max(.1, h.viec.t); if (h.viec.t <= 0) { xongViec(S, h); if (lam) Object.assign(h.r, { st: 'ranh', t: .3 }); } }
}

// Điều kiện mở thế giới kế tiếp; null nếu đã ở bậc cao nhất. loi: cần Lõi thế giới (từ thế giới 6), khi đó can, co là số Lõi. S.loi: đang giữ Lõi của thế giới nào, 0 là chưa có; Lõi của thế giới n chỉ mở được thế giới n + 1; còn không thì co: người đủ điều kiện (cả Phòng chờ), ket: người trong thị trấn sẽ chưa săn được
export function xetTG(S) {
  if (S.tg >= TG_MAX) return null; const n = S.tg + 1, loi = n > CAN_TG.length, can = loi ? 1 : CAN_TG[S.tg], co = loi ? +(S.loi === S.tg) : S.thoSan.filter(h => h.sao >= n).length, boss = !!S.r?.boss || !!S.r?.vt;
  return { n, loi, can, co, boss, ket: S.thoSan.filter(h => h.o === 'tran' && h.sao < Math.min(SAO_MAX, n)).length, duoc: co >= can && !boss };
}
export function moTG(S, R = Math.random) {
  const x = xetTG(S); if (!x?.duoc) return false; S.loi = 0; S.tg++; S.nhip = nhipMoi(); const L = luc(S);   // thu nhập ở thế giới cũ không còn đúng
  for (const k of DS_KHU) Object.assign(L[k], { quai: [], bay: [], sinh: 0 });
  for (const h of S.thoSan) { const r = h.r; if (!r || h.chet || h.o !== 'tran') continue; if (sanDuoc(S, h)) noi(h, 'theGioi', R); else if (r.st === 'san' || r.st === 'di' && laKhu(r.dich)) quyetDinh(S, h, R); }
  return true;
}
