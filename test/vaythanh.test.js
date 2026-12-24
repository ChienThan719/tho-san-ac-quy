// Quỷ Vây Thành: chia cổng, một đêm, cổng vỡ, nâng cổng, giờ trăng máu, bản lưu.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as D from '../game/data/vaythanh.js';
import * as V from '../game/logic/vaythanh.js';
import * as T from '../game/logic/thosan.js';
import { NGHE } from '../game/data/thosan.js';
import { TOI, NGAY } from '../game/logic/thoigian.js';
import { chanGoi, goiBoss } from '../game/logic/boss.js';
import { chanVao } from '../game/logic/nguc.js';
import { lamLenh } from '../game/logic/lenh.js';
import { nhanVangMat } from '../game/logic/vangmat.js';
import { banMoi, docLuu, chuoiLuu } from '../game/logic/luu.js';
const rnd = s => () => (s = s * 16807 % 2147483647) / 2147483647, NC = ['hp', 'sat', 'mood', 'sta'], NG = ['war', 'arc', 'mag', 'kni', 'ass'], gan = h => NGHE[h.nghe].tam < 40;
function doi(n, cap, R) { const S = banMoi(); S.da = 1e5; S.ct.hall = 7; S.tuHoc = false; while (S.thoSan.length < n) T.trieuHoi(S, 1, R); S.den = 1e12; S.gio = 100; S.vang = 0; S.thoSan.forEach((h, i) => { Object.assign(h, { o: 'tran', cap, nghe: NG[i % 5], vang: 0 }); const c = T.chiSo(h); for (const k of NC) h[k] = c[k]; }); T.buocTran(S, .1, R); return S; }
const buoc = (S, giay, R, moi = () => 0, dt = .1) => { for (let t = 0; t < giay; t += dt) { S.gio = (S.gio + dt) % NGAY; T.buocTran(S, dt, R); if (moi() === true) return; } };
const toi = (S, R) => { S.gio = TOI - .15; buoc(S, .3, R); };

test('vây thành: số liệu khớp solieu-moi.js, mức và sức quái tăng đều', () => {
  const M = new Function(readFileSync(new URL('../solieu-moi.js', import.meta.url), 'utf8') + ';return VAY_THANH')();
  assert.deepEqual({ chung: D.VT, hang: D.HANG_VT, muc: D.MUC_VT, kq: D.KQ_VT, nang: D.NANG_CONG, thuong: D.THUONG_VT }, M);
  assert.deepEqual([V.mauMuc(1), Math.round(V.mauMuc(2)), V.congMuc(1), V.congMuc(20) > V.congMuc(19), Math.round(V.congMuc(117) / V.congMuc(116) * 100)], [500, 575, 320, true, 115]);
  for (let m = 1; m < 130; m++) assert.ok(V.congMuc(m + 1) > V.congMuc(m), 'công mức ' + m);
  assert.deepEqual([1, 2, 10].map(n => V.giaCong(n).vang), [2000, 4000, 1024000]); assert.deepEqual([V.giaCong(3).thuong, V.giaCong(3).hiem], [90, 9]);
});

test('vây thành: tự chia đều bốn cổng, giữ nguyên cổng, người mới vào cổng yếu nhất, lệch quá thì chia lại', () => {
  const R = rnd(5), S = doi(10, 40, R); V.chiaCong(S); const cu = S.thoSan.map(h => h.cong), so = i => V.nguoiCong(S, i).length;
  for (const i of [0, 1, 2, 3]) { assert.ok(so(i) >= 2, 'cổng ' + i); assert.ok(V.nguoiCong(S, i).some(gan), 'đánh gần ở cổng ' + i); } const s = V.sucCong(S); assert.ok(Math.min(...s) > Math.max(...s) * .5);
  assert.equal(V.canCong(S), false); assert.deepEqual(S.thoSan.map(h => h.cong), cu); assert.deepEqual(docLuu(chuoiLuu(S)).thoSan.map(h => h.cong), cu);
  const yeu = s.indexOf(Math.min(...s)), [m] = T.trieuHoi(S, 1, R).moi; m.o = 'tran'; V.chiaCong(S); assert.equal(m.cong, yeu); assert.deepEqual(S.thoSan.slice(0, 10).map(h => h.cong), cu);
  for (const h of S.thoSan) h.cong = 0; assert.equal(V.canCong(S), true); assert.ok([0, 1, 2, 3].every(i => so(i) >= 2));   // cả đội dồn một cổng thì chia lại
});

