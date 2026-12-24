import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
import * as D from '../game/data/trangbi.js';
import * as B from '../game/logic/trangbi.js';
import * as T from '../game/logic/thosan.js';
import { roiDo, sinhQuai, danhThuong, danhMotCon, trungDon, satThuong, heVangRieng } from '../game/logic/san.js';
import { soLe } from '../game/logic/dinhdang.js';
import { HANG } from '../game/data/quai.js';
import { banMoi, docLuu, chuoiLuu } from '../game/logic/luu.js';

const doc = (f, ten) => { const s = '\n' + readFileSync(new URL('../' + f, import.meta.url), 'utf8').replaceAll('\r', ''); return vm.runInNewContext(ten.map(t => { const i = s.indexOf(`\nconst ${t}=`), j = s.indexOf('\nconst ', i + 1); return s.slice(i, j < 0 ? undefined : j); }).join('') + `\n;({${ten}})`); };   // CH có hàm nên không qua JSON
const rnd = (s = 1) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const mot = (R = rnd(5)) => { const S = banMoi(); S.da = 1e4; T.trieuHoi(S, 1, R); S.den = 1e9; const h = S.thoSan[0]; S.kho = {}; h.nghe = 'war'; h.vang = 0; h.no = 0; return [S, h]; };
const mon = (o, l, { p = 5, ...x } = {}) => ({ id: 99, k: 'rung', o, l, b: 0, q: 2, p: [p], en: 0, ...(o === 'wpn' ? { n: 'war' } : {}), ...x });
// món của khu mới, mọi dòng ở mức cao nhất
const monMoi = (k, o, l, x = {}) => { const it = { id: 99, k, o, l, b: 0, q: 2, en: 0, ...(o === 'wpn' ? { n: 'war' } : {}), ...x }; it.p = B.dongCua(it).map(d => d[2]); return it; };

test('trang bị: số liệu khớp solieu-moi.js và solieu-cu.js', () => {
  const dong = p => p.map(d => [...d]), cu = o => Object.entries(o).map(([d, [a, b]]) => [d, Math.round(a * 100), Math.round(b * 100)]), { TBLOAI: M, CH } = doc('solieu-moi.js', ['TBLOAI', 'CH']), { QL, ENS } = doc('solieu-cu.js', ['QL', 'ENS']), r = M.rung;
  assert.equal(D.MOI_BAC, M.moiBac); assert.deepEqual(D.HE_SO_NGHE, { ...r.vuKhi.heSoNghe }); assert.deepEqual([D.HE_SO_O.pant, D.HE_SO_O.glv], [r.giap.heSoO.pant, r.giap.heSoO.glv]);
  for (const [n, k] of [['wpn', 'vuKhi'], ['giap', 'giap'], ['suc', 'trangSuc']]) for (const l in D.LOAI.rung[n]) { const a = D.LOAI.rung[n][l], b = r[k][l]; assert.deepEqual([a.cs, a.so, dong(a.phu)], [r[k].chiSo, b.chinh, cu(b.phu)], n + l); }
  // Đầm Lầy và Núi Lửa: số chính từng bậc, từng dòng phụ, dòng thứ 3 của vũ khí
  for (const [k, z] of [['dam', M.dam], ['nui', M.nui]]) for (const [n, t] of [['wpn', 'vuKhi'], ['giap', 'giap'], ['suc', 'trangSuc']]) for (const l of ['cong', 'thu']) { const a = D.LOAI[k][n][l], b = z[t][l] || z.giap[l]; assert.deepEqual([a.cs, a.bac, dong(a.phu)], [z[t].chiSo, [...((n !== 'suc' || k === 'nui') && b.bac || z[t].bac)], cu(b.phu)], k + n + l); }
  const D3 = M.nui.vuKhi.dong3, ti = x => [...x].map(v => Math.round(v * 100)), W = D.DONG3; for (const n of ['war', 'ass']) assert.deepEqual(W[n].cong, [['x3', ...ti(D3[n].cong.x3)]]);
  assert.deepEqual([W.kni.cong[0].slice(1), W.arc.cong[0].slice(1), W.mag.cong[0].slice(1), W.ass.thu[0].slice(1), W.mag.thu.map(d => d.slice(1))], [ti(D3.kni.cong.laChan.tiLe), ti(D3.arc.cong.atk), ti(D3.mag.cong.nguyen.tiLe), ti(D3.ass.thu.cuongNo.tiLe), [[...D3.mag.thu.loiTien.luot], ti(D3.mag.thu.loiTien.st)]]);
  assert.deepEqual([D.HIEU_LUC.giamST, D.HIEU_LUC.tranSTCrit, D.HIEU_LUC.laChan.hp, D.HIEU_LUC.nguyen.them, D.HIEU_LUC.cuongNo.aspd], [M.nui.giamSTPhan, D3.war.thu.tranSTCrit * 100, D3.kni.cong.laChan.hp, D3.mag.cong.nguyen.nhanThem, D3.ass.thu.cuongNo.aspd]);
  assert.deepEqual([monMoi('dam', 'wpn', 'thu'), monMoi('dam', 'arm', 'thu'), monMoi('nui', 'wpn', 'cong'), monMoi('nui', 'ring', 'cong')].map(B.giaTB), [1350, 1125, 2700, 1800]); assert.deepEqual([0, 4, 5].map(b => B.chinh(monMoi('dam', 'arm', 'cong', { b }))), [174, 14013, 42039]); assert.equal(B.chinh(monMoi('nui', 'pant', 'thu')), 216);
  for (const k in D.LOAI) for (const o in D.O_TB) if (!D.KHU_TB[k].bac || !D.KHONG_REN[o]) for (const l in D.LOAI[k][D.nhomCua(o)]) assert.equal(D.TEN_MON[k][o][l].length, 2);
  const vc = r.vuKhi.cong; assert.equal(B.giaTB(mon('wpn', 'cong')), vc.gia); assert.deepEqual(B.canRen('rung', 'wpn', 'cong').map(c => c[1]), [...vc.congThuc]); assert.equal(B.giaTB(mon('wpn', 'nhanh')), 900);
  assert.equal(D.CH.max, CH.max); assert.deepEqual(D.DA_CH, [...ENS]); for (const n of [1, 7, 20]) assert.ok(Math.abs(D.tiLeCH(n) - CH.tiLe(n)) < 1e-9); assert.equal(D.CHAT.reduce((a, c) => a + c[3], 0), 100); assert.equal(D.CHAT.length, QL.length);
  assert.deepEqual(Object.keys(D.ROI_DA).sort(), Object.keys(HANG).filter(k => !["boss", "de", "cai", "chua"].includes(k)).sort());
  assert.deepEqual([0, 1, 4].map(b => B.chinh(mon('arm', 'thu', { b }))), [105, 315, 8505]); assert.deepEqual([B.chinh(mon('pant', 'cong')), B.chinh(mon('glv', 'thu')), B.chinh(mon('ring', 'cong')), B.chinh(mon('wpn', 'nhanh', { n: 'ass' })), B.chinh(mon('wpn', 'cong', { n: 'kni' }))], [65, 79, 800, 221, 211]);
});

