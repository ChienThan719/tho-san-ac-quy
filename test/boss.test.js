// Boss Núi Lửa: số liệu, cách gọi, đánh, thưởng, hết giờ.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { BOSS, HU } from '../game/data/boss.js';
import * as G from '../game/logic/thegioi.js';
import { HE_TG, TG_MAX } from '../game/data/thegioi.js';
import * as B from '../game/logic/boss.js';
import * as T from '../game/logic/thosan.js';
import * as N from '../game/logic/san.js';
import { banMoi, docLuu, chuoiLuu } from '../game/logic/luu.js';
import { nhanVangMat } from '../game/logic/vangmat.js';
import { dongCua } from '../game/logic/trangbi.js';
const rnd = s => () => (s = s * 16807 % 2147483647) / 2147483647, NC = ['hp', 'sat', 'mood', 'sta'];
function doi(n, cap, R) { const S = banMoi(); S.da = 1e4; for (let i = 0; i < n; i++) T.trieuHoi(S, 1, R); S.den = 1e9; for (const h of S.thoSan) { h.cap = cap; h.tc = 0; const c = T.chiSo(h); for (const k of NC) h[k] = c[k]; } return S; }
const chay = (S, giay, R, dung = () => false) => { let t = 0; for (; t < giay && !dung(); t += .1) T.buocTran(S, .1, R); return t; };

test('boss: số liệu khớp solieu-moi.js; cần đủ người đủ cấp mới gọi được', () => {
  const M = new Function(readFileSync(new URL('../solieu-moi.js', import.meta.url), 'utf8') + ';return BOSS_NUI')(), { khu, bai, giam: { tam, ...giam }, ...con } = BOSS;
  assert.deepEqual({ ...con, giam }, M); const R = rnd(4), S = doi(3, 66, R); assert.match(B.chanGoi(S), /Cần 2 thợ săn từ cấp 67, đang có 0/); assert.equal(B.goiBoss(S, R), false);
  S.thoSan[0].cap = 67; assert.match(B.chanGoi(S), /đang có 1/); S.thoSan[1].cap = 90; S.bossCho = 5; assert.equal(B.goiBoss(S, R), false); S.bossCho = 0; assert.equal(B.goiBoss(S, R), true); assert.equal(B.goiBoss(S, R), false);
});

test('boss: người đủ cấp bỏ săn, hồi đầy rồi kéo tới; người thấp cấp vẫn săn; khu Núi Lửa ngừng ra quái', () => {
  const R = rnd(8), S = doi(3, 70, R); S.thoSan[2].cap = 5; S.vang = 1e6; chay(S, 60, R); S.thoSan[0].sat *= .5; { const h = S.thoSan[1], c = T.chiSo(h); for (const k of NC) h[k] = c[k]; } const quai = () => S.r.nui.quai.length; B.goiBoss(S, R); const n = quai();
  assert.equal(S.thoSan[0].r.dich, 'food'); chay(S, 59, R); assert.equal(S.r.boss.m, null); assert.ok(quai() <= n); assert.ok(B.dangDanh(S).length >= 1); assert.equal(T.trangThai(B.dangDanh(S)[0]), 'Đang chờ boss xuất hiện');
  chay(S, 30, R, () => B.dangDanh(S).length === 2 && S.r.boss.m && S.r.boss.m.hp < BOSS.hp); assert.ok(S.r.boss.m.hp < BOSS.hp); assert.ok(S.thoSan[2].r.st !== 'boss'); assert.ok(S.r.tin.some(t => /đã xuất hiện/.test(t)));
});

