// Luật của thợ săn: tạo người, chỉ số, nhu cầu, đi lại. Không đụng giao diện.
// h.r là trạng thái lúc chạy (vị trí, đường đi, đang làm gì), không ghi vào bản lưu.
import { CONG_TRINH, DICH_VU, DICH_VU_TG } from '../data/congtrinh.js';
import { NGHE, BAC, TINH_CACH, TEN, DA, TOC, GOC, NHU_CAU, NC, NGUONG, TOC_DI, DI_THI_TRAN, HAO_THE_LUC, HET_THE_LUC, VANG_DAU, DIEM, TRIEU_HOI, TU_DEN, PHONG_CHO, SUC_CHUA, BU_NHIN, LOI } from '../data/thosan.js';
import { capCT, capTTC } from './thitran.js';
import { duongDi, cua, CONG } from './duong.js';

const nguyen = (R, a, b) => a + Math.floor(R() * (b - a + 1)), chon = (R, ds) => ds[Math.floor(R() * ds.length)], kep = (v, a, b) => Math.max(a, Math.min(b, v));

// --- tạo người và chỉ số ---
export const tongDiem = h => h.diem.reduce((a, b) => a + b, 0);
export const bacCua = h => { const n = tongDiem(h); return BAC.findLastIndex(b => n >= b[0]); };
function chiaDiem(R) {
  let r = R(), i = 0; while (i < DIEM.length - 1 && r >= DIEM[i][0]) r -= DIEM[i++][0];
  let n = nguyen(R, DIEM[i][1], DIEM[i][2]); const p = Array(10).fill(0);
  while (n > 0) { const k = nguyen(R, 0, 9); if (p[k] < 3) { p[k]++; n--; } }
  return p;
}
// diem: hp, no đủ, tâm trạng, thể lực, atk, def, crit, st chí mạng, tốc đánh, né
export function chiSo(h) {
  const b = NGHE[h.nghe].b, t = TINH_CACH[h.tc][2], P = i => h.diem[i], cong = k => (b[k] || 0) + (t[k] || 0);
  const f = (k, i) => Math.round(GOC[k] * (1 + .1 * P(i)) * (1 + .01 * (h.cap - 1)) * (1 + cong(k)));
  return { hp: f('hp', 0), sat: f('sat', 1), mood: f('mood', 2), sta: f('sta', 3), atk: f('atk', 4), def: f('def', 5),
    crit: kep(5 + P(6) + cong('crit'), 0, 100), cdmg: 50 + 5 * P(7), aspd: Math.max(.25, 2.5 / (1 + .1 * P(8) + cong('aspd'))), eva: kep(5 + P(9) + cong('eva'), 0, 50), spd: TOC_DI * (1 + cong('spd')) };
}
export const canEXP = cap => Math.round(10 * cap ** 1.7);   // EXP để lên cấp, như game cũ
export const dps = c => c.atk * (1 + c.crit / 100 * c.cdmg / 100) / c.aspd;
export function taoThoSan(S, R = Math.random) {
  const h = { id: S.idMoi++, ten: chon(R, TEN), gt: R() < .5 ? 'male' : 'female', nghe: chon(R, Object.keys(NGHE)), tc: nguyen(R, 0, TINH_CACH.length - 1), diem: chiaDiem(R), cap: 1, vang: VANG_DAU, da: chon(R, DA), toc: chon(R, TOC), o: 'tran' };
  const c = chiSo(h); for (const k of NC) h[k] = c[k]; return h;
}

// --- chỗ ở ---
export const sucChua = S => SUC_CHUA.dau + SUC_CHUA.moiCap * capTTC(S);
export const trongTran = S => S.thoSan.filter(h => h.o === 'tran');
export const phongCho = S => S.thoSan.filter(h => h.o === 'cho');
export const choTrong = S => Math.max(0, sucChua(S) - trongTran(S).length) + PHONG_CHO - phongCho(S).length;
function nhan(S, R) { const h = taoThoSan(S, R); h.o = trongTran(S).length < sucChua(S) ? 'tran' : 'cho'; if (h.o === 'tran') { vaoCong(h, R); h.r.t = S.thoSan.filter(x => x.r?.st === 'ranh' && x.r.y > CONG.y - 20).length * .7; }  S.thoSan.push(h); return h; }
function vaoCong(h, R) { h.r = { ...moiR({ x: CONG.x + (R() - .5) * 50, y: CONG.y + (R() - .5) * 30 }) }; noi(h, 'den', R); }