test('rèn: đủ nguyên liệu mới rèn, trừ đúng, tỉ lệ chất lượng, dòng phụ 1–5%', () => {
  const [S] = mot(), R = rnd(8); S.kho = { 'long.0': 24, 'nanh.0': 24, 'mat.0': 7 };
  assert.equal(B.renDuoc(S, 'rung', 'wpn', 'nhanh'), 1); assert.equal(B.ren(S, 'rung', 'wpn', 'nhanh', 'war', 2, R).length, 0); assert.equal(B.ren(S, 'rung', 'wpn', 'nhanh', 'war', 1, R).length, 1); assert.deepEqual(S.kho, { 'long.0': 12, 'nanh.0': 12, 'mat.0': 3 });
  assert.equal(B.ren(S, 'rung', 'helm', 'cong', '', 1, R).length, 0); S.kho = { 'da.0': 2e5, 'nga.0': 2e5, 'khuyen.0': 1e5 };
  const ds = B.ren(S, 'rung', 'arm', 'thu', '', 10000, R), dem = D.CHAT.map((_, q) => ds.filter(i => i.q === q).length); D.CHAT.forEach((c, q) => assert.ok(Math.abs(dem[q] - c[3] * 100) < 200, dem.join())); assert.deepEqual([...new Set(ds.map(i => i.p[0]))].sort(), [1, 2, 3, 4, 5]); assert.equal(new Set(ds.map(i => i.id)).size, 10000);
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
  it.en = 19; assert.equal(B.canCH(it).tiLe, .5); assert.equal(B.canCH(it, true).tiLe, .6); assert.equal(B.cuongHoa(S, h, it, false, T.chiSo, () => .4).sau, 20); assert.equal(B.canCH(it), null); assert.equal(B.chinh(it), Math.round(192 * 3)); assert.equal(B.phu(it), 7.5); assert.deepEqual([4, 5, 10, 15].map(D.nhanPhu), [1, 1.125, 1.25, 1.375]); assert.equal(soLe(B.phu(mon('arm', 'thu', { p: 1, en: 5 }))), "1,13");
  // dòng (Duy nhất) không tăng theo cường hóa, dòng thường vẫn ×1,5
  const lua = { k: 'nui', o: 'wpn', l: 'cong', n: 'war', b: 5, q: 2, en: 20, p: [4, 8, 6] }; assert.deepEqual([0, 1, 2].map(i => B.phu(lua, i)), [6, 12, 6]); assert.deepEqual([...D.KHONG_TANG].sort(), ['anhSang', 'auraDoc', 'cdr', 'cuongNo', 'dietThe', 'kep', 'laChan', 'lanNguyen', 'loiLuot', 'loiST', 'luonCrit', 'muaDoc', 'nanhDoc', 'nguyen', 'stQuai', 'trangThai', 'x3', 'xuyen']);
  assert.ok(B.muaSang(S, 'a')); for (let i = 0; i < 20; i++) B.muaSang(S, 'a'); assert.deepEqual([S.sang.n, S.kho['sang.0']], [10, 11]); assert.ok(B.muaSang(S, 'b'));
});

test('đồ Đầm Lầy, Núi Lửa: rèn đủ dòng, vũ khí Núi Lửa cần Tinh chất boss, phân rã không trả lại Tinh chất', () => {
  const [S] = mot(), R = rnd(4); S.kho = { 'tro.0': 6000, 'xich.0': 6000, 'den.0': 2000, 'sung.0': 24, 'than.0': 24, 'matlua.0': 8 }; const ds = B.ren(S, 'dam', 'wpn', 'thu', 'war', 500, R);
  assert.deepEqual([...new Set(ds.map(i => i.nh))].sort(), [0, 1, 2]); assert.ok(ds.every(i => i.p.length === 2 && i.p[0] >= 3 && i.p[0] <= 8 && i.p[1] >= 10 && i.p[1] <= 30)); assert.match(B.chuDong(ds.find(i => i.nh === 1))[1], /sát thương lên Xác sống$/);
  assert.equal(B.ren(S, 'nui', 'wpn', 'cong', 'arc', 1, R).length, 0); S.kho['tinh.0'] = 1; const [it] = B.ren(S, 'nui', 'wpn', 'cong', 'arc', 2, R).concat(B.ren(S, 'nui', 'wpn', 'cong', 'arc', 1, R)); assert.equal(it.p.length, 3); assert.equal(S.kho['tinh.0'], undefined);
  const L = docLuu(chuoiLuu(S)); assert.deepEqual(L.tb.at(-1), it); assert.deepEqual(L.tb[0], ds[0]); assert.equal(B.phanRa(S, [it.id]).nl['tinh.0'], undefined);
  assert.deepEqual(B.chuDongRen({ k: 'nui', o: 'wpn', l: 'thu', n: 'war' }).at(-1), '(Duy nhất) Mọi sát thương đều chí mạng, sát thương chí mạng tối đa 180%');
});

