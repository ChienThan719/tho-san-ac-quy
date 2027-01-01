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
  const L = docLuu(chuoiLuu(S)), l = L.thoSan[0]; assert.equal(l.viec.o, 'tree'); T.buocTran(L, .1, R); assert.equal(l.r.st, 'trong'); nhanVangMat(L, 300); assert.ok(Math.abs(l.viec.t - 300) < 2); nhanVangMat(L, 400); assert.deepEqual([l.viec, l.sao, l.cap], [undefined, 1, 1]); { const P = docLuu(chuoiLuu({ ...S, thoSan: [{ ...h, o: 'cho' }] })).thoSan[0]; assert.equal(P.viec.o, 'tree', 'về Phòng chờ vẫn giữ việc đang tạm dừng'); }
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

// --- Đợt 11a: bốn công trình mới, Tiệm thuốc ---
const M11 = () => new Function(readFileSync(new URL('../solieu-moi.js', import.meta.url), 'utf8') + ';return {THUOC,NANG_THUOC,TTC4GIA}')();
const motNguoi = async (nghe = 'arc') => { const S = banMoi(); let s = 5; const R = () => (s = s * 16807 % 2147483647) / 2147483647; S.den = 1e12; T.trieuHoi(S, 1, R); const h = S.thoSan[0]; Object.assign(h, { nghe, tc: 0, cap: 50 }); const c = T.chiSo(h); for (const k of ['hp', 'sat', 'mood', 'sta']) h[k] = c[k]; return [S, h, R]; };
test('bốn công trình: giá, mở theo Tòa thị chính, cộng chung với % khác, lưu và đọc lại', async () => {
  const C = await import('../game/logic/nangct.js'), N = await import('../game/logic/san.js'), M = M11(), [S, h, R] = await motNguoi();
  assert.equal(C.xetCS(S, 'stele', 1).duoc, false); S.vang = 1e12; assert.equal(C.nangCS(S, 'bank', 0), 0); S.ct.hall = 7;
  for (const n of [1, 2, 50, 200]) { S.cs.bank[0] = n - 1; assert.equal(C.xetCS(S, 'bank', 0).gia, M.TTC4GIA(n)); } assert.deepEqual([C.nangCS(S, 'bank', 0, 10), S.cs.bank[0], C.xetCS(S, 'bank', 0).duoc], [1, 200, false]);
  S.vang = 1500; S.cs.stele[1] = 0; assert.equal(C.nangCS(S, 'stele', 1), 1); assert.equal(S.vang, 500); assert.equal(C.nangCS(S, 'stele', 1), 0);
  T.datCong(S); const a0 = (S.cs.stele[1] = 0, T.datCong(S), T.chiSo(h)); S.ng.cao = [0, 0, 0, 0, 0, 0, 20]; S.cs.stele = [300, 300, 300]; S.cs.spring = [200, 200, 200]; T.datCong(S); const c = T.chiSo(h);
  assert.ok(Math.abs(c.atk / a0.atk - 1.6) < .01, 'Ngục 10% và Bia đá 50% cộng lại, không nhân'); assert.ok(Math.abs(c.hp / a0.hp - 1.35) < .01 && Math.abs(c.sat / a0.sat - 1.35) < .01 && Math.abs(c.def / a0.def - 1.45) < .02); assert.ok(Math.abs(c.cdmg - a0.cdmg - 50) < .01 && Math.abs(c.spd - a0.spd - 60 * (c.spd - a0.spd) / 60) < .01 && c.spd > a0.spd); assert.equal(c.atkGoc, a0.atkGoc);
  S.cs.library = [200, 200, 200]; T.datCong(S); h.cap = 1; h.xp = 0; N.nhanEXP(S, h, 4); assert.ok(Math.abs(h.xp - 4 * 2.095) < .01); assert.ok(Math.abs(N.heVangRieng(h) - 1.35) < 1e-9); assert.equal(C.themSach(300, () => 0), 405); assert.deepEqual([C.themVien('cuong.0', () => .9), C.themVien('sang.0', () => 0)], [0, 0]); S.cs.bank[1] = 200; T.datCong(S); assert.deepEqual([C.themVien('cuong.0', () => .34), C.themVien('cuong.0', () => .36)], [1, 0]);
  h.hp = T.chiSo(h).hp; const L = docLuu(chuoiLuu(S)); assert.deepEqual(L.cs, S.cs); assert.equal(L.thoSan[0].hp, h.hp, 'HP cao hơn nhờ công trình không bị cắt khi đọc lại'); S.cs.bank = [999, -1, 'x']; assert.deepEqual(docLuu(chuoiLuu(S)).cs.bank, [200, 0, 0]);
  T.datCong(banMoi()); assert.deepEqual(T.CONG_TRAN.p, {});
});
test('Tiệm thuốc: số liệu, pha, mua có chừa tiền, tự uống, nâng cấp', async () => {
  const D = await import('../game/data/thuoc.js'), P = await import('../game/logic/thuoc.js'), N = await import('../game/logic/san.js'), M = M11(), [S, h, R] = await motNguoi();
  assert.deepEqual(D.NANG_THUOC, M.NANG_THUOC); assert.deepEqual([D.THUOC.mau.hp, D.THUOC.tocDo.x, D.THUOC.sucManh.he, D.THUOC.phongNgu.he, D.THUOC.mayMan.tg], [M.THUOC.mau.hp, M.THUOC.tocDo.tocDanhVaChayX, M.THUOC.sucManh.atk, M.THUOC.phongNgu.def, M.THUOC.mayMan.tg]); for (const k of D.DS_THUOC) assert.deepEqual([D.THUOC[k].ten, D.THUOC[k].cd], [M.THUOC[k].n, M.THUOC[k].cd]); assert.equal(D.MANG_THUOC.mang, M.THUOC.toiDaMoiLoai);
  // pha: bậc theo cấp tiệm, tự pha chừa 50 nguyên liệu, chỉ pha loại đang bật
  S.ct.hall = S.ct.shop = 2; S.kho = { 'long.1': 200, 'da.2': 60, 'long.3': 500 }; assert.equal(P.pha(S, 'mau', 3, 1), false); P.buocThuoc(S); assert.deepEqual(S.thuoc.co.mau, [0, 20, 0, 0, 0, 0]); assert.deepEqual([S.kho['long.1'], S.kho['da.2'], S.thuoc.co.tocDo[1]], [160, 60, 0]); assert.ok(P.pha(S, 'mau', 2, 3)); assert.equal(S.kho['da.2'], undefined);
  // mua: bậc cao nhất đủ tiền sau khi chừa 5 lượt dịch vụ; lệnh của người chơi thì không chừa
  h.vang = 449 + 270; assert.equal(P.nenMua(S, h), false); h.vang = 450 + 810 + 270; assert.ok(P.nenMua(S, h)); assert.equal(P.muaThuoc(S, h, P.giuLai(S)), 2); assert.deepEqual([h.chai.mau, h.vang], [[2, 1], 450]); h.vang = 1e6; P.muaThuoc(S, h, 0); assert.equal(h.chai.mau.length, 5); assert.equal(P.nenMua(S, h), false); assert.equal(P.muaThuoc(S, h, 0), 0);
  // uống: dưới 40% HP, chai bậc cao trước, chờ 20 giây; thuốc tăng sức chỉ khi gặp địch lớn
  N.luc(S); h.r = { x: 0, y: 0, c: 'rung', st: 'san', noi: {} }; const c = { hp: 1e6 }; h.hp = 5e5; P.uongThuoc(S, h, c, R); assert.equal(h.hp, 5e5); h.hp = 3e5; P.uongThuoc(S, h, c, R); P.uongThuoc(S, h, c, R); assert.equal(h.hp, 332000); assert.equal(h.chai.mau.length, 4); P.troiThuoc(h.r, 20); S.thuoc.cap = 50; P.uongThuoc(S, h, c, R); assert.equal(h.hp, 332000 + 32000 * 11);
  h.chai = { sucManh: [5], mayMan: [0], tocDo: [5], phongNgu: [5] }; P.uongThuoc(S, h, c, R); assert.deepEqual(Object.keys(h.r.thuoc), ['mayMan']); assert.equal(P.heNhat(h), 2); const a = T.chiSo(h); S.r.rung.quai.push({ id: 7, hp: 1, hang: 'thulinh' }); h.r.mt = 7; P.uongThuoc(S, h, c, R); const b = T.chiSo(h); assert.ok(Math.abs(b.atk / a.atk - 1.35) < .01 && Math.abs(b.def / a.def - 1.35) < .02 && Math.abs(a.aspd / b.aspd - 1.35) < .01 && Math.abs(b.spd / a.spd - 1.35) < .01); assert.equal(b.aspdGoc, a.aspdGoc); P.troiThuoc(h.r, 15.1); assert.equal(T.chiSo(h).atk, a.atk);
  // nâng cấp thuốc: tổng giá; bản lưu
  S.thuoc.cap = 0; S.vang = 1e9; assert.equal(P.nangThuoc(S, 25), 25); assert.ok(Math.abs(1e9 - S.vang - 731059) < 20); h.chai = { mau: [2, 9, 1, 1, 1, 1, 1], la: [1] }; S.thuoc.bat.sucManh = true; const L = docLuu(chuoiLuu(S)); assert.deepEqual(L.thuoc, S.thuoc); assert.deepEqual(L.thoSan[0].chai, { mau: [2, 1, 1, 1, 1] });
});
test('thợ săn tự ghé Tiệm thuốc khi đủ tiền rồi mới đi săn', async () => {
  const [S, h, R] = await motNguoi(); h.vang = 5000; let mua = false; for (let i = 0; i < 1200 && h.r?.st !== 'san'; i++) { T.buocTran(S, .1, R); if (h.r.dich === 'shop' && h.r.st === 'trong') { mua = true; assert.equal(T.trangThai(h), 'Đang mua thuốc'); } }
  assert.ok(mua); assert.equal(h.r.st, 'san'); assert.equal(h.chai.mau.length, 5); assert.ok(h.vang >= 450);
});

