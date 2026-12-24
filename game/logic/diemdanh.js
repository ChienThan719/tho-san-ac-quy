// Điểm danh. S.dd = { tong: số ngày đã mở game (tính cả hôm nay), nhan: đã nhận quà hôm nay, moc: số mốc đã nhận, lau: hôm nay trở lại sau nhiều ngày vắng }
// Sang ngày mới do sangNgay (logic/nhiemvu.js) gọi motNgay.
import { DDANH, LOI_DD } from '../data/diemdanh.js';
import { tenVP } from '../data/trangbi.js';
import { luc } from './san.js';
import { so } from './dinhdang.js';

export const ddMoi = () => ({ tong: 0, nhan: true, moc: 0, lau: false });
export const ngayDD = S => S.dd.tong ? (S.dd.tong - 1) % DDANH.qua.length + 1 : 0;   // hôm nay là ngày mấy trong vòng
export const chuaNhanDD = S => S.dd.tong > 0 && !S.dd.nhan;
export const mocDuoc = S => S.dd.moc < DDANH.moc.length && S.dd.tong >= DDANH.moc[S.dd.moc][0];
export const coQuaDD = S => chuaNhanDD(S) || mocDuoc(S);
export const tenQua = k => k === 'da' ? 'đá quý' : k === 'tinhThe' ? 'Tinh thể cộng điểm' : tenVP(k);
export const chuQuaDD = q => Object.entries(q).map(([k, n]) => `${so(n)} ${tenQua(k)}`).join(', ');
// Câu có "buổi sáng" chỉ nói trước 11 giờ; câu "Bảy ngày…" không dùng cho mốc 30, 100 ngày
export const loiDD = (S, gio = new Date().getHours()) => { const ds = LOI_DD[S.dd.lau ? 'lau' : 'chao'].filter(c => gio < 11 || !c.includes('buổi sáng')); return ds[S.dd.tong % ds.length]; };
export const loiLon = (i, ngay = 7) => { const ds = LOI_DD.lon.filter(c => ngay === 7 || !c.startsWith('Bảy ngày')); return ds[i % ds.length]; };
const bao = (S, t) => { (luc(S).nv ||= []).push(t); };
// Trao quà hôm nay, trả về { ngay, qua } hoặc null
export function nhanDD(S) {
  if (!chuaNhanDD(S)) return null; const ngay = ngayDD(S), qua = DDANH.qua[ngay - 1]; S.dd.nhan = true;
  for (const [k, n] of Object.entries(qua)) if (k === 'da' || k === 'tinhThe') S[k] += n; else S.kho[k] = (S.kho[k] || 0) + n; return { ngay, qua };
}
// Nhận mốc thấp nhất đang chờ, trả về [số ngày, đá quý] hoặc null
export function nhanMoc(S) { if (!mocDuoc(S)) return null; const m = DDANH.moc[S.dd.moc++]; S.da += m[1]; return m; }
// Mở game sang một ngày mới: quà hôm trước quên nhận thì tự cộng; vang: số ngày đã nghỉ
export function motNgay(S, vang) {
  const q = nhanDD(S); if (q) bao(S, `Quà điểm danh ngày ${q.ngay} đã tự cộng: ${chuQuaDD(q.qua)}`);
  S.dd.tong++; S.dd.nhan = false; S.dd.lau = vang >= DDANH.vang; bao(S, `Linh: “${loiDD(S)}”`);
}
export function docDD(x) {
  const nguyen = v => Number.isFinite(v) ? Math.min(1e5, Math.max(0, Math.floor(v))) : 0, tong = nguyen(x?.tong); if (!tong) return ddMoi();
  return { tong, nhan: x.nhan === true, moc: Math.min(nguyen(x.moc), DDANH.moc.filter(m => tong >= m[0]).length), lau: x.lau === true };
}
