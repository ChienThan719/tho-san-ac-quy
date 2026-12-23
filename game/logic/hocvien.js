// Học kỹ năng và nghề 2 ở Học viện. Không đụng giao diện.
// h.kn: cấp 3 kỹ năng. h.n2: nghề 2 { i, cap }. h.ak: Ấn Ký đang có. h.hoc: mã thứ đã trả tiền, đang tới học (0–2 kỹ năng, 3 lên cấp nghề 2, 4–6 nhận hướng 0–2; có lưu). S.tuHoc: thợ săn tự đi học khi đủ vàng.
import { SK, HOC, N2, AN_KY, giaKN } from '../data/kynang.js';
import { KY_NANG, NGHE2 } from '../data/thosan.js';
import { capCT } from './thitran.js';
import { tra } from './kinhte.js';
import { viecTG } from './thegioi.js';
import { chiSo, noi } from './thosan.js';
import { luc } from './san.js';

export const capToiDa = (S, h, i) => Math.min(SK[h.nghe][i].lv, HOC.capGoc + HOC.moiCap * capCT(S, 'aca'));
export const giaHoc = (h, i) => h.kn[i] < SK[h.nghe][i].lv ? giaKN(h.kn[i] + 1) : 0;
const ban = (h, i) => h.o !== 'tran' ? 'Đang ở Phòng chờ' : h.veCho ? 'Đang về Phòng chờ' : h.chet ? 'Đang chờ hồi sinh' : h.hoc === i ? 'Đang đi học' : h.hoc != null ? 'Đang học thứ khác' : '';
// Lý do chưa cho đi học được, '' là được. Không xét tiền.
export function chanHoc(S, h, i) {
  if (h.kn[i] >= SK[h.nghe][i].lv) return 'Đã đạt cấp tối đa';
  return ban(h, i) || (h.kn[i] >= capToiDa(S, h, i) ? 'Cần Học viện cấp ' + Math.ceil((h.kn[i] + 1 - HOC.capGoc) / HOC.moiCap) : '');
}
// --- nghề 2 ---
export const duAnKy = h => h.cap >= AN_KY.cap && h.sao >= AN_KY.sao;   // không lên cấp nữa nên EXP đổi thành Ấn Ký
export const giaN2 = (h, i) => i > 3 ? AN_KY.mo : AN_KY.goc + AN_KY.moi * h.n2.cap;   // Ấn Ký để nhận nghề, hoặc lên cấp kế tiếp
export function chanN2(h, i) {
  if (i > 3 ? h.n2 : !h.n2) return i > 3 ? 'Đã có nghề 2' : 'Chưa có nghề 2'; if (i === 3 && h.n2.cap >= N2.cap) return 'Đã đạt cấp tối đa';
  if (!duAnKy(h)) return `Cần cấp ${AN_KY.cap} và thức tỉnh ${AN_KY.sao} lần`; return ban(h, i) || ((h.ak || 0) < giaN2(h, i) ? 'Chưa đủ Ấn Ký' : '');
}
export const akDaDung = h => h.n2 ? AN_KY.mo + (h.n2.cap - 1) * (AN_KY.goc + AN_KY.moi * h.n2.cap / 2) : 0;
export const chanHoan = (S, h) => !h.n2 ? 'Chưa có nghề 2' : h.hoc === 3 ? 'Đang đi học' : S.da < N2.doi ? 'Không đủ đá quý' : '';
// Lệnh Hoàn Nghề: bỏ nghề 2, nhận lại đủ Ấn Ký đã dùng
export function hoanNghe(S, h) { if (chanHoan(S, h)) return false; S.da -= N2.doi; h.ak = (h.ak || 0) + akDaDung(h); delete h.n2; if (h.r) { h.r.keo = h.r.an = null; if (h.r.cd) h.r.cd[2] = 0; } return true; }

// Trả tiền ngay lúc nhận lệnh, như mua đồ.
export function datHoc(S, h, i) {
  if (i >= 3) { if (i > 6 || chanN2(h, i)) return false; h.ak -= giaN2(h, i); h.hoc = i; return true; }
  const g = giaHoc(h, i); if (!SK[h.nghe][i] || chanHoc(S, h, i) || h.vang < g) return false; tra(S, h, g); h.hoc = i; return true; }
export function xongHoc(S, h, R = Math.random) {
  const i = h.hoc; if (i == null) return; delete h.hoc; const k = h.hp / chiSo(h).hp; if (i > 3) h.n2 = { i: i - 4, cap: 1 }; else if (i === 3) h.n2.cap++; else h.kn[i]++; h.hp = chiSo(h).hp * k;
  if (h.r) noi(h, i > 3 ? 'ngheMoi' : 'hocXong', R); const T = h.n2 && NGHE2[h.nghe][h.n2.i];
  luc(S).tin.push(i > 3 ? `${h.ten} đã trở thành ${T[4]}!` : `${h.ten} đã học ${i === 3 ? T[0] : KY_NANG[h.nghe][i][0]} cấp ${i === 3 ? h.n2.cap : h.kn[i]}`);
}
// Kỹ năng nên tự đi học lúc này, -1 nếu không. Nợ, đồ đang mua, tiền thức tỉnh và luyện cấp được ưu tiên trước.
export function nenHoc(S, h) {
  if (!S.tuHoc || h.no > 0 || h.mua != null || viecTG(S, h)) return -1;
  const k = HOC.thuTu.filter(i => !chanHoc(S, h, i)).reduce((a, i) => h.vang >= giaHoc(h, i) && (a < 0 || h.kn[i] < h.kn[a]) ? i : a, -1);
  return k < 0 && !chanN2(h, 3) ? 3 : k;   // nghề 2 thì chỉ tự lên cấp, không tự chọn hướng
}