export function trieuHoi(S, n, R = Math.random) {
  if (S.da < TRIEU_HOI[n]) return { loi: 'Không đủ đá quý' };
  if (choTrong(S) < n) return { loi: 'Hết chỗ. Hãy cho bớt người ở Phòng chờ đi' };
  S.da -= TRIEU_HOI[n]; return { moi: Array.from({ length: n }, () => nhan(S, R)) };
}
export function vaoTran(S, h, R = Math.random) { if (h.o === 'tran' || trongTran(S).length >= sucChua(S)) return false; h.o = 'tran'; h.r = moiR(cua('hall')); noi(h, 'den', R); return true; }
export function vePhong(S, h, R = Math.random) { if (h.o !== 'tran' || phongCho(S).length >= PHONG_CHO) return false; h.veCho = true; delete h.goi; if (h.r && h.r.st !== 'trong') { noi(h, 'cho', R); di(h, 'hall'); } return true; }
// người đã khóa (h.khoa) thì không cho rời đi được
export const choDi = (S, h) => { if (h.khoa) return false; S.thoSan = S.thoSan.filter(x => x !== h); return true; };

// Gọi đi làm việc k (hp, sat, mood, sta). Trả về câu trả lời, hoặc null nếu người này không gọi được.
export function goi(h, k, R = Math.random) {
  if (h.o !== 'tran' || h.veCho) return null;
  if (h[k] >= chiSo(h)[k] * .99) return `${h.ten} ${NHU_CAU[k].du} rồi`;
  h.goi = k; if (h.r && h.r.st !== 'trong') { noi(h, k, R); di(h, NHU_CAU[k].o); }
  return `${h.ten} sẽ tới ${CONG_TRINH[NHU_CAU[k].o].ten}`;
}

// --- từng bước ---
const moiR = p => ({ x: p.x, y: p.y, st: 'ranh', d: [], dich: null, t: 0, mat: 1, buoc: 0, danh: 0, bn: 0, cho: -1, noi: null });
function noi(h, k, R) { if (h.r) h.r.noi = { chu: chon(R, LOI[k]), t: 4 }; }
function di(h, dich, toi = cua(dich)) { const r = h.r; r.st = 'di'; r.dich = dich; if (dich !== 'train') r.cho = -1; r.d = duongDi(r, toi);
  // mỗi người đi lệch một chút để cả nhóm không chồng lên nhau
  const lx = (h.id * 37 % 5 - 2) * 7, ly = (h.id * 53 % 7 - 3) * 4; r.d = r.d.map((p, i) => i < r.d.length - 1 ? { x: p.x + lx, y: p.y + ly } : p);
}

// chỗ đứng trong sân tập; đông quá thì đứng ngoài hàng rào
const SAN = [[-22, -26], [30, -34], [58, -22], [-48, -20], [12, -8], [44, 0], [-18, 2], [-74, -34]];
export const choTap = i => { const c = CONG_TRINH.train, [x, y] = SAN[i] || [-90 + (i - 8) % 5 * 32, 76 + Math.floor((i - 8) / 5) * 26]; return { x: c.x + x, y: c.y + y }; };
function diTap(S, h) {
  const co = new Set(trongTran(S).filter(x => x !== h && x.r).map(x => x.r.cho)); let i = 0; while (co.has(i)) i++;
  const p = choTap(i); di(h, 'train', i < SAN.length ? cua('train') : p); h.r.cho = i; if (i < SAN.length) h.r.d.push(p);
}
export function quyetDinh(S, h, R = Math.random) {
  if (h.veCho) return di(h, 'hall');
  const c = chiSo(h), k = h.goi || NC.find(k => h[k] < c[k] * NGUONG);
  if (k) { noi(h, k, R); return di(h, NHU_CAU[k].o); }
  if (R() < .4) noi(h, 'train', R);
  diTap(S, h);
}
const viecTai = o => NC.find(k => NHU_CAU[k].o === o);