test('dòng phụ khi đánh: đòn kép 100%, ×3, chí mạng, hút máu, nguyền rủa, lá chắn, giảm sát thương, cuồng nộ', () => {
  const [S, h] = mot(); S.gio = 100; h.r = { c: 'dam', st: 'san', x: 1000, y: 600 }; h.diem = Array(10).fill(0);
  const danh = (it, R, nghe = 'war') => { h.nghe = nghe; h.tb = it ? { [it.o]: it } : {}; const c = T.chiSo(h), m = sinhQuai(S, () => .5, { loai: 2, hang: 'tinhanh' }), hp = m.hp; danhThuong(S, h, m, c, R); return { st: (hp - m.hp) / satThuong(c.atk, m.def), m, c }; };
  const khong = () => .999, co = () => 0, gan = (a, b, t) => assert.ok(Math.abs(a - b) < 1e-6, t + ' ' + a); h.tc = 0;
  gan(danh(null, khong).st, 1, 'thường'); gan(danh(monMoi('nui', 'wpn', 'thu', { n: 'arc' }), khong, 'arc').st, 2, 'kép'); gan(danh(monMoi('nui', 'wpn', 'cong'), co).st, 3 * 1.5, '×3 và chí mạng');
  gan(danh(monMoi('dam', 'wpn', 'cong'), khong).st, 1.15, 'st thêm'); gan(danh(monMoi('dam', 'wpn', 'thu', { nh: 1 }), khong).st, 1.3, 'đúng nhóm'); gan(danh(monMoi('dam', 'wpn', 'thu', { nh: 0 }), khong).st, 1, 'khác nhóm'); assert.equal(danh(monMoi('nui', 'wpn', 'thu'), khong).c.crit, 100); gan(danh(monMoi('nui', 'wpn', 'thu'), khong).st, 1.5, 'luôn chí mạng');
  const ng = danh(monMoi('nui', 'wpn', 'cong', { n: 'mag' }), (i => () => i++ ? .999 : 0)(0), 'mag'); gan(ng.st, 1.05, 'nguyền'); assert.equal(ng.m.nguyen, 5);
  h.hp = 1; const hm = danh(monMoi('nui', 'arm', 'cong'), khong); gan(h.hp, Math.min(hm.c.hp, 1 + satThuong(hm.c.atk, 65) * .22), 'hút máu');
  const kh = danh(monMoi('nui', 'wpn', 'cong', { n: 'kni' }), co, 'kni'); gan(h.r.khien.hp, kh.c.hp * .05, 'khiên'); h.hp = kh.c.hp; h.r.khien.hp = 1e9; trungDon(S, kh.m, h, khong); assert.equal(h.hp, kh.c.hp); h.r.khien = null;
  h.nghe = 'war'; h.tb = {}; const a = T.chiSo(h); h.hp = 1e6; trungDon(S, kh.m, h, khong); const mat = 1e6 - h.hp; h.tb = { ring: monMoi('nui', 'ring', 'cong') }; h.hp = 1e6; h.tb = { ring: { ...monMoi('nui', 'ring', 'thu'), p: [0, 0, 10] } }; trungDon(S, kh.m, h, (i => () => i++ ? 0 : .999)(0)); gan((1e6 - h.hp) / mat, .75, 'giảm sát thương');
  const cn = danh(monMoi('nui', 'wpn', 'thu', { n: 'ass' }), co, 'ass'); assert.equal(h.r.cuong, 10); assert.ok(T.chiSo(h).aspd < cn.c.aspd); assert.ok(T.dpsThuong(cn.c) > 0 && a.db.kep === undefined);
});

test('vũ khí bậc 6: số liệu, rèn, bản lưu, phát triển, chiêu từng nghề', async () => {
  const { VK6: M } = doc('solieu-moi.js', ['VK6']), J = x => JSON.parse(JSON.stringify(x)), N = await import('../game/logic/nangdo.js'), W = n => monMoi('thu', 'wpn', 'cong', { n, b: 6 }), L = D.LOAI.thu.wpn.cong, H = D.HIEU_LUC;
  assert.deepEqual(J([L.nghe, L.phu, L.can]), J([M.atk, Object.entries(M.chung).map(([d, v]) => [d, ...v]), Object.entries(M.nl).map(([k, n]) => [k + '.0', n])])); assert.deepEqual(J(D.DONG6), J(Object.fromEntries(Object.entries(M.rieng).map(([n, d]) => [n, Object.entries(d).map(([k, v]) => [k, ...v])]))));
  assert.deepEqual(J([...Object.keys(M.he).map(k => H[k].he), H.auraDoc.tg, H.auraDoc.nhip, H.auraDoc.def]), J([...Object.values(M.he), M.aura.tg, M.aura.nhip, M.aura.def])); assert.deepEqual([B.giaTB(W('war')), B.chinh(W('kni')), B.chinh({ ...W('war'), en: 20 })], [M.gia, 186098, 491280]);
  const [S, h] = mot(); S.kho = { 'huyettinh.0': 9, 'cuongthu.0': 600, 'oanhon.0': 600, 'mahoa.0': 700 }; assert.equal(B.ren(S, 'thu', 'wpn', 'cong', 'arc', 2).length, 0); const [it] = B.ren(S, 'thu', 'wpn', 'cong', 'arc', 1, rnd(3), 2); assert.deepEqual([it.b, it.p.length, S.kho['huyettinh.0']], [6, 5, 4]); assert.equal(B.ren(S, 'thu', 'arm', 'cong', '', 1).length, 0);
  assert.deepEqual(docLuu(chuoiLuu(S)).tb[0], it); assert.deepEqual(B.phanRa(S, [it.id]).nl, { 'huyettinh.0': 2, 'cuongthu.0': 150, 'oanhon.0': 150, 'mahoa.0': 150 });
  h.tb.wpn = W('war'); assert.deepEqual([N.viecDuoc(h.tb.wpn), N.xetNang(S, h, h.tb.wpn, 'pt').can], [['than', 'pt', 'ta', 'doi'], [['mahoa.0', 100], ['huyettinh.0', 1]]]);
  // chiêu: quay số 0 là kích hoạt; h.tc 0 và điểm 0 để số tròn
  S.gio = 100; S.tg = 0; h.diem = Array(10).fill(0); h.tc = 0; h.r = { c: 'dam', st: 'san', x: 1000, y: 600, nghiC: Infinity }; const khong = () => .999, gan = (a, b, t) => assert.ok(Math.abs(a / b - 1) < 1e-6, t + ' ' + a + ' ' + b);
  for (const boss of [false, true]) { h.nghe = 'war'; h.tb = { wpn: W('war') }; const c = T.chiSo(h), m = Object.assign(sinhQuai(S, () => .5, { loai: 2, hang: 'tinhanh' }), { hp: 1e12, boss }); danhThuong(S, h, m, c, khong); assert.equal(c.cdmg, 90); gan(1e12 - m.hp, c.atk * satThuong(1, m.def * .5) * (boss ? 1 : 1.35), 'bỏ qua DEF, sát thương lên quái, boss ' + boss); }
  const DPS = { arc: ['muaDoc', 4, true], mag: ['lanNguyen', 8, true], ass: ['nanhDoc', 10, false] };
  for (const n in DPS) { const [k, he, lan] = DPS[n]; h.nghe = n; h.tb = { wpn: W(n) }; const c = T.chiSo(h), ds = [0, 100, 200].map(x => Object.assign(sinhQuai(S, () => .5, { loai: 2, hang: 'tinhanh' }), { hp: 1e12 })); ds.forEach((q, i) => { q.x = 1000 + i * 100; q.y = 600; }); S.r.dam.quai = ds;
    danhThuong(S, h, ds[0], { ...c, crit: 0, db: { ...c.db, [k]: 1 } }, () => .5); const d = satThuong(1, ds[0].def * .5) * 1.35, chieu = T.dpsThuong({ ...c, crit: 0 }) * he * d, st = ds.map(q => 1e12 - q.hp); gan(st[0], c.atk * d + chieu, k); lan ? gan(st[1], chieu, k + ' lan') : assert.equal(st[1], 0); assert.equal(st[2], 0, k + ' ngoài tầm'); }
  // hạ nhiều con một lần: mỗi con thưởng đúng một lượt
  { h.nghe = 'arc'; h.tb = { wpn: W('arc') }; const c = T.chiSo(h), ds = [0, 1, 2].map(i => Object.assign(sinhQuai(S, () => .5, { loai: 2, hang: 'thuong' }), { x: 1000 + i * 30, y: 600, hp: 1 })), ha = h.ha; S.r.dam.quai = ds; danhThuong(S, h, ds[0], { ...c, db: { ...c.db, muaDoc: 1 } }, () => .5); assert.equal(h.ha - ha, 3); }
  // Aura độc: DEF gấp đôi, cứ 2 giây đánh quanh mình một lần
  { h.nghe = 'kni'; h.tb = { wpn: W('kni') }; h.r.aura = null; const c = T.chiSo(h), m = Object.assign(sinhQuai(S, () => .5, { loai: 2, hang: 'tinhanh' }), { x: 1030, y: 600, hp: 1e12 }); S.r.dam.quai = [m]; danhThuong(S, h, m, { ...c, db: { ...c.db, auraDoc: 1 } }, khong); assert.equal(h.r.aura.t, 7); assert.equal(T.chiSo(h).def, c.def * 2); h.r.t = 99; const truoc = m.hp; for (let i = 0; i < 41; i++) danhMotCon(S, h, m, .1, khong); gan(truoc - m.hp, 2 * 4 * T.dpsThuong(c) * satThuong(1, m.def * .5) * 1.35, 'aura'); }
});