test('gọi boss: ai đủ sức cũng bỏ việc đi chuẩn bị; đang thức tỉnh thì tạm dừng rồi làm tiếp, không trả tiền lại', async () => {
  const Lh = await import('../game/logic/lenh.js'), G = await import('../game/logic/nguc.js'), R = rnd(8), S = doi(6, 100, R), [a, b, c, d, e, f] = S.thoSan; S.vang = 1e6; S.ct.hall = 5; for (const h of S.thoSan) if (h.o === 'cho') T.vaoTran(S, h, R); for (const h of S.thoSan) h.vang = 0; a.vang = 5000; chay(S, 200, R, () => a.viec);
  assert.equal(a.viec.o, 'tree'); const t0 = a.viec.t, vang = a.vang; b.r.ve = true; Object.assign(c.r, { st: 'ranh', nghi: true, t: 30 }); d.tui = { 'long.0': 5 }; Lh.lamLenh(S, d, 'ban', R); S.kho['chia.0'] = 1; S.ng.doi[0] = [e.id]; assert.ok(G.vaoNguc(S, R)); chay(S, 90, R, () => S.r.ng.luot?.vao); assert.equal(e.r.st, 'bc'); f.chet = true; f.hp = 0;
  const tCon = a.viec.t; assert.ok(tCon < t0); assert.ok(B.goiBoss(S, R)); assert.equal(S.r.ng.luot, null); assert.ok(!f.r.boBoss);
  for (const h of [a, b, c, d, e]) assert.ok(h.r.st === 'di' && (h.r.dich === 'boss' || h.r.cb) && !h.r.ve && !h.r.nghi && !h.diBan, h.id + ' ' + T.trangThai(h)); assert.ok(S.thoSan.every(h => B.thamGia(S, h)));
  chay(S, 30, R); assert.equal(a.viec.t, tCon); assert.doesNotMatch(T.trangThai(a), /thức tỉnh/); S.r.boss.t = .05; chay(S, .3, R); S.r.boss.t = .05; chay(S, .3, R); assert.equal(S.r.boss, null);
  chay(S, 200, R, () => a.r.st === 'trong' && a.r.dich === 'tree'); assert.ok(a.viec && Math.abs(a.viec.t - tCon) < 1); assert.ok(a.vang <= vang + 1000); chay(S, tCon + 2, R, () => a.sao === 1); assert.equal(a.sao, 1);
});

test('ra lệnh là đi ngay: bỏ việc đang làm, lệnh sau thắng lệnh trước, lệnh đi săn thắng cả boss', async () => {
  const Lh = await import('../game/logic/lenh.js'), R = rnd(8), S = doi(1, 70, R), h = S.thoSan[0], lenh = v => { const k = Lh.lamLenh(S, h, v, R); assert.ok(k.ok, v + ': ' + k.linh); assert.doesNotMatch(k.linh, /sau khi xong/); return k; }; S.vang = 1e6; T.buocTran(S, .1, R);
  h.sat = 20; lenh('song/sat'); chay(S, 60, R, () => h.r.st === 'trong'); assert.equal(h.r.dich, 'food'); h.sat = 30; lenh('khu/dam'); assert.deepEqual([h.r.st, h.r.dich, h.goi], ['di', 'dam', undefined]);   // đang ăn dở cũng đi, đói 30% cũng ở lại săn
  chay(S, 120, R, () => h.r.st === 'san'); chay(S, 5, R); assert.equal(h.r.st, 'san'); h.sat = T.chiSo(h).sat * .05; chay(S, .3, R); assert.equal(h.r.dich, 'food'); h.sat = 100;
  lenh('khu/rung'); assert.equal(h.r.dich, 'rung'); lenh('khu/nui'); assert.equal(h.r.dich, 'nui'); h.tui = { 'long.0': 5 }; lenh('ban'); assert.equal(h.r.dich, 'market'); assert.ok(!h.r.ep); assert.ok(T.vePhong(S, h, R)); lenh('khu/rung'); assert.ok(!h.veCho); assert.equal(h.r.dich, 'rung');
  { const Tb = await import('../game/logic/trangbi.js'), mon = Tb.taoMon(S, { k: 'rung', o: 'arm', l: 'cong', b: 0 }, R); h.vang = 1e6; assert.ok(Tb.datMua(S, h, mon)); chay(S, .1, R); assert.equal(h.r.dich, 'eq'); lenh('khu/rung'); assert.equal(h.tb.arm, mon); assert.equal(h.mua, undefined); }
  const c = T.chiSo(h); for (const k of NC) h[k] = c[k]; S.thoSan.push({ ...doi(1, 70, R).thoSan[0], id: 99 }); assert.ok(!Lh.nutCua(S, h, 'di').some(x => x.v === 'boss')); assert.ok(B.goiBoss(S, R)); assert.equal(h.r.dich, 'boss');
  lenh('khu/rung'); assert.equal(h.r.dich, 'rung'); chay(S, 20, R); assert.ok(!B.thamGia(S, h)); assert.ok(Lh.nutCua(S, h, 'di').some(x => x.v === 'boss')); lenh('boss'); assert.ok(h.r.dich === 'boss' || h.r.cb); lenh('khu/nui'); assert.ok(B.thamGia(S, h));
  h.chet = true; h.hp = 0; T.veLinhHon(S, h, R, 'thử'); assert.match(lenh('khu/dam').linh, /sống lại/); assert.equal(h.r.dich, 'altar'); assert.match(Lh.lamLenh(S, h, 've', R).linh, /ở trong thị trấn/);
});

