// Thời tiết ở ba khu săn và Sổ tay quái vật.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { TROI } from '../game/data/troi.js';
import { SO_TAY, CHUYEN, SK_BOSS } from '../game/data/sotay.js';
import { LOI, NGHE } from '../game/data/thosan.js';
import { QUAI } from '../game/data/quai.js';
import * as Tr from '../game/logic/troi.js';
import * as K from '../game/logic/sotay.js';
import * as T from '../game/logic/thosan.js';
import * as Sa from '../game/logic/san.js';
import { nhanVangMat } from '../game/logic/vangmat.js';
import { NGAY, TOI } from '../game/logic/thoigian.js';
import { banMoi, docLuu, chuoiLuu, CHUYEN_DOI } from '../game/logic/luu.js';
const rnd = s => () => (s = s * 16807 % 2147483647) / 2147483647, NC = ['hp', 'sat', 'mood', 'sta'], NG = ['war', 'arc', 'mag', 'kni', 'ass'];
const day = S => S.thoSan.forEach(h => { const c = T.chiSo(h); for (const k of NC) h[k] = c[k]; });
// đội đang đứng săn ở Rừng Sương
function doi(n, R, cap = 30) { const S = banMoi(); S.da = 1e5; S.ct.hall = 7; S.tuHoc = false; S.vt.cho = 1e12; while (S.thoSan.length < n) T.trieuHoi(S, 1, R); S.den = 1e12; S.gio = 100; S.thoSan.forEach((h, i) => Object.assign(h, { o: 'tran', cap, nghe: NG[i % 5], vang: 0, tc: 0, khu: 'rung' })); day(S); T.buocTran(S, .1, R); S.thoSan.forEach(h => Object.assign(h.r, Sa.choSan(R, 'rung'), { c: 'rung', st: 'san', d: [], t: 1, noi: null, nghiC: 1e9 })); return S; }
const troi = (S, k) => { S.troi = { k, tu: S.gio }; T.datCong(S); };

test('thời tiết, sổ tay: số liệu khớp solieu-moi.js, lời thoại và chuyện đủ chữ', () => {
  const [A, B] = new Function(readFileSync(new URL('../solieu-moi.js', import.meta.url), 'utf8') + ';return [THOI_TIET,SO_TAY]')(), bo = o => Object.fromEntries(Object.entries(o).map(([k, { ten, ...v }]) => [k, v]));
  assert.deepEqual([bo(TROI), SO_TAY], [A, B]); for (const [k, ds] of Object.entries(LOI)) for (const c of ds) assert.ok(typeof c === 'string' && c.length > 2 && !/undefined/.test(c), k);
  assert.deepEqual([CHUYEN.length, QUAI.length + SK_BOSS.length], [14, 14]); for (const c of CHUYEN) { assert.equal(c.length, 3); for (const x of c) assert.ok(x.length > 40 && x.length < 260); }
  assert.equal(9 * 35 + 5 * 70, 665); assert.equal([...Array(14).keys()].flatMap(K.mocSK).reduce((a, m) => a + m[1], 0), 665);
});

test('thời tiết: mỗi ngày quay một lần, chỉ ban ngày, báo khi bắt đầu, có lưu', () => {
  const R = rnd(3), S = banMoi(), dem = { '': 0, mua: 0, suong: 0, giong: 0 }; for (let i = 0; i < 4000; i++) { const t = Tr.quayTroi(S, R); dem[t.k]++; if (t.k) assert.ok(t.tu >= 30 && t.tu + TROI[t.k].tg <= TOI - 29); }
  for (const [k, p] of [['', .4], ['mua', .3], ['suong', .2], ['giong', .1]]) assert.ok(Math.abs(dem[k] / 4000 - p) < .03, k + dem[k]);
  const V = banMoi(); V.troi = { k: 'mua', tu: 100 }; const co = g => { V.gio = g; return Tr.dangTroi(V); }; assert.deepEqual([99, 100, 279, 280, 1000].map(co), ['', 'mua', 'mua', '', '']); V.gio = 130; assert.equal(Tr.conTroi(V), 150);
  assert.deepEqual(docLuu(chuoiLuu(V)).troi, V.troi); V.troi = { k: 'xxx', tu: -1 }; assert.deepEqual(docLuu(chuoiLuu(V)).troi, { k: '', tu: 0 });
  const W = banMoi(); W.gio = NGAY - .05; W.troi = { k: 'giong', tu: 5000 }; T.buocTran(W, .1, () => .1); W.gio = .05; T.buocTran(W, .1, () => .1); assert.equal(W.troi.k, 'mua'); const cu = W.troi; W.gio = 40; T.buocTran(W, .1, () => .1); assert.equal(W.troi, cu, 'một ngày chỉ quay một lần');
  W.gio = cu.tu; W.r.tin.length = 0; T.buocTran(W, .1, () => .9); T.buocTran(W, .1, () => .9); assert.deepEqual(W.r.tin.filter(t => /mưa/.test(t)).length, 1);
});

