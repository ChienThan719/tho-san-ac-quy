// Test luật thợ săn: tạo người, nhu cầu, đi lại, chỗ ở, bản lưu.
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
import * as D from '../game/data/thosan.js';
import { CONG_TRINH } from '../game/data/congtrinh.js';
import * as T from '../game/logic/thosan.js';
import { duongDi, diDuoc, cua, trongNha, CONG } from '../game/logic/duong.js';
import { banMoi, docLuu, chuoiLuu, taoMa, docMa } from '../game/logic/luu.js';

// chỉ chạy những bảng cần dùng, vì solieu-cu.js có chỗ gọi hàm của game cũ
const doc = (f, ten) => { const s = '\n' + readFileSync(new URL('../' + f, import.meta.url), 'utf8').replaceAll('\r', ''); return JSON.parse(vm.runInNewContext(ten.map(t => { const i = s.indexOf(`\nconst ${t}=`), j = s.indexOf('\nconst ', i + 1); return s.slice(i, j < 0 ? undefined : j); }).join('') + `\n;JSON.stringify({${ten}})`)); };
const rnd = (s = 7) => () => (s = s * 16807 % 2147483647) / 2147483647;
const chay = (S, giay, R, moi = () => {}, buoc = .1) => { for (let t = 0; t < giay; t += buoc) { T.buocTran(S, buoc, R); moi(); } };

test('số liệu thợ săn khớp game cũ và số mới', () => {
  const C = doc('solieu-cu.js', ['BASE', 'CLS', 'TRAITS', 'TIERS', 'NAMES', 'SKN', 'HCK', 'HNF', 'NEEDB', 'SLOTS']), { TS: M, SK } = doc('solieu-moi.js', ['TS', 'SK']);
  assert.deepEqual(Object.entries(D.O_DO), C.SLOTS); for (const k in SK) assert.deepEqual(D.KY_NANG[k].map(x => x.slice(0, 2)), SK[k].map(x => [x.n, x.loai]));
  assert.deepEqual([1, 2, 40].map(T.canEXP), [10, 32, 5291]);
  assert.deepEqual(D.GOC, C.BASE); assert.deepEqual(D.TINH_CACH, C.TRAITS); assert.deepEqual(D.TEN, C.NAMES); assert.deepEqual(D.DA, C.SKN); assert.deepEqual(D.TOC, C.HCK);
  assert.deepEqual(D.BAC.map(b => b.slice(0, 2)), C.TIERS.map(b => b.slice(0, 2)));
  for (const k in C.CLS) assert.deepEqual([D.NGHE[k].ten, D.NGHE[k].b, D.NGHE[k].khung], [C.CLS[k].n, C.CLS[k].b, C.HNF[k]]);
  for (const k of D.NC) assert.equal(D.NHU_CAU[k].o, C.NEEDB[k]);
  assert.deepEqual(D.SUC_CHUA, M.sucChua); assert.deepEqual(D.BU_NHIN, M.buNhin);
});

test('triệu hồi: tỉ lệ bậc, giá, sức chứa, phòng chờ', () => {
  const R = rnd(), S = banMoi(), n = D.BAC.map(() => 0);
  for (let i = 0; i < 20000; i++) n[T.bacCua(T.taoThoSan(S, R))]++;
  [35.7, 29.3, 20, 10.8, 4.2, 0].forEach((p, i) => assert.ok(Math.abs(n[i] / 200 - p) < 1.2, `${D.BAC[i][1]} ${n[i] / 200}%`));
  assert.equal(T.sucChua(S), 4); S.ct.hall = 7; assert.equal(T.sucChua(S), 18); S.ct.hall = 0;
  assert.equal(T.trieuHoi(S, 10, R).moi.length, 10); assert.equal(S.da, 160); assert.deepEqual([T.trongTran(S).length, T.phongCho(S).length], [4, 6]);
  const h = T.phongCho(S)[0]; assert.equal(T.vaoTran(S, h), false); T.choDi(S, T.trongTran(S)[0]); assert.equal(T.vaoTran(S, h, R), true);
  S.da = 9; assert.ok(T.trieuHoi(S, 1, R).loi); S.da = 1e6; while (T.choTrong(S) >= 10) T.trieuHoi(S, 10, R); assert.ok(T.trieuHoi(S, 10, R).loi);
});