test('boss: hạ được thì chia vàng, EXP theo sát thương, Tinh chất vào Kho, 30 phút sau mới gọi lại', () => {
  const R = rnd(8), S = doi(2, 67, R), [a, b] = S.thoSan; B.goiBoss(S, R); chay(S, 61, R); const m = S.r.boss.m; m.st = { [a.id]: 750, [b.id]: 250 }; m.hp = 1; a.vang = b.vang = a.no = b.no = a.xp = b.xp = 0; a.tc = b.tc = 0; const da = S.da, c = T.chiSo(a); a.r.st = 'boss';
  N.danhThuong(S, a, m, { ...c, crit: 0, atk: .001 }, () => .99); assert.ok(S.r.boss); m.hp = 0; B.thangBoss(S, m, a, () => .1);
  assert.deepEqual([S.r.boss, S.bossCho, S.da - da, S.kho['tinh.0'], S.kho['cuong.0'], S.kho['sang.0']], [null, 1800, 20, 1, 10, 1]); assert.ok(Math.abs(a.vang - 6750) <= 1 && Math.abs(b.vang - 2250) <= 1, a.vang + ' ' + b.vang); assert.ok(a.cap > 67 || a.xp > 40000); assert.match(B.chanGoi(S), /chưa quay lại/);
  assert.equal(docLuu(chuoiLuu(S)).bossCho, 1800); nhanVangMat(S, 1000); assert.equal(S.bossCho, 800); chay(S, 801, R); assert.equal(B.chanGoi(S), null);
});

test('boss: giậm đất trúng người đứng gần, nổi giận dưới 30% máu, hết giờ thì bỏ đi', () => {
  const R = rnd(8), S = doi(2, 100, R), [a, b] = S.thoSan, co = () => .99; B.goiBoss(S, R); chay(S, 61, R); const bo = S.r.boss, m = bo.m; m.hp = m.mhp;
  for (const [h, x] of [[a, 100], [b, 170]]) { h.r.st = 'boss'; h.r.x = m.x + x; h.r.y = m.y; h.hp = 1e6; } bo.giam = 0; m.t = 9; B.buocBoss(S, .1, co); assert.equal(m.bao, 2); B.buocBoss(S, 1.9, co); assert.equal(a.hp, 1e6); B.buocBoss(S, .2, co);
  assert.ok(Math.abs(1e6 - a.hp - N.satThuong(1080, T.chiSo(a).def)) < 1); assert.equal(b.hp, 1e6); m.hp = m.mhp * .29; B.buocBoss(S, .1, co); assert.equal(m.atk, 2250);
  bo.t = .05; B.buocBoss(S, .1, co); assert.deepEqual([S.r.boss, S.bossCho, S.kho['tinh.0']], [null, 1800, undefined]); assert.ok(a.r.noi); chay(S, 150, R, () => a.r.st === 'san'); assert.equal(a.r.c, 'nui'); assert.equal(a.r.st, 'san');
  B.goiBoss(S, R); S.bossCho = 0; B.goiBoss(S, R); assert.equal(docLuu(chuoiLuu(S)).bossCho, 0);
});

// Đội 10 người đồ Đầm Lầy bậc 5 +20 Tuyệt phẩm, dòng tối đa: đội dùng để tính số boss Hư Không.
function doiHu(R, n = 10) {
  const S = doi(0, 1, R); S.da = 1e5; S.ct.hall = 4; S.tg = 5; S.vang = 1e9; for (const k of ['food', 'tavern', 'inn', 'temple', 'altar']) S.ct[k] = 5; for (let i = 0; i < n; i++) T.trieuHoi(S, 1, R);
  S.thoSan.forEach((h, i) => { Object.assign(h, { nghe: ['war', 'arc', 'mag', 'kni', 'ass'][i % 5], sao: 5, cap: 100, vang: 1e8, tb: {} }); ['wpn', 'arm', 'pant', 'glv', 'nek', 'ring'].forEach((o, j) => { const it = { id: h.id * 10 + j, k: 'dam', o, l: 'cong', ...(o === 'wpn' ? { n: h.nghe } : {}), b: 5, q: 4, en: 20 }; it.p = dongCua(it).map(d => d[2]); h.tb[o] = it; }); const c = T.chiSo(h); for (const k of NC) h[k] = c[k]; });
  return S;
}

