// Sự kiện theo mùa: lịch, quái mùa, hộp quà, quầy quà, mũ, hết mùa.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as D from '../game/data/mua.js';
import { THU } from '../game/data/thucung.js';
import { tenVP } from '../game/data/trangbi.js';
import * as M from '../game/logic/mua.js';
import * as T from '../game/logic/thosan.js';
import * as Sa from '../game/logic/san.js';
import { ngaySo } from '../game/logic/nhiemvu.js';
import { nhanVangMat } from '../game/logic/vangmat.js';
import { banMoi, docLuu, chuoiLuu, CHUYEN_DOI } from '../game/logic/luu.js';
const rnd = s => () => (s = s * 16807 % 2147483647) / 2147483647, NC = ['hp', 'sat', 'mood', 'sta'], luc = (n, t, d, g = 12) => new Date(n, t - 1, d, g).getTime(), VP = 'tuyetbac.0';
const doc = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8'), day = S => S.thoSan.forEach(h => { const c = T.chiSo(h); for (const k of NC) h[k] = c[k]; });
function doi(n, R, cap = 30) { const S = banMoi(); S.da = 1e5; S.ct.hall = 7; S.tuHoc = false; S.vt.cho = 1e12; while (S.thoSan.length < n) T.trieuHoi(S, 1, R); S.den = 1e12; S.gio = 100; S.troi = { k: '', tu: 0 }; S.thoSan.forEach((h, i) => Object.assign(h, { o: 'tran', cap, nghe: ['war', 'arc', 'mag', 'kni', 'ass'][i % 5], vang: 0, tc: 0, khu: 'rung' })); day(S); T.buocTran(S, .1, R); S.thoSan.forEach(h => Object.assign(h.r, Sa.choSan(R, 'rung'), { c: 'rung', st: 'san', d: [], t: 1, noi: null, nghiC: 1e9 })); return S; }

test('mùa: số liệu khớp solieu-moi.js và game cũ, lịch ba mùa', () => {
  const N = new Function(doc('solieu-moi.js') + ';return SU_KIEN')(), cu = t => new Function(doc('solieu-cu.js').match(new RegExp(`\\nconst ${t}=.*?;\\r?\\n`))[0] + `;return ${t}`)();
  assert.deepEqual(D.LE, N.so); assert.deepEqual(D.QUAY.map(q => [q.id, q.sl, q.gia, q.max || 0]), N.quay); assert.deepEqual([[D.MUA.xmas.tu, D.MUA.xmas.den], ...['tet', 'moon'].map(k => [D.MUA[k].truoc, D.MUA[k].sau])], Object.values(N.ngay)); assert.deepEqual([D.MUNG_1, D.RAM_8], [cu('TET'), cu('TTH')]);
  for (const [k, v] of Object.entries(cu('EVT'))) assert.deepEqual([D.MUA[k].quai, D.MUA[k].mu, D.MUA[k].danhHieu], [v.n, v.hat, v.tt]); for (const k of D.DS_MUA) { assert.ok(THU[D.MUA[k].thu].mua && tenVP(D.MUA[k].vp + '.0')); for (const c of ['dau', 'het', 'hop']) for (const x of D.LOI_MUA[k][c]) assert.ok(x.length > 5 && x.length <= 62, x); }
  const ngay = s => Date.parse(s) / 864e5; assert.deepEqual(M.lichMua('xmas', 2026), [ngay('2026-12-18'), ngay('2027-01-05')]); assert.deepEqual(M.lichMua('tet', 2027), [ngay('2027-01-30'), ngay('2027-02-16')]); assert.deepEqual(M.lichMua('moon', 2027), [ngay('2027-09-08'), ngay('2027-09-22')]); assert.equal(M.lichMua('tet', 2040), null);
  assert.deepEqual(['2026-12-17', '2026-12-18', '2027-01-05', '2027-01-06', '2027-12-31'].map(s => M.muaCua(ngay(s))?.ma), [undefined, 'xmas-2026', 'xmas-2026', undefined, 'xmas-2027']);
});