// --- Đợt 11b: Bảng tin làng, Danh vọng ---
test('Bảng tin làng: lời lấy đúng game cũ, đếm quái, nộp, chuyện 3 bước, đổi, lưu', async () => {
  const D = await import('../game/data/bangtin.js'), Q = await import('../game/logic/bangtin.js'), [S, h, R] = await motNguoi(), cu = new Function(readFileSync(new URL('../solieu-cu.js', import.meta.url), 'utf8').match(/\nconst VQN=[\s\S]*?\nconst VQSG=\d+;/)[0] + ';return {VQN,VQC,VQR,VQS,VQSM,VQSG}')(), B = D.BANG_TIN;
  const M = new Function(readFileSync(new URL('../solieu-moi.js', import.meta.url), 'utf8') + ';return BANG_TIN')(); assert.deepEqual(B, M); assert.deepEqual([B.cho * 1e3, B.doi * 1e3, B.heChuyen, B.daChuyen], [cu.VQC, cu.VQR, cu.VQSM, cu.VQSG]);
  assert.deepEqual(D.DAN_LANG.map(d => [d.ten, ...d.loi]), cu.VQN); assert.deepEqual(D.CHUYEN.map(c => [...c.buoc, c.camOn]), cu.VQS);
  h.cap = 50; Q.buocBT(S, .1, R); assert.equal(S.bt.o.filter(q => q.loai).length, 3); assert.equal(S.bt.o.filter(q => q.ch).length, 1); assert.equal(new Set(S.bt.o.map(q => q.ai)).size, 3); assert.ok(S.bt.o.every(q => q.khu === 'dam' && q.vang === 500));
  // đếm quái: đúng khu; Tinh anh tính cho cả hai loại
  const o = (loai, them) => ({ ai: 0, loai, khu: 'rung', can: B[loai], co: 0, treo: 0, ch: false, vang: 500, ...them }); N.luc(S); S.bt.o = [o('hunt'), o('str', { ai: 1 }), o('mat', { ai: 2, nl: 'long.0' })];
  const ha = (hang, khu = 'rung') => { const m = N.sinhQuai(S, R, { loai: khu === 'rung' ? 0 : 2, hang }, khu); m.st = { [h.id]: 1 }; N.haQuai(S, m, h, R); }; ha('thuong'); ha('thuong', 'dam'); ha('tinhanh'); ha('thulinh'); assert.deepEqual(S.bt.o.map(q => q.co), [3, 1, 0]); ha('tinhanh'); ha('tinhanh'); ha('tinhanh'); assert.equal(S.bt.o[1].co, 3); assert.ok(Q.coXong(S));
  // nhận quà: yêu cầu thường
  const v = S.vang, d = S.da; assert.equal(Q.nhanYC(S, 0), null); assert.deepEqual(Q.nhanYC(S, 1), { ten: 'Ông Năm thợ mộc', dv: 5, da: 5, vang: 500 }); assert.deepEqual([S.dv, S.da - d, S.vang - v, S.bt.o[1]], [5, 5, 500, { cho: 600 }]); assert.equal(Q.nhanYC(S, 1), null);
  S.kho = { 'long.0': 29, 'long.1': 99 }; assert.equal(Q.nhanYC(S, 2), null); S.kho['long.0'] = 30; assert.ok(Q.nhanYC(S, 2)); assert.deepEqual(S.kho, { 'long.1': 99 });
  // đổi sau 1 giờ, chờ 10 phút; vắng mặt cũng tính
  assert.equal(Q.doiYC(S, 0, R), false); nhanVangMat(S, 599); assert.ok(!S.bt.o[1].loai); nhanVangMat(S, 3001); Q.buocBT(S, .1, R); assert.ok(S.bt.o.every(q => q.loai)); assert.ok(Q.doiYC(S, 0, R)); assert.deepEqual([S.bt.o[0].treo, S.bt.o[0].ch], [0, false]);
  // trọn một chuyện: ×1,5, bước cuối thêm 150 đá quý, một lần
  S.bt = Q.btMoi(); S.bt.chuyen[3] = 2; S.bt.ai = 3; S.bt.o = [Q.taoYC(S, R), { cho: 9 }, { cho: 9 }]; assert.deepEqual([S.bt.o[0].ai, S.bt.o[0].loai, S.bt.o[0].ch], [3, 'mat', true]); S.kho[S.bt.o[0].nl] = 30; const t = Q.nhanYC(S, 0); assert.deepEqual([t.dv, t.da, t.vang, t.camOn, S.bt.chuyen[3], S.bt.ai], [8, 158, 750, D.CHUYEN[3].camOn, 3, -1]);
  S.bt.chuyen.fill(3); assert.equal(Q.taoYC(S, R).ch, false);
  // thưởng vàng theo thu nhập 3 phút; bản lưu
  S.nhip.t = 60; S.nhip.vang = 1e5; assert.equal(Q.taoYC(S, R).vang, 3e5); S.nhip.vang = -5; assert.equal(Q.taoYC(S, R).vang, 500);
  S.bt.o[0] = Q.taoYC(S, R); const L = docLuu(chuoiLuu(S)); assert.deepEqual([L.bt, L.dv], [S.bt, S.dv]); S.bt.o[0] = { ai: 99, loai: 'mat' }; S.bt.chuyen = 'x'; const X = docLuu(chuoiLuu(S)); assert.deepEqual([X.bt.o[0], X.bt.chuyen], [{ cho: 0 }, [0, 0, 0, 0, 0, 0, 0]]);
});
test('Danh vọng: giá, 9 nút có tác dụng, cộng chung với % khác', async () => {
  const D = await import('../game/data/danhvong.js'), V = await import('../game/logic/danhvong.js'), M = new Function(readFileSync(new URL('../solieu-moi.js', import.meta.url), 'utf8') + ';return DANH_VONG')(), [S, h, R] = await motNguoi(); assert.deepEqual(Object.fromEntries(Object.entries(D.NUT_DV).map(([k, n]) => [k, [n.moi, n.max]])), M.nut); assert.equal(D.GIA_DV, M.gia);
  T.datCong(S); const c = T.chiSo(h), hao = T.hao(h, c, 'satD'), haoS = T.hao(h, c, 'staD'), vang0 = N.heVangRieng(h), cho = T.choTrong(S), gia = xetNang(S, 'hall').vang; assert.equal(V.nangDV(S, 'atk'), false); S.dv = 2230; for (const k in D.NUT_DV) while (V.nangDV(S, k)); assert.equal(S.dv, 0); assert.ok(Object.keys(D.NUT_DV).every(k => V.xetDV(S, k).het));
  S.ct.hall = 7; S.cs.stele[1] = 300; T.datCong(S); const d = T.chiSo(h); assert.ok(Math.abs(d.atk / c.atk - 1.6) < .01, 'Bia đá 50% và Danh vọng 10% cộng lại'); assert.ok(Math.abs(d.def / c.def - 1.1) < .02);
  assert.ok(Math.abs(hao - T.hao(h, d, 'satD') - .3) < 1e-9); assert.equal(T.hao(h, d, 'staD'), haoS); assert.ok(Math.abs(N.heVangRieng(h) - vang0 - .2) < 1e-9); S.ct.hall = 0; assert.equal(T.choTrong(S), cho + 3); assert.equal(xetNang(S, 'hall').vang, gia * .6);
  N.luc(S); S.thue = 0; const m = N.sinhQuai(S, R, { loai: 0, hang: 'thuong' }, 'rung'); m.st = { [h.id]: 1 }; h.cap = 1; h.xp = 0; N.haQuai(S, m, h, R); assert.ok(Math.abs(S.thue - 6 * 1.3) < 1e-9);
  // Nhà trọ hồi nhiều hơn 50%
  const ngu = p => { S.cay.hoiSta = p; h.r = null; h.chet = false; Object.assign(h, { hp: d.hp, sat: d.sat, mood: d.mood, sta: 1 }); S.bep.inn.co = [0, 0, 0, 0, 0, 0]; let x = 0; for (let i = 0; i < 1200; i++) { const s = h.sta; T.buocTran(S, .1, R); if (h.r.dich === 'inn' && h.r.st === 'trong' && h.sta < T.chiSo(h).sta) x = Math.max(x, h.sta - s); } return x; }; const a = ngu(0), b = ngu(10); assert.ok(a > 0 && Math.abs(b / a - 1.5) < .01, a + ' ' + b);
  assert.deepEqual(docLuu(chuoiLuu(S)).cay, S.cay); S.cay = { atk: 99, x: 1 }; assert.deepEqual(docLuu(chuoiLuu(S)).cay, { ...V.cayMoi(), atk: 10 }); T.datCong(banMoi()); assert.deepEqual(T.CONG_TRAN.p, {});
});

