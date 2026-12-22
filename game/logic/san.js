// Rừng Sương: quái, đánh nhau, phần thưởng. Quái nằm trong S.r nên không vào bản lưu.
import { RUNG, QUAI, HANG, TI_LE_BIEN_DI, TINH_ANH, SO_QUAI, NHIP_QUAI, TAM_QUAI, CHAY_QUAI, DAO_QUAI, CHAM, DEM, EXP_DUNG_KHU, EXP_QUA_CAP, DA_ROI, NGUYEN_LIEU, ROI } from '../data/quai.js';
import { NGHE, TINH_CACH, CAP_MAX, HAO_THE_LUC, HET_THE_LUC } from '../data/thosan.js';
import { ROI_DA } from '../data/trangbi.js';
import { laDem } from './thoigian.js';
import { nhanVang } from './kinhte.js';
import { chiSo, canEXP, veLinhHon, noi } from './thosan.js';

const TAM = { x: RUNG.w / 2, y: RUNG.h / 2 }, BAI = { rx: 620, ry: 320 };   // bãi săn hình bầu dục giữa rừng
export const CONG_RUNG = { x: TAM.x + RUNG.w * .28, y: TAM.y - RUNG.h * .28 };
export const trongBai = p => Math.hypot((p.x - TAM.x) / BAI.rx, (p.y - TAM.y) / BAI.ry) <= 1.001;
const vaoBai = p => { const k = Math.hypot((p.x - TAM.x) / BAI.rx, (p.y - TAM.y) / BAI.ry); return k <= 1 ? p : { x: TAM.x + (p.x - TAM.x) / k, y: TAM.y + (p.y - TAM.y) / k }; };
export function choSan(R) { const a = R() * 6.283, k = Math.sqrt(R()); return { x: TAM.x + Math.cos(a) * BAI.rx * k, y: TAM.y + Math.sin(a) * BAI.ry * k }; }

export const rung = S => S.r ||= { quai: [], id: 1, sinh: 0, bay: [], tin: [] };
export const dangSan = S => S.thoSan.filter(h => h.r?.st === 'san');
const xa = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const buocToi = (o, p, s) => { const d = xa(o, p); if (d < .5) return; const k = Math.min(1, s / d); if (Math.abs(p.x - o.x) > .5) o.mat = p.x > o.x ? 1 : -1; o.x += (p.x - o.x) * k; o.y += (p.y - o.y) * k; };
const bay = (S, o, cao, chu, mau, to) => { const b = rung(S).bay; if (b.length > 40) b.shift(); b.push({ x: o.x, y: o.y - cao, chu, mau, to, t: 0 }); };
export const satThuong = (atk, def) => atk * 1000 / (1000 + def);
export const tenQuai = m => (m.hang === 'thuong' ? '' : HANG[m.hang].ten + ' ') + QUAI[m.loai];