test('boss Hư Không: số liệu, thay boss Núi Lửa từ thế giới 5, đòn mất nửa HP, đệ ra theo mốc 20%', () => {
  const { BOSS_HU: M, TG_SAU } = new Function(readFileSync(new URL('../solieu-moi.js', import.meta.url), 'utf8') + ';return {BOSS_HU,TG_SAU}')(), { tuTheGioi, loi, ...con } = M; for (const k in con) assert.deepEqual(HU[k], con[k], k); assert.equal(HU.thuong.loi, loi); assert.deepEqual([5, 6, 10, 12].map(tg => { const s = B.sucBoss({ tg }, 'hu'); return [Math.round(s.hp / 1e6), Math.round(s.atk / 1e6)]; }), [[150, 592], [7000, 13000], [650000, 258000], [1300000, 361200]]); assert.equal(TG_MAX, TG_SAU.toiDa); assert.equal(HE_TG[6], 47.5);
  const S = { tg: tuTheGioi - 1, huHa: 0 }; assert.deepEqual(B.goiDuoc(S), ['nui']); S.tg++; assert.deepEqual(B.goiDuoc(S), ['hu', 'nui']); S.huHa = 1; assert.deepEqual(B.goiDuoc(S), ['hu']);
  const R = rnd(8), V = doiHu(R); assert.equal(B.goiBoss(V, R, 'xxx'), false); assert.ok(B.goiBoss(V, R)); assert.equal(V.r.boss.k, 'hu'); chay(V, 90, R, () => V.r.boss.m && B.dangDanh(V).length === 10); const m = V.r.boss.m;
  for (const h of V.thoSan) { const c = T.chiSo(h), q = N.satThuong(m.atk, c.def) / c.hp; assert.ok(q > (h.nghe === 'kni' ? .43 : .47) && q < .53, h.nghe + ' ' + q); }   // Hiệp sĩ có thêm 10% HP từ Kiên Thủ
  assert.equal(V.r.boss.de.length, 0); m.hp = m.mhp * .79; B.buocBoss(V, .1, () => .99); assert.equal(V.r.boss.de.length, 8); m.hp = m.mhp * .39; B.buocBoss(V, .1, () => .99); assert.equal(V.r.boss.de.length, 24);
  const d = V.r.boss.de[0], ha = V.haQuai; d.hp = 1; N.danhThuong(V, V.thoSan[0], d, T.chiSo(V.thoSan[0]), R); assert.equal(V.haQuai, ha); assert.ok(V.r.boss); B.buocBoss(V, .1, R); assert.equal(V.r.boss.de.length, 23);
});