// --- Đợt 11c: thú cưng ---
test('thú cưng: số liệu, ấp trứng cả lúc vắng mặt, ghép, giao cho thợ săn', async () => {
  const D = await import('../game/data/thucung.js'), Q = await import('../game/logic/thucung.js'), [S, h, R] = await motNguoi(), M = new Function(readFileSync(new URL('../solieu-moi.js', import.meta.url), 'utf8') + ';return THU_CUNG')(); assert.deepEqual(D.TRUNG, M.trung); assert.deepEqual(Object.fromEntries(Object.entries(D.THU).map(([k, t]) => [k, [t.cs, ...t.so]])), M.thu);
  const cu = new Function(readFileSync(new URL('../solieu-cu.js', import.meta.url), 'utf8').match(/\nconst PETS=.*?;\r?\n/)[0] + ';return PETS')(); for (const k of D.DS_THU.filter(k => !D.THU[k].ruong)) assert.deepEqual([D.THU[k].ten, D.THU[k].so.map(x => Math.round(x * 100))], [cu[k][0], cu[k][3]]);
  const tong = () => Q.soThu(S); Q.apTrung(S, 1e4, R); assert.equal(tong(), 0); S.kho['trung.0'] = 3; Q.buocThu(S, .1, R); assert.deepEqual([S.kho['trung.0'], Math.round(S.thu.ap)], [2, 1800]); Q.buocThu(S, 1799, R); assert.equal(tong(), 0); nhanVangMat(S, 1801); assert.deepEqual([tong(), S.kho['trung.0']], [2, undefined]); assert.ok(S.thu.ap > 1799 && S.thu.ap <= 1800); nhanVangMat(S, 9e4); assert.deepEqual([tong(), S.thu.ap], [3, 0]);
  // tỉ lệ nở
  const X = { thu: Q.thuMoi() }, dem = [0, 0, 0]; for (let i = 0; i < 20000; i++) dem[Q.noTrung(X, R).b]++; [.7, .25, .05].forEach((p, b) => assert.ok(Math.abs(dem[b] / 20000 - p) < .015, b + ' ' + dem[b])); assert.ok(D.DS_THU.every(k => D.THU[k].mua || D.THU[k].ruong ? !X.thu.co[k].some(Boolean) : Math.abs(X.thu.co[k].reduce((a, b) => a + b) / 20000 - .2) < .015));
  // ghép
  S.thu = Q.thuMoi(); S.thu.co.wolf = [4, 2, 0]; assert.deepEqual(Q.ghepThu(S, 'wolf', 0), { l: 'wolf', b: 1 }); assert.deepEqual(Q.ghepThu(S, 'wolf', 1), { l: 'wolf', b: 2 }); assert.deepEqual(S.thu.co.wolf, [1, 0, 1]); assert.equal(Q.ghepThu(S, 'wolf', 0), null); S.thu.co.wolf[2] = 3; assert.equal(Q.ghepThu(S, 'wolf', 2), null); S.thu.co.wolf = [1, 0, 1];
  { const X = { thu: Q.thuMoi() }; X.thu.co.cat = [10, 1, 0]; X.thu.co.doi = [7, 0, 2]; X.thu.co.tur = [2, 2, 5]; assert.deepEqual(Q.ghepHet(X), [{ l: 'cat', b: 2, n: 1 }, { l: 'doi', b: 1, n: 2 }]); assert.deepEqual([X.thu.co.cat, X.thu.co.doi, X.thu.co.tur], [[1, 1, 1], [1, 2, 2], [2, 2, 5]]); assert.deepEqual(Q.ghepHet(X), []); }
  // giao, đổi, cất; % cộng chung với Danh vọng
  T.datCong(S); const c = T.chiSo(h); S.cay.atk = 10; T.datCong(S); assert.ok(Q.giaoThu(S, h, 'wolf', 2, R)); assert.equal(Q.giaoThu(S, h, 'wolf', 2, R), false); assert.ok(Math.abs(T.chiSo(h).atk / c.atk - 1.25) < .01, 'Sói 15% và Danh vọng 10% cộng lại'); assert.ok(Q.giaoThu(S, h, 'wolf', 0, R)); assert.deepEqual([S.thu.co.wolf, h.thu], [[0, 0, 1], { l: 'wolf', b: 0 }]);
  const voi = (l, b) => { h.thu = { l, b }; return T.chiSo(h); }; delete h.thu; const k = T.chiSo(h); assert.ok(Math.abs(voi('tur', 1).def / k.def - 1.1) < .02); assert.ok(Math.abs(voi('owl', 2).crit - k.crit - 9) < 1e-9); assert.ok(voi('cat', 2).aspd < k.aspd); assert.ok(voi('rab', 0).spd > k.spd);
  // bản lưu, rời thị trấn thì thú về Kho
  h.thu = { l: 'rab', b: 1 }; S.kho['trung.0'] = 2; S.thu.ap = 77; const L = docLuu(chuoiLuu(S)); assert.deepEqual([L.thu, L.thoSan[0].thu, L.kho['trung.0']], [S.thu, h.thu, 2]); assert.ok(T.choDi(S, h)); assert.equal(S.thu.co.rab[1], 1);
  const hong = JSON.parse(chuoiLuu(L)); hong.thu = { ap: 'x', co: { wolf: [-1, 2.5, 3] } }; hong.thoSan[0].thu = { l: 'rong', b: 9 }; const Y = docLuu(JSON.stringify(hong)); assert.deepEqual([Y.thu.ap, Y.thu.co.wolf, Y.thoSan[0].thu], [0, [0, 0, 3], undefined]); T.datCong(banMoi());
});

