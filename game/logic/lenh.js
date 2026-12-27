// Thanh lệnh của Linh: các nút theo nhóm và việc mỗi lệnh làm. Không đụng giao diện.
// Lệnh đi đâu thì đi ngay, bỏ việc đang làm (boViec); lệnh sau thắng lệnh trước. Người đang chờ hồi sinh thì sống lại là đi.
// Lệnh viết dạng 'tên' hoặc 'tên/tham số' (vd 'song/sat', 'gop/1000').
import { LINH, DAP_VUI, DAP_MET, DAP_NHAN, DAP_TIEC, QUYEN_GOP } from '../data/linh.js';
import { NHU_CAU, NC, NGUONG, KIET } from '../data/thosan.js';
import { BOSS, BO } from '../data/boss.js';
import { duSuc } from './boss.js';
import { CONG_TRINH } from '../data/congtrinh.js';
import { chiSo, goi, boViec, phongMax, vePhong, choDi, quyetDinh, nhanTinhThe } from './thosan.js';
import { coHang, nhanVang } from './kinhte.js';
import { dangBay } from './trangbi.js';
import { KHU, laKhu } from '../data/quai.js';
import { khuCua } from './san.js';
import { sanDuoc } from './thegioi.js';
import { canThuoc, bacBan } from './thuoc.js';
import { goiToi, taiCho, dangToi, noiHen } from './hen.js';
import { theoVT } from './vaythanh.js';
import { LOI_VT } from '../data/vaythanh.js';
import { DS_THUOC } from '../data/thuoc.js';
import { so } from './dinhdang.js';

const chon = (R, ds) => ds[Math.floor(R() * ds.length)];
export const NHOM = { do: 'Đồ đạc', di: 'Đi đến', hoc: 'Học', song: 'Sinh hoạt', quan: 'Quản lý' };
// Nút chưa có trong game mới: lý do hiện khi bấm.
const CHUA = {}, KHOA_DEM = ['mua', 'kn', 'bp', 'ban', 'thuoc', 'khu', 'nguc', 'boss', 've', 'song', 'vephong', 'chodi'];   // KHOA_DEM: đêm Quỷ Vây Thành thì phải giữ cổng, ai cũng ở lại cổng tới sáng
const SONG = [['sat', 'Ăn'], ['mood', 'Vui chơi'], ['sta', 'Nghỉ ngơi'], ['hp', 'Hồi máu']];

// Người này đang mệt: tâm trạng dưới 30%, no đủ hoặc thể lực dưới 20% (như game cũ).
export const dangMet = h => { const c = chiSo(h); return h.mood < c.mood * .3 || h.sta < c.sta * .2 || h.sat < c.sat * .2; };
export const cauLinh = (nhom, R = Math.random) => chon(R, LINH[nhom] || LINH.chao);
export const cauDap = (h, kq, R = Math.random) => chon(R, kq === 'tiec' ? DAP_TIEC : dangMet(h) ? DAP_MET : kq === 'nhan' ? DAP_NHAN : DAP_VUI);

// Các nút của một nhóm; nhom rỗng là hàng 5 nhóm. hoi: đang hỏi lại trước khi cho rời đi.
export function nutCua(S, h, nhom, hoi) {
  const B = (v, ten, o = {}) => ({ v, ten, lk: CHUA[v.split('/')[0]], ...o }), lui = B('nhom/', 'Quay lại', { lui: true });
  switch (nhom) {
    case 'do': return [lui, B('ban', 'Bán nguyên liệu'), B('mua', 'Mua đồ'), B('ren', 'Rèn đồ'), B('thuoc', 'Thuốc')];
    case 'di': return [lui, B('khu/tu', 'Tự động', { chon: !h.khu }), ...Object.entries(KHU).map(([k, v]) => B('khu/' + k, v.ten, { chon: h.khu === k })), B('nguc', 'Ngục Sâu'), ...(S.r?.boss ? [B('boss', 'Đánh boss')] : []), B('ve', 'Về thị trấn')];
    case 'hoc': return [lui, B('kn', 'Kỹ năng'), B('bp', 'Bí Pháp'), B('tc', 'Tính cách')];
    case 'song': return [lui, ...SONG.map(([k, t]) => B('song/' + k, t))];
    case 'quan': return [lui, ...QUYEN_GOP.map(v => B('gop/' + v, 'Góp ' + so(v), { tat: S.vang < v })), ...(h.no > 0 ? [B('xoano', 'Xóa nợ ' + so(h.no))] : []),
      B('vephong', 'Về Phòng chờ'), B(hoi ? 'chodi/co' : 'chodi', hoi ? 'Bấm lần nữa' : 'Cho rời thị trấn', { lk: h.khoa ? h.ten + ' đang được khóa' : undefined, nguy: true })];
    default: return Object.entries(NHOM).map(([k, t]) => B('nhom/' + k, t, { nhom: k }));
  }
}

