// Test đi săn: số liệu quái, chia thưởng, tiền nợ, thuế, chết và hồi sinh, một giờ chơi.
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
import * as Q from '../game/data/quai.js';
import { NC } from '../game/data/thosan.js';
import * as T from '../game/logic/thosan.js';
import * as N from '../game/logic/san.js';
import { nhanVangMat } from '../game/logic/vangmat.js';
import { xetNang, nang } from '../game/logic/thitran.js';
import { tra, nhanVang, buocThue, banHang, giaNL } from '../game/logic/kinhte.js';
import { banMoi, docLuu, chuoiLuu } from '../game/logic/luu.js';

const doc = (f, ten) => { const s = '\n' + readFileSync(new URL('../' + f, import.meta.url), 'utf8').replaceAll('\r', ''); return JSON.parse(vm.runInNewContext(ten.map(t => { const i = s.indexOf(`\nconst ${t}=`), j = s.indexOf('\nconst ', i + 1); return s.slice(i, j < 0 ? undefined : j); }).join('') + `\n;JSON.stringify({${ten}})`)); };
const rnd = (s = 7) => () => (s = s * 16807 % 2147483647) / 2147483647;
const doi = (n, R) => { const S = banMoi(); S.da = 1e4; for (let i = 0; i < n; i++) T.trieuHoi(S, 1, R); return S; };

import { CONG_SAN } from '../game/logic/duong.js';
test('số liệu quái ba khu khớp game cũ và số mới', () => {
  const { ZONES, MT, AGR, MCD, VRP } = doc('solieu-cu.js', ['ZONES', 'MT', 'AGR', 'MCD', 'VRP']), { ZNHOM } = doc('solieu-moi.js', ['ZNHOM']);
  Q.DS_KHU.forEach((k, i) => { const r = Q.KHU[k], z = ZONES[i]; assert.deepEqual([r.ten, r.hp, r.atk, r.def, r.xp, r.vang, r.thue], [z.n, z.hp, z.atk, z.def, z.xp, z.g, z.tax]); }); assert.deepEqual(Q.QUAI.slice(0, 6), ZNHOM.flatMap(z => z.quai));
  for (const [t, m] of [[Q.HANG.tinhanh, MT[1]], [Q.HANG.thulinh, MT[2]]]) assert.deepEqual([t.hp, t.atk, t.xp, t.vang, t.thue, t.to], [m.hp, m.atk, m.xp, m.g, m.tx, m.sz]);
  assert.deepEqual([Q.HANG.xanh.hp, Q.HANG.xanh.xp, Q.HANG.do.hp, Q.HANG.do.xp], [5, 1, 15, 5]); assert.deepEqual([Q.TAM_QUAI, Q.NHIP_QUAI, Q.TI_LE_BIEN_DI], [AGR, MCD, VRP]);
});

test('khu săn: chọn theo cấp hoặc theo lệnh, đi thẳng qua mép khi đổi khu, EXP theo khu', () => {
  assert.deepEqual([1, 33, 34, 66, 67, 100].map(Q.khuTheoCap), ['rung', 'rung', 'dam', 'dam', 'nui', 'nui']);
  assert.deepEqual([N.heSoEXP(10, 'rung'), N.heSoEXP(10, 'nui'), N.heSoEXP(40, 'rung'), N.heSoEXP(100, 'nui')], [1.25, 1, .75, 1.25]);
  const R = rnd(3), S = doi(1, R), h = S.thoSan[0]; S.den = 1e9; h.cap = 34; const day = () => { const c = T.chiSo(h); for (const k of NC) h[k] = c[k]; };
  const toi = k => { let i = 0; const qua = []; while (!(h.r.st === 'san' && h.r.c === k) && i++ < 3000) { day(); T.buocTran(S, .1, R); if (qua.at(-1) !== h.r.c) qua.push(h.r.c); } assert.ok(i < 3000, 'không tới được ' + k); return qua; };
  toi('dam'); assert.equal(T.trangThai(h), 'Đang săn ở Đầm Lầy'); h.khu = 'nui'; assert.deepEqual(toi('nui'), ['dam', 'nui']); delete h.khu; h.cap = 1; assert.deepEqual(toi('rung'), ['nui', 'rung']); for (const k of Q.DS_KHU) assert.deepEqual(Q.doiCho(CONG_SAN[k].ngoai, 'tran', k), Q.KHU[k].cong);
  for (const k of Q.DS_KHU) assert.ok(S.r[k].quai.length && S.r[k].quai.every(m => Q.khuCuaQuai(m.loai) === k));
});