// --- Đợt 12: nhiệm vụ ngày ---
test('nhiệm vụ ngày: số liệu, ra việc làm được, đếm đúng chỗ, nhận quà, đổi, sang ngày', async () => {
  const D = await import('../game/data/nhiemvu.js'), Q = await import('../game/logic/nhiemvu.js'), [S, h, R] = await motNguoi(), M = new Function(readFileSync(new URL('../solieu-moi.js', import.meta.url), 'utf8') + ';return NHIEM_VU')(), CT = await import('../game/logic/nangct.js'), BT = await import('../game/logic/bangtin.js');
  assert.deepEqual([D.NV, Object.fromEntries(Object.entries(D.VIEC).map(([k, v]) => [k, v.can]))], [M.so, M.viec]); const cu = readFileSync(new URL('../solieu-cu.js', import.meta.url), 'utf8').match(/\nconst DQP=(.*)/)[1]; for (const k of ['kill', 'el', 'ld', 'sum', 'sk', 'en', 'cr', 'dg']) assert.equal(D.VIEC[k].can, +cu.match(new RegExp("'" + k + "','[^']*',(\\d+)"))[1]); assert.ok(Object.values(D.LOI_NV).every(l => l.length === 8 && l.every(c => c.length <= 60)));
  const t0 = new Date(2027, 0, 5, 8).getTime(), NGAY = 864e5, ma = () => S.nv.ds.map(q => q.k), nhom = g => ma().filter(k => D.VIEC[k].nhom === g).length, sang = nay => { S.dd.nhan = true; return Q.sangNgay(S, nay, R); };
  // chưa hạ boss, chưa có đồ, hết chìa và đã đánh thử thách: các việc đó không ra
  h.kn = [10, 5, 10]; h.n2 = { i: 0, cap: 30 }; for (let i = 0; i < 40; i++) { S.ng.ngay = new Date(Q.ngaySo(t0 + i * NGAY) * NGAY).toISOString().slice(0, 10); const truoc = ma(); assert.ok(sang(t0 + i * NGAY)); assert.deepEqual([nhom('san'), nhom('tran'), new Set(ma()).size], [2, 3, 5]); assert.ok(!ma().some(k => ['boss', 'dg', 'en', 'sk', 'ct', 'th'].includes(k)), ma().join()); assert.ok(ma().some(k => !truoc.includes(k))); }
  // làm được thì có lúc ra
  S.nv.boss = true; S.kho['chia.0'] = 1; h.tb.wpn = { id: 1, k: 'rung', o: 'wpn', l: 'cong', n: h.nghe, b: 0, q: 0, en: 0, p: [1] }; h.n2.cap = 1; S.ct.hall = 1; const thay = new Set(); for (let i = 40; i < 90; i++) { sang(t0 + i * NGAY); ma().forEach(k => thay.add(k)); } assert.equal(thay.size, Object.keys(D.VIEC).length, [...thay].join());
  assert.equal(S.nv.bu, null); const nay = t0 + 100 * NGAY; assert.equal(Q.conGiay(nay), 16 * 3600); sang(nay); assert.equal(sang(nay + 15 * 36e5), false); assert.equal(sang(nay - NGAY), false, 'lùi đồng hồ'); assert.equal(S.nv.ngay, Q.ngaySo(nay));
  // đếm ở đúng chỗ
  const dat = (...ks) => { S.nv.ds = ks.map(k => ({ k, co: 0, nhan: false })); }, co = () => S.nv.ds.map(q => q.co); dat('kill', 'el', 'ld'); const ha = hang => { const m = N.sinhQuai(S, R, { loai: 0, hang }, 'rung'); m.st = { [h.id]: 1 }; N.haQuai(S, m, h, R); }; N.luc(S).nv = []; ha('thuong'); ha('tinhanh'); ha('thulinh'); assert.deepEqual(co(), [3, 1, 1]); assert.match(S.r.nv.join(), /^Xong nhiệm vụ: Hạ 1 Thủ lĩnh\. Linh: “[^“”]+”$/);
  dat('sum', 'sk', 'cr', 'ct'); S.da = 100; T.trieuHoi(S, 1, R); const H = await import('../game/logic/hocvien.js'); h.hoc = 3; H.xongHoc(S, h, R); S.kho = { 'long.0': 900, 'nanh.0': 900, 'mat.0': 900, 'da.0': 900, 'cuong.0': 99 }; assert.equal(B.ren(S, 'rung', 'arm', 'cong', null, 2, R).length, 2); S.vang = 1e6; assert.ok(CT.nangCS(S, 'bank', 0, 1)); assert.deepEqual(co(), [1, 1, 1, 1]);
  dat('en', 'bt'); h.vang = 1e6; assert.ok(B.cuongHoa(S, h, h.tb.wpn, false, T.chiSo, () => 0).duoc); B.cuongHoa(S, h, h.tb.wpn, false, T.chiSo, () => .9999); S.kho['long.0'] = 30; S.bt.o[0] = { ai: 0, loai: 'mat', nl: 'long.0', khu: 'rung', can: 30, co: 0, treo: 0, ch: false, vang: 500 }; assert.ok(BT.nhanYC(S, 0)); assert.ok(co()[0] >= 1 && co()[1] === 1);
  // nhận từng cái, nhận hết, mở rương một lần
  dat('kill', 'el', 'sum', 'cr', 'bt'); S.nv.ruong = false; Object.assign(S, { da: 0, tinhThe: 0, vang: 0 }); S.nhip = { t: 60, vang: 1234, ha: 0, xp: {}, nl: {} }; assert.deepEqual([Q.nhanNV(S, 0), Q.moRuong(S), Q.coQuaNV(S)], [0, null, false]); S.nv.ds.forEach(q => { q.co = D.VIEC[q.k].can; }); assert.ok(Q.coQuaNV(S)); assert.deepEqual([Q.nhanNV(S, 1), Q.nhanNV(S, 1), Q.moRuong(S), Q.nhanNV(S), S.da], [10, 0, null, 40, 50]); assert.ok(Q.coQuaNV(S)); assert.deepEqual(Q.moRuong(S), { da: 50, tinhThe: 2, vang: 12000 }); assert.deepEqual([S.da, S.tinhThe, S.vang, Q.moRuong(S)], [100, 2, 12000, null]); S.nhip.vang = -9; assert.equal(Q.quaRuong(S).vang, 2000);
  // đổi: một lượt mỗi ngày, cùng nhóm, không đổi việc đã xong
  S.nv.doi = 0; assert.equal(Q.doiNV(S, 0, R), false); S.nv.ds[0].co = 3; const con = ma(); assert.ok(Q.doiNV(S, 0, R)); assert.ok(!con.includes(ma()[0]) && D.VIEC[ma()[0]].nhom === 'san' && S.nv.ds[0].co === 0); S.nv.ds[1].co = 0; assert.equal(Q.doiNV(S, 1, R), false);
  // quên nhận thì sang ngày tự cộng, cả rương; làm dở thì bỏ
  dat('kill', 'el', 'sum', 'cr', 'bt'); S.nv.ruong = false; S.nv.ds.forEach(q => { q.co = D.VIEC[q.k].can; }); S.nv.ds[0].nhan = true; Object.assign(S, { da: 0, tinhThe: 0, vang: 0 }); sang(nay + NGAY); assert.deepEqual([S.da, S.tinhThe, S.vang, S.nv.bu, S.nv.doi], [90, 2, 2000, { da: 90, tinhThe: 2, vang: 2000 }, 0]); assert.ok(S.r.nv.includes('Quà nhiệm vụ hôm qua đã tự cộng: 90 đá quý, 2 Tinh thể cộng điểm, 2.000 vàng')); S.nv.ds[0].co = D.VIEC[S.nv.ds[0].k].can; sang(nay + 2 * NGAY); assert.deepEqual([S.da, S.tinhThe], [100, 2]); sang(nay + 3 * NGAY); assert.equal(S.nv.bu, null);
  // chỉnh đồng hồ tới rất xa rồi chỉnh về thì ngày mai vẫn có việc mới
  sang(nay + 900 * NGAY); assert.equal(sang(nay + 4 * NGAY), false); assert.ok(sang(nay + 5 * NGAY));
  // bản lưu; vắng mặt không đếm
  dat('kill', 'el', 'sum', 'cr', 'bt'); S.nv.ds[0].co = 42; S.nhip = { t: 600, vang: 100, ha: 500, xp: {}, nl: {} }; nhanVangMat(S, 36e3); assert.equal(S.nv.ds[0].co, 42); assert.deepEqual(docLuu(chuoiLuu(S)).nv, S.nv); S.nv.ds[1].k = 'la'; S.nv.cu = 'x'; const X = docLuu(chuoiLuu(S)).nv; assert.deepEqual([X.ngay, X.ds, X.cu], [0, [], []]); const V = JSON.parse(chuoiLuu(S)); V.v = 25; delete V.nv; assert.deepEqual(docLuu(JSON.stringify(V)).nv, Q.nvMoi());
});

// --- Đợt 13: điểm danh ---
test('điểm danh: vòng 7 ngày, nghỉ vài hôm, quên nhận, mốc, bản lưu', async () => {
  const { DDANH, LOI_DD } = await import('../game/data/diemdanh.js'), D = await import('../game/logic/diemdanh.js'), Q = await import('../game/logic/nhiemvu.js'), S = banMoi(), NGAY = 864e5, t0 = new Date(2027, 0, 5, 8).getTime(), sang = i => Q.sangNgay(S, t0 + i * NGAY, () => .5);
  assert.deepEqual(DDANH, new Function(readFileSync(new URL('../solieu-moi.js', import.meta.url), 'utf8') + ';return DIEM_DANH')()); const cu = JSON.parse('[' + readFileSync(new URL('../solieu-cu.js', import.meta.url), 'utf8').match(/'Số ngày điểm danh',(\[.*?\],\[.*?\])\]/)[1] + ']'); assert.deepEqual(DDANH.moc, cu[0].map((n, i) => [n, cu[1][i]])); assert.ok(Object.values(LOI_DD).every(l => l.length === 8 && l.every(c => c.length <= 60)));
  for (let i = 0; i < 9; i++) { assert.doesNotMatch(D.loiDD({ dd: { tong: i } }, 20), /buổi sáng/); assert.doesNotMatch(D.loiLon(i, 30), /Bảy ngày/); } assert.match(D.loiDD({ dd: { tong: 8 } }, 7), /buổi sáng/);
  const tui = () => [S.da, S.tinhThe, S.kho['cuong.0'] || 0, S.kho['chia.0'] || 0, S.kho['sang.0'] || 0, S.kho['trung.0'] || 0], dau = () => { S.da = 0; S.tinhThe = 0; S.kho = {}; };
  // chưa điểm danh lần nào thì mở game là tính ngay, kể cả bản lưu đã có nhiệm vụ của hôm nay
  dau(); assert.deepEqual([D.nhanDD(S), D.coQuaDD(S)], [null, false]); assert.ok(sang(0)); S.dd = D.ddMoi(); const viec = JSON.stringify(S.nv); assert.ok(sang(0)); assert.equal(sang(0), false); assert.equal(JSON.stringify(S.nv), viec); assert.deepEqual([S.dd.tong, D.ngayDD(S), D.chuaNhanDD(S)], [1, 1, true]);
  // đủ vòng thì quay lại ngày 1; mỗi ngày nhận một lần; ngày 7 đủ mốc đầu
  for (let i = 0; i < 7; i++) { if (i) sang(i); assert.equal(D.nhanDD(S).ngay, i + 1); assert.equal(D.nhanDD(S), null); } assert.deepEqual(tui(), [160, 3, 100, 3, 10, 1]); assert.ok(D.coQuaDD(S)); assert.deepEqual([D.nhanMoc(S), D.nhanMoc(S), S.da], [[7, 30], null, 190]);
  // nghỉ dưới 3 ngày, rồi đúng 3 ngày; vẫn nhận tiếp ngày kế; lùi đồng hồ không được thêm
  sang(9); assert.deepEqual([S.dd.tong, D.ngayDD(S), S.dd.lau], [8, 1, false]); D.nhanDD(S); sang(13); assert.deepEqual([D.ngayDD(S), S.dd.lau], [2, true]); assert.ok(LOI_DD.lau.includes(D.loiDD(S))); assert.equal(sang(12), false); assert.equal(S.dd.tong, 9);
  // quên nhận thì ngày sau tự cộng, chỉ một lần
  dau(); S.r.nv = []; sang(14); assert.deepEqual(tui(), [0, 0, 100, 0, 0, 0]); assert.match(S.r.nv.join(), /Quà điểm danh ngày 2 đã tự cộng: 100 Đá cường hóa,Linh: /); assert.equal(D.chuaNhanDD(S), true);
  // nhiều mốc cùng chờ thì nhận lần lượt
  dau(); Object.assign(S.dd, { tong: 100, nhan: true, moc: 1 }); assert.deepEqual([D.nhanMoc(S), D.nhanMoc(S), D.nhanMoc(S), S.da], [[30, 100], [100, 300], null, 400]);
  assert.deepEqual(docLuu(chuoiLuu(S)).dd, S.dd); S.dd = { tong: 8.7, nhan: 1, moc: 9 }; assert.deepEqual(docLuu(chuoiLuu(S)).dd, { tong: 8, nhan: false, moc: 1, lau: false }); const V = JSON.parse(chuoiLuu(S)); V.v = 26; delete V.dd; assert.deepEqual(docLuu(JSON.stringify(V)).dd, D.ddMoi());
});