// --- quái ---
export function sinhQuai(S, R = Math.random, ep) {
  const g = rung(S), loai = ep?.loai ?? (R() < .5 ? 0 : 1), D = S.dem[loai]; let hang = ep?.hang || 'thuong';
  if (!ep && D >= TINH_ANH.moi) { S.dem[loai] = 0; if (R() < TINH_ANH.tiLe && g.quai.filter(m => m.hang === 'tinhanh').length < TINH_ANH.toiDa) hang = 'tinhanh'; }
  if (!ep && hang === 'thuong') { const x = R(); hang = x < TI_LE_BIEN_DI ? 'xanh' : x < 2 * TI_LE_BIEN_DI ? 'do' : 'thuong'; }
  const H = HANG[hang], n = laDem(S.gio) ? DEM : 1, hp = Math.round(RUNG.hp * H.hp * n), p = choSan(R);
  const m = { id: g.id++, loai, hang, hp, mhp: hp, atk: RUNG.atk * H.atk * n, def: RUNG.def, x: p.x, y: p.y, mat: R() < .5 ? 1 : -1, t: 1, dao: 0, di: null, bam: null, st: {}, trung: 0, danh: 0, buoc: 0 };
  g.quai.push(m); if (hang !== 'thuong') g.tin.push(`${tenQuai(m)} xuất hiện ở ${RUNG.ten}!`); return m;
}
function buocQuai(S, m, dt, R, ds) {
  m.t -= dt; m.trung = Math.max(0, m.trung - dt); m.danh = Math.max(0, m.danh - dt);
  let h = ds.find(h => h.id === m.bam); if (!h) { m.bam = null; h = ds.find(h => xa(h.r, m) < TAM_QUAI); if (h) m.bam = h.id; }
  if (!h) {
    if ((m.dao -= dt) <= 0) { m.dao = 2 + 3 * R(); m.di = vaoBai({ x: m.x + (R() - .5) * 100, y: m.y + (R() - .5) * 70 }); }
    if (m.di && xa(m, m.di) > 1) { buocToi(m, m.di, DAO_QUAI * dt); m.buoc += dt * 4; } return;
  }
  const H = HANG[m.hang]; if (xa(m, h.r) > (CHAM + 4) * H.to) { buocToi(m, { x: h.r.x + (m.x < h.r.x ? -1 : 1) * CHAM * H.to, y: h.r.y + (m.id % 3 - 1) * 12 }, CHAY_QUAI * dt); m.buoc += dt * 8; return; }
  m.mat = h.r.x > m.x ? 1 : -1; if (m.t > 0) return; m.t = NHIP_QUAI; m.danh = .45;
  const c = chiSo(h), t = TINH_CACH[h.tc][2]; if (R() * 100 < c.eva) return bay(S, h.r, 50, 'Né', '#bfe3ff');
  const d = satThuong(m.atk, c.def) * (1 + (t.taken || 0)); h.hp -= d; h.mood = Math.max(0, h.mood - (1 + (t.moodD || 0)));
  bay(S, h.r, 50, '-' + Math.round(d), '#ff9a8c'); if (h.hp <= 0) veLinhHon(S, h, R, tenQuai(m));
}