// Mốc 8 phút chốt khi chưa có kỹ năng, nên trận này khóa chiêu (nghiC); sức boss sẽ đo lại sau nghề 2, 3, 4
test('boss Hư Không: 10 người đồ Đầm Lầy +20, không dùng chiêu, hạ trong khoảng 8 phút; Lõi mở thế giới 6', () => {
  const ph = [1, 2, 3, 4].map(s => { const R = rnd(s * 7 + 1), S = doiHu(R); S.bep.temple.co[5] = 100; B.goiBoss(S, R); let t = 0; while (S.r.boss && t < 700) { for (const h of S.thoSan) if (h.r) h.r.nghiC = 9; T.buocTran(S, .2, R); t += .2; } assert.equal(S.huHa, 1, 'đội ' + s); return (t - 60) / 60; }), tb = ph.reduce((a, b) => a + b) / 4; assert.ok(tb > 6.8 && tb < 9.2, ph.join(' '));
  const R = rnd(8), S = doiHu(R, 3); S.kho = {}; const thang = x => { S.huCho = 0; B.goiBoss(S, R); chay(S, 61, R); const m = S.r.boss.m; m.st = { [S.thoSan[0].id]: 1 }; B.thangBoss(S, m, S.thoSan[0], () => x); };
  thang(.5); assert.deepEqual([S.kho['tinh.0'], S.loi, S.huCho, S.huHa, S.bossCho, S.kho['hyvong.0']], [1, 0, 300, 1, 0, 3]); assert.equal(G.moTG(S, R), false); thang(.05); assert.equal(S.loi, 5); assert.ok(S.r.tin.some(t => /Lõi thế giới 5!/.test(t)));
  S.r.tin = []; thang(.05); assert.equal(S.loi, 5); assert.ok(!S.r.tin.some(t => /Lõi/.test(t)), 'mỗi thế giới chỉ 1 Lõi');
  const L = docLuu(chuoiLuu(S)); assert.deepEqual([L.loi, L.huHa, L.huCho], [5, 3, 300]); assert.deepEqual([G.xetTG(S).loi, G.xetTG(S).co, G.xetTG(S).duoc], [true, 1, true]);
  const cu = { ...JSON.parse(chuoiLuu(S)), v: 10, kho: { 'loitg.0': 2 } }; cu.thoSan = []; delete cu.loi; assert.deepEqual([docLuu(JSON.stringify(cu)).loi, docLuu(JSON.stringify(cu)).kho], [5, {}]); assert.equal(docLuu(JSON.stringify({ ...cu, v: 11, loi: 4 })).loi, 0, 'Lõi cũ không dùng cho thế giới khác');
  assert.ok(G.moTG(S, R)); assert.deepEqual([S.tg, S.loi, G.xetTG(S).duoc], [6, 0, false]); S.loi = 5; assert.equal(G.moTG(S, R), false); S.loi = 0; assert.ok(G.sanDuoc(S, S.thoSan[0])); const x = { r: S.thoSan[0].r, tui: {}, ten: 'x' }; for (let i = 0; i < 60; i++) N.roiDo(S, { loai: 4, hang: 'thuong' }, x, R); assert.ok(x.tui['sung.5'] > 0 && !x.tui['sung.6']); assert.equal(docLuu(chuoiLuu(S)).tg, 6);
});

