// Học kỹ năng, nghề 2, nghề 3 và nghề 4 ở Học viện. Không đụng giao diện.
// h.kn: cấp 3 kỹ năng. h.n2: nghề 2 { i, cap }. h.ak: Ấn Ký đang có. h.hoc: mã thứ đã trả tiền, đang tới học (0–2 kỹ năng, 3 lên cấp nghề 2, 4–6 nhận hướng 0–2, 7 lên cấp nghề 3, 8–10 nhận nhánh 0–2, từ 11 là nghề 4, xem maNut4; có lưu). h.n3: nghề 3 { i, cap }, trả bằng Đá Thức Tỉnh và Cổ Thư trong S.kho. S.tuHoc: thợ săn tự đi học khi đủ vàng.
import { demNV } from './nhiemvu.js';
import { SK, HOC, N2, N3, N4, AN_KY, giaKN } from '../data/kynang.js';
import { KY_NANG, NGHE2, NGHE3, NGHE4 } from '../data/thosan.js';
import { capCT } from './thitran.js';
import { tra } from './kinhte.js';
import { viecTG } from './thegioi.js';
import { TUAN } from '../data/tuan.js';
import { chiSo, noi, CONG_TRAN } from './thosan.js';
import { luc } from './san.js';
import { nhanhCua, nutDong4, nutCuaMa, maNut4 } from './kynang.js';

export const capToiDa = (S, h, i) => Math.min(SK[h.nghe][i].lv, HOC.capGoc + HOC.moiCap * capCT(S, 'aca'));
export const giaHoc = (h, i) => h.kn[i] < SK[h.nghe][i].lv ? Math.ceil(giaKN(h.kn[i] + 1) * (CONG_TRAN.tuan === 'hoc' ? 1 - TUAN.hoc : 1)) : 0;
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

// --- nghề 4 --- cây 7 dòng, trả bằng Ấn Ký; nhận nghề cần thêm Ngọc Truyền Kỳ. Dòng đánh số từ 0. Đổi nghề 2, 3 thì vẫn giữ nghề 4.
export const ngocCo = S => S.kho['ngoctk.0'] || 0;
export const giaN4 = (h, ma) => ma < 13 ? N4.mo : N4.gia * (h.n4.cap[nutCuaMa(ma)[0]] + 1);
export function chanN4(S, h, ma) {
  if (ma < 13) {
    if (!NGHE4[h.nghe][ma - 11]) return 'Không có hướng này'; if (h.n4) return 'Đã có nghề 4'; if (!h.n2 || !h.n3) return `Cần có nghề ${h.n2 ? 3 : 2} trước`;
    return ban(h, ma) || ((h.ak || 0) < N4.mo ? 'Chưa đủ Ấn Ký' : ngocCo(S) < N4.ngoc ? 'Chưa đủ Ngọc Truyền Kỳ' : '');
  }
  if (!h.n4) return 'Chưa có nghề 4'; const [r, c] = nutCuaMa(ma), { cap, chon } = h.n4; if (!nutDong4(h, r)[c]) return c ? 'Không có nút này' : `Cần có nghề ${r === 3 ? 2 : 3} trước`;
  if (cap[r]) { if (chon[r] !== c) return 'Dòng này đã chọn nút khác'; if (cap[r] >= N4.cap) return 'Đã đạt cấp tối đa'; }
  else if (r && cap[r - 1] < N4.moDong) return `Cần dòng ${r} cấp ${N4.moDong}`;
  return ban(h, ma) || ((h.ak || 0) < giaN4(h, ma) ? 'Chưa đủ Ấn Ký' : '');
}
export const akDaDung4 = h => h.n4 ? N4.mo - N4.gia + h.n4.cap.reduce((a, n) => a + N4.gia * n * (n + 1) / 2, 0) : 0;
const xoa4 = h => { if (h.r) { h.r.keo4 = h.r.an4 = h.r.cau = h.r.ngon = h.r.hap = null; h.r.phuc = 0; if (h.r.cd) h.r.cd[4] = 0; } };
const giuHP = (h, lam) => { const k = h.hp / chiSo(h).hp; lam(); h.hp = chiSo(h).hp * k; };   // HP tối đa đổi thì giữ nguyên phần trăm đang có
export const chanHoan4 = (S, h) => !h.n4 ? 'Chưa có nghề 4' : h.hoc >= 13 ? 'Đang đi học' : S.da < N4.doi ? 'Không đủ đá quý' : '';
// Lệnh Hoàn Nghề 4: trả đủ Ấn Ký của cả cây, không trả Ngọc Truyền Kỳ
export function hoanNghe4(S, h) { if (chanHoan4(S, h)) return false; S.da -= N4.doi; h.ak = (h.ak || 0) + akDaDung4(h); giuHP(h, () => { delete h.n4; }); xoa4(h); return true; }
// Đổi sang nút khác trong cùng dòng, giữ nguyên cấp, có hiệu lực ngay
export const chanDoiNut = (S, h, r, c) => !h.n4?.cap[r] || h.n4.chon[r] === c || !nutDong4(h, r)[c] ? 'Không đổi được' : h.hoc >= 13 ? 'Đang đi học' : S.da < N4.doiNut ? 'Không đủ đá quý' : '';
export function doiNut(S, h, r, c) { if (chanDoiNut(S, h, r, c)) return false; S.da -= N4.doiNut; giuHP(h, () => { h.n4.chon[r] = c; }); if (r === 6) xoa4(h); return true; }

