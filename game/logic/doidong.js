// Đổi dòng, đổi chất lượng, quay lại % dòng cho đồ từ bậc 6 đang mặc. Thị trấn trả bằng đá quý.
// Trên món: dq = chất lượng vừa quay ra mà tệ hơn, dd = { i: dòng thứ mấy, d: dòng mới, p: số mới }; cả hai chờ người chơi chọn giữ hay lấy.
import { DOI } from '../data/nangdo.js';
import { CHAT } from '../data/trangbi.js';
import { loaiCua, dongCua, quaySo } from './trangbi.js';

export const giaQuay = soKhoa => Math.round(DOI.phanTram * (1 + DOI.khoa * soKhoa));   // mỗi dòng khóa thêm nửa giá
const duoc = (S, h, it, gia) => !!it && h.tb[it.o] === it && it.b >= DOI.tuBac && S.da >= gia;
const giuHP = (h, chiSo, viec) => { const k = h.hp / chiSo(h).hp; viec(); h.hp = chiSo(h).hp * k; };
// Ra tốt hơn hoặc bằng thì lấy luôn, tệ hơn thì chờ chọn. Trả về chất lượng vừa ra, hoặc null nếu chưa làm được.
export function doiChat(S, h, it, chiSo, R = Math.random) {
  if (!duoc(S, h, it, DOI.chat) || it.dq != null || it.q >= CHAT.length - 1) return null; S.da -= DOI.chat;
  const q = Math.floor(R() * CHAT.length); if (q < it.q) it.dq = q; else giuHP(h, chiSo, () => { it.q = q; }); return q;
}
export function chonChat(h, it, moi, chiSo) { if (it?.dq == null) return false; giuHP(h, chiSo, () => { if (moi) it.q = it.dq; delete it.dq; }); return true; }
// Quay lại số của mọi dòng chưa khóa, lấy luôn kết quả.
export function quayDong(S, h, it, khoa, chiSo, R = Math.random) {
  if (!it) return false; const ds = dongCua(it), con = ds.filter((_, i) => !khoa.includes(i)).length, gia = giaQuay(ds.length - con); if (!con || !duoc(S, h, it, gia)) return false; S.da -= gia;
  giuHP(h, chiSo, () => ds.forEach((d, i) => { if (!khoa.includes(i)) it.p[i] = quaySo(d, R); })); return true;
}
// Đổi một dòng của đồ dòng ngẫu nhiên thành dòng khác chưa có trên món.
export function doiDong(S, h, it, i, R = Math.random) {
  if (!duoc(S, h, it, DOI.dong) || !loaiCua(it).kho || it.dd || !it.d[i]) return null; S.da -= DOI.dong;
  const { kho } = loaiCua(it), ds = Object.keys(kho).filter(d => !it.d.includes(d)), d = ds[Math.floor(R() * ds.length)]; return it.dd = { i, d, p: quaySo([d, ...kho[d]], R) };
}
export function chonDong(h, it, moi, chiSo) { if (!it?.dd) return false; giuHP(h, chiSo, () => { const { i, d, p } = it.dd; if (moi) { it.d[i] = d; it.p[i] = p; } delete it.dd; }); return true; }
