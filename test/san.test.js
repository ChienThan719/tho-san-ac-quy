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

test('số liệu quái khớp game cũ và số mới', () => {
  const { ZONES: [z], MT, AGR, MCD, VRP } = doc('solieu-cu.js', ['ZONES', 'MT', 'AGR', 'MCD', 'VRP']), { ZNHOM } = doc('solieu-moi.js', ['ZNHOM']), r = Q.RUNG;
  assert.deepEqual([r.hp, r.atk, r.def, r.xp, r.vang, r.thue], [z.hp, z.atk, z.def, z.xp, z.g, z.tax]); assert.deepEqual(Q.QUAI, ZNHOM[0].quai);
  const t = Q.HANG.tinhanh, m = MT[1]; assert.deepEqual([t.hp, t.atk, t.xp, t.vang, t.thue, t.to], [m.hp, m.atk, m.xp, m.g, m.tx, m.sz]);
  assert.deepEqual([Q.HANG.xanh.hp, Q.HANG.xanh.xp, Q.HANG.do.hp, Q.HANG.do.xp], [5, 1, 15, 5]); assert.deepEqual([Q.TAM_QUAI, Q.NHIP_QUAI, Q.TI_LE_BIEN_DI], [AGR, MCD, VRP]);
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
  for (let i = 0; i < 40000; i++) { n[N.sinhQuai(S, R).hang]++; S.r.quai.length = 0; } assert.equal(n.tinhanh, 0); assert.ok(Math.abs(n.xanh - 200) < 45 && Math.abs(n.do - 200) < 45, JSON.stringify(n));
  let ta = 0; for (let i = 0; i < 2000; i++) { S.dem = [10, 10]; if (N.sinhQuai(S, R).hang === 'tinhanh') ta++; S.r.quai.length = 0; } assert.ok(Math.abs(ta - 1000) < 80, ta);
  S.gio = 1000; assert.equal(N.sinhQuai(S, R, { loai: 0, hang: 'thuong' }).hp, 1680);
});

test('nguyên liệu: tỉ lệ rơi, bán ở Chợ, thị trấn hết vàng thì giữ lại', () => {
  const { MAT } = doc('solieu-cu.js', ['MAT']); assert.equal(MAT[0].length, Q.QUAI.length);
  const R = rnd(4), S = doi(1, R), h = S.thoSan[0], m = { loai: 0, hang: 'thuong' }; S.gio = 100;
  for (let i = 0; i < 20000; i++) N.roiDo(S, m, h, R); assert.ok(Math.abs(h.tui['long.0'] - 6000) < 250 && Math.abs(h.tui['mat.0'] - 1000) < 120, JSON.stringify(h.tui)); assert.equal(h.tui['da.0'], undefined);
  h.tui = {}; N.roiDo(S, { loai: 1, hang: 'tinhanh' }, h, R); assert.ok(h.tui['da.0'] >= 3 && h.tui['da.0'] <= 5 && h.tui['khuyen.0'] >= 1);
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
      assert.ok(S.r.quai.length <= 20); for (const h of S.thoSan) { if (h.r.st === 'san') { lauSan.set(h.id, t); assert.ok(N.trongBai(h.r) || Math.hypot(h.r.x - 1000, h.r.y - 600) < 700); } assert.ok(t - (lauSan.get(h.id) ?? t) < 400, h.ten + ' kẹt'); for (const k of NC) assert.ok(h[k] >= 0); } }
    const ds = S.thoSan; if (process.env.IN) console.log(n, 'người: hạ', S.haQuai, 'cấp', ds.map(h => h.cap).join(), 'vàng', ds.map(h => h.vang).join(), 'nợ', ds.map(h => h.no).join(), 'kho', JSON.stringify(S.kho), 'chết', chet, 'thị trấn +', Math.round(S.vang - 500), 'đá', S.da);
    assert.ok(ds.every(h => h.cap >= 8), ds.map(h => h.cap).join()); assert.ok(S.vang > 500 + 500 * n);
  }
});

test('thanh lệnh của Linh: lời thoại, nút gạch chéo, gọi đi, bán, về thị trấn, góp, xóa nợ, cho đi', async () => {
  const D = await import('../game/data/linh.js'), Lh = await import('../game/logic/lenh.js'), { NGUYEN_LIEU } = Q;
  const C = doc('solieu-cu.js', ['LNL', 'RHV', 'RHT', 'RHO', 'RHN']);
  assert.deepEqual([D.LINH.chao, D.LINH.do, D.LINH.di, D.LINH.hoc, D.LINH.song, D.LINH.quan, D.DAP_VUI, D.DAP_MET, D.DAP_NHAN, D.DAP_TIEC], [C.LNL[''], C.LNL.it, C.LNL.mv, C.LNL.le, C.LNL.li, C.LNL.mg, C.RHV, C.RHT, C.RHO, C.RHN]);
  const R = rnd(11), S = doi(1, R), h = S.thoSan[0];
  // nút chưa có: không làm gì, thợ săn đáp câu tiếc
  assert.match(Lh.lamLenh(S, h, 'mua', R).linh, /Kho chưa có/); assert.equal(Lh.lamLenh(S, h, 'ren', R).mo, 'ren');
  for (const v of ['thuoc', 'dam', 'nui', 'nguc', 'kn', 'bp']) { const k = Lh.lamLenh(S, h, v, R); assert.equal(k.ok, false); assert.ok(k.tiec); }
  assert.ok(Lh.nutCua(S, h, 'do').find(b => b.v === 'thuoc').lk); assert.ok(!Lh.nutCua(S, h, 'do').find(b => b.v === 'ban').lk);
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
  Lh.lamLenh(S, h, 'khu/rung', R); assert.equal(T.docThoSan(JSON.parse(JSON.stringify(h))).khu, 'rung'); Lh.lamLenh(S, h, 'khu/tu', R); assert.equal(h.khu, undefined);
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
