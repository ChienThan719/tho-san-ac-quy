import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
import * as D from '../game/data/trangbi.js';
import * as B from '../game/logic/trangbi.js';
import * as T from '../game/logic/thosan.js';
import { roiDo } from '../game/logic/san.js';
import { soLe } from '../game/logic/dinhdang.js';
import { HANG } from '../game/data/quai.js';
import { banMoi, docLuu, chuoiLuu } from '../game/logic/luu.js';

const doc = (f, ten) => { const s = '\n' + readFileSync(new URL('../' + f, import.meta.url), 'utf8').replaceAll('\r', ''); return vm.runInNewContext(ten.map(t => { const i = s.indexOf(`\nconst ${t}=`), j = s.indexOf('\nconst ', i + 1); return s.slice(i, j < 0 ? undefined : j); }).join('') + `\n;({${ten}})`); };   // CH có hàm nên không qua JSON
const rnd = (s = 1) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const mot = (R = rnd(5)) => { const S = banMoi(); S.da = 1e4; T.trieuHoi(S, 1, R); S.den = 1e9; const h = S.thoSan[0]; S.kho = {}; h.nghe = 'war'; h.vang = 0; h.no = 0; return [S, h]; };
const mon = (o, l, x = {}) => ({ id: 99, o, l, b: 0, q: 2, p: 5, en: 0, ...(o === 'wpn' ? { n: 'war' } : {}), ...x });

test('trang bị: số liệu khớp solieu-moi.js và solieu-cu.js', () => {
  const { TBLOAI: M, CH } = doc('solieu-moi.js', ['TBLOAI', 'CH']), { QL, ENS } = doc('solieu-cu.js', ['QL', 'ENS']), r = M.rung;
  assert.equal(D.MOI_BAC, M.moiBac); assert.deepEqual(D.HE_SO_NGHE, { ...r.vuKhi.heSoNghe }); assert.deepEqual([D.HE_SO_O.pant, D.HE_SO_O.glv], [r.giap.heSoO.pant, r.giap.heSoO.glv]);
  for (const [n, k] of [['wpn', 'vuKhi'], ['giap', 'giap'], ['suc', 'trangSuc']]) for (const l in D.LOAI[n]) { const a = D.LOAI[n][l], b = r[k][l]; assert.deepEqual([a.cs, a.so, a.phu, D.PHU.map(v => v / 100)], [r[k].chiSo, b.chinh, Object.keys(b.phu)[0], [...Object.values(b.phu)[0]]], n + l); }
  const vc = r.vuKhi.cong; assert.equal(B.giaTB(mon('wpn', 'cong')), vc.gia); assert.deepEqual(B.canRen('wpn', 'cong').map(c => c[1]), [...vc.congThuc]); assert.equal(B.giaTB(mon('wpn', 'nhanh')), 900);
  assert.equal(D.CH.max, CH.max); assert.deepEqual(D.DA_CH, [...ENS]); for (const n of [1, 7, 20]) assert.ok(Math.abs(D.tiLeCH(n) - CH.tiLe(n)) < 1e-9); assert.equal(D.CHAT.reduce((a, c) => a + c[3], 0), 100); assert.equal(D.CHAT.length, QL.length);
  assert.deepEqual(Object.keys(D.ROI_DA).sort(), Object.keys(HANG).sort());
  assert.deepEqual([0, 1, 4].map(b => B.chinh(mon('arm', 'thu', { b }))), [105, 315, 8505]); assert.deepEqual([B.chinh(mon('pant', 'cong')), B.chinh(mon('glv', 'thu')), B.chinh(mon('ring', 'cong')), B.chinh(mon('wpn', 'nhanh', { n: 'ass' })), B.chinh(mon('wpn', 'cong', { n: 'kni' }))], [65, 79, 800, 221, 211]);
});