test('giáp, trang sức bậc 6: số liệu, rèn, bản lưu, tác dụng, đổi dòng', async () => {
  const { TB6: M, DOI } = doc('solieu-moi.js', ['TB6', 'DOI']), J = x => JSON.parse(JSON.stringify(x)), G = D.LOAI.thu.giap.tuy, C = D.LOAI.thu.suc.tuy, DD = await import('../game/logic/doidong.js'), N = await import('../game/logic/nangdo.js'), nl = o => Object.entries(o).map(([k, n]) => [k + '.0', n]);
  assert.deepEqual(J([D.KHO_DONG, D.SO_DONG6, G.mot, C.mot, G.can, C.can, (await import("../game/data/nangdo.js")).DOI]), J([M.kho, M.soDong, M.giap.arm, M.trangSuc.so, nl(M.nlGiap), nl(M.nlTrangSuc), DOI]));
  const m6 = (o, d, x = {}) => ({ id: 60 + Object.keys(D.O_TB).indexOf(o), k: 'thu', o, l: 'tuy', b: 6, q: 2, en: 0, d, p: d.map(k => D.KHO_DONG[k][1]), ...x }), nam = ['atk', 'def', 'hp', 'aspd', 'crit'];
  assert.deepEqual(['arm', 'pant', 'glv', 'nek', 'ring'].map(o => B.chinh(m6(o, nam))), [75925, 56944, 56944, 768711, 768711]); assert.deepEqual([B.giaTB(m6('arm', nam)), B.giaTB(m6('ring', nam))], [M.gia.giap, M.gia.trangSuc]); assert.deepEqual(B.chuDongRen({ k: 'thu', o: 'arm', l: 'tuy' }), Array(5).fill('????????????'));
  // rèn: 5 dòng khác nhau, trong khoảng, dòng nào cũng ra đều
  const [S, h] = mot(), R = rnd(8); S.kho = { 'thachtinh.0': 5000, 'thietbi.0': 3e5, 'tukhi.0': 3e5, 'magiap.0': 3e5 }; const ds = B.ren(S, 'thu', 'arm', 'tuy', '', 1000, R), dem = {}; assert.deepEqual(S.kho, {});
  for (const it of ds) { assert.equal(new Set(it.d).size, 5); it.d.forEach((d, i) => { dem[d] = (dem[d] || 0) + 1; const [a, b] = D.KHO_DONG[d]; assert.ok(it.p[i] >= a && it.p[i] <= b); }); } assert.equal(Object.keys(dem).length, 18); for (const d in dem) assert.ok(Math.abs(dem[d] - 5000 / 18) < 60, d + dem[d]);
  S.tb = [{ ...ds[0], q: 3, dq: 1, dd: { i: 2, d: Object.keys(D.KHO_DONG).find(d => !ds[0].d.includes(d)), p: 99 } }, { ...ds[1], d: ['atk', 'atk', 'x', 5] }]; const [a, b] = docLuu(chuoiLuu(S)).tb; assert.deepEqual([a.d, a.p, a.dq, a.dd.i, a.dd.p], [ds[0].d, ds[0].p, 1, 2, D.KHO_DONG[a.dd.d][0]]); assert.equal(new Set(b.d).size, 5);
  // tác dụng: hai món cùng dòng cộng dồn
  h.tc = 0; h.diem = Array(10).fill(0); S.gio = 100; h.tb = {}; const goc = T.chiSo(h), DS = ['stBoss', 'nhom1', 'gold', 'satD', 'spd']; h.tb = { arm: m6('arm', DS), ring: m6('ring', DS) }; const c = T.chiSo(h), gan = (x, y, t) => assert.ok(Math.abs(x / y - 1) < 1e-6, t + ' ' + x + ' ' + y);
  gan(c.spd / goc.spd, 1.4, 'tốc chạy'); assert.ok(Math.abs(T.hao(h, c, 'satD') - .6) < 1e-9); assert.ok(Math.abs(heVangRieng(h) - 1.4) < 1e-9); h.r = { c: 'dam', st: 'san', x: 1000, y: 600 };
  const con = x => Object.assign(sinhQuai(S, () => .5, { loai: 2, hang: 'tinhanh' }), { hp: 1e12, ...x }), st = m => { danhThuong(S, h, m, c, () => .999); return (1e12 - m.hp) / satThuong(c.atk, m.def); }; gan(st(con()), 1.9, 'đúng nhóm quái'); gan(st(con({ boss: true, loai: -1 })), 1.9, 'boss');
  h.tb.nek = m6('nek', ['eva', 'moodD', 'staD', 'hutMau', 'giamST'], { p: [15, 90, 200, 20, 20] }); assert.equal(T.hao(h, T.chiSo(h), 'staD'), 0); assert.equal(T.chiSo(h).eva, goc.eva + 15);
  // đổi chất lượng, quay lại %, đổi 1 dòng: chỉ đồ bậc 6 đang mặc, trả đá quý, HP giữ nguyên phần trăm
  const it = h.tb.ring; h.hp = T.chiSo(h).hp / 2; S.da = 1000; assert.equal(DD.doiChat(S, h, ds[2], T.chiSo), null); assert.equal(DD.doiChat(S, h, it, T.chiSo, () => 0), 0); assert.deepEqual([it.q, it.dq, S.da], [2, 0, 930]); assert.equal(DD.doiChat(S, h, it, T.chiSo), null); DD.chonChat(h, it, false, T.chiSo); assert.deepEqual([it.q, it.dq], [2, undefined]);
  DD.doiChat(S, h, it, T.chiSo, () => .99); assert.equal(it.q, 4); gan(h.hp / T.chiSo(h).hp, .5, 'phần trăm HP'); assert.equal(DD.doiChat(S, h, it, T.chiSo), null); assert.equal(S.da, 860);
  assert.ok(DD.quayDong(S, h, it, [0, 1], T.chiSo, () => 0)); assert.deepEqual([it.p, S.da], [[45, 45, 10, 10, 10], 720]); assert.ok(!DD.quayDong(S, h, it, [0, 1, 2, 3, 4], T.chiSo)); 
  const dd = DD.doiDong(S, h, it, 3, () => 0); assert.deepEqual([dd, S.da], [{ i: 3, d: 'atk', p: 17 }, 680]); assert.equal(DD.doiDong(S, h, it, 0), null); DD.chonDong(h, it, true, T.chiSo); assert.deepEqual([it.d[3], it.p[3], it.dd], ['atk', 17, undefined]); S.da = 39; assert.equal(DD.doiDong(S, h, it, 0), null);
  h.tb.wpn = monMoi('thu', 'wpn', 'cong', { b: 6 }); S.da = 500; assert.equal(DD.doiDong(S, h, h.tb.wpn, 0), null); assert.ok(DD.quayDong(S, h, h.tb.wpn, [], T.chiSo, () => 0)); assert.equal(h.tb.wpn.p[0], 25); assert.deepEqual(N.xetNang(S, h, h.tb.arm, 'pt').can, [['magiap.0', 100], ['thachtinh.0', 1]]);
});