test('bí cảnh: tuần và trạng thái, đội 4 người, giữ máu, rương theo mốc, hạ gục, nghỉ 30 phút, bản lưu', async () => {
  const C = await import('../game/logic/bicanh.js'), D = await import('../game/data/bicanh.js'), M = new Function(readFileSync(new URL('../solieu-moi.js', import.meta.url), 'utf8') + ';return BI_CANH')();
  for (const k in M) if (k !== 'trangThai') assert.deepEqual(D.BI_CANH[k], M[k], k); assert.deepEqual(D.TRANG_THAI.map(({ ta, mauSac, ...x }) => x), M.trangThai);
  assert.deepEqual([C.tuanCua(Date.UTC(2026, 11, 20, 23), 0), C.tuanCua(Date.UTC(2026, 11, 21), 0), C.tuanCua(Date.UTC(2026, 11, 27, 23), 0)], [2972, 2973, 2973]); assert.deepEqual([0, 1, 2, 3, 4].map(i => C.trangThaiTuan(D.TUAN_DAU + i).ten), ['Trăng Máu', 'Trăng Đá', 'Trăng Độc', 'Nguyệt Thực', 'Trăng Máu']);
  const tuan = C.tuanCua(Date.now()), R = rnd(31), S = doi(6, 100, R); S.ct.hall = 5; for (const h of S.thoSan) { h.o = 'tran'; h.sao = 5; h.vang = 1e6; const c = T.chiSo(h); for (const k of NC) h[k] = c[k]; }
  assert.deepEqual([6, 9, 10, 12].map(tg => Math.round(C.congBoss({ tg }, 'bi') / 1e9)), [13, 240, 258, 361]); assert.equal(Math.round(C.congBoss({ tg: 10 }, 'dt') / 1e9), 258);
  S.tg = 5; chay(S, 3, R); assert.equal(S.bc, null); S.tg = 6; const goc = D.BI_CANH.atk; D.BI_CANH.atk = [0];
  try {
    chay(S, 200, R, () => S.r.bi.luot?.m); const L = S.r.bi.luot; assert.deepEqual([L.ids.length, C.dangTrongBC(S).length, S.bc.mhp], [4, 4, 120e9 * (C.trangThaiTuan(tuan).mau || 1)]); assert.deepEqual([7, 8, 9, 10, 12].map(tg => Math.round(C.mauTuan({ tg }) / 1e9)), [600, 3000, 15000, 75000, 150000]);
    const ngoai = S.thoSan.filter(h => !L.ids.includes(h.id)); assert.ok(ngoai.every(h => h.r.st !== 'bc')); assert.equal(T.trangThai(S.thoSan.find(h => h.id === L.ids[0])), 'Đang chờ đồng đội trong bí cảnh');
    // mốc rương: mất 25% máu được 2 rương
    chay(S, 5, R); L.m.hp = S.bc.mhp * .745; const da = S.da, nl = C.trangThaiTuan(tuan).nl + '.0'; chay(S, .3, R); assert.equal(S.bc.ruong, 2); assert.ok(S.kho[nl] >= 6 && S.kho[nl] <= 10); assert.ok(S.da - da >= 10 && S.da - da <= 20); assert.deepEqual([S.kho['tthe.0'], S.kho['nangcap.0']], [2, 2]);
    // hết 3 phút: máu giữ nguyên, 4 người nghỉ 30 phút, ra lại thị trấn; còn 2 người thì chưa đủ đội
    chay(S, 185, R, () => !S.r.bi.luot); assert.ok(S.bc.hp < S.bc.mhp * .746 && S.bc.hp > 0); assert.equal(Object.keys(S.bc.nghi).length, 4); assert.ok(S.thoSan.every(h => h.r.c !== 'bi')); chay(S, 20, R); assert.equal(S.r.bi.luot, null); assert.ok(C.hangTuan(S)[0][1] > 0);
    const m2 = docLuu(chuoiLuu(S)); assert.deepEqual([m2.bc.hp, m2.bc.ruong, m2.bc.nghi], [S.bc.hp, 2, S.bc.nghi]); nhanVangMat(S, 1800); assert.deepEqual(S.bc.nghi, {});
    // hạ gục: đủ 10 mốc và 5 rương thêm, tuần này không vào nữa
    chay(S, 200, R, () => S.r.bi.luot?.m); S.r.bi.luot.m.hp = 1; const kho = S.kho[nl], d2 = S.da; chay(S, 20, R, () => S.bc.hp <= 0); chay(S, .5, R); assert.deepEqual([S.bc.ruong, S.r.bi.luot], [10, null]); const them = S.kho[nl] - kho; assert.ok(them >= 39 && them <= 65, them); assert.ok(S.da - d2 >= 165); assert.equal(S.kho['ngoctk.0'], 3, 'Ngọc Truyền Kỳ'); S.bc.nghi = {}; chay(S, 5, R); assert.equal(S.r.bi.luot, null);
    // tuần mới: đổi trạng thái, máu đầy
    C.buocBC(S, .1, R, tuan + 1); assert.deepEqual([S.bc.tuan, S.bc.ruong, S.bc.hp === S.bc.mhp], [tuan + 1, 0, true]);
    // boss mạnh thì cả đội gục, linh hồn về Thánh đàn, lượt kết thúc
    S.bc = null; D.BI_CANH.atk = [1e14]; chay(S, 220, R, () => S.r.bi.luot?.m); chay(S, 170, R, () => !S.r.bi.luot); assert.equal(S.r.bi.luot, null); assert.ok(S.thoSan.filter(h => h.chet).length >= 1); assert.ok(S.thoSan.filter(h => h.chet).every(h => h.r.c === 'tran'));
  } finally { D.BI_CANH.atk = goc; }
  assert.equal(docLuu(JSON.stringify({ ...JSON.parse(chuoiLuu(S)), bc: { tuan: 'x' } })).bc, null);
});