// --- thợ săn ---
export function buocSan(S, h, dt, R) {
  const r = h.r, c = chiSo(h), g = rung(S), t = TINH_CACH[h.tc][2]; r.t = Math.max(0, r.t - dt);
  let m = g.quai.find(m => m.id === r.mt && m.hp > 0);
  if (!m || m.bam !== h.id) { const D = g.quai.filter(m => m.hp > 0), gan = D.filter(m => m.bam === h.id), tot = (gan.length ? gan : m ? [m] : D).reduce((a, b) => !a || xa(b, r) < xa(a, r) ? b : a, null); m = tot; if (tot && r.mt !== tot.id && HANG[tot.hang].mau) noi(h, 'to', R); r.mt = m?.id; }
  if (!m) return; const gan = NGHE[h.nghe].tam < 40, tam = gan ? CHAM : NGHE[h.nghe].tam, to = HANG[m.hang].to;
  if (xa(r, m) > tam * (gan ? to : 1) + 2) {
    // đánh gần thì mỗi người chọn một chỗ quanh con quái, khỏi đứng chồng lên nhau
    const s = r.x < m.x ? -1 : 1, dich = gan ? { x: m.x + s * (CHAM - 2) * to, y: m.y + (h.id % 3 - 1) * 9 } : m;
    h.sta = Math.max(0, h.sta - dt * HAO_THE_LUC * (1 + (t.staD || 0))); buocToi(r, dich, c.spd * (h.sta > 0 ? 1 : HET_THE_LUC) * dt); r.buoc += dt * 9; r.chay = .12; return;
  }
  r.mat = m.x > r.x ? 1 : -1; if (r.t > 0) return;
  r.t = c.aspd; r.danh = Math.min(.6, c.aspd * .85); h.sat = Math.max(0, h.sat - (1 + (t.satD || 0)));
  const cm = R() * 100 < c.crit, d = satThuong(c.atk, m.def) * (cm ? 1 + c.cdmg / 100 : 1); m.hp -= d; m.trung = .15; m.st[h.id] = (m.st[h.id] || 0) + d; m.bam ??= h.id;
  if (!gan) r.ban = { x: m.x, y: m.y - 22, t: .18 };
  bay(S, m, 52 * to, String(Math.round(d)), cm ? '#ffd45a' : '#ffffff', cm); if (m.hp <= 0) haQuai(S, m, h, R);
}
export function nhanEXP(S, h, x) {
  if (h.cap >= CAP_MAX) return 0; h.xp += x; S.nhip.xp[h.id] = (S.nhip.xp[h.id] || 0) + x; const cu = h.cap;
  while (h.cap < CAP_MAX && h.xp >= canEXP(h.cap)) { h.xp -= canEXP(h.cap); h.cap++; } if (h.cap >= CAP_MAX) h.xp = 0;
  if (h.cap > cu && h.r) { if (h.r.c === 'rung') bay(S, h.r, 66, 'Lên cấp ' + h.cap, '#ffd45a', true); if (h.cap % 5 === 0) noi(h, 'cap', Math.random); }
  return h.cap - cu;
}
// Người ra đòn cuối nhặt nguyên liệu; ban đêm rơi nhiều hơn.
export function roiDo(S, m, h, R) {
  const them = laDem(S.gio) ? ROI.dem : 1, T = ROI.tinhanh; h.tui ||= {};
  for (const [k, v] of Object.entries(NGUYEN_LIEU)) {
    if (v.quai !== m.loai) continue; let n = 0;
    if (m.hang === 'tinhanh') { const [a, b] = v.hiem ? T.hiem : T.thuong; n = Math.floor((a + Math.floor(R() * (b - a + 1))) * them + (them > 1 ? R() : 0)); }
    else for (let i = 0; i < (m.hang === 'xanh' ? ROI.xanh : 1); i++) if (R() < (v.hiem ? ROI.hiem : ROI.thuong) * them) n++;
    if (n) h.tui[k + '.0'] = (h.tui[k + '.0'] || 0) + n;
  }
  // đá cường hóa vào túi để bán ở Chợ; Đá Ánh Sáng vào thẳng Kho
  const [pc, ps] = ROI_DA[m.hang];
  if (R() < pc) { const n = m.hang === 'tinhanh' && R() < .5 ? 2 : 1; h.tui['cuong.0'] = (h.tui['cuong.0'] || 0) + n; bay(S, m, 40, `+${n} đá cường hóa`, '#7fd4ff'); }
  if (R() < ps) { S.kho['sang.0'] = (S.kho['sang.0'] || 0) + 1; S.nhip.nl['sang.0'] = (S.nhip.nl['sang.0'] || 0) + 1; rung(S).tin.push(`${h.ten} nhặt được Đá Ánh Sáng`); }
}
// Chia vàng và EXP theo sát thương; thuế về thị trấn.
export function haQuai(S, m, ke, R = Math.random) {
  const H = HANG[m.hang], tong = Object.values(m.st).reduce((a, b) => a + b, 0); S.dem[m.loai]++; S.haQuai++; ke.ha++; S.thue += RUNG.thue * H.thue;
  for (const h of S.thoSan) {
    const q = (m.st[h.id] || 0) / tong; if (!q) continue;
    const v = nhanVang(S, h, RUNG.vang * H.vang * q * (1 + (TINH_CACH[h.tc][2].gold || 0))); if (h.r?.c === 'rung' && !h.chet) bay(S, h.r, 34, '+' + v, '#e9b44c');
    nhanEXP(S, h, RUNG.xp * H.xp * q * (h.cap <= RUNG.capDen ? EXP_DUNG_KHU : EXP_QUA_CAP));
  }
  roiDo(S, m, ke, R); if (ke.r && !ke.chet && R() < .08) noi(ke, 'ha', R);
  const [p, n] = DA_ROI[m.hang]; if (R() < p) { S.da += n; rung(S).tin.push(`${ke.ten} nhặt được ${n} đá quý`); }
}
export function buocRung(S, dt, R = Math.random) {
  const g = rung(S), ds = dangSan(S); for (const m of g.quai) buocQuai(S, m, dt, R, ds.filter(h => !h.chet && h.r.st === 'san'));
  g.quai = g.quai.filter(m => m.hp > 0); for (const b of g.bay) b.t += dt; g.bay = g.bay.filter(b => b.t < .9);
  g.sinh -= dt; if (g.sinh <= 0 && g.quai.filter(m => m.hang !== 'tinhanh').length < Math.min(SO_QUAI.toiDa, SO_QUAI.goc + SO_QUAI.moiNguoi * ds.length)) { sinhQuai(S, R); g.sinh = SO_QUAI.moi; }
}
