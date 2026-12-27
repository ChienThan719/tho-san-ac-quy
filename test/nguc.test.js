// Ngục Sâu: số liệu, vào lượt, tầng, thưởng, phần cộng, thử thách tuần, Mũ và Đai, bản lưu.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as D from '../game/data/nguc.js';
import * as G from '../game/logic/nguc.js';
import * as T from '../game/logic/thosan.js';
import * as B from '../game/logic/trangbi.js';
import * as Bo from '../game/logic/boss.js';
import * as D6 from '../game/data/trangbi.js';
import { viecDuoc } from '../game/logic/nangdo.js';
import { doiDong, chonDong } from '../game/logic/doidong.js';
import { haQuai, sinhQuai, matMau, luc } from '../game/logic/san.js';
import { KHONG_REN, LOAI, tenVP } from '../game/data/trangbi.js';
import { banMoi, docLuu, chuoiLuu } from '../game/logic/luu.js';
const rnd = s => () => (s = s * 16807 % 2147483647) / 2147483647, NC = ['hp', 'sat', 'mood', 'sta'];
const M = new Function(readFileSync(new URL('../solieu-moi.js', import.meta.url), 'utf8').replace(/const NGUC/, 'var NGUC') + ';return NGUC')();
// đội gồm các nghề cho sẵn, sức đánh và máu nhân thêm bằng điểm cấp cao
function doi(nghe, cap = 60) {
  const R = rnd(5), S = banMoi(); S.ct.hall = 3; S.da = 1e4; T.trieuHoi(S, 10, R); S.thoSan = S.thoSan.filter(h => h.o === 'tran').slice(0, nghe.length);
  S.thoSan.forEach((h, i) => { Object.assign(h, { nghe: nghe[i], cap, tc: 0, sao: 5, tb: {} }); for (const k of NC) h[k] = T.chiSo(h)[k]; }); S.kho['chia.0'] = 3; S.ng.doi[0] = S.thoSan.map(h => h.id); return [S, R];
}
const toiCua = (S, R) => { for (let i = 0; i < 4000 && S.r.ng.luot && !S.r.ng.luot.vao; i++) T.buocTran(S, .1, R); };
const giet = (S, R) => { for (const m of S.r.ng.quai) m.hp = 0; T.buocTran(S, .1, R); };

test('số liệu khớp bản đã duyệt: bậc 0–5 cố định, từ bậc 6 theo 1% đội mạnh nhất', () => {
  assert.deepEqual([D.NGUC.tang, D.NGUC.doi, D.NGUC.chia, D.NGUC.hoi, D.NGUC.cong, D.NGUC.tuCong], [M.tang, M.doi, M.chia, M.hoi, M.cong, M.tuCong]); assert.deepEqual(D.QUAI_NG, M.quai.map(q => q.slice(0, 2)));
  M.quai.forEach(([hp, atk, chua], b) => { const t = G.soQuai(b, 1, 'thuong'); assert.deepEqual([t.hp, Math.round(t.atk)], [hp, atk]); assert.ok(Math.abs(G.soQuai(b, 50, 'chua').hp / chua - 1) < .03, 'Chúa bậc ' + b); });
  for (const b in M.mauChua) assert.equal(G.soQuai(+b, 50, 'chua').hp, M.mauChua[b]); assert.equal(G.soQuai(12, 50, 'chua').hp, 18.62e9); assert.equal(G.soQuai(6, 5, 'cai').hp, 163e6);
  assert.equal(G.soQuai(7, 1, 'thuong').atk / G.soQuai(6, 1, 'thuong').atk, 1.25); assert.deepEqual([1, 5, 14, 16, 49, 50].map(t => G.quaiTang(t).length), [6, 5, 7, 8, 11, 1]); assert.equal(D.DS_NHANH3.length, 15); assert.equal(tenVP('cothu.7'), 'Cổ Thư Ma Hóa Sư');
  assert.deepEqual([G.sachNg(4, 'cai').sach, G.sachNg(5, 'cai').sach, G.sachNg(12, 'chua').sach, G.sachNg(12, 'chua').toanNang], [0, 6000, 120000, 12000]);
});

