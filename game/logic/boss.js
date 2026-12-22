// Boss Núi Lửa: gọi, chờ, đánh, thưởng. Trận đang đánh nằm ở S.r.boss (không lưu); S.bossCho (có lưu) là số giây còn phải chờ để gọi lại.
import { BOSS } from '../data/boss.js';
import { heTG } from '../data/thegioi.js';
import { sanDuoc } from './thegioi.js';
import { laKhu, HANG, CHAM, CHAY_QUAI } from '../data/quai.js';
import { TINH_CACH } from '../data/thosan.js';
import { trongTran, quyetDinh, noi } from './thosan.js';
import { luc, trungDon, danhMotCon, nhanEXP, heSoEXP } from './san.js';
import { nhanVang } from './kinhte.js';

const B = BOSS.bai, xa = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
export const duCap = (S, h) => h.o === 'tran' && !h.veCho && h.cap >= BOSS.capTu && !h.viec && sanDuoc(S, h);
export const nguoiBoss = S => trongTran(S).filter(h => duCap(S, h));
export const thamGia = (S, h) => !!S.r?.boss && duCap(S, h);
export const dangDanh = S => S.thoSan.filter(h => h.r?.st === 'boss');
// mỗi người một chỗ đứng quanh bãi
export const choBoss = h => { const a = h.id * 2.4; return { x: B.x + Math.cos(a) * B.rx * .62, y: B.y + Math.sin(a) * B.ry * .62 }; };
// Lý do chưa gọi được, null nếu gọi được.
export function chanGoi(S) {
  if (S.r?.boss) return 'Boss đang ở đây rồi';
  if (S.bossCho > 0) return 'Boss chưa quay lại';
  const n = nguoiBoss(S).length; return n < BOSS.nguoi ? `Cần ${BOSS.nguoi} thợ săn từ cấp ${BOSS.capTu}, đang có ${n}` : null;
}
export function goiBoss(S, R = Math.random) {
  if (chanGoi(S)) return false; luc(S).boss = { st: 'cho', t: BOSS.cho, m: null, giam: 0 };
  for (const h of nguoiBoss(S)) { const r = h.r; if (!r || h.chet || r.ve || r.nghi) continue; if (r.st === 'san' || r.st === 'ranh' || r.st === 'di' && laKhu(r.dich)) quyetDinh(S, h, R); noi(h, 'bossDi', R); }
  return true;
}
// Thợ săn đang ở bãi boss: chờ, hoặc đánh như đánh quái thường.
export function buocDanhBoss(S, h, dt, R) {
  const r = h.r, b = S.r.boss; r.t = Math.max(0, r.t - dt); if (!b.m) { r.mat = r.x < B.x ? 1 : -1; r.cho = true; return; }
  r.cho = false; if (!r.noi && R() < dt * .03) noi(h, 'bossDanh', R); danhMotCon(S, h, b.m, dt, R);
}
// Boss mạnh lên và thưởng nhiều vàng, EXP hơn theo thế giới, như quái thường.
function raBoss(b, g) {
  Object.assign(b, { st: 'danh', t: BOSS.danh, giam: BOSS.giam.moi });
  b.m = { boss: true, id: 0, khu: BOSS.khu, loai: -1, hang: 'boss', hp: Math.round(BOSS.hp * g), mhp: Math.round(BOSS.hp * g), goc: BOSS.atk * g, atk: BOSS.atk * g, def: BOSS.def * g, x: B.x, y: B.y, mat: -1, t: BOSS.nhip, st: {}, bam: null, trung: 0, danh: 0, buoc: 0, nguyen: 0, bao: 0 };
}
function buocCon(S, b, dt, R) {
  const m = b.m, G = BOSS.giam, ds = dangDanh(S).filter(h => !h.chet), gian = m.hp < m.mhp * BOSS.gian.duoi; m.t -= dt; for (const k of ['trung', 'danh', 'nguyen']) m[k] = Math.max(0, m[k] - dt);
  if (gian && !m.gian) S.r.tin.push(`${BOSS.ten} nổi giận!`); m.gian = gian; m.atk = m.goc * (gian ? 1 + BOSS.gian.them : 1);
  if (m.bao > 0) {   // đang giơ búa, vòng đỏ đã hiện
    if ((m.bao -= dt) > 0) return; m.bao = 0; m.danh = .6; m.no = .45; m.t = BOSS.nhip;
    for (const h of ds) if (Math.hypot(h.r.x - m.x, (h.r.y - m.y) * 2) <= G.tam) trungDon(S, { ...m, atk: m.atk * G.he }, h, R); return;
  }
  if (m.no > 0) m.no -= dt;
  if ((b.giam -= dt) <= 0) { b.giam += G.moi; m.bao = G.bao; return; }
  let h = ds.find(h => h.id === m.bam); if (!h) { h = ds.reduce((a, c) => !a || xa(c.r, m) < xa(a.r, m) ? c : a, null); m.bam = h?.id ?? null; } if (!h) return;
  const tam = CHAM * HANG.boss.to; m.mat = h.r.x > m.x ? 1 : -1;
  if (xa(m, h.r) > tam + 6) {   // đuổi theo nhưng không ra khỏi bãi
    const d = xa(m, h.r), s = Math.min(CHAY_QUAI * dt, d - tam), x = m.x + (h.r.x - m.x) / d * s, y = m.y + (h.r.y - m.y) / d * s;
    if (Math.hypot((x - B.x) / B.rx, (y - B.y) / B.ry) <= .6) { m.x = x; m.y = y; m.buoc += dt * 5; return; }
  }
  if (m.t > 0) return; m.t = BOSS.nhip; m.danh = .5; trungDon(S, m, h, R);
}
function ket(S, thang, R) {
  for (const h of S.thoSan) if (h.r && (h.r.st === 'boss' || h.r.st === 'di' && h.r.dich === 'boss')) { Object.assign(h.r, { st: 'ranh', d: [], t: 2.5, cho: false }); noi(h, thang ? 'bossThang' : 'bossThua', R); }
  S.r.boss = null; S.bossCho = BOSS.nghi;
}
export function thangBoss(S, m, ke, R = Math.random) {
  if (S.r.boss?.m !== m) return; const T = BOSS.thuong, g = heTG(S), tong = Object.values(m.st).reduce((a, b) => a + b, 0), them = (k, n) => { S.kho[k] = (S.kho[k] || 0) + n; }; ke.ha++;
  for (const h of S.thoSan) { const q = (m.st[h.id] || 0) / tong; if (!q) continue; nhanVang(S, h, T.vang * g * q * (1 + (TINH_CACH[h.tc][2].gold || 0))); nhanEXP(S, h, T.xp * g * q * heSoEXP(h.cap, BOSS.khu)); }
  const sang = R() < T.sang; them('tinh.0', T.tinh); them('cuong.0', T.cuong); if (sang) them('sang.0', 1); S.da += T.da; ket(S, true, R);
  S.r.tin.push(`Hạ được ${BOSS.ten}! Nhận ${T.tinh} Tinh chất, ${T.cuong} đá cường hóa, ${T.da} đá quý` + (sang ? ', 1 Đá Ánh Sáng' : ''));
}
export function buocBoss(S, dt, R = Math.random) {
  if (S.bossCho > 0) S.bossCho = Math.max(0, S.bossCho - dt); const b = S.r?.boss; if (!b) return;
  b.t -= dt; if (b.st === 'cho') { if (b.t <= 0) { raBoss(b, heTG(S)); S.r.tin.push(`${BOSS.ten} đã xuất hiện!`); } return; }
  if (b.t <= 0) { S.r.tin.push(`Hết giờ, ${BOSS.ten} đã bỏ đi`); return ket(S, false, R); }
  buocCon(S, b, dt, R);
}