// --- Đợt 14: thành tựu ---
test('thành tựu: số liệu, đếm đúng chỗ, đã đạt thì không mất, nhận một lần, bản lưu', async () => {
  const { THANH_TUU, LOI_TT } = await import('../game/data/thanhtuu.js'), A = await import('../game/logic/thanhtuu.js'), Q = await import('../game/logic/nhiemvu.js'), K = await import('../game/logic/kinhte.js'), BT = await import('../game/logic/bangtin.js'), M = new Function(readFileSync(new URL('../solieu-moi.js', import.meta.url), 'utf8') + ';return THANH_TUU')();
  // số: khớp solieu-moi.js; mốc cũ giữ nguyên, chỉ Hội đông người đổi 20 thành 18
  const tach = k => [0, 1].map(j => THANH_TUU[k].moc.map(m => m[j])); assert.deepEqual(Object.fromEntries(A.DS_TT.map(k => [k, tach(k)])), M); const cu = new Function('TIERS', readFileSync(new URL('../solieu-cu.js', import.meta.url), 'utf8').match(/\nconst ACH=\[[^]*?\]\];/)[0] + ';return ACH')([]); assert.equal(cu.length, 19);
  for (const [k, , , can, da] of cu) if (k !== 'sg') { const [a, b] = tach(k === 'bs' ? 'boss' : k); assert.deepEqual([a.slice(0, can.length), b.slice(0, da.length)], [k === 'hn' ? [5, 10, 15, 18] : can, da], k); }
  assert.deepEqual([A.DS_TT.length, A.TONG_MOC, A.DS_TT.reduce((a, k) => a + tach(k)[1].reduce((x, y) => x + y), 0)], [24, 98, 16260]); assert.ok(Object.values(LOI_TT).every(l => l.length === 8 && l.every(c => c.length <= 60)));
  // đếm tại chỗ
  const [S, h, R] = await motNguoi(), T0 = S.tt; N.luc(S); assert.equal(A.coQuaTT(S), false); for (const hang of ['thuong', 'tinhanh', 'thulinh']) { const m = N.sinhQuai(S, R, { loai: 0, hang }, 'rung'); m.st = { [h.id]: 1 }; N.haQuai(S, m, h, R); } assert.deepEqual([A.soTT(S, 'kill'), T0.so.el, T0.so.ld], [3, 1, 1]);
  Object.assign(h, { vang: 30, no: 0 }); K.tra(S, h, 100); assert.equal(T0.so.gold, 30); h.no = 20; K.nhanVang(S, h, 50); assert.equal(T0.so.gold, 50); S.thue = 7; S.thueT = 0; K.buocThue(S, 1); assert.equal(T0.so.gold, 57); S.kho['long.0'] = 30; S.bt.o[0] = { ai: 0, loai: 'mat', nl: 'long.0', khu: 'rung', can: 30, co: 0, treo: 0, ch: false, vang: 500 }; BT.nhanYC(S, 0); assert.deepEqual([T0.so.gold, T0.so.bt], [557, 1]);
  S.nhip = { t: 600, vang: 6000, ha: 60, xp: {}, nl: {} }; const v0 = S.vang; nhanVangMat(S, 3600); assert.equal(T0.so.gold, 557 + S.vang - v0); assert.ok(S.vang > v0 && S.haQuai > 3);
  h.viec = { o: 'tree', t: 0 }; G.xongViec(S, h, R); T.veLinhHon(S, h, R, 'thử'); h.chet = false; Q.demNV(S, 'boss'); assert.deepEqual([T0.so.aw, T0.so.die, T0.so.boss], [1, 1, 1]);
  S.nv.ds = ['kill', 'el', 'sum', 'cr', 'bt'].map(k => ({ k, co: 1e9, nhan: true })); S.nv.ruong = false; const v1 = S.vang; assert.ok(Q.moRuong(S)); assert.ok(S.vang > v1); assert.deepEqual([T0.so.rd, T0.so.gold], [1, 557 + v1 - v0]); S.nv.ruong = false; Q.sangNgay(S, new Date(2027, 0, 5, 8).getTime(), R); assert.equal(T0.so.rd, 2, 'quên mở thì tự cộng cũng tính');
  // đo từ những gì đang có, mất đi vẫn giữ; mặc đủ bộ
  const do2 = () => { A.xetTT(S, R); return ['lv', 'tr', 'st', 'set', 'en', 'j3', 'j4', 'hn', 'bl', 'wd', 'dg', 'pet'].map(k => A.soTT(S, k)); }, mon = (o, b, en = 0) => ({ id: 1, k: 'rung', o, l: 'cong', b, q: 0, en, p: [1] }); S.dd.nhan = true;
  Object.assign(h, { cap: 80, diem: [4, 4, 4, 4, 0, 0], n3: { i: 0, cap: 1 }, thu: { l: 'cat', b: 0 } }); h.tb = Object.fromEntries(['wpn', 'arm', 'pant', 'glv', 'nek', 'ring'].map(o => [o, mon(o, 5)])); h.tb.arm.b = 4; h.tb.helm = mon('helm', 0); S.tb = [mon('arm', 7, 12)]; S.ct.hall = 3; S.ct.food = 2; S.tg = 6; S.ng.cao = [50, 12]; S.thu.co.owl[2] = 1;
  const bac = T.bacCua(h), het = [80, bac, 7, 2, 12, 1, 0, 1, 5, 6, 62, 2]; assert.deepEqual(do2(), het); assert.deepEqual(A.tienTT(S, 'set'), { phan: 1, chu: '6 / 6 món' }); S.tt.nhan.set = 2; assert.deepEqual(A.tienTT(S, 'set'), { phan: 5 / 6, chu: '5 / 6 món' }); S.tt.nhan = {};
  const giu = S.thoSan; S.thoSan = []; S.tb = []; S.thu.co.owl[2] = 0; S.thu.co.wolf[0] = 1; assert.deepEqual(do2(), [...het.slice(0, 11), 3]); S.thoSan = giu;
  // nhận: từng mốc từ thấp, chưa đạt thì không; Chăm chỉ chung với điểm danh; nhận hết
  S.da = 0; S.tt.so.el = 60; assert.deepEqual([A.choTT(S, 'el'), A.huyChuong(S, 'el'), A.nhanTT(S, 'el'), A.huyChuong(S, 'el'), A.nhanTT(S, 'el'), A.nhanTT(S, 'el'), S.da, A.huyChuong(S, 'el')], [2, -1, { da: 20, het: false }, 0, { da: 50, het: false }, null, 70, 1]); assert.equal(A.nhanTT(S, 'toString'), null);
  Object.assign(S.dd, { tong: 30, moc: 1 }); S.da = 0; assert.deepEqual([A.choTT(S, 'dd'), A.nhanTT(S, 'dd'), S.dd.moc, S.da, A.choTT(S, 'dd')], [1, { da: 100, het: false }, 2, 100, 0]); S.da = 0; const cho = A.DS_TT.reduce((a, k) => a + A.choTT(S, k), 0), q = A.nhanHetTT(S); assert.deepEqual([q.n, q.da, A.coQuaTT(S), A.nhanHetTT(S)], [cho, S.da, false, null]); S.tt.so.die = 50; A.nhanTT(S, 'die'); assert.deepEqual([A.nhanTT(S, 'die'), A.mocTT(S, 'die'), A.huyChuong(S, 'die')], [{ da: 40, het: true }, null, 3]);
  // Linh báo: một mốc thì ghi rõ, nhiều mốc thì gộp, không báo lại
  A.xetTT(S, R); S.r.nv = []; assert.equal(A.xetTT(S, R), false); S.tt.so.ld = 10; assert.ok(A.xetTT(S, R)); S.tt.so.ld = 200; for (let i = 0; i < 9; i++) { S.tt.dat.ld = 2; A.xetTT(S, R); } assert.match(S.r.nv[0], /^Thành tựu mới: Hạ 10 Thủ lĩnh\. Linh: “[^“”]+”$/); assert.ok(S.r.nv.slice(1).every(c => /^Đạt 2 mốc thành tựu mới\. Linh: “/.test(c) && !c.includes(' một ')) && S.r.nv.length === 10);
  // bản lưu: giữ nguyên, bỏ số hỏng, bản 27 tính luôn những gì còn ghi
  assert.deepEqual(docLuu(chuoiLuu(S)).tt, S.tt); const V = JSON.parse(chuoiLuu(S)); V.tt = { so: { el: -3, tr: 99, la: 5 }, nhan: { el: 99, dd: 'x' }, dat: 7, thu: ['cat', 'rồng'] }; assert.deepEqual(docLuu(JSON.stringify(V)).tt, { so: { tr: 5 }, nhan: { el: 4 }, dat: {}, thu: ['cat'] });
  V.v = 27; delete V.tt; V.huHa = 6; V.thoSan[0].sao = 3; V.bt.chuyen = [1, 2, 0, 0, 0, 0, 0]; const L = docLuu(JSON.stringify(V)); assert.deepEqual(L.tt, { ...A.ttMoi(), so: { boss: 6, aw: 3, bt: 3 } }); assert.ok(A.xetTT(L, R)); assert.ok(L.r.nv.length === 1 && A.choTT(L, 'boss') === 2 && A.choTT(L, 'wd') === 1); A.xetTT(banMoi(), R); assert.equal(A.coQuaTT(banMoi()), false);
});

