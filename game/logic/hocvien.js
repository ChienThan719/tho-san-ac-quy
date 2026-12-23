// Học kỹ năng, nghề 2 và nghề 3 ở Học viện. Không đụng giao diện.
// h.kn: cấp 3 kỹ năng. h.n2: nghề 2 { i, cap }. h.ak: Ấn Ký đang có. h.hoc: mã thứ đã trả tiền, đang tới học (0–2 kỹ năng, 3 lên cấp nghề 2, 4–6 nhận hướng 0–2, 7 lên cấp nghề 3, 8–10 nhận nhánh 0–2; có lưu). h.n3: nghề 3 { i, cap }, trả bằng Đá Thức Tỉnh và Cổ Thư trong S.kho. S.tuHoc: thợ săn tự đi học khi đủ vàng.
import { SK, HOC, N2, N3, AN_KY, giaKN } from '../data/kynang.js';
import { KY_NANG, NGHE2, NGHE3 } from '../data/thosan.js';
import { capCT } from './thitran.js';
import { tra } from './kinhte.js';
import { viecTG } from './thegioi.js';
import { chiSo, noi } from './thosan.js';
import { luc } from './san.js';
import { nhanhCua } from './kynang.js';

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
export const chanHoan = (S, h) => !h.n2 ? 'Chưa có nghề 2' : h.hoc >= 3 ? 'Đang đi học' : S.da < N2.doi ? 'Không đủ đá quý' : '';
// Lệnh Hoàn Nghề: bỏ nghề 2, nhận lại đủ Ấn Ký đã dùng
export function hoanNghe(S, h) { if (chanHoan(S, h)) return false; S.da -= N2.doi; h.ak = (h.ak || 0) + akDaDung(h); delete h.n2; if (h.r) { h.r.keo = h.r.an = null; if (h.r.cd) h.r.cd[2] = 0; } return true; }

// --- nghề 3 --- không phụ thuộc hướng nghề 2; đã có rồi thì đổi nghề 2 vẫn giữ nghề 3
const vp3 = (h, i, k) => k + '.' + nhanhCua(h.nghe, i);
export const daCo = (S, h, i) => S.kho[vp3(h, i, 'thuctinh')] || 0, sachCo = (S, h) => S.kho[vp3(h, h.n3.i, 'cothu')] || 0, toanCo = S => S.kho['toanthu.0'] || 0;
export const giaN3 = h => N3.gia * h.n3.cap ** 2;   // Cổ Thư để lên cấp kế tiếp
export function chanN3(S, h, i) {
  if (i > 7 ? h.n3 : !h.n3) return i > 7 ? 'Đã có nghề 3' : 'Chưa có nghề 3'; if (i === 7) return h.n3.cap >= N3.cap ? 'Đã đạt cấp tối đa' : ban(h, i) || (sachCo(S, h) + toanCo(S) < giaN3(h) ? 'Chưa đủ Cổ Thư' : '');
  if (!duAnKy(h)) return `Cần cấp ${AN_KY.cap} và thức tỉnh ${AN_KY.sao} lần`; return !h.n2 ? 'Cần có nghề 2 trước' : ban(h, i) || (daCo(S, h, i - 8) < N3.da ? 'Chưa đủ Đá Thức Tỉnh' : '');
}
const truKho = (S, id, n) => { if (n && !(S.kho[id] -= n)) delete S.kho[id]; };
export const sachDaDung = h => h.n3 ? N3.gia * (h.n3.cap - 1) * h.n3.cap * (2 * h.n3.cap - 1) / 6 : 0;
export const chanHoan3 = (S, h) => !h.n3 ? 'Chưa có nghề 3' : h.hoc === 7 ? 'Đang đi học' : S.da < N3.doi ? 'Không đủ đá quý' : '';
// Lệnh Hoàn Nghề 3: Cổ Thư đã dùng trả đủ thành Cổ Thư Toàn Năng, Đá Thức Tỉnh không trả
export function hoanNghe3(S, h) { if (chanHoan3(S, h)) return false; const n = sachDaDung(h); S.da -= N3.doi; if (n) S.kho['toanthu.0'] = toanCo(S) + n; delete h.n3; if (h.r) { h.r.keo3 = null; h.r.n3 = h.r.n3t = 0; if (h.r.cd) h.r.cd[3] = 0; } return true; }

// Trả tiền ngay lúc nhận lệnh, như mua đồ.
export function datHoc(S, h, i) {
  if (i >= 7) {
    if (i > 10 || chanN3(S, h, i)) return false; if (i > 7) truKho(S, vp3(h, i - 8, 'thuctinh'), N3.da); else { const g = giaN3(h), n = Math.min(g, sachCo(S, h)); truKho(S, vp3(h, h.n3.i, 'cothu'), n); truKho(S, 'toanthu.0', g - n); }
    h.hoc = i; return true;
  }
  if (i >= 3) { if (i > 6 || chanN2(h, i)) return false; h.ak -= giaN2(h, i); h.hoc = i; return true; }
  const g = giaHoc(h, i); if (!SK[h.nghe][i] || chanHoc(S, h, i) || h.vang < g) return false; tra(S, h, g); h.hoc = i; return true; }
export function xongHoc(S, h, R = Math.random) {
  const i = h.hoc; if (i == null) return; delete h.hoc; const k = h.hp / chiSo(h).hp; if (i > 7) h.n3 = { i: i - 8, cap: 1 }; else if (i === 7) h.n3.cap++; else if (i > 3) h.n2 = { i: i - 4, cap: 1 }; else if (i === 3) h.n2.cap++; else h.kn[i]++; h.hp = chiSo(h).hp * k;
  const moi = i > 3 && i !== 7, n = i > 6 ? h.n3 : i > 2 ? h.n2 : null, T = n && (i > 6 ? NGHE3 : NGHE2)[h.nghe][n.i]; if (h.r) noi(h, i > 7 ? 'nghe3Moi' : moi ? 'ngheMoi' : 'hocXong', R);
  luc(S).tin.push(moi ? `${h.ten} đã trở thành ${T[4]}!` : `${h.ten} đã học ${T ? T[0] : KY_NANG[h.nghe][i][0]} cấp ${n ? n.cap : h.kn[i]}`);
}
// Kỹ năng nên tự đi học lúc này, -1 nếu không. Nợ, đồ đang mua, tiền thức tỉnh và luyện cấp được ưu tiên trước.
export function nenHoc(S, h) {
  if (!S.tuHoc || h.no > 0 || h.mua != null || viecTG(S, h)) return -1;
  const k = HOC.thuTu.filter(i => !chanHoc(S, h, i)).reduce((a, i) => h.vang >= giaHoc(h, i) && (a < 0 || h.kn[i] < h.kn[a]) ? i : a, -1);
  if (k >= 0) return k; if (!chanN2(h, 3)) return 3; return h.n3 && !chanN3(S, h, 7) && sachCo(S, h) >= giaN3(h) ? 7 : -1;   // nghề 2, 3 thì chỉ tự lên cấp, không tự chọn hướng, không tự dùng Cổ Thư Toàn Năng
}