test('Thủ lĩnh rơi chìa 30%; vào lượt tốn 1 chìa, người bận thì đội không tự vào, người chơi bấm thì đi luôn', () => {
  const [S, R] = doi(['kni', 'arc', 'mag', 'ass']), h = S.thoSan[0]; S.kho = {}; for (let i = 0; i < 2000; i++) { haQuai(S, sinhQuai(S, R, { loai: 0, hang: 'thulinh' }), h, R); S.r.tin = []; h.cap = 60; } assert.ok(Math.abs(S.kho['chia.0'] - 600) < 80, S.kho['chia.0']);
  S.kho = {}; assert.match(G.chanVao(S), /Hết Chìa/); S.kho['chia.0'] = 1; h.viec = { o: 'tree', t: 9 }; assert.match(G.chanVao(S, false, undefined, true), /thức tỉnh/); assert.equal(G.chanVao(S), ''); delete h.viec; h.sao = 0; S.tg = 1; assert.match(G.chanVao(S), /chưa thức tỉnh/); S.tg = 0;
  assert.ok(G.vaoNguc(S, R)); assert.equal(S.kho['chia.0'], undefined); assert.match(G.chanVao(S), /đang ở trong/); toiCua(S, R); assert.ok(S.r.ng.luot.vao); assert.equal(G.trongNg(S).length, 4); assert.equal(S.r.ng.quai.length, 6);
  // tắt game giữa lượt thì trả chìa, không giữ lượt
  const m = docLuu(chuoiLuu(S)); assert.equal(m.kho['chia.0'], 1); assert.equal(m.ng.dang, 0); G.rutLui(S, R); assert.equal(S.r.ng.luot, null); assert.equal(docLuu(chuoiLuu(S)).kho['chia.0'], undefined); assert.ok(S.thoSan.every(h => !h.r.bc && h.r.c === 'tran'));
});

test('qua tầng: hồi 30% HP, không hao no đủ, tự xuống tiếp hoặc đứng chờ; mốc và mở bậc', () => {
  const [S, R] = doi(['kni', 'arc', 'mag', 'ass']), h = S.thoSan[1]; S.tg = 1; delete S.kho['biphap.0']; G.vaoNguc(S, R); toiCua(S, R); const no = h.sat; h.hp = T.chiSo(h).hp * .5; for (const m of S.r.ng.quai) m.atk = 0; T.buocTran(S, 1, R); assert.equal(h.sat, no); h.hp = T.chiSo(h).hp * .5; giet(S, R); assert.ok(Math.abs(h.hp / T.chiSo(h).hp - .8) < .02);
  assert.deepEqual([G.daQua(S, 0), S.r.ng.luot.st], [1, 'nghi']); for (let i = 0; i < 20; i++) T.buocTran(S, .1, R); assert.equal(S.r.ng.luot.tang, 2); S.ng.auto = false; giet(S, R); for (let i = 0; i < 50; i++) T.buocTran(S, .1, R); assert.equal(S.r.ng.luot.st, 'doi'); assert.ok(G.danhTiep(S)); T.buocTran(S, .2, R); assert.equal(S.r.ng.luot.tang, 3);
  // Cai Ngục: đá quý lần đầu, đồ vào Kho
  S.ng.auto = true; const da = S.da; while (S.r.ng.luot.tang < 6) { for (const h of S.thoSan) h.hp = 1e9; if (S.r.ng.quai.length) giet(S, R); else T.buocTran(S, .1, R); } assert.equal(S.da - da, 10); assert.deepEqual([S.kho['nangcap.0'] >= 1, S.kho['bong.0'], S.kho['biphap.0'], S.kho['cothu.0']], [true, 1, undefined, undefined]);
  assert.deepEqual(G.mocCua(S, 0), [1]); S.ng.cao[0] = 10; assert.deepEqual(G.mocCua(S, 0), [1, 11]); assert.equal(G.tangDau(S), 11); S.ng.cao[0] = 23; S.ng.tu = 11; assert.equal(G.tangDau(S, 0), 11); S.ng.tu = 0; assert.equal(G.tangDau(S, 0), 24); assert.equal(G.bacCao(S), 0); S.ng.cao[0] = 50; assert.equal(G.bacCao(S), 1); S.ng.cao[1] = 50; assert.equal(G.bacCao(S), 1);
});

