// Thức tỉnh, luyện cấp, mở thế giới mới, đồ theo bậc.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as D from '../game/data/thegioi.js';
import * as G from '../game/logic/thegioi.js';
import * as T from '../game/logic/thosan.js';
import * as N from '../game/logic/san.js';
import * as B from '../game/logic/trangbi.js';
import { goiBoss, chanGoi } from '../game/logic/boss.js';
import { xetNang, nang } from '../game/logic/thitran.js';
import { banMoi, docLuu, chuoiLuu } from '../game/logic/luu.js';
import { nhanVangMat } from '../game/logic/vangmat.js';
const rnd = s => () => (s = s * 16807 % 2147483647) / 2147483647, NC = ['hp', 'sat', 'mood', 'sta'];
const day = h => { const c = T.chiSo(h); for (const k of NC) h[k] = c[k]; };
function doi(n, cap, R, sao = 0) { const S = banMoi(); S.da = 1e4; for (let i = 0; i < n; i++) T.trieuHoi(S, 1, R); S.den = 1e9; for (const h of S.thoSan) { Object.assign(h, { cap, sao, tc: 5 }); day(h); } return S; }
const chay = (S, giay, R, dung = () => false) => { let t = 0; for (; t < giay && !dung(); t += .1) T.buocTran(S, .1, R); return t; };

test('thế giới: số liệu khớp game cũ và solieu-moi.js', () => {
  const s = readFileSync(new URL('../solieu-cu.js', import.meta.url), 'utf8'), so = ten => JSON.parse('[' + s.match(new RegExp(`\\nconst ${ten}=\\[?([^\\];]*)`))[1] + ']');
  assert.deepEqual([D.THUC_TINH.vang, D.TAP.vang, D.CAN_TG, [D.THUC_TINH.xpDu]], [so('AWC'), so('TRC'), so('REQ'), [Number(s.match(/\nconst AWXP=([.\d]+)/)[1])]]);
  const M = new Function(readFileSync(new URL('../solieu-moi.js', import.meta.url), 'utf8') + ';return {TG,CH}')(); assert.deepEqual([D.HE_TG.slice(0, 6), D.CAN_TG, D.THUC_TINH, D.TAP], [M.TG.he, M.TG.can, M.TG.thucTinh, M.TG.tap]);
  assert.equal(M.CH.chinhMoiCap, .1); assert.equal(M.CH.phuToiDa, 1.5);
});

test('từ thế giới 10: máu, công, thủ, vàng cộng đều theo thế giới 9; tỉ lệ rơi theo thế giới', () => {
  const M = new Function(readFileSync(new URL('../solieu-moi.js', import.meta.url), 'utf8') + ';return {TG_KHO,ROI_TG}')(); assert.deepEqual([D.TG_KHO, D.ROI_TG], [M.TG_KHO, M.ROI_TG]);
  const ty = tg => [D.heHP, D.heCong, D.heVang].map(f => +(f({ tg }) / D.HE_TG[9]).toFixed(4)); assert.deepEqual([9, 10, 11, 50].map(ty), [[1, 1, 1], [2, 1.25, 1.1], [3, 1.5, 1.2], [42, 11.25, 5.1]]); assert.deepEqual([0, 5, 9, 10, 11, 50].map(tg => D.heRoi({ tg })), [.5, .75, .95, .96, .97, 1.36]); for (let tg = 0; tg < 9; tg++) assert.equal(D.heHP({ tg }), D.heCong({ tg }));
  const R = rnd(3), S = doi(1, 100, R, 5); S.gio = 100; const con = tg => { S.tg = tg; const m = N.sinhQuai(S, R, { loai: 8, hang: 'thuong' }, 'nui'); return [m.mhp, m.atk, m.def]; }, a = con(9), b = con(11); [3, 1.5, 1.5].forEach((k, i) => assert.ok(Math.abs(b[i] / a[i] - k) < 1e-3, i + ' ' + b[i] / a[i]));
  // cùng một con, thế giới 11 trả vàng ×1,2 so với thế giới 9
  const h = S.thoSan[0]; h.r = { c: 'nui', st: 'san', x: 0, y: 0 }; const tra = tg => { S.tg = tg; h.no = 0; const v = h.vang; N.haQuai(S, { loai: 8, hang: 'thuong', khu: 'nui', x: 0, y: 0, st: { [h.id]: 1 } }, h, () => .99); return h.vang - v; }, v9 = tra(9); assert.ok(v9 > 0 && Math.abs(tra(11) / v9 - 1.2) < .001);
});

test('thức tỉnh: cấp 100 đủ vàng thì tự đi, về cấp 1, chỉ số gốc gấp đôi, giữ đồ, vượt thế giới thì 1% EXP', () => {
  const R = rnd(5), S = doi(1, 100, R), h = S.thoSan[0], c = T.chiSo(h); h.vang = 4900; chay(S, 120, R, () => h.r.st === 'san'); assert.equal(h.r.st, 'san');
  const v0 = S.vang; h.vang = 6000; h.no = 0; chay(S, 200, R, () => !!h.viec); assert.deepEqual([h.viec.o, h.r.dich, h.r.st], ['tree', 'tree', 'trong']); assert.ok(h.vang < 1100 + 90 && S.vang - v0 >= 5000); assert.match(T.trangThai(h), /Đang thức tỉnh, còn 10:00/);
  // lưu giữa chừng, vắng mặt vẫn trôi
  const L = docLuu(chuoiLuu(S)), l = L.thoSan[0]; assert.equal(l.viec.o, 'tree'); T.buocTran(L, .1, R); assert.equal(l.r.st, 'trong'); nhanVangMat(L, 300); assert.ok(Math.abs(l.viec.t - 300) < 2); nhanVangMat(L, 400); assert.deepEqual([l.viec, l.sao, l.cap], [undefined, 1, 1]);
  chay(S, 610, R, () => h.sao === 1); assert.deepEqual([h.cap, h.xp, h.viec], [1, 0, undefined]); const d = T.chiSo(h); assert.ok(Math.abs(d.atk - c.atk / 1.99 * 2) <= 1.5); assert.deepEqual([d.crit - c.crit, d.cdmg - c.cdmg, d.eva - c.eva], [1, 5, 1]); assert.equal(h.hp, d.hp);
  h.xp = 0; N.nhanEXP(S, h, 100); assert.equal(h.xp, 1); S.tg = 1; h.xp = 0; h.cap = 50; N.nhanEXP(S, h, 100); assert.equal(h.xp, 100);
});