test('đường đi: tới được mọi công trình, không xuyên nhà', () => {
  const den = ['hall', 'temple', 'food', 'tavern', 'inn', 'train'], P = [CONG, ...den.map(cua)], nha = Object.keys(CONG_TRINH);
  den.forEach(id => { const c = cua(id); assert.ok(diDuoc(c.x, c.y), 'cửa ' + id + ' bị che'); });
  for (const a of P) for (const b of P) {
    if (a === b) continue; const d = duongDi(a, b); assert.deepEqual([d.at(-1).x, d.at(-1).y], [b.x, b.y]); let t = a, xau = 0, dai = 0;
    for (const p of d) { const n = Math.ceil(Math.hypot(p.x - t.x, p.y - t.y) / 5); dai += n * 5; for (let i = 1; i <= n; i++) if (nha.some(k => trongNha(k, t.x + (p.x - t.x) * i / n, t.y + (p.y - t.y) * i / n, -5))) xau++; t = p; }   // lấn sâu quá 5 đơn vị
    assert.ok(!xau, `xuyên nhà ${xau * 5} đơn vị: ${JSON.stringify([a, b])}`); assert.ok(dai < 1.7 * Math.hypot(a.x - b.x, a.y - b.y) + 260, 'đi vòng quá xa');
  }
});

test('nhu cầu: tự đi khi dưới 35%, đúng thứ tự, phục vụ 10 giây', () => {
  const R = rnd(3), S = banMoi(); T.trieuHoi(S, 1, R); const h = S.thoSan[0], c = T.chiSo(h);
  h.sat = c.sat * .3; h.hp = c.hp * .3; T.quyetDinh(S, h, R); assert.equal(h.r.dich, 'temple');
  h.hp = c.hp; T.quyetDinh(S, h, R); assert.equal(h.r.dich, 'food');
  let vao = 0; chay(S, 60, R, () => { if (h.r.st === 'trong') vao += .1; }); assert.ok(Math.abs(vao - 10) < .5, 'trong quán ' + vao); assert.ok(h.sat > c.sat * .6);
  h.hp = c.hp; assert.match(T.goi(h, 'hp', R), /đang khỏe mạnh rồi/); h.mood -= 20; assert.match(T.goi(h, 'mood', R), /Quán rượu/); assert.equal(h.r.dich, 'tavern');
});

test('một giờ trong thị trấn: không ai chết, ai cũng được chăm, chỗ tập không trùng', () => {
  const R = rnd(11), S = banMoi(); S.ct.hall = 7; S.da = 1e4; T.trieuHoi(S, 10, R); const da = new Set(); let it = 1;
  chay(S, 3600, R, () => {
    const cho = S.thoSan.filter(h => h.r?.st === 'tap').map(h => h.r.cho); assert.equal(new Set(cho).size, cho.length);
    for (const h of T.trongTran(S)) { if (h.r.st === 'trong') da.add(h.r.dich); const c = T.chiSo(h); for (const k of D.NC) it = Math.min(it, h[k] / c[k]); assert.ok(h.hp > 1 && h.r.x > 0 && h.r.y > 0); }
  }, .25);
  assert.deepEqual([...da].sort(), ['food', 'inn', 'tavern', 'temple']); assert.ok(it > .02, 'có người cạn ' + it);
  assert.ok(S.thoSan.length >= 15, 'người tự đến: ' + S.thoSan.length);
  const h = T.trongTran(S)[0]; T.vePhong(S, h, R); chay(S, 60, R); assert.equal(h.o, 'cho');
});

test('bản lưu: từ phiên bản 1, bỏ trạng thái chạy, bỏ dữ liệu hỏng', () => {
  const cu = docLuu('{"v":1,"vang":700,"da":250,"ct":{"hall":2},"caiDat":{}}'); assert.deepEqual([cu.v, cu.vang, cu.thoSan, cu.idMoi, cu.den], [2, 700, [], 1, 600]);
  const S = banMoi(); T.trieuHoi(S, 1, rnd()); assert.ok(S.thoSan[0].r); const L = docMa(taoMa(S)); assert.equal(L.thoSan[0].r, undefined); assert.equal(chuoiLuu(L), chuoiLuu(S));
  const x = JSON.parse(chuoiLuu(S)); x.thoSan[0].ten = '<img>'; x.thoSan[0].hp = -9; x.thoSan[0].khoa = true; x.thoSan.push({ id: 5 }, null, { ...x.thoSan[0] }); x.idMoi = 0;
  const y = docLuu(JSON.stringify(x)); assert.equal(y.thoSan.length, 1); assert.equal(y.thoSan[0].ten, 'An'); assert.equal(y.thoSan[0].hp, 1); assert.ok(y.idMoi > y.thoSan[0].id);
  assert.equal(y.thoSan[0].khoa, true); assert.equal(T.choDi(y, y.thoSan[0]), false); assert.equal(y.thoSan.length, 1); y.thoSan[0].khoa = false; T.choDi(y, y.thoSan[0]); assert.equal(y.thoSan.length, 0);
});