// Làm một lệnh. Trả về { ok, linh: câu Linh nói, mo?: 'the' | 'dong' | 'sam' (chọn đồ) | 'ren' (Lò rèn) | 'hoc' (Học viện) | 'nguc' (Ngục Sâu), muc?: mục của thẻ, hoi?: true }.
export function lamLenh(S, h, lenh, R = Math.random) {
  const [ten, p] = lenh.split('/'), n = h.ten;
  if (CHUA[ten]) return { ok: false, tiec: true, linh: 'Ơ... mục này chưa mở ạ: ' + CHUA[ten] + '.' };
  if (theoVT(S, h) && KHOA_DEM.includes(ten)) return { ok: false, tiec: true, linh: chon(R, LOI_VT.khoa) };
  if (ten === 'tc') return { ok: true, mo: 'the', muc: 'tinhcach', linh: 'Dạ, em mở thẻ của ' + n + ' nhé.' };
  if (ten === 'nguc') return { ok: true, mo: 'nguc', linh: 'Dạ, em mở bảng Ngục Sâu.' };
  if (ten === 'gop') {
    const v = +p; if (!QUYEN_GOP.includes(v)) return { ok: false, linh: 'Mức góp không đúng ạ.' };
    if (S.vang < v) return { ok: false, linh: 'Kho vàng thị trấn không đủ rồi ạ.' };
    const no = h.no || 0; S.vang -= v; nhanVang(S, h, v);
    return { ok: true, linh: `Em đã ghi sổ: góp ${so(v)} vàng cho ${n}.` + (no ? ` Trong đó ${so(Math.min(no, v))} vàng trả nợ, quay về thị trấn.` : '') };
  }
  if (ten === 'xoano') { if (!(h.no > 0)) return { ok: false, linh: n + ' không còn nợ ạ.' }; const no = h.no; h.no = 0; return { ok: true, linh: `Em đã xóa nợ ${so(no)} vàng cho ${n}.` }; }
  if (ten === 'chodi') {
    if (h.khoa) return { ok: false, tiec: true, linh: n + ' đang được khóa, không cho rời đi được ạ.' };
    const tt = nhanTinhThe(h);   // từ 20 điểm: rời đi thì được Tinh thể cộng điểm
    if (p !== 'co') return { ok: true, hoi: true, linh: 'Hội trưởng chắc chưa? Bấm lần nữa để ' + n + ' rời thị trấn nhé.' + (tt ? ' Mình sẽ nhận 1 Tinh thể cộng điểm ạ.' : '') };
    return choDi(S, h) ? { ok: true, mo: 'dong', linh: n + ' đã rời thị trấn' + (tt ? ', nhận 1 Tinh thể cộng điểm.' : '.') } : { ok: false, linh: 'Chưa cho đi được ạ.' };
  }
  if (h.o !== 'tran') return { ok: false, mo: 'dong', linh: n + ' không ở trong thị trấn ạ.' };
  if (ten === 'vephong') return h.veCho ? { ok: false, linh: n + ' đang về Phòng chờ rồi ạ.' } : vePhong(S, h, R) ? { ok: true, linh: 'Dạ, ' + n + ' về Phòng chờ nghỉ ngơi ngay.' } : { ok: false, linh: `Phòng chờ đã đủ ${phongMax(S)} người rồi ạ.` };
  if (['mua', 'kn', 'bp'].includes(ten)) {   // đi tới Shop, Học viện trước; đang đứng ở đó thì mở luôn
    const k = ten === 'kn' ? 'hoc' : ten;
    if (k === 'mua' && !dangBay(S, h).length) return { ok: false, linh: `Kho chưa có món nào hợp với ${n} ạ. Mình rèn trước nhé.` };
    if (taiCho(h, k)) return { ok: true, linh: 'Dạ, em mời hội trưởng chọn cho ' + n + '.', ...(k === 'mua' ? { mo: 'sam' } : k === 'hoc' ? { mo: 'hoc' } : { mo: 'the', muc: 'biphap' }) };
    if (dangToi(h, k)) return { ok: false, linh: `${n} đang trên đường tới ${noiHen(k)} rồi ạ.` };
    const loi = goiToi(S, h, k, R); return loi ? { ok: false, linh: loi + ' ạ.' } : { ok: true, linh: `Dạ, ${n} đang tới ${noiHen(k)}. Tới nơi trên đầu sẽ hiện biểu tượng, hội trưởng bấm vào nhé.` };
  }
  if (ten === 'ren') return { ok: true, mo: 'ren', linh: 'Dạ, em mở Lò rèn.' };
  const r = h.r, luc = h.chet ? ' ngay khi sống lại' : ' ngay', diNgay = () => { if (r && !h.chet) quyetDinh(S, h, R); };
  if (ten === 'song') {
    if (!NHU_CAU[p]) return { ok: false, linh: 'Lệnh không đúng ạ.' };
    delete h.goi; const t = goi(S, h, p, R); return h.goi === p ? { ok: true, linh: `Dạ, ${n} sẽ tới ${CONG_TRINH[NHU_CAU[p].o].ten}${luc}.` } : { ok: false, linh: t + ' ạ.' };
  }
  if (ten === 'ban') {
    if (!coHang(h)) return { ok: false, linh: `Túi của ${n} trống trơn, chưa có gì để bán ạ.` };
    boViec(S, h, R); h.diBan = true; diNgay(); return { ok: true, linh: `Dạ, ${n} sẽ mang đồ ra ${CONG_TRINH.market.ten}${luc}.` };
  }
  if (ten === 'thuoc') {
    if (!DS_THUOC.some(k => S.thuoc.bat[k])) return { ok: false, linh: 'Tiệm thuốc đang tắt hết các loại ạ. Hội trưởng bật lại trong bảng Tiệm thuốc nhé.' };
    const ds = canThuoc(S, h); if (!ds.length) return { ok: false, linh: `Túi thuốc của ${n} đầy rồi ạ.` };
    if (!coHang(h) && !ds.some(k => bacBan(S, h, k, 0) >= 0)) return { ok: false, linh: `${n} chưa đủ tiền, hoặc tiệm đang hết thuốc ạ.` };
    boViec(S, h, R); h.diThuoc = true; diNgay(); return { ok: true, linh: `Dạ, ${n} sẽ tới ${CONG_TRINH.shop.ten}${luc}.` };
  }
  if (ten === 'khu') {
    if (p !== 'tu' && !laKhu(p)) return { ok: false, linh: 'Khu này chưa có ạ.' };
    if (!sanDuoc(S, h)) return { ok: false, tiec: true, linh: `${n} chưa thức tỉnh đủ cho thế giới này, chưa đi săn được ạ.` };
    if (p === 'tu') { delete h.khu; if (r) r.ep = false; if (r?.st === 'di' && laKhu(r.dich) && r.dich !== khuCua(h)) quyetDinh(S, h, R); return { ok: true, linh: `Dạ, ${n} sẽ tự chọn khu săn hợp cấp.` }; }   // đang trên đường tới khu khác thì đổi hướng; đang săn thì tự rời khu
    // ep: ra tới khu rồi thì ở lại săn, chỉ về khi yếu máu hoặc kiệt sức (KIET). Đang có boss mà bảo đi khu khác thì thôi trận này; bảo ra Núi Lửa thì vào đánh boss luôn.
    h.khu = p; const c = chiSo(h), yeu = !h.chet && NC.some(k => h[k] < c[k] * (k === 'hp' ? NGUONG : KIET)), danh = p === BOSS.khu && S.r?.boss && duSuc(S, h);
    if (r && !(r.st === 'san' && r.c === p)) { boViec(S, h, R); r.ep = true; r.boBoss = !!S.r.boss && p !== BOSS.khu; diNgay(); }
    return { ok: true, linh: (danh ? `Dạ, ${n} ra ${KHU[p].ten} đánh ${BO[S.r.boss.k].ten}${luc}.` : yeu ? `Dạ, ${n} đang yếu quá, hồi sức xong là tới ${KHU[p].ten} liền.` : `Dạ, ${n} đi săn ở ${KHU[p].ten}${luc}.`) + (h.cap < KHU[p].capTu ? ` Nhưng ${n} mới cấp ${h.cap}, chỗ đó hợp từ cấp ${KHU[p].capTu}, nguy hiểm lắm ạ.` : '') };
  }
  if (ten === 'boss') {
    if (!S.r?.boss) return { ok: false, linh: 'Boss đã đi mất rồi ạ.' }; if (!duSuc(S, h)) return { ok: false, tiec: true, linh: `${n} chưa đủ sức đánh boss ạ, cần từ cấp ${BOSS.capTu} và thức tỉnh đủ cho thế giới này.` };
    if (r && r.st !== 'boss') { boViec(S, h, R); r.boBoss = false; diNgay(); } return { ok: true, linh: `Dạ, ${n} đi chuẩn bị đánh ${BO[S.r.boss.k].ten}${luc}.` };
  }
  if (ten === 've') {
    if (!r || h.chet || !(r.c !== 'tran' || r.st === 'di' && (laKhu(r.dich) || r.dich === 'boss' || r.dich === 'bicanh'))) return { ok: false, linh: n + ' đang ở trong thị trấn rồi ạ.' };
    boViec(S, h, R); r.ve = true; diNgay(); return { ok: true, linh: 'Dạ, ' + n + ' đang về thị trấn.' };
  }
  return { ok: false, linh: 'Em chưa hiểu lệnh này ạ.' };
}
