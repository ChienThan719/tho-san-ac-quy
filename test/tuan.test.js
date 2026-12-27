// Sự kiện cuối tuần: lịch, bốn tác dụng, vắng mặt, bản lưu.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as D from '../game/data/tuan.js';
import * as M from '../game/logic/tuan.js';
import * as T from '../game/logic/thosan.js';
import * as Sa from '../game/logic/san.js';
import * as B from '../game/logic/trangbi.js';
import { giaHoc } from '../game/logic/hocvien.js';
import { ngaySo } from '../game/logic/nhiemvu.js';
import { nhanVangMat, ghiNhip, nhipMoi } from '../game/logic/vangmat.js';
import { banMoi, docLuu, chuoiLuu, CHUYEN_DOI } from '../game/logic/luu.js';
const rnd = s => () => (s = s * 16807 % 2147483647) / 2147483647, luc = (n, t, d, g = 12) => new Date(n, t - 1, d, g).getTime(), gan = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) < e, `${a} khác ${b}`);
function doi(n, R) { const S = banMoi(); S.da = 1e5; S.ct.hall = 7; S.tuHoc = false; S.vt.cho = 1e12; while (S.thoSan.length < n) T.trieuHoi(S, 1, R); S.den = 1e12; S.gio = 100; S.troi = { k: '', tu: 0 }; S.thoSan.forEach(h => Object.assign(h, { o: 'tran', cap: 30, tc: 0, khu: 'rung' })); T.buocTran(S, .1, R); return S; }
const dat = (S, k) => { S.tuan.k = k; T.datCong(S); };