test('Thủ lĩnh: hạ 100 con cùng loại thì 30% ra, mỗi khu một con, rơi đồ chắc chắn', () => {
  const R = rnd(6), S = banMoi(); let n = 0; for (let i = 0; i < 3000; i++) { S.demTL[2] = S.demTL[3] = 100; const m = N.sinhQuai(S, R, null, 'dam'); if (m.hang === 'thulinh') { n++; assert.deepEqual([m.mhp, m.atk], [185000, 780]); } S.r.dam.quai.length = 0; } assert.ok(Math.abs(n - 900) < 90, n);
  S.r.dam.quai = [{ hang: 'thulinh' }]; for (let i = 0; i < 100; i++) { S.demTL.fill(100); assert.notEqual(N.sinhQuai(S, R, null, 'dam').hang, 'thulinh'); }
  const D = doi(1, R), h = D.thoSan[0], m = N.sinhQuai(D, R, { loai: 4, hang: 'thulinh' }); m.st = { [h.id]: 1 }; h.tc = 0; h.vang = h.no = 0; h.tui = {}; N.haQuai(D, m, h, R);
  assert.deepEqual([h.vang, D.thue, h.tui['sung.0'], h.tui['than.0'], D.dem[4], D.demTL[4]], [4500, 180, 5, 5, 1, 1]); assert.ok([2, 3].includes(h.tui['matlua.0']) && h.tui['cuong.0'] >= 1 && h.tui['cuong.0'] <= 3);   // thế giới 0 rơi một nửa
});

test('hạ quái: chia theo sát thương, trừ nợ trước, lên cấp, thuế thu mỗi 60 giây', () => {
  const R = rnd(), S = doi(2, R), [a, b] = S.thoSan; a.tc = b.tc = 0; b.no = 5;
  const m = N.sinhQuai(S, R, { loai: 0, hang: 'thuong' }); m.st = { [a.id]: 300, [b.id]: 100 }; const v = S.vang; N.haQuai(S, m, a, () => .9);
  assert.deepEqual([a.vang, b.vang, b.no, S.vang - v, a.ha, S.thue], [123, 103, 0, 5, 1, 6]);   // 30 vàng chia 3:1; b được 8, trả nợ 5
  assert.equal(a.cap, 3); assert.ok(Math.abs(a.xp - (70.3125 - 42)) < 1e-6);
  assert.equal(buocThue(S, 59), 0); assert.equal(buocThue(S, 2), 6); assert.equal(S.vang, v + 11);
  a.cap = 99; a.xp = 0; N.nhanEXP(S, a, 1e6); assert.deepEqual([a.cap, a.xp], [100, 0]);
});

test('thiếu tiền thì ghi nợ thêm 10%', () => {
  const S = banMoi(), h = { vang: 40, no: 0 }; tra(S, h, 90); assert.deepEqual([h.vang, h.no, S.vang], [0, 55, 540]);
  nhanVang(S, h, 60); assert.deepEqual([h.vang, h.no, S.vang], [5, 0, 595]); h.vang = 100; tra(S, h, 90); assert.deepEqual([h.vang, h.no], [10, 0]);
});

test('quái: Tinh anh sau 10 con cùng loại, tỉ lệ Biến dị, ban đêm mạnh hơn', () => {
  const R = rnd(5), S = banMoi(), n = { thuong: 0, tinhanh: 0, xanh: 0, do: 0 };
  for (let i = 0; i < 40000; i++) { n[N.sinhQuai(S, R).hang]++; S.r.rung.quai.length = 0; } assert.equal(n.tinhanh, 0); assert.ok(Math.abs(n.xanh - 200) < 45 && Math.abs(n.do - 200) < 45, JSON.stringify(n));
  let ta = 0; for (let i = 0; i < 2000; i++) { S.dem[0] = S.dem[1] = 10; if (N.sinhQuai(S, R).hang === 'tinhanh') ta++; S.r.rung.quai.length = 0; } assert.ok(Math.abs(ta - 1000) < 80, ta);
  S.gio = 1000; assert.equal(N.sinhQuai(S, R, { loai: 0, hang: 'thuong' }).hp, 1680);
});

