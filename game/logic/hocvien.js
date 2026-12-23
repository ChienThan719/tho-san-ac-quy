// Học kỹ năng ở Học viện. Không đụng giao diện.
// h.kn: cấp 3 kỹ năng. h.hoc: kỹ năng đã trả tiền, đang tới học (có lưu). S.tuHoc: thợ săn tự đi học khi đủ vàng.
import { SK, HOC, giaKN } from '../data/kynang.js';
import { KY_NANG } from '../data/thosan.js';
import { capCT } from './thitran.js';
import { tra } from './kinhte.js';
import { viecTG } from './thegioi.js';
import { chiSo, noi } from './thosan.js';
import { luc } from './san.js';

export const capToiDa = (S, h, i) => Math.min(SK[h.nghe][i].lv, HOC.capGoc + HOC.moiCap * capCT(S, 'aca'));
export const giaHoc = (h, i) => h.kn[i] < SK[h.nghe][i].lv ? giaKN(h.kn[i] + 1) : 0;
// Lý do chưa cho đi học được, '' là được. Không xét tiền.
export function chanHoc(S, h, i) {
  if (h.kn[i] >= SK[h.nghe][i].lv) return 'Đã đạt cấp tối đa'; if (h.o !== 'tran') return 'Đang ở Phòng chờ'; if (h.veCho) return 'Đang về Phòng chờ'; if (h.chet) return 'Đang chờ hồi sinh';
  if (h.hoc != null) return h.hoc === i ? 'Đang đi học' : 'Đang học kỹ năng khác';
  return h.kn[i] >= capToiDa(S, h, i) ? 'Cần Học viện cấp ' + Math.ceil((h.kn[i] + 1 - HOC.capGoc) / HOC.moiCap) : '';
}
// Trả tiền ngay lúc nhận lệnh, như mua đồ.
export function datHoc(S, h, i) { const g = giaHoc(h, i); if (!SK[h.nghe][i] || chanHoc(S, h, i) || h.vang < g) return false; tra(S, h, g); h.hoc = i; return true; }
export function xongHoc(S, h, R = Math.random) {
  const i = h.hoc; if (i == null) return; delete h.hoc; const k = h.hp / chiSo(h).hp; h.kn[i]++; h.hp = chiSo(h).hp * k;
  if (h.r) noi(h, 'hocXong', R); luc(S).tin.push(`${h.ten} đã học ${KY_NANG[h.nghe][i][0]} cấp ${h.kn[i]}`);
}
// Kỹ năng nên tự đi học lúc này, -1 nếu không. Nợ, đồ đang mua, tiền thức tỉnh và luyện cấp được ưu tiên trước.
export function nenHoc(S, h) {
  if (!S.tuHoc || h.no > 0 || h.mua != null || viecTG(S, h)) return -1;
  return HOC.thuTu.filter(i => !chanHoc(S, h, i)).reduce((a, i) => h.vang >= giaHoc(h, i) && (a < 0 || h.kn[i] < h.kn[a]) ? i : a, -1);
}