test('thời tiết: chỉ người đang săn bị ảnh hưởng, cộng chung với % khác, sét không làm ai gục', () => {
  const R = rnd(7), S = doi(10, R), [war, arc] = S.thoSan, so = h => { const c = T.chiSo(h); return [c.aspd, c.aspdGoc]; };
  war.diem[8] = 5; const [a0] = so(war), nen = 2.5 / a0; troi(S, 'mua'); assert.ok(Math.abs(2.5 / so(war)[0] - (nen - .1)) < 1e-9, 'chậm trừ thẳng vào tổng %'); assert.equal(so(war)[1], a0);
  war.r.st = 'ranh'; assert.equal(so(war)[0], a0); war.r.st = 'san'; const hao = () => T.hao(war, T.chiSo(war), 'staD'), h0 = hao(); troi(S, 'giong'); assert.ok(Math.abs(hao() - h0 - .3) < 1e-9);
  // tầm đánh trong sương: đứng cách 90% tầm thì cung thủ phải lại gần
  const tam = T.chiSo(arc).kn[2].tamDanh || 0, m = Sa.sinhQuai(S, R, { loai: 0, hang: 'thuong' }), xa = k => { troi(S, k); Object.assign(arc.r, { x: 1480, y: 792, chay: 0, t: 5 }); m.x = 1480 + (NGHE.arc.tam + tam) * .9; m.y = 792; Sa.danhMotCon(S, arc, m, .1, R); return arc.r.chay > 0; };
  assert.deepEqual([xa(''), xa('mua'), xa('suong')], [false, false, true]);
  // trượt: khoảng 8% đòn thường trong giông, trời quang thì không
  const truot = k => { troi(S, k); let n = 0; for (let i = 0; i < 3000; i++) { m.hp = m.mhp = 1e12; S.r.rung.bay.length = 0; Sa.danhThuong(S, war, m, T.chiSo(war), R); if (S.r.rung.bay.some(b => b.chu === 'Trượt')) n++; } return n / 3000; }; assert.equal(truot(''), 0); const t = truot('giong'); assert.ok(t > .06 && t < .1, 'trượt ' + t);
  const e = k => { troi(S, k); const q = Sa.sinhQuai(S, R, { loai: 0, hang: 'thuong' }); q.st = { [war.id]: 1 }; war.xp = 0; war.cap = 30; Sa.haQuai(S, q, war, () => .99); return war.xp; }, e0 = e(''); assert.ok(Math.abs(e('giong') / e0 - 1.3) < 1e-9);
  const roi = k => { troi(S, k); war.tui = {}; for (let i = 0; i < 6000; i++) Sa.roiDo(S, { loai: 0, hang: 'thuong', khu: 'rung', x: 0, y: 0 }, war, R); return war.tui['long.0']; }; const tl = roi('mua') / roi(''); assert.ok(tl > 1.1 && tl < 1.3, 'nguyên liệu ' + tl);
  const bd = k => { troi(S, k); let n = 0; for (let i = 0; i < 6000; i++) { S.dem.fill(0); S.demTL.fill(0); S.r.rung.quai.length = 0; const q = Sa.sinhQuai(S, R); if (q.hang === 'xanh' || q.hang === 'do') n++; } S.r.rung.quai.length = 0; S.r.tin.length = 0; return n / 6000; }; const b0 = bd(''), b3 = bd('suong'); assert.ok(b0 < .016 && b3 > .023 && b3 < .038, b0 + ' ' + b3);
  for (const h of S.thoSan) h.hp = 2; S.troi = { k: 'giong', tu: 100 }; S.gio = 101; S.r.troi = undefined; let set = 0; for (let i = 0; i < 1700; i++) { S.gio += .1; Tr.buocTroi(S, .1, R); for (const b of S.r.rung.bay) if (b.kieu === 'set' && !b.dem) { b.dem = 1; set++; } } assert.ok(set >= 20 && set <= 22, 'sét ' + set); assert.ok(S.thoSan.every(h => h.hp >= 1)); assert.ok(S.thoSan.some(h => h.hp === 1));
});