test('vây thành: một đêm vừa sức, đứng đúng chỗ, khóa lệnh, giữ đủ cổng thì lên mức và có rương', () => {
  const R = rnd(9), S = doi(10, 60, R); S.vt.muc = S.vt.cao = 4; S.nhip = { t: 600, vang: 6000, ha: 0, xp: { [S.thoSan[0].id]: 1200 }, nl: {} }; assert.ok(V.homNayTM(S)); assert.equal(chanVao(S) === 'Đêm nay mọi người phải giữ cổng', false);
  S.nhip.vang = 6000; toi(S, R); assert.ok(V.khoaVT(S)); assert.match(S.r.nv.join(), /Linh: “/); assert.equal(chanVao(S), 'Đêm nay mọi người phải giữ cổng'); assert.equal(chanGoi(S, 'nui'), 'Đêm nay mọi người phải giữ cổng'); assert.equal(goiBoss(S, R, 'nui'), false);
  for (const ten of ['ve', 'khu/rung', 'boss', 'chodi', 'vephong']) assert.equal(lamLenh(S, S.thoSan[1], ten, R).ok, false, ten); assert.equal(T.vePhong(S, S.thoSan[1]), false);
  buoc(S, 58, R); const h0 = S.thoSan[0], cho = { ...S.r.vt.cho }, st = S.thoSan.filter(h => h.r.st === 'vt').length; assert.ok(st >= 8, st + ' người tới cổng'); assert.match(T.trangThai(S.thoSan.find(h => h.r.st === 'vt')), /^Đang canh Cổng/);
  for (const h of S.thoSan) { h.sta = 40; h.mood = 50; } const nhip = S.nhip.t; let dong = 0, sai = 0;
  buoc(S, 310, R, () => { if (!S.r.vt) return true; dong = Math.max(dong, S.r.tran.quai.length); for (const h of S.thoSan) if (h.r.st === 'vt' && (Math.hypot(h.r.x - cho[h.id].x, h.r.y - cho[h.id].y) > .1 || h.sta < 40)) sai++; });
  assert.equal(sai, 0); assert.ok(dong >= 30, 'đợt 1: 3 con mỗi người'); assert.equal(S.r.vt, null); assert.equal(S.r.tran.quai.length, 0); assert.ok(S.nhip.t - nhip < 1, 'đêm này không tính vào thu nhập gần đây');
  const k = S.vt.kq; assert.deepEqual(k.giu, [true, true, true, true]); assert.equal(k.tong, 10 * 9 + 4 * 4); assert.ok(k.moi === 5 || k.moi === 7); assert.deepEqual([S.vt.muc, S.vt.cao, S.vt.cho > 10700, k.da, S.tt.so.sg], [k.moi, k.moi, true, 3 * 4 + 8 + 5, 1]); assert.ok(k.vang > 3000 && k.vang < 4200, 'vàng ' + k.vang);
  const tong = h => Object.entries(k.nl).filter(([id]) => ['mat', 'khuyen', 'tim', 'den', 'matlua', 'loi'].includes(id.split('.')[0]) === h).reduce((a, [, n]) => a + n, 0); assert.deepEqual([tong(false), tong(true)], [120, 16]); assert.equal(Object.keys(k.quy).length, 1);
  const da = S.da, vang = S.vang, L = docLuu(chuoiLuu(S)); assert.deepEqual(L.vt.kq, k); V.nhanKQ(S); assert.deepEqual([S.da - da, S.vang - vang, S.vt.kq, V.nhanKQ(S)], [k.da, k.vang, null, null]); buoc(S, 5, R); assert.ok(S.thoSan.every(h => h.r.st !== 'vt')); assert.ok(h0.id);
});