test('nguyên liệu: tỉ lệ rơi, bán ở Chợ, thị trấn hết vàng thì giữ lại', () => {
  const { MAT } = doc('solieu-cu.js', ['MAT']); assert.equal(MAT.flat().length, 6); assert.ok(Q.QUAI.slice(0, 6).every((_, i) => Object.values(Q.NGUYEN_LIEU).filter(v => v.quai === i).map(v => !!v.hiem).join() === 'false,false,true'));
  const R = rnd(4), S = doi(1, R), h = S.thoSan[0], m = { loai: 0, hang: 'thuong' }; S.gio = 100;
  for (let i = 0; i < 20000; i++) N.roiDo(S, m, h, R); assert.ok(Math.abs(h.tui['long.0'] - 3000) < 200 && Math.abs(h.tui['mat.0'] - 500) < 90, JSON.stringify(h.tui)); assert.equal(h.tui['da.0'], undefined);
  h.tui = {}; N.roiDo(S, { loai: 1, hang: 'tinhanh' }, h, R); assert.ok(h.tui['da.0'] >= 1 && h.tui['da.0'] <= 3, 'thế giới 0 rơi một nửa');
  h.tui = { 'long.0': 10, 'mat.0': 1 }; S.kho = {}; h.vang = 0; S.vang = 32; assert.equal(banHang(S, h), 30); assert.deepEqual([S.vang, h.vang, h.tui, S.kho], [2, 30, { 'long.0': 4, 'mat.0': 1 }, { 'long.0': 6 }]); assert.equal(giaNL('mat.2'), 80);
});

test('nâng công trình: cần đủ vàng, nguyên liệu cùng bậc, không vượt Tòa thị chính', () => {
  const S = banMoi(); S.vang = 5000; S.kho = { 'long.0': 999, 'long.1': 80, 'da.1': 70, 'mat.1': 50 };
  assert.equal(nang(S, 'food'), false); assert.ok(xetNang(S, 'food').chanTTC); assert.ok(nang(S, 'hall')); assert.deepEqual([S.ct.hall, S.vang, S.kho['long.1'], S.kho['da.1'], S.kho['mat.1']], [1, 3000, undefined, 50, 50]);
  assert.ok(nang(S, 'food')); assert.deepEqual([S.ct.food, S.vang, S.kho['da.1']], [1, 2000, undefined]); assert.equal(nang(S, 'hall'), false); assert.equal(xetNang(S, 'smith'), null);
});

test('vắng mặt: 50% vàng và nguyên liệu, 25% EXP, tối đa 8 giờ', () => {
  const S = doi(1, rnd()), h = S.thoSan[0]; S.nhip = { t: 600, vang: 1000, ha: 20, xp: { [h.id]: 40 }, nl: { 'long.0': 12 } }; const v = S.vang;
  assert.equal(nhanVangMat(S, 30), null); const k = nhanVangMat(S, 600); assert.deepEqual([k.vang, S.vang - v, k.ha, k.nl, h.xp, h.cap], [500, 500, 10, { 'long.0': 6 }, 0, 2]);
  assert.equal(nhanVangMat(S, 1e6).vang, 24000);
});

test('chết: linh hồn về Thánh đàn, trả 90 vàng, 30 giây sau sống lại với 20% HP rồi đi chữa', () => {
  const R = rnd(9), S = doi(1, R), h = S.thoSan[0]; let i = 0; while (h.r.st !== 'san' && i++ < 2000) T.buocTran(S, .1, R); assert.equal(h.r.c, 'rung');
  const v = h.vang; T.veLinhHon(S, h, R, 'Sói Nhân'); assert.match(T.trangThai(h), /Linh hồn/); assert.equal(docLuu(chuoiLuu(S)).thoSan[0].chet, true);
  for (i = 0; h.r.st !== 'trong' && i < 2000; i++) T.buocTran(S, .1, R); assert.equal(h.r.dich, 'altar'); assert.equal(h.vang, v - 90);
  for (i = 0; h.chet && i < 2000; i++) T.buocTran(S, .1, R); assert.ok(Math.abs(i / 10 - 30) < .3, 'chờ ' + i / 10); assert.ok(Math.abs(h.hp / T.chiSo(h).hp - .2) < .001);
  for (i = 0; i < 10; i++) T.buocTran(S, .1, R); assert.equal(h.r.dich, 'temple');
});

