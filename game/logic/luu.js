// Bản lưu: có số phiên bản và hàm chuyển đổi, để đổi cấu trúc không làm hỏng save cũ.
import { NGAY } from './thoigian.js';
import { CONG_TRINH } from '../data/congtrinh.js';

export const PHIEN_BAN = 1;
export const KHOA = 'tsaq-luu';
// CHUYEN_DOI[n] đổi bản lưu phiên bản n thành n + 1. Ví dụ sau này: 1: S => ({ ...S, thoSan: [] })
export const CHUYEN_DOI = {};

export const banMoi = () => ({
  v: PHIEN_BAN,
  vang: 500, da: 250,            // như game cũ
  gio: 60,                       // giây trong chu kỳ ngày đêm; bắt đầu lúc trời đã sáng
  ct: Object.fromEntries(Object.keys(CONG_TRINH).filter(k => CONG_TRINH[k].coCap).map(k => [k, 0])),
  caiDat: { chu: 1, giamHieuUng: false },
  lucLuu: 0,
});

export function nangPhienBan(S, bang = CHUYEN_DOI, dich = PHIEN_BAN) {
  if (!Number.isInteger(S?.v) || S.v < 1) throw new Error('Đây không phải bản lưu của game');
  if (S.v > dich) throw new Error('Bản lưu này từ phiên bản game mới hơn');
  while (S.v < dich) {
    if (!bang[S.v]) throw new Error('Không đọc được bản lưu cũ này');
    S = { ...bang[S.v](S), v: S.v + 1 };
  }
  return S;
}

const soDuong = (x, macDinh) => Number.isFinite(x) && x >= 0 ? x : macDinh;

// Đọc chuỗi JSON thành trạng thái hợp lệ; thiếu trường nào thì lấy giá trị mặc định.
export function docLuu(chuoi) {
  let S;
  try { S = JSON.parse(chuoi); } catch { throw new Error('Mã sao lưu bị thiếu hoặc sai'); }
  S = nangPhienBan(S);
  const M = banMoi(), ct = {}, cd = S.caiDat || {};
  for (const k in M.ct) ct[k] = Math.min(CONG_TRINH[k].capMax ?? Infinity, Math.floor(soDuong(S.ct?.[k], 0)));
  return { ...M, ...S, vang: soDuong(S.vang, M.vang), da: soDuong(S.da, M.da), gio: soDuong(S.gio, 0) % NGAY, ct,
    caiDat: { chu: [0, 1, 2].includes(cd.chu) ? cd.chu : 1, giamHieuUng: !!cd.giamHieuUng } };
}

// Mã sao lưu để người chơi chép đi nơi khác.
const DAU = 'TSAQ1.';
export function taoMa(S) {
  const b = new TextEncoder().encode(JSON.stringify(S));
  return DAU + btoa(Array.from(b, c => String.fromCharCode(c)).join(''));
}
export function docMa(ma) {
  ma = String(ma).replace(/\s+/g, '');
  if (!ma.startsWith(DAU)) throw new Error('Đây không phải mã sao lưu của game');
  let t;
  try { t = new TextDecoder().decode(Uint8Array.from(atob(ma.slice(DAU.length)), c => c.charCodeAt(0))); }
  catch { throw new Error('Mã sao lưu bị thiếu hoặc sai'); }
  return docLuu(t);
}