test('vây thành: quá sức thì cổng vỡ, không mất gì, xuống mức; cổng không ai giữ thì không bị đánh', () => {
  const R = rnd(3), S = doi(8, 10, R); S.vt.muc = 40; S.vt.cao = 45; const cap = S.thoSan.map(h => h.cap), kho = JSON.stringify(S.kho), da = S.da; toi(S, R); buoc(S, 200, R, () => !S.r.vt);
  const k = S.vt.kq; assert.deepEqual(k.giu, [false, false, false, false]); assert.deepEqual([k.moi, S.vt.muc, S.vt.cao, k.da, Object.keys(k.nl).length, k.kyLuc], [39, 39, 45, 0, 0, false]); V.nhanKQ(S); assert.deepEqual([S.thoSan.map(h => h.cap), JSON.stringify(S.kho), S.da], [cap, kho, da]); assert.ok(!S.tt.so.sg);
  const U = doi(4, 40, rnd(4)); U.vt.muc = U.vt.cao = 1; toi(U, R); buoc(U, 55, R); const x = U.thoSan[0]; x.o = 'phong'; x.r = null; buoc(U, 6, R); assert.deepEqual(U.r.vt.cong.map(c => c.danh), [0, 1, 2, 3].map(i => i !== x.cong));
});

test('vây thành: nâng cổng lấy nguyên liệu bậc thấp trước, tháp canh và máu cổng tăng', () => {
  const R = rnd(7), S = doi(6, 30, R); V.chiaCong(S); S.kho = { 'long.0': 20, 'long.3': 50, 'mat.1': 5, 'vai.0': 900 }; S.vang = 5000; const x = V.xetCong(S, 0); assert.deepEqual([x.vang, x.coThuong, x.coHiem, x.duoc], [2000, 70, 5, true]); assert.equal(V.xetCong(S, 1).duoc, false); assert.equal(V.xetCong(S, 3).coThuong, 970);
  const a = V.soCong(S, 0); assert.ok(V.nangCong(S, 0)); const b = V.soCong(S, 0); assert.deepEqual([S.vt.cap[0], S.vang, S.kho['long.0'], S.kho['long.3'], S.kho['mat.1']], [1, 3000, undefined, 40, 2]); assert.ok(Math.abs(b.hp / a.hp - 1.1) < .001); assert.equal(a.thap, 0); assert.ok(b.thap > 0); assert.equal(V.nangCong(S, 0), false);
});

test('vây thành: ba giờ một đêm, tắt game vẫn tính, mở game giữa đêm thì chờ đêm sau, bản lưu hỏng không lỗi', () => {
  const R = rnd(8), S = doi(5, 20, R); S.vt.cho = 10800; S.gio = 0; assert.equal(V.homNayTM(S), false); assert.equal(V.denTM(S), TOI + 9 * NGAY); nhanVangMat(S, 3600 * 3); assert.equal(S.vt.cho, 0); assert.ok(V.homNayTM(S)); assert.equal(V.denTM(S), TOI);
  const Q = docLuu(chuoiLuu(S)); Q.gio = TOI + 50; buoc(Q, 3, R); assert.equal(Q.r.vt, null); assert.equal(V.denTM(Q) > 0 && !V.homNayTM(Q), true); Q.gio = TOI - 1; Q.r.demCu = false; buoc(Q, 2, R); assert.ok(Q.r.vt);
  S.ct.hall = 1; assert.equal(V.moVT(S), false); toi(S, R); assert.equal(S.r.vt, null);
  assert.deepEqual(V.docVT({ muc: 'x', cao: -3, cho: 1e9, cap: [99, -1], kq: { giu: 5 } }), { muc: 0, cao: 0, cho: 10800, cap: [10, 0, 0, 0], kq: null }); assert.deepEqual(V.docVT(null), V.vtMoi());
});