test('một giờ chơi: lên cấp, thị trấn có tiền, không ai kẹt, quái không quá đông', () => {
  for (const n of [1, 4]) {
    const R = rnd(11 + n), S = doi(n, R); S.den = 1e9; const lauSan = new Map(); let chet = 0;
    for (let t = 0; t < 3600; t += .2) { const c = S.thoSan.filter(h => h.chet).length; T.buocTran(S, .2, R); chet += Math.max(0, S.thoSan.filter(h => h.chet).length - c); S.gio = (S.gio + .2) % 1200;
      assert.ok(S.r.rung.quai.length <= 21); for (const h of S.thoSan) { if (h.r.st === 'san') { lauSan.set(h.id, t); assert.ok(N.trongBai(h.r, 'rung') || Math.hypot(h.r.x - 1480, h.r.y - 792) < 700); } assert.ok(t - (lauSan.get(h.id) ?? t) < 400, h.ten + ' kẹt'); for (const k of NC) assert.ok(h[k] >= 0); } }
    const ds = S.thoSan; if (process.env.IN) console.log(n, 'người: hạ', S.haQuai, 'cấp', ds.map(h => h.cap).join(), 'vàng', ds.map(h => h.vang).join(), 'nợ', ds.map(h => h.no).join(), 'kho', JSON.stringify(S.kho), 'chết', chet, 'thị trấn +', Math.round(S.vang - 500), 'đá', S.da);
    assert.ok(ds.every(h => h.cap >= 8), ds.map(h => h.cap).join()); assert.ok(S.vang > 500 + 500 * n);
  }
});