// --- Đợt 16: thám hiểm ---
test('thám hiểm: gửi đi, vắng mặt, mở rương, lên cấp, chia điểm, nâng EXP, gọi về, bản lưu', async () => {
  const D = await import('../game/data/thamhiem.js'), A = await import('../game/logic/thamhiem.js'), M = new Function(readFileSync(new URL('../solieu-moi.js', import.meta.url), 'utf8') + ';return THAM_HIEM')(), S = banMoi(), R = rnd(7), cong = (o, ds) => ds.reduce((a, k) => a + (o[k] || 0), 0);
  assert.deepEqual([D.TH, Object.fromEntries(Object.entries(D.KN_TH).map(([k, v]) => [k, [v.diem, v.max]])), D.NOI_TH.map(n => [n.cap, n.giay, n.xp, n.da, n.vang, n.nl, n.khu, n.quy]), D.DO_QUY], [M.chung, M.kn, M.noi, M.quy]); assert.deepEqual([1, 10, 30, 49].map(A.canXP), [20, 60, 1100, 4726]);
  assert.deepEqual(D.LOI_TH.ke.map(l => l.length), [12, 12, 12]); assert.ok([...D.LOI_TH.di, ...D.LOI_TH.ve, ...D.LOI_TH.len].every(c => c.replace('{T}', 'Quạ Đèn Bão').length <= 60));
  // cần Tòa thị chính cấp 1, nơi đã mở, và chỉ một chuyến mỗi lúc
  assert.equal(A.diTH(S, 0, false), false); S.ct.hall = 1; assert.equal(A.diTH(S, 1, false), false); assert.ok(A.diTH(S, 0, true)); assert.equal(A.diTH(S, 0, false), false); assert.deepEqual([S.th.di, A.moRuongTH(S, R), A.choMo(S)], [{ noi: 0, xa: true, con: 1800 }, null, false]);
  // tắt game giữa chừng: giờ vẫn chạy, về thì Linh báo một lần, rương chờ mở
  T.buocTran(S, .5, R); assert.equal(S.th.di.con, 1799.5); const L = docLuu(chuoiLuu(S)); assert.deepEqual(L.th, S.th); nhanVangMat(L, 1000); assert.equal(L.th.di.con, 799.5); nhanVangMat(L, 36e3); nhanVangMat(L, 36e3); assert.ok(A.choMo(L)); assert.ok(L.r.nv.length === 1 && /^Linh: “/.test(L.r.nv[0])); assert.deepEqual(docLuu(chuoiLuu(L)).th.di, { noi: 0, xa: true, con: 0 });
  // mở rương: vàng 45 giây thu nhập × 2,2, là quà nên không vào thu nhập gần đây; 22 EXP mỗi con, đủ lên cấp 2
  L.nhip = { t: 60, vang: 6000, ha: 0, xp: {}, nl: {} }; Object.assign(L, { da: 0, vang: 0, kho: {}, tinhThe: 0, tg: 2 }); L.nv.ds = [{ k: 'th', co: 0, nhan: false }]; const k = A.moRuongTH(L, () => .999); assert.deepEqual([L.da, L.vang, k.xp, k.ruong, k.quy, L.th.di, L.th.con[1]], [3, 9900, 22, 1, {}, null, { cap: 2, xp: 2, diem: [0, 0, 0, 0] }]);
  assert.deepEqual([cong(L.kho, ['long.2', 'nanh.2', 'da.2', 'nga.2']), cong(L.kho, ['mat.2', 'khuyen.2']), Object.keys(L.kho).length], [53, 7, 6]); assert.deepEqual([L.nhip.vang, L.tt.so.gold, L.tt.so.th, L.nv.ds[0].co, k.len.length, A.moRuongTH(L, R)], [6000, undefined, 1, 1, 3, null]); assert.ok(k.linh && !k.linh.includes('{') && !k.ke[1].includes('{'));
  L.nhip.vang = -5; assert.equal(A.thuongTH(L, 0, false).vang, 300);
  // điểm: mỗi cấp 1 điểm, một mục tối đa 20, cả nhóm hưởng trung bình cộng
  const [a, b, c] = L.th.con; assert.ok(A.chiaDiem(L, 0, 'vang')); assert.equal(A.chiaDiem(L, 0, 'vang'), false); Object.assign(a, { cap: 50, diem: [0, 20, 0, 0] }); Object.assign(b, { cap: 50, diem: [0, 10, 0, 0] }); assert.deepEqual([A.chiaDiem(L, 0, 'vang'), A.chiaDiem(L, 0, 'toString'), A.congTH(L)], [false, false, { xp: 0, vang: .5, nl: 0, quy: 0 }]); assert.equal(A.thuongTH(L, 0, false).vang, 450); assert.deepEqual([A.capTB(L), A.noiCao(L)], [34, 3]);
  // đủ 20 điểm Khuân vác thì luôn hai rương; đồ quý trung bình 2,25 món, đúng tỉ lệ từng loại
  for (const x of L.th.con) Object.assign(x, { cap: 50, xp: 0, diem: [0, 0, 20, 0] }); let mon = 0; const dem = {}, N = 3000; for (let i = 0; i < N; i++) { L.th.di = { noi: 4, xa: false, con: 0 }; const q = A.moRuongTH(L, R); assert.equal(q.ruong, 2); if (!i) assert.equal(cong(q.nl, Object.keys(q.nl)), 1344); for (const [id, n] of D.DO_QUY) { const s = (q.quy[id] || 0) / n; dem[id] = (dem[id] || 0) + s; mon += s; } }
  assert.ok(Math.abs(mon / N - 2.25) < .04, mon / N); for (const [id, , t] of D.DO_QUY) assert.ok(Math.abs(dem[id] / mon - t) < .02, id); assert.deepEqual([c.cap, c.xp], [50, 0]);
  // đá quý nâng EXP: 3 lần mỗi ngày chung cả nhóm, giá tăng dần, bằng một chuyến Đi xa hơn ở nơi cao nhất; sang ngày thì tính lại
  L.nv.ngay = 100; for (const x of L.th.con) Object.assign(x, { cap: 20, xp: 0, diem: [19, 0, 0, 0] }); L.da = 55; assert.deepEqual([A.nangXP(L, 0), A.nangXP(L, 0), A.nangXP(L, 1), L.da, a.xp], [{ xp: 114, len: 0 }, { xp: 114, len: 0 }, null, 25, 228]); L.da = 99; assert.ok(A.nangXP(L, 1)); assert.deepEqual([A.nangXP(L, 2), A.conNang(L), L.da], [null, 0, 69]); L.nv.ngay = 101; assert.equal(A.conNang(L), 3); a.cap = 50; assert.equal(A.nangXP(L, 0), null);
  assert.deepEqual([A.datLaiTH(L, 1), A.conDiem(b), L.da, A.datLaiTH(L, 1), A.datLaiTH(L, 2)], [19, 19, 19, 0, 0]);
  // gọi về thì không có gì
  A.diTH(L, 2, false); const da = L.da; assert.ok(A.goiVe(L)); assert.deepEqual([L.th.di, L.da, A.goiVe(L), L.th.noi], [null, da, false, 2]);
  // bản lưu cũ, bản lưu hỏng
  const V = JSON.parse(chuoiLuu(L)); V.v = 28; delete V.th; assert.deepEqual(docLuu(JSON.stringify(V)).th, A.thMoi()); V.v = 29; V.th = { con: [{ cap: 5, xp: 99, diem: [9, 9] }, null, { cap: 99, diem: 'x' }], di: { noi: 9 }, noi: 77, nang: 9 }; const H = docLuu(JSON.stringify(V)).th; assert.deepEqual([H.con, H.di, H.noi, H.nang], [[{ cap: 5, xp: 24, diem: [0, 0, 0, 0] }, { cap: 1, xp: 0, diem: [0, 0, 0, 0] }, { cap: 50, xp: 0, diem: [0, 0, 0, 0] }], null, 4, 3]);
});