test('cuối tuần: số liệu, lịch xoay vòng, Linh báo một lần', () => {
  assert.deepEqual(new Function(readFileSync(new URL('../solieu-moi.js', import.meta.url), 'utf8') + ';return CUOI_TUAN')(), D.TUAN); assert.deepEqual(D.DS_TUAN, ['vang', 'bau', 'hoc', 'ren']);
  for (const ds of Object.values(D.LOI_TUAN)) assert.ok(ds.length === 3 && ds.every(c => c.length <= 64)); for (const ds of Object.values(D.LOI_TUAN_THO_SAN)) assert.ok(ds.length === 5 && ds.every(c => c.length <= 42));
  const k = (n, t, d, g) => M.tuanCua(ngaySo(luc(n, t, d, g)))?.k || '';
  assert.deepEqual([k(2026, 12, 27), k(2027, 1, 1, 23), k(2027, 1, 2, 0), k(2027, 1, 3, 23), k(2027, 1, 4, 0), k(2027, 1, 9), k(2027, 1, 16), k(2027, 1, 23), k(2027, 1, 31)], ['', '', 'vang', 'vang', '', 'bau', 'hoc', 'ren', 'vang']);
  const toi = (n, t, d) => M.tuanToi(ngaySo(luc(n, t, d))); assert.deepEqual([toi(2026, 12, 25), toi(2026, 12, 28).k, toi(2027, 1, 4).k, toi(2027, 1, 9).k], [null, 'vang', 'bau', 'hoc']);
  const S = banMoi(), R = rnd(3); Sa.luc(S); assert.equal(M.sangTuan(S, luc(2027, 1, 1), R), false); assert.equal(M.sangTuan(S, luc(2027, 1, 2), R), true); assert.equal(M.kTuan(S), 'vang'); assert.match(S.r.nv.join(), /Linh: “.*vàng/);
  assert.equal(M.sangTuan(S, luc(2027, 1, 3), R), false); M.sangTuan(S, luc(2027, 1, 4), R); assert.equal(M.kTuan(S), ''); M.sangTuan(S, luc(2027, 1, 3), R); assert.deepEqual([M.kTuan(S), S.r.nv.length], ['vang', 1]);
  gan(M.giayTuan('vang', luc(2027, 1, 1, 22), luc(2027, 1, 2, 3)), 3 * 3600); gan(M.giayTuan('vang', luc(2027, 1, 3, 20), luc(2027, 1, 4, 6)), 4 * 3600); assert.equal(M.giayTuan('bau', luc(2027, 1, 3, 20), luc(2027, 1, 4, 6)), 0);
  assert.deepEqual(docLuu(chuoiLuu(S)).tuan, S.tuan); const { tuan, ...cu } = banMoi(); assert.deepEqual(CHUYEN_DOI[32](cu).tuan, tuan); S.tuan = { k: 'la', bao: -1 }; assert.deepEqual(docLuu(chuoiLuu(S)).tuan, M.tuanMoi());
});
test('cuối tuần: vàng cộng chung, đồ rơi ×2, học nửa giá, cường hóa +10%', () => {
  const R = rnd(5), S = doi(2, R), h = S.thoSan[0]; dat(S, ''); const v = Sa.heVangRieng(h), g = giaHoc(h, 0), it = { en: 19, b: 0, o: 'wpn', k: 'rung' };
  dat(S, 'vang'); gan(Sa.heVangRieng(h), v + 1); assert.equal(giaHoc(h, 0), g); dat(S, 'hoc'); gan(Sa.heVangRieng(h), v); assert.equal(giaHoc(h, 0), Math.ceil(g / 2)); assert.equal(B.canCH(it).tiLe, .5);
  dat(S, 'ren'); gan(B.canCH(it).tiLe, .6); gan(B.canCH(it, true).tiLe, .7); gan(B.canCH({ ...it, en: 0 }).tiLe, 1);
  // đồ rơi: đo nhiều con, mọi hạng quái, cả thế giới cao (tỉ lệ vượt 100%), ban đêm
  for (const [hang, loai, tg] of [['thuong', 0, 0], ['tinhanh', 0, 0], ['thuong', 6, 50], ['thulinh', 6, 50]]) {
    const dem = k => { const S = doi(1, rnd(8)), h = S.thoSan[0], r = rnd(11); S.tg = tg; S.gio = 1000; dat(S, k); const m = { loai, hang, khu: 'rung', x: 0, y: 0 }; S.kho = {}; h.tui = {}; for (let i = 0; i < 4000; i++) { Sa.roiDo(S, m, h, r); S.r.tin.length = S.r.rung.bay.length = 0; } return [...Object.values(h.tui), ...Object.values(S.kho)].reduce((a, b) => a + b, 0); };
    gan(dem('bau') / dem(''), 2, .1);
  }
});
test('cuối tuần: vắng mặt chỉ tính phần giờ nằm trong cuối tuần, thu nhập ghi lúc có sự kiện không bị tính hai lần', () => {
  const lam = (k, nay, R = rnd(5)) => { const S = doi(1, R), h = S.thoSan[0]; h.tb = {}; dat(S, k); S.vang = 0; S.nhip = nhipMoi(); const x = k === 'vang' ? Sa.heVangRieng(h) / (Sa.heVangRieng(h) - 1) : 1; S.vang = 1000 * x; ghiNhip(S, 1000, 0, S.haQuai); S.nhip.nl['long.0'] = k === 'bau' ? 2000 : 1000; return [S, nhanVangMat(S, 4 * 3600, nay), 1 + 1 / (Sa.heVangRieng(h) - (k === 'vang' ? 1 : 0))]; };
  const thuong = lam('', luc(2027, 1, 6))[1]; assert.deepEqual([thuong.vang, thuong.nl['long.0'], thuong.tuan], [7200, 7200, null]);
  { const [, q, x] = lam('', luc(2027, 1, 2, 2)); gan(q.vang, 7200 * (1 + x) / 2, 1); assert.deepEqual([q.nl['long.0'], q.tuan], [7200, ['vang', 7200]]); }
  { const q = lam('', luc(2027, 1, 10, 12))[1]; assert.deepEqual([q.vang, q.nl['long.0'], q.tuan], [7200, 14400, ['bau', 14400]]); }
  gan(lam('vang', luc(2027, 1, 6))[1].vang, 7200, 2); assert.equal(lam('bau', luc(2027, 1, 6))[1].nl['long.0'], 7200); assert.equal(lam('bau', luc(2027, 1, 10))[1].nl['long.0'], 14400);
});