test('rèn: đủ nguyên liệu mới rèn, trừ đúng, tỉ lệ chất lượng, dòng phụ 1–5%', () => {
  const [S] = mot(), R = rnd(8); S.kho = { 'long.0': 24, 'nanh.0': 24, 'mat.0': 7 };
  assert.equal(B.renDuoc(S, 'wpn', 'nhanh'), 1); assert.equal(B.ren(S, 'wpn', 'nhanh', 'war', 2, R).length, 0); assert.equal(B.ren(S, 'wpn', 'nhanh', 'war', 1, R).length, 1); assert.deepEqual(S.kho, { 'long.0': 12, 'nanh.0': 12, 'mat.0': 3 });
  assert.equal(B.ren(S, 'helm', 'cong', '', 1, R).length, 0); S.kho = { 'da.0': 2e5, 'nga.0': 2e5, 'khuyen.0': 1e5 };
  const ds = B.ren(S, 'arm', 'thu', '', 10000, R), dem = D.CHAT.map((_, q) => ds.filter(i => i.q === q).length); D.CHAT.forEach((c, q) => assert.ok(Math.abs(dem[q] - c[3] * 100) < 200, dem.join())); assert.deepEqual([...new Set(ds.map(i => i.p))].sort(), [1, 2, 3, 4, 5]); assert.equal(new Set(ds.map(i => i.id)).size, 10000);
});

test('mua: trả tiền thật, góp cho người đang nợ, tới Shop mới mặc, đồ cũ về Kho', () => {
  const R = rnd(11), [S, h] = mot(R), a = mon('arm', 'thu', { id: 1 }), b = mon('arm', 'cong', { id: 2 }); S.tb = [a, b]; S.idTb = 3; S.vang = 5000; h.vang = 100; h.no = 300; h.sat = T.chiSo(h).sat;
  assert.equal(B.giaTB(a), 750); assert.equal(B.datMua(S, h, a), false); assert.equal(B.thieu(h, 750), 950); assert.ok(B.gopDu(S, h, 750)); assert.deepEqual([S.vang, h.vang, h.no], [4350, 750, 0]);   // 300 trả nợ quay về thị trấn
  const c0 = T.chiSo(h), nhip = S.nhip.vang; assert.ok(B.datMua(S, h, a)); assert.deepEqual([h.vang, S.nhip.vang - nhip], [0, 0]); assert.equal(B.datMua(S, h, b), false); assert.deepEqual(B.phanRa(S, [1]).n, 0); assert.equal(docLuu(chuoiLuu(S)).thoSan[0].mua, 1);
  for (let i = 0; h.mua != null && i < 3000; i++) T.buocTran(S, .1, R); assert.equal(h.tb.arm.id, 1); assert.equal(S.tb.length, 1); assert.ok(Math.abs(T.chiSo(h).def - (c0.def + 105) * 1.05) <= 1); 
  h.vang = 750; B.datMua(S, h, b); assert.ok(T.vePhong(S, h, R)); for (let i = 0; h.o === 'tran' && i < 3000; i++) T.buocTran(S, .1, R); assert.equal(h.tb.arm.id, 2); assert.deepEqual(S.tb.map(i => i.id), [1]);
  // sai nghề, đang ở phòng chờ
  h.o = 'tran';  S.tb = [mon('wpn', 'nhanh', { id: 7, n: 'mag' })]; assert.match(B.chanMua(S, h, S.tb[0]), /nghề/); h.o = 'cho'; assert.match(B.chanMua(S, h, S.tb[0]), /Phòng chờ/); h.o = 'tran';
  // cho rời đi thì đồ ở lại Kho
  T.choDi(S, h); assert.deepEqual(S.tb.map(i => i.id), [7, 2]);
});

test('chỉ số: dây chuyền cộng HP giữ nguyên phần trăm máu, tốc đánh nhanh hơn', () => {
  const [S, h] = mot(), c = T.chiSo(h); h.hp = c.hp / 2; S.tb = [mon('nek', 'cong', { id: 1 }), mon('wpn', 'nhanh', { id: 2 })]; B.mac(S, h, S.tb[0], T.chiSo); B.mac(S, h, S.tb[0], T.chiSo);
  const d = T.chiSo(h); assert.equal(d.hp, c.hp + 800); assert.ok(Math.abs(h.hp / d.hp - .5) < .01); assert.ok(d.aspd < c.aspd); assert.ok(Math.abs(d.atk - (c.atk + 276) * 1.05) <= 1.1); B.thao(S, h, 'nek', T.chiSo); assert.equal(T.chiSo(h).hp, c.hp); assert.equal(S.tb.length, 1);
});