test('sổ tay: đếm khi hạ quái, mốc mở chuyện, nhận mới có thưởng, đủ ba nhóm thì 10%', () => {
  const R = rnd(11), S = doi(3, R), h = S.thoSan[0]; S.da = 0; S.sk.ha[1] = 199; const q = Sa.sinhQuai(S, R, { loai: 1, hang: 'thuong' }); q.st = { [h.id]: 1 }; S.r.tin.length = 0; Sa.haQuai(S, q, h, () => .99);
  assert.deepEqual([S.sk.ha[1], K.datSK(S, 1), K.choSK(S, 1), K.coQuaSK(S)], [200, 1, 1, true]); assert.ok(S.r.tin.some(t => /Sổ tay mở thêm chuyện về Trư Nhân/.test(t))); T.datCong(S); const n0 = T.chiSo(h).nhom; assert.deepEqual(K.congSK(S), [0, 0, 0]);
  assert.equal(K.nhanSK(S, 1), 5); assert.equal(K.nhanSK(S, 1), 0); assert.equal(S.da, 5); T.datCong(S); assert.ok(Math.abs(T.chiSo(h).nhom[0] - n0[0] - .01) < 1e-9); assert.equal(T.chiSo(h).nhom[1], n0[1]);
  for (let i = 0; i < 6; i++) S.sk.ha[i] = 1e5; S.sk.ha[6] = 1e5; S.sk.ha[9] = 30; assert.equal(K.nhanSK(S), 7 * 35 - 5 + 70); assert.deepEqual(K.congSK(S), [.09, .06, .06]); S.sk.ha[7] = S.sk.ha[8] = 1e4; K.nhanSK(S); assert.deepEqual(K.congSK(S), [.1, .1, .1]);
  const D = docLuu(chuoiLuu(S)); assert.deepEqual(D.sk, S.sk); S.sk.ha[0] = 250; assert.equal(docLuu(chuoiLuu(S)).sk.nhan[0], 1, 'nhận nhiều hơn đã đạt thì cắt bớt');
  // lúc vắng mặt cũng đếm, chia đều cho loài của khu đang săn
  { const V = doi(2, R); V.nhip = { t: 100, vang: 0, ha: 10, xp: {}, nl: {} }; const n = V.haQuai, k = nhanVangMat(V, 3600); assert.ok(k.ha > 100); assert.equal(V.haQuai - n, k.ha); assert.equal(V.sk.ha[0] + V.sk.ha[1], k.ha); assert.ok(Math.abs(V.sk.ha[0] - V.sk.ha[1]) <= 1); }
  // bản lưu cũ: chia đều cho loài đã gặp, không tự cộng thưởng
  const C = CHUYEN_DOI[30]({ ...banMoi(), haQuai: 1000, dem: [3, 0, 5, 0, 0, 0, 0, 0, 0], demTL: [0, 0, 40, 9, 0, 0, 0, 0, 0], huHa: 2, tt: { so: { boss: 7 } }, ng: { cao: [50, 50, 12] }, dt: { ha: 1 } }); assert.deepEqual(C.sk.ha, [334, 0, 333, 333, 0, 0, 0, 0, 0, 5, 2, 0, 2, 1]); assert.ok(C.sk.nhan.every(x => x === 0)); assert.equal(CHUYEN_DOI[30](banMoi()).sk.ha.reduce((a, b) => a + b), 0);
});