// Trả tiền ngay lúc nhận lệnh, như mua đồ.
export function datHoc(S, h, i) {
  if (i >= 11) { if (chanN4(S, h, i)) return false; h.ak -= giaN4(h, i); if (i < 13) truKho(S, 'ngoctk.0', N4.ngoc); h.hoc = i; return true; }
  if (i >= 7) {
    if (i > 10 || chanN3(S, h, i)) return false; if (i > 7) truKho(S, vp3(h, i - 8, 'thuctinh'), N3.da); else { const g = giaN3(h), n = Math.min(g, sachCo(S, h)); truKho(S, vp3(h, h.n3.i, 'cothu'), n); truKho(S, 'toanthu.0', g - n); }
    h.hoc = i; return true;
  }
  if (i >= 3) { if (i > 6 || chanN2(h, i)) return false; h.ak -= giaN2(h, i); h.hoc = i; return true; }
  const g = giaHoc(h, i); if (!SK[h.nghe][i] || chanHoc(S, h, i) || h.vang < g) return false; tra(S, h, g); h.hoc = i; return true; }
export function xongHoc(S, h, R = Math.random) {
  const i = h.hoc; if (i == null) return; delete h.hoc; demNV(S, 'sk');
  if (i > 10) {
    const [r, c] = nutCuaMa(i), moi = i < 13; giuHP(h, () => { if (moi) h.n4 = { i: i - 11, cap: [1, 0, 0, 0, 0, 0, 0], chon: [0, 0, 0, 0, 0, 0, 0] }; else { h.n4.chon[r] = c; h.n4.cap[r]++; } }); if (h.r) noi(h, moi ? 'nghe4Moi' : 'hocXong', R); if (r === 6 && h.n4.cap[6] === 1) xoa4(h);
    luc(S).tin.push(moi ? `${h.ten} đã trở thành ${NGHE4[h.nghe][h.n4.i].ten}!` : `${h.ten} đã học ${nutDong4(h, r)[c][0]} cấp ${h.n4.cap[r]}`); return;
  }
  const k = h.hp / chiSo(h).hp; if (i > 7) h.n3 = { i: i - 8, cap: 1 }; else if (i === 7) h.n3.cap++; else if (i > 3) h.n2 = { i: i - 4, cap: 1 }; else if (i === 3) h.n2.cap++; else h.kn[i]++; h.hp = chiSo(h).hp * k;
  const moi = i > 3 && i !== 7, n = i > 6 ? h.n3 : i > 2 ? h.n2 : null, T = n && (i > 6 ? NGHE3 : NGHE2)[h.nghe][n.i]; if (h.r) noi(h, i > 7 ? 'nghe3Moi' : moi ? 'ngheMoi' : 'hocXong', R);
  luc(S).tin.push(moi ? `${h.ten} đã trở thành ${T[4]}!` : `${h.ten} đã học ${T ? T[0] : KY_NANG[h.nghe][i][0]} cấp ${n ? n.cap : h.kn[i]}`);
}
// Kỹ năng nên tự đi học lúc này, -1 nếu không. Nợ, đồ đang mua, tiền thức tỉnh và luyện cấp được ưu tiên trước.
export function nenHoc(S, h) {
  if (!S.tuHoc || h.no > 0 || h.mua != null || viecTG(S, h)) return -1;
  const k = HOC.thuTu.filter(i => !chanHoc(S, h, i)).reduce((a, i) => h.vang >= giaHoc(h, i) && (a < 0 || h.kn[i] < h.kn[a]) ? i : a, -1);
  if (k >= 0) return k; if (!chanN2(h, 3)) return 3; if (h.n3 && !chanN3(S, h, 7) && sachCo(S, h) >= giaN3(h)) return 7;   // nghề 2, 3 thì chỉ tự lên cấp, không tự chọn hướng, không tự dùng Cổ Thư Toàn Năng
  const r = h.n4 ? [0, 1, 2, 3, 4, 5, 6].find(r => h.n4.cap[r] > 0 && h.n4.cap[r] < N4.cap && nutDong4(h, r).length) : null, ma = r == null ? -1 : maNut4(r, h.n4.chon[r]); return ma > 0 && !chanN4(S, h, ma) ? ma : -1;   // nghề 4: nút đã chọn, dòng trên trước
}