test('cường hóa: +20 là hết, trượt mất đá và vàng, từ +10 tụt 1 cấp, Đá Ánh Sáng +10%', () => {
  const [S, h] = mot(), it = mon('wpn', 'cong'); h.tb = { wpn: it }; S.vang = 1e9;
  assert.equal(B.cuongHoa(S, h, it, false, T.chiSo, () => 0), null); S.kho = { 'cuong.0': 1000, 'sang.0': 2 }; assert.equal(B.cuongHoa(S, h, it, false, T.chiSo, () => 0), null, 'hết tiền');
  h.vang = 1e6; assert.deepEqual(B.cuongHoa(S, h, it, false, T.chiSo, () => .99), { duoc: true, truoc: 0, sau: 1 }); assert.deepEqual([h.vang, S.kho['cuong.0']], [999900, 999]);
  it.en = 9; assert.deepEqual(B.cuongHoa(S, h, it, false, T.chiSo, () => .99), { duoc: false, truoc: 9, sau: 9 }); it.en = 10; assert.equal(B.cuongHoa(S, h, it, true, T.chiSo, () => .99).sau, 9); assert.equal(S.kho['sang.0'], 1);
  it.en = 19; assert.equal(B.canCH(it).tiLe, .5); assert.equal(B.canCH(it, true).tiLe, .6); assert.equal(B.cuongHoa(S, h, it, false, T.chiSo, () => .4).sau, 20); assert.equal(B.canCH(it), null); assert.equal(B.chinh(it), Math.round(192 * 3.8)); assert.equal(B.phu(it), 9); assert.equal(soLe(B.phu(mon('arm', 'thu', { p: 1, en: 5 }))), '1,2');
  assert.ok(B.muaSang(S, 'a')); for (let i = 0; i < 20; i++) B.muaSang(S, 'a'); assert.deepEqual([S.sang.n, S.kho['sang.0']], [10, 11]); assert.ok(B.muaSang(S, 'b'));
});

test('phân rã trả nửa nguyên liệu và nửa đá; đồ khóa và đồ tốt không bị chọn', () => {
  const [S] = mot(); S.tb = [mon('ring', 'thu', { id: 1, q: 0, en: 5 }), mon('arm', 'thu', { id: 2, q: 0, khoa: true }), mon('arm', 'cong', { id: 3, q: 3 })]; assert.deepEqual(B.doKem(S), [1]);
  assert.deepEqual(B.phanRa(S, [1, 2]), { n: 1, nl: { 'da.0': 5, 'nga.0': 4, 'khuyen.0': 1, 'cuong.0': 3 } }); assert.deepEqual(S.tb.map(i => i.id), [2, 3]);
});

test('đá rơi từ quái; bản lưu cũ và món hỏng', () => {
  const [S, h] = mot(), R = rnd(21); S.gio = 100; h.tui = {}; for (let i = 0; i < 20000; i++) { roiDo(S, { loai: 0, hang: 'thuong' }, h, R); if (S.r) S.r.tin = []; } assert.ok(Math.abs(h.tui['cuong.0'] - 200) < 60 && Math.abs(S.kho['sang.0'] - 40) < 25, h.tui['cuong.0'] + ' ' + S.kho['sang.0']);
  const cu = JSON.parse(chuoiLuu(S)); cu.v = 5; delete cu.tb; delete cu.idTb; delete cu.sang; delete cu.thoSan[0].tb; const m = docLuu(JSON.stringify(cu)); assert.deepEqual([m.v, m.tb, m.idTb, m.thoSan[0].tb], [6, [], 1, {}]);
  S.tb = [mon('arm', 'thu', { id: 4, en: 99 }), { id: 5, o: 'x' }, mon('arm', 'thu', { id: 4 }), null]; h.tb = { wpn: mon('wpn', 'nhanh', { id: 9, n: 'mag' }), arm: mon('arm', 'cong', { id: 6 }) }; h.mua = 77; const k = docLuu(chuoiLuu(S)); assert.deepEqual([k.tb.map(i => [i.id, i.en]), Object.keys(k.thoSan[0].tb), k.thoSan[0].mua, k.idTb], [[[4, 0]], ['arm'], undefined, 10]);
});