test('phân rã trả nửa nguyên liệu và nửa đá; đồ khóa và đồ tốt không bị chọn', () => {
  const [S] = mot(); S.tb = [mon('ring', 'thu', { id: 1, q: 0, en: 5 }), mon('arm', 'thu', { id: 2, q: 0, khoa: true }), mon('arm', 'cong', { id: 3, q: 3 })]; assert.deepEqual(B.doKem(S), [1]);
  assert.deepEqual(B.phanRa(S, [1, 2]), { n: 1, nl: { 'da.0': 5, 'nga.0': 4, 'khuyen.0': 1, 'cuong.0': 3 } }); assert.deepEqual(S.tb.map(i => i.id), [2, 3]);
});

test('đá rơi từ quái; bản lưu cũ và món hỏng', () => {
  const [S, h] = mot(), R = rnd(21); S.gio = 100; h.tui = {}; for (let i = 0; i < 20000; i++) { roiDo(S, { loai: 0, hang: 'thuong' }, h, R); if (S.r) S.r.tin = []; } assert.ok(Math.abs(h.tui['cuong.0'] - 100) < 40 && Math.abs(S.kho['sang.0'] - 20) < 15, h.tui['cuong.0'] + ' ' + S.kho['sang.0']);
  const cu = JSON.parse(chuoiLuu(S)); cu.v = 5; delete cu.tb; delete cu.idTb; delete cu.sang; delete cu.thoSan[0].tb; const m = docLuu(JSON.stringify(cu)); assert.deepEqual([m.v, m.tb, m.idTb, m.thoSan[0].tb], [25, [], 1, {}]);
  // bản 6: đồ cũ thành đồ Rừng Sương, dòng phụ giữ nguyên số
  const s6 = JSON.parse(chuoiLuu(S)); s6.v = 6; s6.dem = [3, 4]; delete s6.demTL; s6.tb = [{ id: 1, o: 'arm', l: 'thu', b: 0, q: 3, p: 4, en: 7 }]; s6.thoSan[0].tb = { wpn: { id: 2, o: 'wpn', l: 'nhanh', n: 'war', b: 0, q: 2, p: 5, en: 1 } }; const m6 = docLuu(JSON.stringify(s6)), w6 = m6.thoSan[0].tb.wpn;
  assert.deepEqual([m6.tb[0], m6.dem, m6.demTL, w6.k, w6.p, B.chinh(w6)], [{ id: 1, k: 'rung', o: 'arm', l: 'thu', b: 0, q: 3, p: [4], en: 7 }, [3, 4, 0, 0, 0, 0, 0, 0, 0], Array(9).fill(0), 'rung', [5], 304]);
  S.tb = [mon('arm', 'thu', { id: 4, en: 99 }), { id: 5, o: 'x' }, mon('arm', 'thu', { id: 4 }), null]; h.tb = { wpn: mon('wpn', 'nhanh', { id: 9, n: 'mag' }), arm: mon('arm', 'cong', { id: 6 }) }; h.mua = 77; const k = docLuu(chuoiLuu(S)); assert.deepEqual([k.tb.map(i => [i.id, i.en]), Object.keys(k.thoSan[0].tb), k.thoSan[0].mua, k.idTb], [[[4, 0]], ['arm'], undefined, 10]);
});