test('mở thế giới: đủ người mới mở, quái và thưởng mạnh lên, rơi nguyên liệu bậc 1, người chưa thức tỉnh đi luyện', () => {
  const R = rnd(9), S = doi(2, 40, R), [a, b] = S.thoSan; assert.equal(G.moTG(S, R), false); a.sao = 1; assert.deepEqual({ ...G.xetTG(S) }, { n: 1, loi: false, can: 1, co: 1, boss: false, ket: 1, duoc: true });
  chay(S, 200, R, () => a.r.st === 'san' && b.r.st === 'san'); b.vang = 0; b.no = 0; b.tui = {}; day(a); day(b); assert.equal(G.moTG(S, R), true); assert.equal(S.tg, 1); assert.equal(S.r.dam.quai.length, 0);
  const m = N.sinhQuai(S, R, { loai: 2, hang: 'thuong' }); assert.deepEqual([m.mhp, m.atk, m.def], [5550, 390, 195]); const x = { r: a.r, tui: {}, ten: 'x' }; for (let i = 0; i < 60; i++) N.roiDo(S, m, x, R); assert.ok(x.tui['vai.1'] > 0 && !Object.keys(x.tui).some(k => /^(vai|xuong|tim)\.0$/.test(k)));
  a.vang = 0; a.no = 0; m.st = { [a.id]: 1 }; N.haQuai(S, m, a, R); assert.equal(a.vang, 180);
  chay(S, 200, R, () => b.r.doi && b.r.c === 'tran'); assert.equal(T.trangThai(b), 'Đang chờ đủ vàng để luyện cấp'); const gia = G.viecTG(S, b).gia; assert.equal(gia, 1500); S.vang = 1e6; assert.ok(B.gopDu(S, b, gia)); day(b);
  chay(S, 120, R, () => !!b.viec); assert.equal(b.viec.o, 'train'); chay(S, 310, R, () => b.cap === 100); assert.equal(b.cap, 100); assert.equal(b.sao, 0); assert.equal(G.viecTG(S, b).o, 'tree');
});

test('boss theo thế giới; người chưa thức tỉnh đủ không tham gia', () => {
  const R = rnd(4), S = doi(3, 80, R, 1); S.tg = 1; S.thoSan[2].sao = 0; S.thoSan[1].sao = 0; assert.match(chanGoi(S), /đang có 1/); S.thoSan[1].sao = 1; S.vang = 1e6; assert.ok(goiBoss(S, R)); assert.equal(G.xetTG({ ...S, thoSan: S.thoSan.map(h => ({ ...h, sao: 5 })) }).duoc, false); chay(S, 61, R); assert.deepEqual([S.r.boss.m.mhp, S.r.boss.m.atk], [2400000, 5400]);
});

test('đồ bậc 1: nguyên liệu bậc 1 nhiều gấp rưỡi, giá gấp ba; dịch vụ mua bậc cao nhất đủ tiền; nâng Tòa thị chính', () => {
  const S = banMoi(), R = rnd(3); assert.deepEqual(B.canRen('rung', 'wpn', 'nhanh', 1), [['long.1', 18], ['nanh.1', 18], ['mat.1', 6]]); assert.deepEqual(B.canRen('nui', 'wpn', 'cong', 5).at(-1), ['tinh.0', 1]);
  S.kho = { 'long.1': 18, 'nanh.1': 18, 'mat.1': 6, 'long.0': 99, 'nanh.0': 99, 'mat.0': 99 }; const [it] = B.ren(S, 'rung', 'wpn', 'nhanh', 'war', 1, () => .5, 1); assert.equal(it.b, 1); assert.equal(B.giaTB(it), 2700); assert.equal(B.chinh(it), 828); assert.equal(S.kho['long.1'], undefined); assert.equal(B.ren(S, 'rung', 'wpn', 'nhanh', 'war', 1, R, 9).length, 0);
  B.phanRa(S, [it.id]); assert.deepEqual([S.kho['long.1'], S.kho['mat.1']], [9, 3]);
  S.ct.food = 2; S.bep.food.co = [0, 9, 9, 0, 0, 0]; assert.deepEqual([100, 270, 5000].map(vang => T.bacMua(S, { vang }, 'food')), [0, 1, 2]); S.bep.food.co[2] = 0; assert.equal(T.bacMua(S, { vang: 5000 }, 'food'), 1);
  S.kho['da.1'] = 95; S.vang = 2000; assert.ok(xetNang(S, 'hall').duoc); assert.ok(nang(S, 'hall')); assert.equal(S.ct.hall, 1);
});