test('Cửa hàng đá quý: giá như game cũ, mua, Thuốc tính cách, Sách triệu hồi, bản lưu', async () => {
  const { CUA_HANG, SACH } = await import('../game/data/cuahang.js'), C = await import('../game/logic/cuahang.js'), { TINH_CACH, BAC } = await import('../game/data/thosan.js'), { BP } = await import('../game/data/biphap.js');
  const M = new Function(readFileSync(new URL('../solieu-moi.js', import.meta.url), 'utf8') + ';return CUA_HANG')(), dong = readFileSync(new URL('../solieu-cu.js', import.meta.url), 'utf8').split(/\r?\n/).filter(d => /^const (SHOP|ITM)=/.test(d)).join('\n'), cu = new Function(dong + ';return { SHOP, ITM }')();
  assert.deepEqual(Object.fromEntries(CUA_HANG.map(x => [x[0], x[1]])), M.gia); assert.deepEqual(SACH, M.sach); const ma = { 'nangcap.0': 'ups', 'thuoctc.0': 'tp', 'thuoctot.0': 'tp2', 'sachah.0': 'bkH', 'sachht.0': 'bkL' }; for (const k in ma) { assert.ok(cu.SHOP.includes(ma[k])); assert.equal(M.gia[k], cu.ITM[ma[k]][2]); }
  const S = banMoi(); S.kho = {}; S.da = 110; assert.equal(C.muaDa(S, 'nangcap.0', 3), false); assert.equal(C.muaDa(S, 'cuong.0', 1), false); assert.ok(C.muaDa(S, 'nangcap.0', 10)); assert.ok(C.muaDa(S, 'nangcap.0', 1)); assert.equal(C.muaDa(S, 'nangcap.0', 1), false); assert.deepEqual([S.da, S.kho['nangcap.0']], [0, 11]);
  // sách: đúng bậc, tính như triệu hồi, hết chỗ thì không mất sách
  let s = 9; const R = () => (s = s * 16807 % 2147483647) / 2147483647; S.kho = { 'sachah.0': 9, 'sachht.0': 9 }; const ra = k => { const q = T.docSach(S, k, R); return q.loi || [T.bacCua(q.moi[0]), q.bp]; };
  for (let i = 0; i < 8; i++) { assert.deepEqual(ra('sachah'), [3, BP.trieuHoi[3]]); assert.deepEqual(ra('sachht'), [4, BP.trieuHoi[4]]); } assert.equal(BAC[4][1], 'Huyền thoại'); assert.ok(S.thoSan.every(h => h.diem.every(d => d <= 3))); assert.deepEqual([S.thoSan.length, S.kho['sachah.0'], S.kho['sachht.0']], [16, 1, 1]);
  const L = docLuu(chuoiLuu(S)); assert.equal(L.kho['sachht.0'], 1); while (T.choTrong(S)) S.thoSan.push({ ...S.thoSan[0], id: S.idMoi++, o: T.trongTran(S).length < T.sucChua(S) ? 'tran' : 'cho', r: null }); assert.match(ra('sachah'), /Hết chỗ/); assert.equal(S.kho['sachah.0'], 1); assert.match(T.docSach(S, 'cuong').loi, /Chưa có/);
  // thuốc: luôn đổi sang tính cách khác, chai cao cấp chỉ ra tính cách tốt
  const h = S.thoSan[0]; assert.equal(C.doiTC(S, h, 'thuoctc'), null); S.kho = { 'thuoctc.0': 60, 'thuoctot.0': 60 }; const ds = [new Set(), new Set()]; for (let i = 0; i < 60; i++) for (const [j, k] of ['thuoctc', 'thuoctot'].entries()) { const c = h.tc; C.doiTC(S, h, k, R); assert.notEqual(h.tc, c); ds[j].add(TINH_CACH[h.tc][1]); }
  assert.deepEqual([ds[0].size, [...ds[1]]], [2, [1]]); assert.deepEqual(S.kho, {}); assert.equal(C.doiTC(S, h, 'thuoctot'), null);
});

// --- Đợt 21a: rương, món bán có hạn mỗi ngày, ô thú thứ hai ---
test('rương: số liệu, giá, miễn phí mỗi ngày, tỉ lệ, chắc chắn ra Huyền thoại', async () => {
  const { RUONG } = await import('../game/data/ruong.js'), Q = await import('../game/logic/ruong.js'), C = await import('../game/logic/cuahang.js'), { CUA_HANG } = await import('../game/data/cuahang.js'), { DS_THU, THU } = await import('../game/data/thucung.js'), R = rnd(21);
  const M = new Function(readFileSync(new URL('../solieu-moi.js', import.meta.url), 'utf8') + ';return { RUONG, CUA_HANG }')(); for (const k in M.RUONG) for (const x in M.RUONG[k]) assert.deepEqual(RUONG[k][x], M.RUONG[k][x], k + ' ' + x); assert.deepEqual(Object.fromEntries(CUA_HANG.filter(x => x[3]).map(x => [x[0], x[3]])), M.CUA_HANG.ngay); assert.ok(Math.abs(RUONG.tiepte.ra.reduce((a, x) => a + x[2], 0) - 1) < 1e-9);
  const S = banMoi(); S.nv.ngay = 5; S.kho = {}; S.da = 0; assert.equal(Q.moRuongS(S, 'tiepte', 1, false, R), null); assert.equal(Q.moRuongS(S, 'thu', 1, true, R), null, 'rương thú không miễn phí'); assert.equal(Q.moRuongS(S, 'tiepte', 10, true, R), null); assert.equal(Q.moRuongS(S, 'toString', 1), null);
  assert.equal(Q.moRuongS(S, 'tiepte', 1, true, () => 0)[0].k, 'cuong.0'); assert.equal(S.kho['cuong.0'], 100); assert.equal(Q.moRuongS(S, 'tiepte', 1, true, R), null, 'mỗi ngày 1 rương'); S.nv.ngay = 6; assert.equal(Q.conFree(S), 1); S.da = 100; const tt = S.tinhThe; assert.equal(Q.moRuongS(S, 'tiepte', 1, false, () => .96)[0].k, 'tinhThe'); assert.deepEqual([S.da, S.tinhThe - tt], [60, 1]); assert.equal(Q.moRuongS(S, 'tiepte', 1, false, () => .9999)[0].k, 'sachah.0');
  S.da = 1e9; const dem = {}; for (let i = 0; i < 2000; i++) for (const x of Q.moRuongS(S, 'tiepte', 10, false, R)) dem[x.k] = (dem[x.k] || 0) + 1; for (const [k, , p] of RUONG.tiepte.ra) assert.ok(Math.abs(dem[k] / 20000 - p) < .015, k); assert.equal(S.da, 1e9 - 2000 * 400);
  // thú: xui mãi thì rương thứ 20 vẫn ra Huyền thoại; không ra thú mùa lễ; đủ tám loài
  const xui = Array.from({ length: 40 }, () => Q.moRuongS(S, 'thu', 1, false, () => .5)[0].thu.b); assert.deepEqual(xui.map((b, i) => b === 2 ? i : -1).filter(i => i >= 0), [19, 39]); const loai = new Set(); let xa = 0, it = 0, ht = 0; for (let i = 0; i < 500; i++) for (const { thu } of Q.moRuongS(S, 'thu', 10, false, R)) { loai.add(thu.l); it++; if (thu.b === 2) { ht++; it = 0; } xa = Math.max(xa, it); }
  assert.ok(xa < 20 && ht / 5000 > .05 && ht / 5000 < .11, `${xa} ${ht}`); assert.deepEqual([...loai].sort(), DS_THU.filter(l => !THU[l].mua).sort());
  // món có hạn mỗi ngày, bản lưu
  S.da = 1e4; S.kho = {}; const t0 = S.tinhThe; assert.ok(C.muaDa(S, 'cuong.0', 100)); assert.equal(S.da, 9980); for (let i = 0; i < 3; i++) assert.ok(C.muaDa(S, 'chia.0', 1)); assert.equal(C.muaDa(S, 'chia.0', 1), false); assert.ok(C.muaDa(S, 'tinhThe', 1)); assert.equal(C.muaDa(S, 'tinhThe', 1), false); assert.deepEqual([S.da, S.kho, S.tinhThe - t0], [9740, { 'cuong.0': 100, 'chia.0': 3 }, 1]);
  const L = docLuu(chuoiLuu(S)); assert.deepEqual(L.ruong, S.ruong); L.nv.ngay = 6; assert.equal(C.muaDa(L, 'chia.0', 1), false); L.nv.ngay++; assert.ok(C.muaDa(L, 'chia.0', 1)); assert.deepEqual(Q.docRuong({ ngay: 'x', free: -1, mua: { a: 1.5 }, dem: 99 }), { ngay: 0, free: 0, mua: {}, dem: 19 }); const cu = JSON.parse(chuoiLuu(S)); cu.v = 33; delete cu.ruong; assert.deepEqual(docLuu(JSON.stringify(cu)).ruong, Q.ruongMoi());
});

test('ô thú thứ hai: thức tỉnh 3 lần mới mở, khác loài, cộng đủ và cộng chung, bản lưu, rời thị trấn', async () => {
  const Q = await import('../game/logic/thucung.js'), [S, h, R] = await motNguoi(); S.thu.co.wolf = [0, 0, 2]; S.thu.co.rong = [0, 0, 1]; S.thu.co.tur = [0, 0, 1]; h.sao = 2; assert.equal(Q.giaoThu(S, h, 'rong', 2, R, 1), false); h.sao = 3; T.datCong(S); const c = T.chiSo(h);
  assert.ok(Q.giaoThu(S, h, 'wolf', 2, R)); assert.equal(Q.giaoThu(S, h, 'wolf', 2, R, 1), false, 'phải khác loài'); assert.ok(Q.giaoThu(S, h, 'rong', 2, R, 1)); assert.ok(Math.abs(T.chiSo(h).atk / c.atk - 1.3) < .01, 'hai con 15% cộng lại thành 30%'); assert.equal(Q.giaoThu(S, h, 'rong', 2, R), false);
  assert.ok(Q.giaoThu(S, h, 'tur', 2, R, 1)); assert.deepEqual([S.thu.co.rong, h.thu, h.thu2], [[0, 0, 1], { l: 'wolf', b: 2 }, { l: 'tur', b: 2 }]); assert.deepEqual(docLuu(chuoiLuu(S)).thoSan[0].thu2, h.thu2); const x = JSON.parse(chuoiLuu(S)); x.thoSan[0].sao = 0; assert.equal(docLuu(JSON.stringify(x)).thoSan[0].thu2, undefined);
  h.khoa = false; assert.ok(T.choDi(S, h)); assert.deepEqual([S.thu.co.wolf[2], S.thu.co.tur[2]], [2, 1]);
});