test('đi tới nơi rồi mới mua, học: đứng chờ, làm tại chỗ, quá giờ thì thôi, lệnh khác thì bỏ', async () => {
  const He = await import('../game/logic/hen.js'), Lh = await import('../game/logic/lenh.js'), TB = await import('../game/logic/trangbi.js'), R = rnd(5), S = doi(3, R), [h, b] = S.thoSan; S.vt.cho = 1e9; S.tuHoc = false;
  const khoe = () => { for (const x of S.thoSan) { const c = T.chiSo(x); for (const k of NC) x[k] = c[k]; } }, chay = (dk, n = 4000) => { let i = 0; while (!dk() && i++ < n) { khoe(); T.buocTran(S, .1, R); } return i <= n; };
  assert.ok(chay(() => S.thoSan.every(x => x.r?.st === 'san')));
  const it = TB.taoMon(S, { k: 'rung', o: 'wpn', l: 'cong', n: h.nghe, b: 0 }, R); if (!S.tb.includes(it)) S.tb.push(it); h.vang = 1e6; const v0 = h.vang;
  assert.equal(He.muaTaiCho(S, h, it, R), false, 'chưa tới Shop thì chưa mua được'); const k = Lh.lamLenh(S, h, 'mua', R); assert.ok(k.ok && !k.mo); assert.ok(He.dangToi(h, 'mua')); assert.equal(h.vang, v0);
  assert.ok(chay(() => h.r.st === 'hen')); assert.equal(h.vang, v0); assert.deepEqual(He.dsHen(S), [h]); assert.match(T.trangThai(h), /Đang chờ hội trưởng ở Shop/); assert.ok(S.r.tin.some(t => /bấm biểu tượng/.test(t))); assert.equal(Lh.lamLenh(S, h, 'mua', R).mo, 'sam');
  // đang mở thẻ thì giờ chờ đứng lại; mua xong mặc luôn rồi tự đi
  const t0 = h.r.t; h.r.giu = 1; T.buocTran(S, .5, R); assert.equal(h.r.t, t0); assert.match(He.muaTaiCho(S, h, it, R), /đã mặc/); assert.equal(h.tb.wpn, it); assert.equal(h.vang, v0 - TB.giaTB(it)); assert.equal(He.dsHen(S).length, 0); assert.ok(chay(() => h.r.st === 'di', 60)); assert.equal(h.r.hen, null);
  // học: hai người cùng tới, mỗi người một chỗ; học xong vẫn đứng đó một lát
  h.vang = b.vang = 1e6; assert.equal(He.goiToi(S, h, 'hoc', R), ''); assert.equal(He.goiToi(S, b, 'bp', R), ''); assert.ok(chay(() => h.r.st === 'hen' && b.r.st === 'hen')); assert.ok(Math.abs(h.r.x - b.r.x) > 30); assert.ok(!He.taiCho(h, 'mua'));
  const kn = h.kn[1]; assert.ok(He.hocTaiCho(S, h, 1)); assert.ok(chay(() => h.kn[1] === kn + 1, 60)); assert.equal(h.r.st, 'hen'); S.kho['biphap.0'] = 500; assert.equal(He.bpTaiCho(S, b, 'hp', 1), 1); assert.ok(chay(() => b.bp?.hp === 1, 60)); assert.ok(chay(() => !h.r.hen && !b.r.hen, 100));
  // không ai bấm thì 60 giây sau tự đi; lệnh khác thì thôi chờ; tắt game thì bỏ
  He.goiToi(S, h, 'mua', R); assert.ok(chay(() => h.r.st === 'hen')); let n = 0; while (h.r.st === 'hen' && n++ < 2000) { khoe(); T.buocTran(S, .1, R); } assert.ok(Math.abs(n - 600) < 5, 'chờ ' + n);
  He.goiToi(S, h, 'mua', R); assert.ok(chay(() => h.r.st === 'hen')); Lh.lamLenh(S, h, 'khu/rung', R); assert.ok(!h.r.hen); assert.ok(chay(() => h.r.st === 'san')); He.goiToi(S, h, 'hoc', R); assert.equal(T.docThoSan(JSON.parse(JSON.stringify(h))).r?.hen, undefined);
  h.chet = true; h.r.hen = null; assert.match(He.goiToi(S, h, 'mua', R), /hồi sinh/);
});