test('bí cảnh Diệt Thế: từ thế giới 10, đội 10 người, bản đồ riêng, máu giữ qua tuần, Nhựa, 24 giờ mọc lại, bản lưu', async () => {
  const C = await import('../game/logic/bicanh.js'), { DIET_THE } = await import('../game/data/bicanh.js'), { heHP } = await import('../game/data/thegioi.js'), M = new Function(readFileSync(new URL('../solieu-moi.js', import.meta.url), 'utf8') + ';return DIET_THE')();
  for (const k in M) assert.deepEqual(DIET_THE[k], M[k], k);
  const R = rnd(31), S = doi(12, 100, R), dau = () => { for (const h of S.thoSan) { const c = T.chiSo(h); for (const k of NC) h[k] = c[k]; } }; S.ct.hall = 10; for (const h of S.thoSan) { h.o = 'tran'; h.sao = 5; h.vang = 1e6; } dau();
  S.tg = 9; chay(S, 2, R); assert.equal(S.dt, null); S.r.bi.luot = null; for (const h of S.thoSan) h.r.bc = false; S.tg = 10; const goc = DIET_THE.atk; DIET_THE.atk = 0;
  try {
    chay(S, 200, R, () => S.r.dt.luot?.m); const L = S.r.dt.luot; assert.deepEqual([L.ids.length, S.dt.mhp, S.r.bi.luot], [10, Math.round(2.5e12 * heHP(S)), null]); chay(S, .3, R); assert.ok(C.dangTrongBC(S, 'dt').every(h => h.r.c === 'dt' && T.trangThai(h) === 'Đang đánh Cổ Thụ Diệt Thế'));
    chay(S, 6, R, () => L.vong); assert.equal(L.vong.ds.length, 3); C.buocBC(S, .1, R, C.tuanCua(Date.now()) + 1); const con = S.dt.hp; assert.ok(con < S.dt.mhp && S.r.dt.luot);   // sang tuần mới máu vẫn giữ
    L.m.hp = S.dt.mhp * .5; const da = S.da; chay(S, .3, R); assert.equal(S.dt.ruong, 5); assert.ok(S.da - da >= 25 && S.da - da <= 50); assert.ok((S.kho['nhua.0'] || 0) <= 5);
    // hạ gục: chắc chắn thêm 2 Nhựa, chờ 24 giờ, vắng mặt vẫn tính giờ
    const nhua = S.kho['nhua.0'] || 0; L.m.hp = 1; chay(S, 20, R, () => S.dt.hp <= 0); chay(S, .5, R); assert.deepEqual([S.dt.ruong, S.dt.ha, S.r.dt.luot, Object.keys(S.dt.nghi).length], [10, 1, null, 10]); const them = S.kho['nhua.0'] - nhua; assert.ok(them >= 2 && them <= 7, them); assert.ok(S.dt.cho > 86390); assert.ok(S.thoSan.every(h => h.r.c !== 'dt'));
    const m = docLuu(chuoiLuu(S)); assert.deepEqual([m.dt.hp, m.dt.cho, m.dt.ha, m.dt.nghi], [0, S.dt.cho, 1, S.dt.nghi]); chay(S, 5, R); assert.equal(S.dt.hp, 0); nhanVangMat(S, 86400); chay(S, .2, R); assert.deepEqual([S.dt.hp, S.dt.ruong, S.dt.ha], [S.dt.mhp, 0, 1]);
    // boss thế giới còn đủ người thì boss tuần nhường; tắt đi thì boss tuần được lập đội
    S.dt.nghi = {}; S.bc.nghi = {}; dau(); assert.equal(C.lapDoi(S, R, 'bi'), false); S.dt.tat = true; S.r.dt.luot = null; for (const h of S.thoSan) h.r.bc = false; chay(S, 30, R, () => S.r.bi.luot); assert.ok(S.r.bi.luot); assert.equal(S.r.dt.luot, null);
  } finally { DIET_THE.atk = goc; }
  assert.equal(docLuu(JSON.stringify({ ...JSON.parse(chuoiLuu(S)), dt: { mhp: 'x' } })).dt, null);
  // bản lưu cũ: máu mới, giữ phần trăm máu và số rương; tuần Nguyệt Thực (TUAN_DAU + 3) gấp rưỡi
  const cu = docLuu(JSON.stringify({ ...JSON.parse(chuoiLuu(S)), v: 20, bc: { tuan: 2976, mhp: Math.round(7.5e8 * HE_TG[7]), hp: Math.round(7.5e8 * HE_TG[7]) / 4, ruong: 7 }, dt: { mhp: 381.5e9, hp: 0, cho: 500, ruong: 10, ha: 1 } }));
  assert.deepEqual([cu.bc.mhp, Math.round(cu.bc.hp), cu.bc.ruong, cu.dt.mhp, cu.dt.hp, cu.dt.cho], [900e9, 225e9, 7, 381.5e12, 0, 500]);
});
