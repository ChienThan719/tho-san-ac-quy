// Boss Núi Lửa: số liệu, cách gọi, đánh, thưởng, hết giờ.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { BOSS } from '../game/data/boss.js';
import * as B from '../game/logic/boss.js';
import * as T from '../game/logic/thosan.js';
import * as N from '../game/logic/san.js';
import { banMoi, docLuu, chuoiLuu } from '../game/logic/luu.js';
import { nhanVangMat } from '../game/logic/vangmat.js';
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
  bo.t = .05; B.buocBoss(S, .1, co); assert.deepEqual([S.r.boss, S.bossCho, S.kho['tinh.0']], [null, 1800, undefined]); assert.ok(a.r.noi); chay(S, 60, R); assert.equal(a.r.c, 'nui'); assert.equal(a.r.st, 'san');
  B.goiBoss(S, R); S.bossCho = 0; B.goiBoss(S, R); assert.equal(docLuu(chuoiLuu(S)).bossCho, 0);
});