test('từ bậc 6 mỗi tầng mới cộng 0,5% ATK, DEF cả thị trấn; tầng cũ và bậc thấp thì không', () => {
  const [S, R] = doi(['kni', 'arc', 'mag', 'ass']), h = S.thoSan[0]; T.buocTran(S, .1, R); const c = T.chiSo(h); S.ng.cao = [50, 50, 50, 50, 50, 50, 20]; assert.equal(G.congTran(S), .1); T.buocTran(S, .1, R); const d = T.chiSo(h); assert.ok(Math.abs(d.atk / c.atk - 1.1) < .01 && Math.abs(d.def / c.def - 1.1) < .01); assert.equal(d.hp, c.hp);
  S.tg = 6; for (const x of S.thoSan) x.sao = 6; S.ng.bac = 6; S.ng.tu = 11; G.vaoNguc(S, R); toiCua(S, R); for (const m of S.r.ng.quai) m.atk = 0; giet(S, R); assert.equal(G.congTran(S), .1); S.r.ng.luot.tang = 21; S.r.ng.luot.st = 'danh'; giet(S, R); assert.equal(G.congTran(S), .105); assert.equal(S.r.ng.luot.moi, 1);
  const S2 = banMoi(); T.buocTran(S2, .1, R); assert.equal(T.CONG_TRAN.v, 0);
});

test('đánh thật: đội gục thì hết lượt, hết giờ thì ra; quái né, độc, Hiệp sĩ đỡ', () => {
  const [S, R] = doi(['kni', 'arc', 'mag', 'ass']); G.vaoNguc(S, R); toiCua(S, R); const L = S.r.ng.luot; let kni = 0, xa = 0; for (const m of S.r.ng.quai) m.hp = m.mhp = 1e12; for (let i = 0; i < 100 && S.r.ng.quai.length; i++) { T.buocTran(S, .1, R); for (const h of S.thoSan) h.hp = 1e9; for (const m of S.r.ng.quai) { m.hp = m.mhp; if (m.nham === S.thoSan[0].id) kni++; else xa++; } } assert.ok(kni > xa * 2, kni + ' ' + xa);
  const m = S.r.ng.quai[0]; m.ne = 1; const hp = m.hp; assert.equal(matMau(S, S.thoSan[1], m, T.chiSo(S.thoSan[1]), 0), 0); assert.equal(m.hp, hp);
  const h = S.thoSan[2]; for (const q of S.r.ng.quai) q.atk = 0; h.hp = T.chiSo(h).hp; h.r.doc = { t: 4, n: 1 }; for (let i = 0; i < 45; i++) T.buocTran(S, .1, R); assert.equal(h.r.doc, null); assert.ok(h.hp < T.chiSo(h).hp * .9 && h.hp > T.chiSo(h).hp * .8, h.hp / T.chiSo(h).hp);
  L.t = .05; T.buocTran(S, .1, R); assert.equal(S.r.ng.luot, null); assert.match(S.r.ng.kq.vi, /Hết giờ/);
  for (const h of S.thoSan) for (const k of NC) h[k] = T.chiSo(h)[k]; assert.ok(G.vaoNguc(S, R)); toiCua(S, R); for (let i = 0; i < 900 && S.r.ng.luot; i++) { for (const q of S.r.ng.quai) q.atk = 1e9; T.buocTran(S, .1, R); } assert.match(S.r.ng.kq.vi, /gục/); assert.equal(S.r.ng.kq.guc, 4);
});