test('mùa: bắt đầu, sang ngày, nhắc, kết thúc thì đổi vật phẩm thừa', () => {
  const S = banMoi(), R = rnd(5); Sa.luc(S); assert.equal(M.kMua(S), ''); assert.equal(M.sangMua(S, luc(2026, 12, 10), R), true); assert.equal(M.kMua(S), ''); assert.equal(M.moHop(S), null);
  M.sangMua(S, luc(2026, 12, 27), R); assert.deepEqual([S.mua.ma, M.conMua(S), S.r.nv.length], ['xmas-2026', 10, 1]); assert.equal(M.sangMua(S, luc(2026, 12, 27, 23), R), false);
  assert.deepEqual(M.moHop(S), { n: 10, mu: true }); assert.equal(M.moHop(S), null); assert.deepEqual([S.kho[VP], S.mua.mu.xmas], [10, 1]); assert.equal(M.themVPMua(S, 99), 40); assert.equal(M.themVPMua(S, 1), 0); assert.equal(S.kho[VP], 50);
  assert.equal(M.sangMua(S, luc(2026, 12, 26), R), false, 'lùi đồng hồ 1 ngày không mở lại hộp quà'); assert.equal(S.mua.hop, true);
  M.sangMua(S, luc(2026, 12, 28), R); assert.deepEqual([S.mua.quai, S.mua.hop, S.r.nv.length], [0, false, 1]); assert.deepEqual(M.moHop(S), { n: 10, mu: false }); M.sangMua(S, luc(2027, 1, 4), R); assert.deepEqual([S.r.nv.length, M.conMua(S)], [2, 2]); M.sangMua(S, luc(2027, 1, 5), R); assert.equal(S.r.nv.length, 2, 'chỉ nhắc một lần');
  S.kho[VP] = 63; M.sangMua(S, luc(2027, 1, 6), R); assert.deepEqual([S.mua.ma, S.kho[VP], S.kho['nangcap.0'], S.mua.mu.xmas], ['', undefined, 12, 1]); assert.match(S.r.nv.at(-1), /63 Bông Tuyết Bạc đổi thành 12 Đá Nâng Cấp/);
});

test('Tết: lì xì đầu năm từ mùng 1 tới mùng 3, thị trấn đứng chúc Tết', () => {
  const R = rnd(7), S = doi(4, R), [a, b, c, d] = S.thoSan, vao = (t, n) => M.sangMua(S, luc(2027, t, n), R); vao(1, 29); assert.equal(M.kMua(S), ''); vao(1, 30); assert.deepEqual([S.mua.ma, M.ngayTet(S)], ['tet-2027', -6]); vao(2, 5); let da = S.da; assert.deepEqual([M.ngayTet(S), M.moHop(S, R), S.da], [0, { n: 10, mu: true }, da]);
  S.thoSan.forEach(h => { h.r.noi = null; }); Object.assign(a.r, { c: 'tran', st: 'di', d: [{ x: a.r.x + 500, y: a.r.y }], dich: 'inn' }); Object.assign(b.r, { c: 'tran', st: 'ranh', t: 1 }); c.chet = true;
  vao(2, 6); assert.deepEqual([M.ngayTet(S), M.moHop(S, R), S.da - da], [1, { n: 10, mu: false, da: 20 }, 20]); assert.deepEqual(S.thoSan.map(h => D.LOI_THO_SAN.chucTet.includes(h.r.noi?.chu)), [true, true, false, true]); assert.ok(!d.r.chuc, 'người đang săn vẫn săn'); c.chet = false;
  const x = a.r.x; for (let i = 0; i < 60; i++) T.buocThoSan(S, .1, R); assert.equal(a.r.x, x); for (let i = 0; i < 20; i++) T.buocThoSan(S, .1, R); assert.ok(a.r.x > x, 'chúc xong đi tiếp'); a.r.chuc = 5; T.quyetDinh(S, a, R); assert.equal(a.r.chuc, 0, 'có lệnh thì đi ngay');
  vao(2, 8); assert.equal(M.moHop(S, R).da, 20); vao(2, 9); assert.equal(M.moHop(S, R).da, undefined); vao(2, 16); assert.equal(M.conMua(S), 1); vao(2, 17); assert.deepEqual([S.mua.ma, M.ngayTet(S), S.kho['lixi.0'], S.kho['nangcap.0']], ['', -99, undefined, 8]);
});