test('thanh lệnh của Linh: lời thoại, nút gạch chéo, gọi đi, bán, về thị trấn, góp, xóa nợ, cho đi', async () => {
  const D = await import('../game/data/linh.js'), Lh = await import('../game/logic/lenh.js'), { NGUYEN_LIEU } = Q;
  const C = doc('solieu-cu.js', ['LNL', 'RHV', 'RHT', 'RHO', 'RHN']);
  assert.deepEqual([D.LINH.chao, D.LINH.do, D.LINH.di, D.LINH.hoc, D.LINH.song, D.LINH.quan, D.DAP_VUI, D.DAP_MET, D.DAP_NHAN, D.DAP_TIEC], [C.LNL[''], C.LNL.it, C.LNL.mv, C.LNL.le, C.LNL.li, C.LNL.mg, C.RHV, C.RHT, C.RHO, C.RHN]);
  const R = rnd(11), S = doi(1, R), h = S.thoSan[0];
  // nút chưa có: không làm gì, thợ săn đáp câu tiếc
  assert.match(Lh.lamLenh(S, h, 'mua', R).linh, /Kho chưa có/); assert.equal(Lh.lamLenh(S, h, 'ren', R).mo, 'ren');
  assert.equal(Lh.lamLenh(S, h, 'nguc', R).mo, 'nguc'); { h.vang = 0; assert.equal(Lh.lamLenh(S, h, 'thuoc', R).ok, false); h.vang = 100; assert.equal(Lh.lamLenh(S, h, 'thuoc', R).ok, true); assert.ok(h.diThuoc); delete h.diThuoc; }
  assert.ok(!Lh.nutCua(S, h, 'do').find(b => b.v === 'thuoc').lk); assert.ok(!Lh.nutCua(S, h, 'do').find(b => b.v === 'ban').lk);
  assert.ok(D.DAP_TIEC.includes(Lh.cauDap(h, 'tiec', R))); h.mood = 0; assert.ok(D.DAP_MET.includes(Lh.cauDap(h, 'nhan', R))); h.mood = T.chiSo(h).mood;
  // sinh hoạt: đầy thì từ chối, thiếu thì đi
  assert.equal(Lh.lamLenh(S, h, 'song/sat', R).ok, false); h.sat = 10; assert.equal(Lh.lamLenh(S, h, 'song/sat', R).ok, true); assert.equal(h.goi, 'sat');
  let i = 0; while (h.goi && i++ < 3000) T.buocTran(S, .1, R); assert.ok(!h.goi && h.sat > 10);
  // ra rừng rồi gọi về thị trấn: về tới nơi nghỉ, không quay lại rừng ngay
  i = 0; while (h.r.st !== 'san' && i++ < 3000) T.buocTran(S, .1, R); assert.equal(h.r.c, 'rung');
  assert.equal(Lh.lamLenh(S, h, 've', R).ok, true); i = 0; while (!h.r.nghi && i++ < 3000) T.buocTran(S, .1, R);
  assert.equal(h.r.c, 'tran'); assert.equal(T.trangThai(h), 'Đang nghỉ ở thị trấn'); assert.equal(Lh.lamLenh(S, h, 've', R).ok, false);
  // bán nguyên liệu theo lệnh
  const nl = Object.keys(NGUYEN_LIEU)[0] + '.0'; h.tui = {}; assert.equal(Lh.lamLenh(S, h, 'ban', R).ok, false);
  h.tui = { [nl]: 3 }; S.vang = 1e5; assert.equal(Lh.lamLenh(S, h, 'ban', R).ok, true); i = 0; while (!S.kho[nl] && i++ < 3000) T.buocTran(S, .1, R); assert.equal(S.kho[nl], 3); assert.ok(!h.diBan);
  // khu săn được lưu
  Lh.lamLenh(S, h, 'khu/rung', R); assert.equal(T.docThoSan(JSON.parse(JSON.stringify(h))).khu, 'rung'); h.cap = 5; assert.match(Lh.lamLenh(S, h, 'khu/nui', R).linh, /nguy hiểm/); assert.equal(T.docThoSan(JSON.parse(JSON.stringify(h))).khu, 'nui'); assert.equal(Lh.lamLenh(S, h, 'khu/xyz', R).ok, false); assert.doesNotMatch(Lh.lamLenh(S, h, 'khu/tu', R).linh, /nguy hiểm/); assert.equal(h.khu, undefined);
  // quyên góp: phần trả nợ quay về thị trấn; xóa nợ; thiếu vàng thì nút mờ
  S.vang = 5000; h.no = 300; const v0 = h.vang; assert.equal(Lh.lamLenh(S, h, 'gop/1000', R).ok, true); assert.deepEqual([S.vang, h.no, h.vang - v0], [4300, 0, 700]);
  assert.equal(Lh.lamLenh(S, h, 'gop/10000', R).ok, false); assert.ok(Lh.nutCua(S, h, 'quan').find(b => b.v === 'gop/10000').tat);
  assert.ok(!Lh.nutCua(S, h, 'quan').some(b => b.v === 'xoano')); h.no = 450; assert.ok(Lh.nutCua(S, h, 'quan').some(b => b.v === 'xoano'));
  assert.equal(Lh.lamLenh(S, h, 'xoano', R).ok, true); assert.deepEqual([h.no, S.vang], [0, 4300]);
  // cho rời thị trấn: hỏi lại, khóa thì không được
  h.khoa = true; assert.equal(Lh.lamLenh(S, h, 'chodi/co', R).ok, false); h.khoa = false;
  h.diem = Array(10).fill(1); assert.doesNotMatch(Lh.lamLenh(S, h, 'chodi', R).linh, /Tinh thể/); h.diem = Array(10).fill(2);   // từ 20 điểm thì báo được Tinh thể
  const hoi = Lh.lamLenh(S, h, 'chodi', R); assert.ok(hoi.hoi); assert.match(hoi.linh, /Tinh thể/); assert.equal(S.thoSan.length, 1);
  const di = Lh.lamLenh(S, h, 'chodi/co', R); assert.equal(di.mo, 'dong'); assert.match(di.linh, /Tinh thể/); assert.deepEqual([S.thoSan.length, S.tinhThe], [0, 1]);
});