test('thử thách tuần: mỗi ngày một lượt, không tốn chìa, dừng ở tầng 5; đổi Đai; gợi ý đội', () => {
  const [S, R] = doi(['arc', 'arc', 'mag', 'war']), nay = new Date(2026, 11, 22, 9).getTime(); assert.equal(S.thoSan[3].id, G.goiY(S)[0]); assert.equal(new Set([0, 1, 2, 3].map(i => G.luatTuan(nay + i * 7 * 864e5))).size, 4);
  const lay = [0, 1, 2, 3].map(i => nay + i * 7 * 864e5).find(t => G.luatTuan(t) === 3); assert.match(G.chanVao(S, true, lay), /3 người/); const khac = [0, 1].map(i => nay + i * 7 * 864e5).find(t => G.luatTuan(t) !== 3);
  assert.ok(G.vaoNguc(S, R, true, khac)); assert.equal(S.kho['chia.0'], 3); toiCua(S, R); while (S.r.ng.luot) { for (const h of S.thoSan) h.hp = 1e9; if (S.r.ng.quai.length) giet(S, R); else T.buocTran(S, .1, R); } assert.deepEqual([S.ng.huy, G.daQua(S, 0)], [1, 0]); assert.match(G.chanVao(S, true, khac), /Hôm nay/); assert.equal(G.chanVao(S, true, khac + 864e5), '');
  assert.equal(G.doiHuy(S, R), null); S.ng.huy = 5; const it = G.doiHuy(S, R); assert.equal(it.o, 'belt'); assert.ok(it.q >= 3); assert.equal(S.ng.huy, 0); assert.ok(S.tb.includes(it));
});

test('Mũ như Áo giáp, Đai như Dây chuyền, không rèn được; bản lưu cũ và dữ liệu hỏng', () => {
  const [S, R] = doi(['kni']), h = S.thoSan[0], mon = (o, k = 'dam') => ({ id: 1, k, o, l: 'thu', b: 2, q: 3, p: [3, 3, 3], en: 4 }); S.kho = { 'da.0': 1e5, 'nga.0': 1e5, 'khuyen.0': 1e5 };
  for (const [a, b] of [['helm', 'arm'], ['belt', 'nek']]) { assert.equal(B.chinh(mon(a)), B.chinh(mon(b))); assert.equal(B.giaTB(mon(a)), B.giaTB(mon(b))); assert.deepEqual(B.dongCua(mon(a)), B.dongCua(mon(b))); assert.ok(KHONG_REN[a]); assert.equal(B.ren(S, 'rung', a, 'thu', '', 1, R).length, 0); }
  const dai = G.taoDai(S, 7, R); assert.deepEqual([dai.k, dai.b, dai.p.length], ['nui', 5, B.dongCua(dai).length]); assert.ok(LOAI.nui.suc[dai.l]); B.mac(S, h, dai, T.chiSo); assert.equal(h.tb.belt.id, dai.id); assert.equal(docLuu(chuoiLuu(S)).thoSan[0].tb.belt.id, dai.id);
  const cu = JSON.parse(chuoiLuu(S)); cu.v = 16; delete cu.ng; assert.deepEqual(docLuu(JSON.stringify(cu)).ng, G.ngucMoi()); cu.v = 17; cu.kho = { 'cothu.14': 5, 'cothu.15': 5, 'chia.0': 2, 'long.7': 1 }; cu.ng = { cao: [99, 7, 'x'], doi: [[1, 1, 'a', 2, 3, 4, 5]], chon: 9, tu: 12, nhanh: 20, auto: false, huy: -1, dang: 2, ngay: '2026-12-23' };
  const m = docLuu(JSON.stringify(cu)); delete m.kho['biphap.0']; assert.deepEqual(m.kho, { 'cothu.14': 5, 'chia.0': 2 }); assert.deepEqual(m.ng, { ...G.ngucMoi(), cao: [0, 7, 0], doi: [[1, 2, 3, 4], [], []], auto: false });
});