test('nâng trang bị: tăng bậc, Thần, phát triển, tiềm ẩn', async () => {
  const N = await import('../game/logic/nangdo.js'), G = await import('../game/data/nangdo.js'), { NANG_DO: M } = doc('solieu-moi.js', ['NANG_DO']), J = x => JSON.parse(JSON.stringify(x));
  assert.deepEqual(J([G.TANG_BAC, G.THAN, G.PHAT_TRIEN, G.TIEM_AN]), J([M.bac, M.than, M.phatTrien, M.tiemAn]));
  const [S, h] = mot(), it = monMoi('nui', 'arm', 'cong', { id: 1, en: 20 }), lam = (v, dung, r) => N.nangDo(S, h, it, v, dung, T.chiSo, () => r); h.tb.arm = it; h.hp = T.chiSo(h).hp / 2; h.vang = 1e8;
  assert.deepEqual([N.xetNang(S, h, { ...it, b: 5 }, 'than').vang, N.xetNang(S, h, { ...it, b: 5, pt: 3 }, 'pt').vang, N.xetNang(S, h, it, 'bac').vang], [291600, 4e6, 2000]);
  // tăng bậc: không vượt thế giới, trượt chỉ mất đá, lên bậc giữ cấp cường hóa
  S.kho = { 'nangcap.0': 3, 'bong.0': 1 }; assert.equal(lam('bac', false, 0), null); S.tg = 5; const cu = B.chinh(it); assert.deepEqual(lam('bac', true, .96), { duoc: false }); assert.deepEqual([it.b, S.kho], [0, { 'nangcap.0': 2 }]);
  assert.deepEqual(lam('bac', false, .89), { duoc: true }); assert.deepEqual([it.b, it.en, B.chinh(it)], [1, 20, cu * 3]); assert.equal(lam('bac', false, 0), null, 'thiếu đá'); assert.equal(lam('pt', false, 0), null, 'phát triển cần bậc 5');
  { const v = h.vang; S.kho = { 'nangcap.0': 9 }; h.vang = 7999; assert.equal(lam('bac', false, 0), null, 'thiếu vàng'); h.vang = 8000; assert.deepEqual([lam('bac', false, .99), h.vang], [{ duoc: false }, 0], 'trượt vẫn mất vàng'); h.vang = v; }
  // Thần: cần +20; Đá Thần đúng bậc cộng 5%
  S.kho = { 'tthe.0': 30, 'dathan.0': 5, 'dathan.1': 5 }; it.en = 19; assert.equal(lam('than', false, 0), null); it.en = 20; assert.ok(lam('than', true, .54).duoc); assert.deepEqual([it.th, S.kho], [1, { 'tthe.0': 25, 'dathan.1': 5 }]); assert.ok(!lam('than', false, .41).duoc); assert.ok(lam('than', true, .44).duoc); assert.equal(it.th, 2); assert.equal(T.chiSo(h).db.giamThan, .015); assert.equal(N.chuThan(it), 'Giảm 1,5% sát thương phải chịu');
  // phát triển: luôn thành công, nhân dồn 1,3
  it.b = 5; S.kho = { 'mahoa.0': 1005, 'thachtinh.0': 11 }; const goc = B.chinh(it); for (let i = 0; i < 4; i++) assert.ok(lam('pt', false, .999).duoc); assert.equal(lam('pt', false, 0), null); assert.ok(Math.abs(B.chinh(it) / goc - 1.3 ** 4) < 1e-4); assert.deepEqual([S.kho, Math.round(h.hp / T.chiSo(h).hp * 100)], [{ 'mahoa.0': 5, 'thachtinh.0': 1 }, 50]);
  // tiềm ẩn: 30%, có Tinh chất hư không thì chắc chắn; mức theo số món cùng dòng
  S.kho = { 'hyvong.0': 9, 'hukhong.0': 2 }; assert.ok(!lam('ta', false, .31).duoc); assert.ok(lam('ta', true, .999).duoc); assert.equal(it.ta, 'tamLinh'); assert.ok(lam('ta', false, .25).duoc); assert.equal(it.tm, 'congLy'); assert.equal(lam('ta', false, 0), null); assert.ok(N.chonTA(h, it, true, T.chiSo)); assert.deepEqual([it.ta, it.tm, S.kho], ['congLy', undefined, { 'hyvong.0': 3, 'hukhong.0': 1 }]);
  assert.equal(T.chiSo(h).db.congLy, undefined); ['pant', 'glv', 'nek', 'ring', 'wpn'].forEach((o, i) => { h.tb[o] = monMoi('nui', o, 'cong', { id: i + 2, b: 5, en: 20, th: 5, ta: 'congLy' }); assert.equal(T.chiSo(h).db.congLy, [.1, .1, .2, .2, .3][i]); });
  const c = T.chiSo(h); assert.ok(Math.abs(c.db.than - .16) < 1e-9 && Math.abs(c.db.giamThan - .063) < 1e-9 && Math.abs(c.db.hp - .32) < 1e-9);
  const L = docLuu(chuoiLuu(S)).thoSan[0].tb.arm; assert.deepEqual([L.th, L.pt, L.ta], [2, 4, 'congLy']); assert.equal(B.docMon({ ...it, id: 77, b: 4, en: 3 }, new Set()).pt, undefined);
  // miễn nhiễm và giảm sát thương khi bị đánh
  for (const x of Object.values(h.tb)) x.ta = 'hySinh'; h.r = { x: 0, y: 0, c: 'nui' }; const m = { khu: 'nui', atk: 1e6, hang: 'thuong', loai: 4 }, truoc = h.hp; trungDon(S, m, h, (() => { const a = [.99, .1]; return () => a.shift() ?? .99; })()); assert.equal(h.hp, truoc); assert.ok(h.r.mien > 0);
});