test('quái mùa: khoảng 1%, máu gấp 3, không đánh, trúng đòn thì chạy, hạ thì rơi vật phẩm', () => {
  const R = rnd(9), S = doi(5, R), h = S.thoSan[0], g = S.r.rung; M.sangMua(S, luc(2026, 12, 27), R);
  let n = 0; for (let i = 0; i < 20000; i++) { S.dem.fill(0); S.demTL.fill(0); g.quai.length = 0; if (Sa.sinhQuai(S, R).mua) n++; } assert.ok(n > 140 && n < 260, 'quái mùa ' + n); g.quai.length = 0; S.r.tin.length = 0;
  const thuong = Sa.sinhQuai(S, R, { loai: 0, hang: 'thuong' }), m = Sa.sinhQuai(S, R, { loai: 0, hang: 'thuong', mua: 'xmas' }); assert.equal(m.mhp, thuong.mhp * 3); assert.equal(Sa.tenQuai(m), 'Người Tuyết Lạc'); g.quai = [m];
  // không ăn % sát thương theo nhóm
  const c = T.chiSo(h), c2 = { ...c, nhom: [.5, 0, 0] }; assert.equal(Sa.nhanMT(h, m, c2), Sa.nhanMT(h, m, c)); assert.ok(Sa.nhanMT(h, thuong, c2) > Sa.nhanMT(h, thuong, c));
  // đứng sát người mà không ai mất máu; trúng đòn thì chạy
  m.hp = m.mhp = 1e9; Object.assign(m, { x: h.r.x + 20, y: h.r.y }); const hp = S.thoSan.map(h => h.hp); let chay = 0; g.sinh = 1e9; for (let i = 0; i < 300; i++) { S.gio += .05; Sa.buocKhu(S, .1, R); S.thoSan.forEach(h => Sa.buocSan(S, h, .1, R)); if (m.chay > 0) chay++; } S.thoSan.forEach((h, i) => assert.ok(h.hp >= hp[i])); assert.ok(m.hp < 1e9); assert.ok(chay > 60 && chay < 140, 'chạy ' + chay);
  const sk = [...S.sk.ha], dem = [...S.dem], ha = S.haQuai; m.st = { [h.id]: 1 }; m.hp = 0; h.hm = { xmas: 49 }; const vang = h.vang; Sa.haQuai(S, m, h, R); assert.deepEqual([S.kho[VP], S.haQuai - ha, h.hm.xmas, h.dh, M.danhHieu(h)], [1, 1, 50, 'xmas', 'Bạn Của Người Tuyết']); assert.ok(h.vang > vang); assert.deepEqual([S.sk.ha, S.dem], [sk, dem]);
  S.mua.quai = 40; Sa.haQuai(S, { ...m, st: { [h.id]: 1 } }, h, R); assert.equal(S.kho[VP], 1, 'đủ mức ngày thì không rơi nữa');
  // vắng mặt: 1% số quái hạ được, cũng tính vào mức ngày
  S.mua.quai = 0; S.nhip = { t: 100, vang: 0, ha: 50, xp: {}, nl: {} }; const k = nhanVangMat(S, 3600); assert.equal(k.ha, 900); assert.deepEqual([k.nl[VP], S.kho[VP], S.mua.quai], [9, 10, 9]); assert.equal(nhanVangMat(S, 36000).nl[VP], 31); assert.equal(nhanVangMat(S, 36000).nl[VP], undefined);
});

test('quầy quà, mũ, thú cưng của mùa, bản lưu', () => {
  const R = rnd(3), S = doi(2, R), [a, b] = S.thoSan; M.sangMua(S, luc(2026, 12, 27), R); S.kho[VP] = 4; assert.equal(M.muaQuay(S, 0), null); S.kho[VP] = 5; assert.equal(M.muaQuay(S, 0).id, 'nangcap.0'); assert.deepEqual([S.kho['nangcap.0'], S.kho[VP]], [1, undefined]);
  S.kho[VP] = 1000; for (const [i, q] of D.QUAY.entries()) { if (!q.max) continue; for (let j = 0; j < q.max; j++) assert.ok(M.muaQuay(S, i)); assert.equal(M.muaQuay(S, i), null, 'hết lượt'); } assert.equal(1000 - S.kho[VP], 475); assert.deepEqual([S.kho['sang.0'], S.kho['chia.0'], S.kho['sachah.0'], S.thu.co.pen], [30, 5, 1, [0, 3, 0]]);
  assert.equal(M.doiMu(S, a, 'xmas'), false); M.muaQuay(S, 3); assert.ok(M.doiMu(S, a, 'xmas')); assert.deepEqual([a.mu, S.mua.mu.xmas], ['xmas', 0]); assert.ok(D.LOI_THO_SAN.mu_xmas.includes(a.r.noi.chu)); M.muaQuay(S, 3); M.doiMu(S, b, 'xmas'); assert.ok(M.catMu(S, b)); assert.equal(S.mua.mu.xmas, 1);
  a.hm = { xmas: 60 }; a.dh = 'xmas'; b.hm = { xmas: 10 }; b.dh = 'xmas'; const L = docLuu(chuoiLuu(S)); assert.deepEqual(L.mua, S.mua); assert.deepEqual(L.thoSan.map(h => [h.mu, h.hm, h.dh]), [['xmas', { xmas: 60 }, 'xmas'], [undefined, { xmas: 10 }, undefined]]);
  S.mua = { ma: 'xxx-1', mu: { xmas: -3 }, da: 5 }; assert.deepEqual(docLuu(chuoiLuu(S)).mua, M.muaMoi()); const { mua, ...cu } = banMoi(); assert.deepEqual(CHUYEN_DOI[31](cu).mua, mua); T.choDi(S, a); assert.equal(a.mu, undefined);
  // đi dạo trong thị trấn vào mùa thì có câu nói riêng
  const V = doi(4, R); M.sangMua(V, luc(2026, 12, 27), R); assert.equal(V.mua.ngay, ngaySo(luc(2026, 12, 27))); V.thoSan.forEach(h => Object.assign(h.r, { c: 'tran', st: 'di' })); M.buocMua(V, 1e6, R); assert.ok(V.thoSan.every(h => D.LOI_THO_SAN.dao_xmas.includes(h.r.noi.chu)));
});
