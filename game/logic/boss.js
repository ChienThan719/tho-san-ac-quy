// Hai boss đánh ở miệng núi lửa: Núi Lửa (nui) và Hư Không (hu). Trận đang đánh nằm ở S.r.boss (không lưu), k là loại boss.
// Có lưu: S.bossCho, S.huCho là số giây còn chờ để gọi lại từng boss; S.huHa là số lần đã hạ boss Hư Không.
import { demNV } from './nhiemvu.js';
import { BOSS, HU, BO, TG_HU } from '../data/boss.js';
import { heHP, heCong, heVang, theoTG } from '../data/thegioi.js';
import { sanDuoc } from './thegioi.js';
import { HANG, CHAM, CHAY_QUAI } from '../data/quai.js';
import { trongTran, quyetDinh, noi, boViec, dangHoi } from './thosan.js';
import { ketLuot } from './bicanh.js';
import { ketNguc } from './nguc.js';
import { khoaVT } from './vaythanh.js';
import { CANH_BC } from '../data/bicanh.js';
import { ghiSK, SK } from './sotay.js';
import { luc, nhipDanh, chayTron, trungDon, danhMotCon, nhanEXP, heSoEXP, heVangRieng } from './san.js';
import { nhanVang } from './kinhte.js';
import { themVien } from './nangct.js';
import { ROI_BOSS } from '../data/nangdo.js';
import { tenVP, MU_HU } from '../data/trangbi.js';
import { taoMon, tenMon } from './trangbi.js';
import { N3 } from '../data/kynang.js';
import { DS_NHANH3 } from '../data/nguc.js';