test('đồ bậc 7 Nguyệt Thực: số liệu, rèn, bộ 3 và 5 món, giảm hồi chiêu, đổi viên Cự Thú', async () => {
  const { VK7: V, TT7, TB7: M, DOI_CUTHU } = doc('solieu-moi.js', ['VK7', 'TT7', 'TB7', 'DOI_CUTHU']), J = x => JSON.parse(JSON.stringify(x)), nl = o => Object.entries(o).map(([k, n]) => [k + '.0', n]), { wpn: { cong: W }, giap: { tuy: G }, suc: { tuy: C } } = D.LOAI.nguyet;
  const N7 = await import('../game/data/nguyetthuc.js'), L7 = await import('../game/logic/nguyetthuc.js'), N = await import('../game/logic/nangdo.js'), DD = await import('../game/logic/doidong.js'), { tungChieu } = await import('../game/logic/chieu.js'), { SK } = await import('../game/data/kynang.js');
  assert.deepEqual(J([W.nghe, W.phu, W.can, G.mot, G.can, C.mot, C.can]), J([V.atk, Object.entries(V.dong).map(([d, v]) => [d, ...v]), nl(V.nl), M.giap.arm, nl(M.nlGiap), M.trangSuc.so, nl(M.nlTrangSuc)]));
  assert.deepEqual(J([N7.TT7, { 3: N7.BO7[3], 5: N7.BO7[5] }, N7.CDR_MAX, N7.DOI_CT]), J([TT7, M.bo, M.cdr.toiDa, DOI_CUTHU])); for (const d in D.KHO_DONG) assert.deepEqual(G.kho[d], [D.KHO_DONG[d][0] + M.them[0], D.KHO_DONG[d][1] + M.them[1]]); assert.deepEqual(J([G.kho.cdr, C.kho.cdr]), J([undefined, M.cdr.so]));
  const m7 = (o, d = ['atk', 'def', 'hp', 'spd', 'eva'], x = {}) => ({ id: 70 + Object.keys(D.O_TB).indexOf(o), k: 'nguyet', o, l: o === 'wpn' ? 'cong' : 'tuy', b: 7, q: 2, en: 0, ...(o === 'wpn' ? { n: 'war', p: [65, 20, 45, 30, 20] } : { d, p: d.map(k => C.kho[k][1]) }), ...x });
  assert.deepEqual(['wpn', 'arm', 'pant', 'glv', 'nek', 'ring'].map(o => B.chinh(m7(o))), [239760, 113888, 85416, 85416, 1153067, 1153067]); assert.deepEqual(['wpn', 'arm', 'ring'].map(o => B.giaTB(m7(o))), [V.gia, M.gia.giap, M.gia.trangSuc]);
  assert.equal(B.chuDong(m7('wpn')).at(-1), '(Duy nhất) Khi tấn công có 20% vào Nguyệt Cuồng trong 10 giây'); assert.match(B.moTaMon(m7('wpn', null, { n: 'arc' })), /Dây cung/); assert.match(B.moTaMon(m7('arm')), /Áo giáp phủ/);
  // rèn: dòng giảm hồi chiêu chỉ ra ở nhẫn, dây chuyền; bản lưu giữ nguyên, phân rã trả một nửa
  const [S, h] = mot(), R = rnd(9), day = Object.fromEntries(['nguyettinh', 'cuongthu', 'thietbi', 'oanhon', 'tukhi', 'mahoa', 'magiap'].map(k => [k + '.0', 1e6])); S.kho = { ...day };
  const [vk] = B.ren(S, 'nguyet', 'wpn', 'cong', 'mag', 1, R), ao = B.ren(S, 'nguyet', 'arm', 'tuy', '', 200, R), nhan = B.ren(S, 'nguyet', 'ring', 'tuy', '', 200, R); assert.equal(B.ren(S, 'nguyet', 'helm', 'tuy', '', 1, R).length, 0); assert.deepEqual([vk.b, vk.p.length, 1e6 - S.kho['nguyettinh.0']], [7, 5, 2005]);
  assert.equal(ao.filter(i => i.d.includes('cdr')).length, 0); assert.ok(Math.abs(nhan.filter(i => i.d.includes('cdr')).length - 200 * 5 / 19) < 20); S.tb = [vk, ao[0], nhan.find(i => i.d.includes('cdr'))]; assert.deepEqual(docLuu(chuoiLuu(S)).tb, S.tb); S.kho = {}; assert.deepEqual(B.phanRa(S, [vk.id]).nl, { 'nguyettinh.0': 2, 'cuongthu.0': 150, 'oanhon.0': 150, 'mahoa.0': 150 });
  h.tb = { arm: m7('arm'), ring: m7('ring') }; assert.deepEqual([N.viecDuoc(h.tb.arm), N.xetNang(S, h, h.tb.arm, 'pt').can], [['than', 'pt', 'ta', 'doi'], [['magiap.0', 100], ['thachtinh.0', 1]]]); S.da = 100; assert.equal(DD.doiDong(S, h, h.tb.ring, 0, () => .999).d, 'cdr');
  // giảm hồi chiêu: hai món cộng lại, không tăng theo cường hóa
  h.tc = 0; h.diem = Array(10).fill(0); S.gio = 100; S.tg = 0; const cd = ['cdr', 'atk', 'def', 'spd', 'eva']; h.tb = { ring: m7('ring', cd, { en: 20 }), nek: m7('nek', cd, { en: 20 }) }; assert.equal(T.chiSo(h).cdr, .2); h.r = { c: 'dam', st: 'san', x: 1000, y: 600, t: 99, d: [], danh: 0 };
  const m = Object.assign(sinhQuai(S, () => .5, { loai: 2, hang: 'tinhanh' }), { x: 1020, y: 600, hp: 1e12 }); S.r.dam.quai = [m]; h.nghe = 'kni'; h.hp = T.chiSo(h).hp; assert.ok(tungChieu(S, h, m, T.chiSo(h), true, () => .999)); assert.ok(Math.abs(h.r.cd[0] - SK.kni[0].cd[0] * .8) < 1e-9);
  // bộ 3 món: HP dưới 30% thì có khiên 25% HP, 45 giây một lần; vũ khí, Mũ không tính vào bộ
  const mac = os => { h.tb = Object.fromEntries(os.map(o => [o, m7(o)])); Object.assign(h.r, { khien: null, choTrang: 0 }); const c = T.chiSo(h); h.hp = c.hp * .3 + 1; trungDon(S, { ...m, atk: 2000 }, h, () => .999); return c; };
  h.nghe = 'war'; assert.equal(mac(['wpn', 'arm', 'pant']).bo, 2); assert.equal(h.r.khien, null); const c3 = mac(['arm', 'pant', 'ring']); assert.deepEqual(h.r.khien, { hp: c3.hp * .25, t: 6 }); h.r.khien = null; trungDon(S, { ...m, atk: 2000 }, h, () => .999); assert.equal(h.r.khien, null); assert.equal(h.r.choTrang, 45);
  // bộ 5 món: giây 15 → 20 của mỗi chu kỳ thì luôn chí mạng, +50% sát thương chí mạng, chỉ tính lúc đi đánh
  const c5 = mac(N7.BO7.o); assert.deepEqual([c5.bo, L7.demBo(h)], [5, 5]); S.r.dam.quai = []; h.khu = 'dam'; const troi = s => { for (let i = 0; i < Math.round(s * 10); i++) { for (const k of ['hp', 'sat', 'mood', 'sta']) h[k] = 1e12; T.buocThoSan(S, .1, () => .999); } return T.chiSo(h); };
  assert.equal(troi(14.8).crit, c5.crit); const che = troi(.6); assert.deepEqual([che.crit, che.cdmg], [100, c5.cdmg + 50]); assert.equal(troi(5).crit, c5.crit); troi(15); assert.ok(T.dangChe(h.r)); h.r.st = 'ranh'; h.r.t = 99; assert.equal(troi(.1).crit, c5.crit);
  // đổi viên: lấy ở loại đang nhiều nhất, không đổi ngược Nguyệt Tinh
  S.kho = { 'huyettinh.0': 10, 'doctinh.0': 5, 'nguyettinh.0': 1 }; const hai = ['huyettinh', 'doctinh']; assert.equal(L7.toiDaDoi(S, 'nguyettinh', hai), 5); assert.equal(L7.doiVien(S, 'nguyettinh', ['doctinh'], 2), null); assert.deepEqual(L7.doiVien(S, 'nguyettinh', hai, 4), { huyettinh: 9, doctinh: 3 }); assert.deepEqual(S.kho, { 'huyettinh.0': 1, 'doctinh.0': 2, 'nguyettinh.0': 5 });
  assert.equal(L7.doiVien(S, 'huyettinh', ['nguyettinh', 'huyettinh'], 1), null); assert.deepEqual(L7.doiVien(S, 'thachtinh', ['doctinh'], 1), { doctinh: 2 }); assert.deepEqual(S.kho, { 'huyettinh.0': 1, 'thachtinh.0': 1, 'nguyettinh.0': 5 });
});