export function buocThoSan(S, dt, R = Math.random) {
  for (const h of trongTran(S)) {
    const r = h.r ||= moiR({ x: CONG_TRINH.hall.x + (R() - .5) * 220, y: 925 + R() * 70 }), c = chiSo(h), t = TINH_CACH[h.tc][2];
    if (r.noi && (r.noi.t -= dt) <= 0) r.noi = null;
    r.danh = Math.max(0, r.danh - dt);
    if (r.st === 'ranh') { if ((r.t -= dt) <= 0) quyetDinh(S, h, R); } else if (r.st === 'di') {
      h.sta = Math.max(0, h.sta - dt * HAO_THE_LUC * (1 + (t.staD || 0)));
      let s = c.spd * DI_THI_TRAN * (h.sta > 0 ? 1 : HET_THE_LUC) * dt; r.buoc += dt * 9;
      while (s > 0 && r.d.length) { const p = r.d[0], dx = p.x - r.x, dy = p.y - r.y, d = Math.hypot(dx, dy); if (Math.abs(dx) > .5) r.mat = dx > 0 ? 1 : -1; if (d <= s) { r.x = p.x; r.y = p.y; r.d.shift(); s -= d; } else { r.x += dx / d * s; r.y += dy / d * s; s = 0; } }
      if (!r.d.length) toiNoi(S, h);
    } else if (r.st === 'trong') {
      const k = viecTai(r.dich), nay = Math.min(dt, r.t); h[k] = Math.min(c[k], h[k] + r.hoi * nay / DICH_VU_TG);
      if ((r.t -= dt) <= 0) { if (h.goi === k) delete h.goi; r.st = 'ranh'; r.t = .3; }
    } else if (r.st === 'tap') {
      r.t -= dt; r.bn -= dt;
      while (r.t <= 0) { r.t += c.aspd; r.danh = Math.min(.6, c.aspd * .85); h.sat = Math.max(0, h.sat - BU_NHIN.sat * (1 + (t.satD || 0))); }
      while (r.bn <= 0) { r.bn += BU_NHIN.nhip; h.mood = Math.max(0, h.mood - BU_NHIN.mood * (1 + (t.moodD || 0))); h.hp = Math.max(1, h.hp - c.hp * BU_NHIN.hp); }
      if (NC.some(k => h[k] < c[k] * NGUONG)) quyetDinh(S, h, R);
    }
  }
}
function toiNoi(S, h) {
  const r = h.r;
  if (r.dich === 'hall' && h.veCho) { delete h.veCho; h.o = 'cho'; delete h.r; return; }
  if (r.dich === 'train') { r.st = 'tap'; r.mat = r.cho % 2 ? -1 : 1; r.t = .5; r.bn = BU_NHIN.nhip; return; }
  const v = DICH_VU[r.dich]; if (!v) { r.st = 'ranh'; r.t = .3; return; }
  r.st = 'trong'; r.t = DICH_VU_TG; r.hoi = v.luong[Math.min(5, capCT(S, r.dich))];
}
// Cả thị trấn: thợ săn đi lại và người mới tự tìm đến. Trả về người vừa đến, nếu có.
export function buocTran(S, dt, R = Math.random) {
  buocThoSan(S, dt, R); S.den -= dt; if (S.den > 0) return null;
  S.den += TU_DEN; return choTrong(S) ? nhan(S, R) : null;
}

export function trangThai(h) {
  if (h.o === 'cho') return 'Ở Phòng chờ';
  const r = h.r; if (!r || r.st === 'ranh') return 'Đang nghĩ xem làm gì';
  if (r.st === 'di') return r.dich === 'hall' ? 'Đang về Phòng chờ' : 'Đang tới ' + CONG_TRINH[r.dich].ten;
  if (r.st === 'tap') return 'Đang tập với bù nhìn';
  return `${NHU_CAU[viecTai(r.dich)].viec}, còn ${Math.max(1, Math.ceil(r.t))} giây`;
}
export const dangTrong = (S, id) => trongTran(S).filter(h => h.r?.st === 'trong' && h.r.dich === id);

// Kiểm tra dữ liệu người khi đọc bản lưu; hỏng thì bỏ người đó.
export function docThoSan(h) {
  if (!h || !Number.isInteger(h.id) || !Object.hasOwn(NGHE, h.nghe) || !TINH_CACH[h.tc] || !Array.isArray(h.diem) || h.diem.length !== 10 || !h.diem.every(d => Number.isInteger(d) && d >= 0 && d <= 3)) return null;
  const o = { id: h.id, ten: TEN.includes(h.ten) ? h.ten : TEN[0], gt: h.gt === 'female' ? 'female' : 'male', nghe: h.nghe, tc: h.tc, diem: h.diem, cap: Number.isInteger(h.cap) ? kep(h.cap, 1, 100) : 1,
    vang: Number.isFinite(h.vang) && h.vang >= 0 ? h.vang : 0, da: DA.includes(h.da) ? h.da : DA[0], toc: TOC.includes(h.toc) ? h.toc : TOC[0], o: h.o === 'cho' ? 'cho' : 'tran' };
  if (h.khoa === true) o.khoa = true; if (h.veCho === true) o.veCho = true; if (NC.includes(h.goi)) o.goi = h.goi;
  const c = chiSo(o); for (const k of NC) o[k] = Number.isFinite(h[k]) ? kep(h[k], k === 'hp' ? 1 : 0, c[k]) : c[k];
  return o;
}