test('nấu món: tốn nguyên liệu, tự nấu, thợ săn mua hết phần, bản lưu', async () => {
  const { nau, xetNau, buocBep, docBep, bepMoi } = await import('../game/logic/bep.js'), { NAU, BEP } = await import('../game/data/bep.js');
  assert.deepEqual(NAU, { nl: 20, phan: 10, tuDuoi: 20, chuaLai: 50 }); assert.ok(Object.values(BEP).every(b => b.mon.length === 6));
  const S = banMoi(); S.kho = { 'long.1': 15, 'da.1': 30, 'mat.1': 99 }; const q = S.bep.food;
  assert.equal(nau(S, 'food', 1), false, 'quán cấp 0 chưa nấu được'); S.ct.food = 1; q.tu = false; assert.equal(nau(S, 'food', 2), false);
  assert.ok(nau(S, 'food', 1)); assert.deepEqual([q.co[1], S.kho], [10, { 'long.1': 15, 'da.1': 10, 'mat.1': 99 }]); assert.equal(xetNau(S, 'food', 1, 10).duoc, false);
  S.kho = { 'long.1': 2000 }; for (let i = 0; i < 10; i++) assert.ok(nau(S, 'food', 1, 10)); assert.deepEqual([q.co[1], S.kho], [1010, {}], 'không giới hạn số phần');
  q.co[1] = 5; q.tu = true; S.kho = { 'long.1': 69 }; buocBep(S); assert.equal(q.co[1], 5, 'chừa lại 50'); S.kho = { 'long.1': 100 }; buocBep(S); assert.deepEqual([q.co[1], S.kho['long.1']], [25, 60]);
  assert.deepEqual(docLuu(chuoiLuu(S)).bep, S.bep); assert.deepEqual(docBep({ food: { co: [5, 999, -1, 'x'], nau: 2, t: 9 } }).food, { tu: true, co: [0, 999, 10, 0, 0, 0] }); const cu = JSON.parse(chuoiLuu(S)); cu.v = 11; delete cu.bep; assert.deepEqual(docLuu(JSON.stringify(cu)).bep, bepMoi());
});

test('động tác: đánh chậm hay nhanh đều chạy đủ khung hình, sát thương ra đúng khung trúng đòn, nhịp chân theo tốc độ', async () => {
  const { khung, nhich } = await import('../game/ui/nguoi.js'), { NGHE } = await import('../game/data/thosan.js');
  for (const nghe in NGHE) for (const diem of [0, 90]) {
    const R = rnd(5), S = doi(1, R), h = S.thoSan[0], N0 = NGHE[nghe]; S.den = 1e9; h.nghe = nghe; h.tc = 0; h.diem = Array(10).fill(0); h.diem[8] = diem;
    const thay = new Set(), lucTrung = []; let i = 0, don = 0;
    while (don < 8 && i++ < 60 * 120) {
      const c = T.chiSo(h); for (const k of NC) h[k] = c[k]; if (h.r) h.r.nghiC = 9; const m = S.r?.rung?.quai.find(m => m.id === h.r.mt); if (m) m.hp = m.mhp = 1e12;
      T.buocTran(S, 1 / 60, R); if (!m || h.r.st !== 'san') continue; const [cot, hang] = khung(h); assert.ok(Math.abs(nhich(h)) <= 6);
      if (hang === 1) thay.add(cot); if (h.r.danh > 0 && h.r.t === c.aspd && ++don > 1) lucTrung.push(cot);
    }
    const ten = nghe + ' tốc đánh ' + T.chiSo(h).aspd; assert.equal(don, 8, ten); assert.ok(lucTrung.every(c => c === N0.trung), ten + ': ' + lucTrung); assert.ok(thay.size >= N0.khung * (diem ? .7 : 1), ten + ': ' + [...thay]);
  }
  const a = { buoc: 0 }, b = { buoc: 0 }; T.nhipChan(a, 1, 1 / 60); T.nhipChan(b, 1.55, 1 / 60); assert.ok(Math.abs(b.buoc / a.buoc - 1.55) < 1e-9);
});