test('vũ khí bậc 8 Diệt Thế: số liệu, rèn, bản lưu, chiêu Diệt Thế từng nghề', async () => {
  const { VK8: V } = doc('solieu-moi.js', ['VK8']), J = x => JSON.parse(JSON.stringify(x)), { CHIEU8: X } = await import('../game/data/vukhi8.js'), N = await import('../game/logic/nangdo.js'), W = D.LOAI.diet.wpn.cong, v8 = (n, x = {}) => monMoi('diet', 'wpn', 'cong', { n, b: 8, ...x });
  assert.deepEqual(J([W.nghe, W.phu, W.can, D.KHU_TB.diet.tu, X.dps]), J([V.atk, Object.entries(V.dong).map(([d, v]) => [d, ...v]), Object.entries(V.nl).map(([k, n]) => [k + '.0', n]), V.tg, V.chieu.dps])); assert.deepEqual(Object.keys(D.LOAI.diet), ['wpn']);
  for (const n in V.atk) assert.deepEqual(J(Object.fromEntries(Object.keys(V.chieu[n]).map(k => [k, X[n][k]]))), J(V.chieu[n])); assert.deepEqual([B.giaTB(v8('war')), B.chinh(v8('kni')), B.chinh({ ...v8('war'), en: 20 })], [V.gia, 431568, 1078920]);
  assert.equal(B.chuDong(v8('mag', { en: 20 })).at(-1), '(Duy nhất) Khi tấn công có 20% tung Mặt Trời Đen: gây 3.000% DPS cả vùng, quái trúng bị choáng 2 giây, trừ boss'); assert.equal(B.tenMon(v8('ass')), 'Thương Diệt Thế'); assert.match(B.moTaMon(v8('arc')), /rừng than/);
  const [S, h] = mot(); S.kho = { 'nhua.0': 19, 'cuongthu.0': 3100, 'oanhon.0': 3000, 'mahoa.0': 3000 }; assert.equal(B.ren(S, 'diet', 'wpn', 'cong', 'arc', 2).length, 0); assert.equal(B.ren(S, 'diet', 'arm', 'tuy', '', 1).length, 0); const [it] = B.ren(S, 'diet', 'wpn', 'cong', 'arc', 1, rnd(3), 2); assert.deepEqual([it.b, it.p.length, S.kho['nhua.0'], S.kho['cuongthu.0']], [8, 6, 9, 1600]);
  assert.deepEqual(docLuu(chuoiLuu(S)).tb[0], it); assert.deepEqual(B.phanRa(S, [it.id]).nl, { 'nhua.0': 5, 'cuongthu.0': 750, 'oanhon.0': 750, 'mahoa.0': 750 }); h.tb.wpn = v8('war'); assert.deepEqual([N.viecDuoc(h.tb.wpn), N.xetNang(S, h, h.tb.wpn, 'pt').can], [['than', 'pt', 'ta', 'doi'], [['mahoa.0', 100], ['huyettinh.0', 1]]]);
  // chiêu: con 0, 1 trong tầm, con 2 ngoài tầm, con 3 là boss; con 1 còn 10% HP
  S.gio = 100; S.tg = 0; h.diem = Array(10).fill(0); h.tc = 0;
  for (const n in V.atk) {
    h.nghe = n; h.tb = { wpn: v8(n) }; h.r = { c: 'dam', st: 'san', x: 1000, y: 600, nghiC: Infinity }; const c = T.chiSo(h), db = { ...c.db, xuyen: 0, stQuai: 0, trangThai: 0 }, ds = [0, 60, 300, 90].map((x, i) => Object.assign(sinhQuai(S, () => .5, { loai: 2, hang: 'tinhanh' }), { x: 1000 + x, y: 600, hp: 1e12, mhp: i === 1 ? 1e13 : 1e12, boss: i === 3 })); S.r.dam.quai = ds;
    assert.equal(c.db.dietThe, .2); danhThuong(S, h, ds[0], { ...c, crit: 0, db: { ...db, dietThe: 1 } }, () => .5); const d = satThuong(1, ds[0].def), chieu = T.dpsThuong({ ...c, crit: 0 }) * V.chieu.dps * d, st = ds.map(q => 1e12 - q.hp), Y = V.chieu[n];
    for (const [i, so] of [[0, c.atk * d + chieu], [1, chieu * (Y.nhan || 1)], [2, 0], [3, chieu]]) assert.ok(Math.abs(st[i] - so) <= so * 1e-6, n + ' con ' + i + ': ' + st[i] + ' ' + so);
    assert.deepEqual([ds[0].them, ds[0].suy, ds[0].choang, ds[3].choang, ds[2].them].map(x => x || null), [Y.them ? { t: 5, he: .1 } : null, Y.giamAtk ? { t: 5, he: .15 } : null, Y.choang || null, null, null], n); assert.deepEqual(h.r.khien || null, Y.khien ? { hp: c.hp * .15, t: 5 } : null);
    assert.ok(S.r.dam.bay.some(b => b.kieu === X[n].kieu) && S.r.dam.bay.some(b => b.chu === X[n].ten)); S.r.dam.bay = []; ds[0].hp = 1e12; danhThuong(S, h, ds[0], { ...c, crit: 0, db: { ...db, dietThe: .2 } }, () => .5); assert.equal(S.r.dam.bay.some(b => b.kieu), false);
  }
});