// --- Đợt 21b: ngoại trang ---
test('ngoại trang: số liệu, mặc, cởi, ẩn hình, cộng chung một lần, đủ bộ, bản lưu, rời thị trấn', async () => {
  const Q = await import('../game/logic/ngoaitrang.js'), D = await import('../game/data/ngoaitrang.js'), { doiMu } = await import('../game/logic/mua.js'), [S, h, R] = await motNguoi();
  const M = new Function(readFileSync(new URL('../solieu-moi.js', import.meta.url), 'utf8') + ';return NGOAI_TRANG')(); assert.deepEqual([D.SO_NT, D.GIA_NT.ra, D.GIA_NT.doi, D.GIA_NT.mua, D.QUAY_NT.tiLe], [M.so, M.ra, M.doi, M.mua, M.quay]); assert.deepEqual(D.BO_NT.map(b => [b.ten, b.b, b.cong]), M.bo); assert.deepEqual(Object.fromEntries(Object.entries(D.O_NT).map(([k, v]) => [k, v.cs])), M.o);
  // một món của bộ Huyền thoại ở mỗi ô: cộng 6%, cộng chung với thú 15%
  T.datCong(S); const c = T.chiSo(h); S.thu.co.wolf = [0, 0, 1]; (await import('../game/logic/thucung.js')).giaoThu(S, h, 'wolf', 2, R); assert.equal(Q.macNT(S, h, 28, R), false, 'chưa có thì không mặc được'); S.nt.co = S.nt.co.map((_, i) => i >= 28 ? 1 : 0); h.hp = c.hp / 2;
  for (const i of [28, 29, 30, 31]) assert.ok(Q.macNT(S, h, i, R)); const d = T.chiSo(h); assert.ok(Math.abs(d.atk / c.atk - 1.21) < .01, 'ATK 15% + 6%'); assert.ok(Math.abs(d.hp / c.hp - 1.06) < .01); assert.ok(Math.abs(d.def / c.def - 1.06) < .02); assert.ok(Math.abs(d.cdmg - c.cdmg - 6) < 1e-9); assert.ok(Math.abs(h.hp / d.hp - .5) < .01, 'giữ phần trăm HP');
  assert.ok(Q.anNT(h, 'vkdep')); assert.equal(T.chiSo(h).atk, d.atk, 'ẩn hình vẫn cộng'); assert.deepEqual(docLuu(chuoiLuu(S)).thoSan[0].ntAn, ['vkdep']); assert.deepEqual(docLuu(chuoiLuu(S)).thoSan[0].nt, h.nt); assert.equal(Q.raNT(S, 28), 0, 'đang mặc thì không phân rã được');
  // mũ mùa lễ cùng ô với phụ kiện
  S.mua.mu.xmas = 1; assert.ok(doiMu(S, h, 'xmas', R)); assert.deepEqual([h.nt.phukien, S.nt.co[30], h.mu], [undefined, 1, 'xmas']); assert.ok(Q.macNT(S, h, 30, R)); assert.deepEqual([h.mu, S.mua.mu.xmas], [undefined, 1]); assert.ok(Q.coiNT(S, h, 'vkdep')); assert.deepEqual([S.nt.co[28], h.ntAn], [1, undefined]);
  // đủ bộ: món đang mặc cũng tính, chỉ cộng một lần, phân rã rồi vẫn giữ
  for (const b of D.BO_NT.keys()) { S.nt.co = S.nt.co.map(() => 0); delete h.nt; S.nt.bo = S.nt.bo.filter(x => x !== b); const r = [0, 1, 2, 3].map(k => { const x = Q.themNT(S, b * 4 + k); if (k === 1) Q.macNT(S, h, b * 4 + k, R); return x; }); assert.deepEqual(r, [null, null, null, b]); assert.equal(Q.themNT(S, b * 4), null); }
  delete h.nt; delete h.thu; S.nt.co = S.nt.co.map(() => 0); T.datCong(S); const e = T.chiSo(h); assert.deepEqual(['atk', 'hp', 'def', 'cdmg'].map(k => Math.round(T.CONG_TRAN.p[k] * 1000) / 1000), [.09, .08, .08, .04]); assert.ok(Math.abs(e.atk / c.atk - 1.09) < .01 && Math.abs(e.cdmg - c.cdmg - 4) < 1e-9); assert.deepEqual(docLuu(chuoiLuu(S)).nt.bo, [0, 1, 2, 3, 4, 5, 6, 7]);
  // rời thị trấn thì đồ về Kho; bản lưu cũ và dữ liệu hỏng
  S.nt.co[21] = 1; Q.macNT(S, h, 21, R); h.khoa = false; assert.ok(T.choDi(S, h)); assert.equal(S.nt.co[21], 1); const cu = JSON.parse(chuoiLuu(S)); cu.v = 34; delete cu.nt; assert.deepEqual(docLuu(JSON.stringify(cu)).nt, Q.ntMoi()); const x = Q.docNT({ co: [1, -1, 'a'], bo: [9, 2, 2], lua: -3, dem: [99, 99] }); assert.deepEqual([x.co.slice(0, 3), x.co.length, x.bo, x.lua, x.dem], [[1, 0, 0], 32, [2], 0, [9, 59]]);
});

test('rương và quầy Ngoại trang: tỉ lệ, hai mốc chắc chắn, ưu tiên món chưa có, Vải Lụa, mua mỗi ngày', async () => {
  const Q = await import('../game/logic/ngoaitrang.js'), D = await import('../game/data/ngoaitrang.js'), { moRuongS } = await import('../game/logic/ruong.js'), R = rnd(77), S = banMoi(); S.nv.ngay = 9; S.da = 600; assert.equal(moRuongS(S, 'ngoai', 10, false, R).length, 10); assert.equal(S.da, 60, '10 rương giá 540'); assert.equal(moRuongS(S, 'ngoai', 1, false, R).length, 1); assert.equal(moRuongS(S, 'ngoai', 1, false, R), null);
  // xui mãi: rương 10, 20… ra Sử thi, rương 60 ra Huyền thoại; tám món Sử thi đầu đều khác nhau
  const X = banMoi(); X.da = 1e9; const ra = Array.from({ length: 120 }, () => moRuongS(X, 'ngoai', 1, false, () => .1)[0].nt), bac = ra.map(D.bacMon); assert.deepEqual(bac.map((b, i) => b > 1 ? [i + 1, b] : 0).filter(Boolean), [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120].map(n => [n, n % 60 ? 2 : 3])); const tim = ra.filter(i => D.bacMon(i) === 2); assert.equal(new Set(tim.slice(0, 8)).size, 8);
  // tỉ lệ gốc; chạy dài thì hai mốc đẩy tỉ lệ cao hơn một chút, không bao giờ quá mốc
  let a = 0, b = 0, xa = [0, 0]; const dem = [0, 0, 0, 0]; for (let i = 0; i < 2000; i++) for (const { nt } of moRuongS(X, 'ngoai', 10, false, R)) { const q = D.bacMon(nt); dem[q]++; a = q > 1 ? 0 : a + 1; b = q > 2 ? 0 : b + 1; xa = [Math.max(xa[0], a), Math.max(xa[1], b)]; } assert.ok(xa[0] < 10 && xa[1] < 60, xa.join()); assert.ok(dem[3] / 2e4 > .018 && dem[3] / 2e4 < .04 && dem[2] / 2e4 > .1 && dem[2] / 2e4 < .16, dem.join()); const g = [0, 0, 0, 0]; for (let i = 0; i < 2e4; i++) g[Q.bacRa([.6, .28, .1, .02], R)]++; for (const [i, p] of [.6, .28, .1, .02].entries()) assert.ok(Math.abs(g[i] / 2e4 - p) < .012, g.join());
  // phân rã, món trùng, đổi
  S.nt = Q.ntMoi(); S.nt.co[0] = 3; S.nt.co[13] = 2; S.nt.co[20] = 2; assert.equal(Q.luaDu(S), 2 * 1 + 1 * 3); assert.equal(Q.raDu(S), 5); assert.deepEqual([S.nt.co[0], S.nt.co[13], S.nt.co[20], S.nt.lua], [1, 1, 2, 5]); assert.equal(Q.raNT(S, 20), 10); assert.equal(Q.raNT(S, 1), 0); assert.equal(Q.doiNT(S, 28), null); assert.deepEqual(Q.doiNT(S, 12), { bo: null }); assert.deepEqual([S.nt.lua, S.nt.co[12]], [0, 1]);
  // quầy: bốn món khác nhau, giữ nguyên trong ngày, mỗi món mua một lần
  const h1 = Q.hangNT(S); assert.equal(new Set(h1).size, 4); assert.deepEqual(Q.hangNT(S), h1); S.da = 0; assert.equal(Q.muaNT(S, 0), null); S.da = 5000; assert.equal(Q.muaNT(S, 0).i, h1[0]); assert.equal(S.da, 5000 - D.GIA_NT.mua[D.bacMon(h1[0])]); assert.equal(Q.muaNT(S, 0), null); assert.ok(Q.daMuaNT({ ...docLuu(chuoiLuu(S)), nv: S.nv }, 0)); assert.equal(Q.muaNT(S, 4), null); S.nv.ngay++; assert.equal(Q.daMuaNT(S, 0), false);
  const q = [0, 0, 0, 0]; for (let n = 1; n <= 4000; n++) { S.nv.ngay = n; for (const i of Q.hangNT(S)) q[D.bacMon(i)]++; } for (const [i, p] of D.QUAY_NT.tiLe.entries()) assert.ok(Math.abs(q[i] / 16000 - p) < .02, q.join());
});
