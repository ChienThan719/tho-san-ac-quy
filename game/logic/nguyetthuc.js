// Đồ bậc 7 Nguyệt Thực: chữ mô tả trạng thái và hiệu ứng bộ, đổi viên Cự Thú. Không đụng giao diện.
// Số của kỹ năng trong trạng thái tính ở logic/kynang.js, phần chung của nghề ở chiSo (logic/thosan.js), kích hoạt và khiên ở logic/san.js.
import { TT7, BO7, DOI_CT } from '../data/nguyetthuc.js';
import { KY_NANG, NGHE2, NGHE3 } from '../data/thosan.js';
import { soLe } from './dinhdang.js';

const so = v => soLe(Math.round(v * 1000) / 1000), pt = v => so(v * 100) + '%';
const CHUNG = { def: v => `DEF của bản thân −${pt(-v)}`, hutMau: v => `Hút máu +${pt(v)}`, tocDanhX: v => `Tốc đánh ×${so(v)}`, crit: v => `CRIT +${pt(v)}`, giamSTNhan: v => `Nhận ít hơn ${pt(v)} sát thương` };
export const chuTT = nghe => Object.entries(TT7.nghe[nghe]).map(([k, v]) => CHUNG[k](v)).join(', ');
const chuManh = (nghe, { dat = {}, x = {}, them = {}, ...k }) => {
  const [n] = Object.entries(x), tg = them.tg || them.mienNhiem; return [
    dat.tiLe && 'luôn kích hoạt', (dat.tiLeBoQuaDEFvaNe || dat.tiLeBoQuaNeVaDEF) && 'luôn bỏ qua DEF và né tránh', n && `sát thương${n[0] === 'donTayTrai' ? ' tay trái' : ''} ×${so(n[1])}`,
    k.haiDon && `hai đòn của ${KY_NANG[nghe][0][0]} gây sát thương ×${so(k.haiDon)}`, k.stDon && `đòn thường gây sát thương ×${so(k.stDon)}`, dat.nhip && `cứ ${so(dat.nhip)} giây đánh một lần`, k.giamSTNhan && `nhận ít hơn ${pt(k.giamSTNhan)} sát thương`,
    k.tgMinh && `kéo dài thêm ${k.tgMinh} giây với bản thân`, tg && `kéo dài thêm ${tg} giây`, them.stThemNhan && `quái nhận thêm ${pt(them.stThemNhan)} sát thương nữa`, them.hoiHPNoDuTamTrang && `hồi thêm ${pt(them.hoiHPNoDuTamTrang)}`, them.giamAtkQuaiQuanh && `quái xung quanh giảm thêm ${pt(them.giamAtkQuaiQuanh)} ATK`,
  ].filter(Boolean).join(', ');
};
// [tên kỹ năng, mạnh lên thế nào] trong trạng thái: của người h (chỉ kỹ năng đang có), không có h thì cả 3 hướng nghề 2 và 3 nhánh nghề 3
export const chuKNTT = (nghe, h) => [[NGHE2, TT7.nghe2, h?.n2], [NGHE3, TT7.nghe3, h?.n3]].flatMap(([ten, tt, co]) => ten[nghe].map((k, i) => !h || co?.i === i ? [k[0], chuManh(nghe, tt[nghe][i])] : null).filter(Boolean));
const A = BO7[3], B = BO7[5];
export const CHU_BO = { 3: `HP xuống dưới ${pt(A.nguong)} thì nhận khiên bằng ${pt(A.khien)} HP trong ${A.tg} giây, hồi ${A.cho} giây`, 5: `Khi đi đánh, cứ ${B.chuKy} giây có ${B.tg} giây Trăng che: mọi đòn chắc chắn chí mạng, sát thương chí mạng +${pt(B.cdmg)}` };
export const demBo = h => BO7.o.filter(o => h.tb[o]?.k === BO7.k).length;

// --- đổi viên Cự Thú ---
export const giaDoi = lay => lay === 'nguyettinh' ? DOI_CT.nguyettinh : DOI_CT.khac;
export const nguonDoi = lay => DOI_CT.loai.filter(k => k !== lay);   // các loại dùng để đổi lấy lay
const dung = (lay, tu) => nguonDoi(lay).filter(k => tu.includes(k)), co = (S, k) => S.kho[k + '.0'] || 0;
export const toiDaDoi = (S, lay, tu) => Math.floor(dung(lay, tu).reduce((a, k) => a + co(S, k), 0) / giaDoi(lay));
// Lấy n viên thì tốn mỗi loại bao nhiêu: mỗi lần lấy ở loại đang còn nhiều nhất. null nếu không đủ
export function tinhDoi(S, lay, tu, n) {
  const ds = dung(lay, tu), con = Object.fromEntries(ds.map(k => [k, co(S, k)])), ton = {}; if (toiDaDoi(S, lay, tu) < n) return null;
  for (let i = n * giaDoi(lay); i > 0; i--) { const k = ds.reduce((a, b) => con[b] > con[a] ? b : a); con[k]--; ton[k] = (ton[k] || 0) + 1; } return ton;
}
export function doiVien(S, lay, tu, n) {
  if (lay !== 'nguyettinh' && !DOI_CT.loai.includes(lay) || !Number.isInteger(n) || n < 1) return null; const ton = tinhDoi(S, lay, tu, n); if (!ton) return null;
  for (const k in ton) if (!(S.kho[k + '.0'] -= ton[k])) delete S.kho[k + '.0']; S.kho[lay + '.0'] = co(S, lay) + n; return ton;
}