test('dáng quái: bước đi nối vòng liền, giơ vũ khí trước đòn, hình đánh hiện đúng lúc trúng, chết thì ngã xuống, nằm một lúc rồi mất', async () => {
  const { DANG, doi: uon, dang, songVaXac, buocVe } = await import('../game/ui/quai.js'), khac = (a, b) => Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1]));
  for (const k in DANG) for (let y = 0; y <= 1; y += .1) for (let x = -.8; x <= .8; x += .1) assert.ok(khac(uon(DANG[k], x, y, 0), uon(DANG[k], x, y, 2 * Math.PI)) < 1e-9, k);
  const m = { id: 1, loai: 0, hp: 9, buoc: 0, danh: 0, t: 1, bam: 5 }, D = DANG[0], b = (n = 1) => { let p; while (n--) p = dang(m, D, .016); return p; };
  const dung = b(); assert.ok(dung.di === null && !dung.gio); m.t = .02; const gio = b(); assert.ok(gio.ch === 0 && gio.gio > .9); m.t = 2; m.danh = .45; assert.equal(b().ch, 1); m.danh = 0; const xong = b(60); assert.ok(xong.ch === 0 && !xong.gio);
  m.buoc += .13; assert.ok(b().di !== null); assert.equal(b(60).di, null);   // dừng lại thì bước nốt rồi đứng
  buocVe(.016); assert.deepEqual(songVaXac('rung', [m], false), [m]); m.hp = 0; buocVe(.016); assert.equal(songVaXac('rung', [], false)[0].xac, m); for (let i = 0; i < 40; i++) { buocVe(.016); songVaXac('rung', [], false); } assert.equal(songVaXac('rung', [], false).length, 1); for (let i = 0; i < 40; i++) { buocVe(.016); songVaXac('rung', [], false); } assert.deepEqual(songVaXac('rung', [], false), []);
});

test('từ thế giới 6: ba loài mới ở mọi khu, rơi nguyên liệu bậc 5 và tinh chất', () => {
  const R = rnd(21), S = banMoi(); S.den = 1e9; S.da = 1e4; T.trieuHoi(S, 1, R); const h = S.thoSan[0]; S.tg = 5; for (let i = 0; i < 50; i++) assert.ok(N.sinhQuai(S, R, null, 'dam').loai < 6);
  S.tg = 6; S.r = null; for (const k of Q.DS_KHU) { const dem = [0, 0, 0]; for (let i = 0; i < 3000; i++) { const m = N.sinhQuai(S, R, null, k); assert.equal(m.khu, k); dem[m.loai - 6]++; S.r[k].quai.length = 0; } assert.ok(dem.every(n => Math.abs(n - 1000) < 120), dem.join()); }
  S.gio = 60; h.tui = {}; for (let i = 0; i < 20000; i++) N.roiDo(S, { loai: 8, hang: 'thuong', khu: 'rung' }, h, R);
  assert.deepEqual(Object.keys(h.tui).filter(k => k !== 'cuong.0' && !k.startsWith('cothu')).sort(), ['danong.5', 'loi.5', 'magiap.0', 'mahoa.0', 'matlua.5', 'sung.5', 'than.5', 'vay.5']);
  for (const [k, n] of [['sung.5', 2400], ['vay.5', 2400], ['loi.5', 400], ['mahoa.0', 8000], ['magiap.0', 8000]]) assert.ok(Math.abs(h.tui[k] - n) < n * .12, k + ' ' + h.tui[k]);
  h.tui = {}; N.roiDo(S, { loai: 6, hang: 'thulinh', khu: 'nui' }, h, R); assert.deepEqual([h.tui['cuongthu.0'], h.tui['thietbi.0'], h.tui['long.5'], h.tui['nga.5']], [8, 8, 4, 4]);
  h.tui = { 'mahoa.0': 3 }; S.kho = {}; h.vang = 0; h.no = 0; S.vang = 1e4; assert.equal(banHang(S, h), 480); assert.equal(S.kho['mahoa.0'], 3);
});