test('Mũ, Đai Cự Thú bậc 6: 3 dòng, số như áo và dây chuyền, rơi đúng chỗ, đổi dòng, phân rã, bản lưu', () => {
  const { TB6: M } = new Function(readFileSync(new URL('../solieu-moi.js', import.meta.url), 'utf8') + ';return { TB6 }')(); assert.deepEqual([D6.SO_DONG_NHAT, D6.MU_HU.tu6, D6.DAI_CHUA], [M.soDongNhat, M.muTuTG, M.daiTuBac]);
  const [S, R] = doi(['kni', 'arc']), h = S.thoSan[0], ra = (tg, x) => { S.tg = tg; S.tb = []; luc(S).boss = { k: 'hu', m: { st: { [h.id]: 1 }, x: 0, y: 0 }, de: [] }; Bo.thangBoss(S, S.r.boss.m, h, x); return S.tb; };
  { let mu = 0; for (let i = 0; i < 400; i++) { const t = ra(6, R); if (t.length) { mu++; assert.deepEqual([t[0].k, t[0].o, t[0].b, t[0].d.length, new Set(t[0].d).size], ['thu', 'helm', 6, 3, 3]); } } assert.ok(mu > 40 && mu < 80, mu); } assert.deepEqual([ra(5, () => .01)[0].k, S.tb[0].b], ['nui', 5]);
  const mon = o => B.taoMon(S, { k: 'thu', o, l: 'tuy', b: 6 }, R), mu = mon('helm'), dai = mon('belt'); for (const it of [mu, dai]) it.q = 2; assert.deepEqual([B.chinh(mu), B.chinh(dai), B.giaTB(mu), B.giaTB(dai)], [M.giap.arm, M.trangSuc.so, M.gia.giap, M.gia.trangSuc]);
  assert.match(B.tenMon(mu) + B.moTaMon(mu), /Mũ Cự Thú.*\.$/); assert.equal(B.ren(S, 'thu', 'helm', 'tuy', '', 1, R).length, 0); B.mac(S, h, mu, T.chiSo); B.mac(S, h, dai, T.chiSo); assert.deepEqual(docLuu(chuoiLuu(S)).thoSan[0].tb.helm, JSON.parse(JSON.stringify(mu)));
  S.da = 100; const cu = [...mu.d]; assert.ok(!cu.includes(doiDong(S, h, mu, 1, R).d)); chonDong(h, mu, true, T.chiSo); assert.deepEqual([mu.d.length, mu.d[0], mu.d[2], S.da], [3, cu[0], cu[2], 60]); assert.deepEqual(viecDuoc(mu), ['than', 'pt', 'ta', 'doi']);
  S.tb = [{ ...dai, d: ['atk', 'atk'], p: [99] }]; const hong = docLuu(chuoiLuu({ ...S, thoSan: [] })).tb[0]; assert.deepEqual([hong.d.length, new Set(hong.d).size, hong.p.length], [3, 3, 3]); S.kho = {}; const it = mon('helm'); assert.deepEqual(B.phanRa(S, [it.id]).nl, { 'thachtinh.0': 2, 'thietbi.0': 150, 'tukhi.0': 150, 'magiap.0': 150 });
});

test('hạ Chúa Ngục từ bậc 6 được 1 Ngọc Truyền Kỳ và Đai Cự Thú', () => {
  for (const [b, n] of [[5, undefined], [6, 1]]) { const [S, R] = doi(['kni', 'arc', 'mag', 'ass']); S.tg = b; for (const h of S.thoSan) h.sao = b; S.ng.cao = [...Array(b).fill(50), 49]; S.ng.bac = b; S.kho = { 'chia.0': 1 }; assert.ok(G.vaoNguc(S, R), G.chanVao(S)); toiCua(S, R); assert.equal(S.r.ng.luot.tang, 50); giet(S, R); assert.equal(S.kho['ngoctk.0'], n, 'bậc ' + b); assert.deepEqual(S.tb.map(it => [it.o, it.k, it.b]), [['belt', b > 5 ? 'thu' : 'nui', b]]); }
});