const B = BOSS.bai, xa = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
export const duSuc = (S, h) => h.o === 'tran' && !h.veCho && h.cap >= BOSS.capTu && sanDuoc(S, h);   // đánh được boss
export const duCap = (S, h) => duSuc(S, h) && !h.viec;                                                // và không bận thức tỉnh: bí cảnh tự lập đội thì không kéo người đang thức tỉnh
export const nguoiBoss = S => trongTran(S).filter(h => duSuc(S, h));
// r.bc: người chơi vừa cho xuống Ngục; r.boBoss: vừa có lệnh đi chỗ khác sau khi gọi boss, nên thôi trận này
export const thamGia = (S, h) => !!S.r?.boss && !h.r?.bc && !h.r?.boBoss && duSuc(S, h);
export const dangDanh = S => S.thoSan.filter(h => h.r?.st === 'boss');
// mỗi người một chỗ đứng quanh bãi
export const choBoss = h => { const a = h.id * 2.4; return { x: B.x + Math.cos(a) * B.rx * .62, y: B.y + Math.sin(a) * B.ry * .62 }; };
// Boss gọi được ở thế giới này. Từ thế giới 5 là boss Hư Không; chưa hạ được nó lần nào thì vẫn gọi được boss Núi Lửa.
export const goiDuoc = S => S.tg < TG_HU ? ['nui'] : S.huHa ? ['hu'] : ['hu', 'nui'];
export const choLai = (S, k) => k === 'hu' ? S.huCho : S.bossCho;
// Lý do chưa gọi được, null nếu gọi được.
export function chanGoi(S, k = goiDuoc(S)[0]) {
  if (S.r?.boss) return 'Boss đang ở đây rồi';
  if (choLai(S, k) > 0) return 'Boss chưa quay lại'; if (khoaVT(S)) return 'Đêm nay mọi người phải giữ cổng';
  const n = nguoiBoss(S).length; return n < BOSS.nguoi ? `Cần ${BOSS.nguoi} thợ săn từ cấp ${BOSS.capTu}, đang có ${n}` : null;
}
// Gọi boss: mọi người đủ sức bỏ hết việc đang làm để đi chuẩn bị. Đội trong Ngục rút lui, đội trong bí cảnh ra về, người đang thức tỉnh tạm dừng.
export function goiBoss(S, R = Math.random, k = goiDuoc(S)[0]) {
  if (!goiDuoc(S).includes(k) || chanGoi(S, k)) return false; luc(S).boss = { k, st: 'cho', t: BO[k].cho, m: null, giam: 0, de: [], goi: 0 };
  for (const h of S.thoSan) if (h.r) h.r.boBoss = false; if (S.r.ng.luot) ketNguc(S, 'Đội rút lui để đánh boss', R); for (const c of CANH_BC) ketLuot(S, c, `Đội rời bí cảnh để đánh ${BO[k].ten}`, R, true);
  for (const h of nguoiBoss(S)) { const hoi = dangHoi(h); boViec(S, h, R); if (!h.r || h.chet) continue; if (!hoi) quyetDinh(S, h, R); noi(h, k === 'hu' ? 'huDi' : 'bossDi', R); }
  return true;
}
// Thợ săn đang ở bãi boss: chờ, hoặc đánh như đánh quái thường.
export function buocDanhBoss(S, h, dt, R) {
  const r = h.r, b = S.r.boss; r.t = Math.max(0, r.t - dt); if (!b.m) { r.mat = r.x < B.x ? 1 : -1; r.cho = true; return; } r.boss = BO[b.k].ten;
  r.cho = false; if (!r.noi && R() < dt * .03) noi(h, b.k === 'hu' ? 'huDanh' : 'bossDanh', R);
  // đệ đang bám mình thì đánh nó trước; người rảnh thì một nửa đi dọn đệ, còn lại đánh boss
  const D = b.de.filter(m => m.hp > 0), gan = D.find(m => m.bam === h.id); danhMotCon(S, h, gan || (D.length && h.id % 2 ? D.reduce((a, c) => xa(c, r) < xa(a, r) ? c : a) : b.m), dt, R);
}
// Boss mạnh lên và thưởng nhiều vàng, EXP hơn theo thế giới, như quái thường.
// Boss Hư Không từ thế giới 6 có máu, công riêng từng thế giới (theo), còn lại là số gốc × hệ số.
export function sucBoss(S, k) { const B = BO[k], t = B.theo; return t && S.tg >= t.tu ? { hp: theoTG(t.hp, S, heHP, t.tu), atk: theoTG(t.atk, S, heCong, t.tu) } : { hp: B.hp * heHP(S), atk: B.atk * heCong(S) }; }
function raBoss(S, b) {
  const BOSS = BO[b.k], g = heCong(S), { hp, atk } = sucBoss(S, b.k);
  Object.assign(b, { st: 'danh', t: BOSS.danh, giam: BOSS.giam.moi });
  b.m = { boss: true, k: b.k, ten: BOSS.ten, id: 0, khu: BOSS.khu, loai: -1, hang: 'boss', hp: Math.round(hp), mhp: Math.round(hp), goc: atk, atk, def: BOSS.def * g, x: B.x, y: B.y, mat: -1, t: BOSS.nhip, st: {}, bam: null, trung: 0, danh: 0, buoc: 0, nguyen: 0, bao: 0 };
}
// Đệ của boss: ra theo mốc máu, bám mỗi con một người, không rơi đồ và không cho vàng, EXP.
function buocDe(S, b, dt, R) {
  const D = BO[b.k].de; if (!D) return; const m = b.m, g = heCong(S), deHP = Math.round(D.hp * m.mhp / BO[b.k].hp), deATK = D.atk * m.goc / BO[b.k].atk,   // đệ giữ tỉ lệ với boss ở mọi thế giới
    ds = dangDanh(S).filter(h => !h.chet);
  while (b.goi < Math.round(1 / D.moi) - 1 && m.hp <= m.mhp * (1 - (b.goi + 1) * D.moi) + 1e-6) {
    b.goi++; S.r.tin.push(`${BO[b.k].ten} gọi ${D.n} đệ tới giúp!`);
    for (let i = 0; i < D.n; i++) { const a = (i + R() * .5) / D.n * 6.28; b.de.push({ de: true, id: S.r.id++, ten: D.ten, khu: BOSS.khu, loai: 4 + i % 2, hang: 'de', hp: deHP, mhp: deHP, atk: deATK, def: D.def * g, x: B.x + Math.cos(a) * B.rx * .5, y: B.y + Math.sin(a) * B.ry * .5, mat: 1, t: 1 + R(), bam: null, st: {}, trung: 0, danh: 0, buoc: 0, nguyen: 0 }); }
  }
  b.de = b.de.filter(q => q.hp > 0);
  for (const q of b.de) {
    const nhip = nhipDanh(q, dt); q.t -= nhip; for (const k of ['trung', 'danh', 'nguyen']) q[k] = Math.max(0, q[k] - dt); if (!nhip) { chayTron(q, ds, dt, B); continue; }   // đang choáng hoặc hoảng loạn
    let h = ds.find(h => h.id === q.bam); if (!h) { h = ds.length ? ds[Math.floor(R() * ds.length)] : null; q.bam = h?.id ?? null; } if (!h) continue; q.mat = h.r.x > q.x ? 1 : -1;
    const a = q.id * 2.4, xaRa = CHAM * (1 + q.id % 3 * .3), p = { x: h.r.x + Math.cos(a) * xaRa, y: h.r.y + Math.sin(a) * xaRa * .6 }, d = xa(q, p);   // mỗi con một chỗ quanh thợ săn, khỏi chồng lên nhau
    if (xa(q, h.r) > xaRa + 10) { const s = Math.min(CHAY_QUAI * dt, d); q.x += (p.x - q.x) / d * s; q.y += (p.y - q.y) / d * s; q.buoc += dt * 8; } else if (q.t <= 0) { q.t = D.nhip; q.danh = .45; trungDon(S, q, h, R); }
  }
}
function buocCon(S, b, dt, R) {
  const BOSS = BO[b.k], m = b.m, G = BOSS.giam, ds = dangDanh(S).filter(h => !h.chet), gian = m.hp < m.mhp * BOSS.gian.duoi; m.t -= nhipDanh(m, dt); for (const k of ['trung', 'danh', 'nguyen']) m[k] = Math.max(0, m[k] - dt);
  if (gian && !m.gian) S.r.tin.push(`${BOSS.ten} nổi giận!`); m.gian = gian; m.atk = m.goc * (gian ? 1 + BOSS.gian.them : 1);
  if (m.bao > 0) {   // đang giơ búa, vòng đỏ đã hiện
    if ((m.bao -= dt) > 0) return; m.bao = 0; m.danh = .6; m.no = .45; m.t = BOSS.nhip;
    for (const h of ds) if (Math.hypot(h.r.x - m.x, (h.r.y - m.y) * 2) <= G.tam) trungDon(S, { ...m, ai: m, atk: m.atk * G.he }, h, R); return;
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
function ket(S, thang, R, loi, coLoi) {
  const { k } = S.r.boss, chu = k === 'hu' ? thang ? loi ? 'huLoi' : coLoi ? null : 'huTrong' : 'huThua' : thang ? 'bossThang' : 'bossThua';
  for (const h of S.thoSan) if (h.r && (h.r.st === 'boss' || h.r.st === 'di' && h.r.dich === 'boss')) { Object.assign(h.r, { st: 'ranh', d: [], t: 2.5, cho: false }); if (chu) noi(h, chu, R); }
  S.r.boss = null; if (k === 'hu') { S.huCho = HU.nghi; if (thang) S.huHa++; } else S.bossCho = BOSS.nghi;
}
export function thangBoss(S, m, ke, R = Math.random) {
  if (S.r.boss?.m !== m) return; const BOSS = BO[S.r.boss.k], T = BOSS.thuong, g = heVang(S), tong = Object.values(m.st).reduce((a, b) => a + b, 0), them = (k, n) => { S.kho[k] = (S.kho[k] || 0) + n; }; ke.ha++; demNV(S, 'boss'); ghiSK(S, SK[S.r.boss.k], BOSS.ten);
  for (const h of S.thoSan) { const q = (m.st[h.id] || 0) / tong; if (!q) continue; nhanVang(S, h, T.vang * g * q * heVangRieng(h)); nhanEXP(S, h, T.xp * g * q * heSoEXP(h.cap, BOSS.khu)); }
  const sang = R() < T.sang, coLoi = !T.loi || S.loi === S.tg, loi = !coLoi && R() < T.loi; if (loi) S.loi = S.tg;   // mỗi thế giới chỉ có 1 Lõi
  them('tinh.0', T.tinh); const cuong = T.cuong + themVien('cuong.0', R); them('cuong.0', cuong); if (sang) them('sang.0', 1); S.da += T.da; const roi = ROI_BOSS[S.r.boss.k].filter(x => x[2] >= 1 || R() < x[2]); if (S.r.boss.k === 'hu' && S.tg >= N3.tu) roi.push(['thuctinh.' + Math.floor(R() * DS_NHANH3.length), N3.daHu]); for (const [id, n] of roi) them(id, n); const mu = S.r.boss.k === 'hu' && R() < MU_HU.tiLe ? taoMon(S, S.tg >= MU_HU.tu6 ? { k: 'thu', o: 'helm', l: 'tuy', b: 6 } : { k: MU_HU.k, o: 'helm', l: R() < .5 ? 'cong' : 'thu', b: MU_HU.b }, R) : null; ket(S, true, R, loi, coLoi);
  S.r.tin.push(`Hạ được ${BOSS.ten}! Nhận ${T.tinh} Tinh chất, ${cuong} đá cường hóa, ${T.da} đá quý` + roi.map(([id, n]) => `, ${n} ${tenVP(id)}`).join('') + (sang ? ', 1 Đá Ánh Sáng' : '') + (mu ? ', ' + tenMon(mu) : '') + (loi ? `, Lõi thế giới ${S.tg}!` : ''));
}
export function buocBoss(S, dt, R = Math.random) {
  S.bossCho = Math.max(0, S.bossCho - dt); S.huCho = Math.max(0, S.huCho - dt); const b = S.r?.boss; if (!b) return; const BOSS = BO[b.k];
  b.t -= dt; if (b.st === 'cho') { if (b.t <= 0) { raBoss(S, b); S.r.tin.push(`${BOSS.ten} đã xuất hiện!`); } return; }
  if (b.t <= 0) { S.r.tin.push(`Hết giờ, ${BOSS.ten} đã bỏ đi`); return ket(S, false, R); }
  buocDe(S, b, dt, R); buocCon(S, b, dt, R);
}
