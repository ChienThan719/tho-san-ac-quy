// Test luật thợ săn: tạo người, nhu cầu, đi lại, chỗ ở, bản lưu.
import test from 'node:test';
import assert from 'node:assert/strict';
import { moTaKN } from '../game/logic/kynang.js';
import vm from 'node:vm';
import { existsSync, readFileSync } from 'node:fs';
import { SKIN } from '../game/art/skin.js';
import * as D from '../game/data/thosan.js';
import { CONG_TRINH } from '../game/data/congtrinh.js';
import * as T from '../game/logic/thosan.js';
import { duongDi, diDuoc, cua, trongNha, CONG, CONG_SAN } from '../game/logic/duong.js';
import { banMoi, docLuu, chuoiLuu, taoMa, docMa } from '../game/logic/luu.js';

// chỉ chạy những bảng cần dùng, vì solieu-cu.js có chỗ gọi hàm của game cũ
const doc = (f, ten) => { const s = '\n' + readFileSync(new URL('../' + f, import.meta.url), 'utf8').replaceAll('\r', ''); return JSON.parse(vm.runInNewContext(ten.map(t => { const i = s.indexOf(`\nconst ${t}=`), j = s.indexOf('\nconst ', i + 1); return s.slice(i, j < 0 ? undefined : j); }).join('') + `\n;JSON.stringify({${ten}})`)); };
const rnd = (s = 7) => () => (s = s * 16807 % 2147483647) / 2147483647;
const chay = (S, giay, R, moi = () => {}, buoc = .1) => { for (let t = 0; t < giay; t += buoc) { T.buocTran(S, buoc, R); moi(); } };

test('15 hướng nghề 2, 15 nhánh nghề 3, 10 hướng nghề 4 đều có đủ hình nam, nữ', () => {
  const co = (k, i) => { const s = SKIN[k][i]; assert.ok(s && s.w >= 64 && s.h >= 64 && s.x + 64 <= s.w && s.y + 64 <= s.h, k + i); for (const g of ['male', 'female']) assert.ok(existsSync(new URL(`../game/art/skin/${k}-${i}${s.chung ? '' : '-' + g}.png`, import.meta.url)), k + i + g); };
  for (const k in D.NGHE2) { D.NGHE2[k].forEach((_, i) => { co(k, i); D.NGHE3[k].forEach((_, j) => co(k, SKIN[k][`b${j}-${i}`] ? `b${j}-${i}` : 'b' + j)); }); D.NGHE4[k].forEach((_, i) => co(k, 'c' + i)); }
});

test('số liệu thợ săn khớp game cũ và số mới', () => {
  const C = doc('solieu-cu.js', ['BASE', 'CLS', 'TRAITS', 'TIERS', 'NAMES', 'SKN', 'HCK', 'HNF', 'NEEDB', 'SLOTS']), { TS: M, SK } = doc('solieu-moi.js', ['TS', 'SK']);
  assert.deepEqual(Object.entries(D.O_DO), C.SLOTS); for (const k in SK) assert.deepEqual(D.KY_NANG[k].map(x => x.slice(0, 2)), SK[k].map(x => [x.n, x.loai]));
  // mô tả kỹ năng: chỉ có số của đúng cấp đang xem, khớp SK ở cấp 1 và cấp tối đa
  for (const k in SK) SK[k].forEach((x, i) => { const y = D.KY_NANG[k][i]; assert.equal(y[2], x.lv); for (const [c, n] of [[1, 0], [x.lv, 1]]) { const m = moTaKN(y, c); assert.doesNotMatch(m, /[→{}|]|NaN/); if (Array.isArray(x.cd)) assert.ok(m.startsWith(`Hồi ${String(x.cd[n]).replace('.', ',')} giây`), m); } });
  assert.equal(moTaKN(D.KY_NANG.kni[0], 10), 'Hồi 5,7 giây. Đánh diện rộng 1.600% ATK.'); assert.match(moTaKN(D.KY_NANG.arc[1], 3), /^Hồi 14,1 giây\. Né tránh \+26% /);
  assert.deepEqual([1, 2, 40].map(T.canEXP), [10, 32, 5291]);
  assert.deepEqual(D.GOC, C.BASE); assert.deepEqual(D.TINH_CACH, C.TRAITS); assert.deepEqual(D.TEN, C.NAMES); assert.deepEqual(D.DA, C.SKN); assert.deepEqual(D.TOC, C.HCK);
  assert.deepEqual(D.BAC.map(b => b.slice(0, 2)), C.TIERS.map(b => b.slice(0, 2)));
  for (const k in C.CLS) assert.deepEqual([D.NGHE[k].ten, D.NGHE[k].b, D.NGHE[k].tam, D.NGHE[k].khung], [C.CLS[k].n, C.CLS[k].b, C.CLS[k].rng, C.HNF[k]]);
  for (const k of D.NC) assert.equal(D.NHU_CAU[k].o, C.NEEDB[k]);
  assert.deepEqual(D.SUC_CHUA, M.sucChua);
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
  const den = ['hall', 'temple', 'food', 'tavern', 'inn', 'altar', 'market'], P = [CONG, ...Object.values(CONG_SAN).map(c => c.trong), ...den.map(cua)], nha = Object.keys(CONG_TRINH);
  den.forEach(id => { const c = cua(id); assert.ok(diDuoc(c.x, c.y), 'cửa ' + id + ' bị che'); });
  for (const a of P) for (const b of P) {
    if (a === b) continue; const d = duongDi(a, b); assert.deepEqual([d.at(-1).x, d.at(-1).y], [b.x, b.y]); let t = a, xau = 0, dai = 0;
    for (const p of d) { const n = Math.ceil(Math.hypot(p.x - t.x, p.y - t.y) / 5); dai += n * 5; for (let i = 1; i <= n; i++) if (nha.some(k => trongNha(k, t.x + (p.x - t.x) * i / n, t.y + (p.y - t.y) * i / n, -5))) xau++; t = p; }   // lấn sâu quá 5 đơn vị
    assert.ok(!xau, `xuyên nhà ${xau * 5} đơn vị: ${JSON.stringify([a, b])}`); assert.ok(dai < 1.7 * Math.hypot(a.x - b.x, a.y - b.y) + 300, `đi vòng quá xa: ${dai} ${JSON.stringify([a, b])}`);
  }
});

test('nhu cầu: tự đi khi dưới 35%, đúng thứ tự, phục vụ 10 giây', () => {
  const R = rnd(3), S = banMoi(); T.trieuHoi(S, 1, R); const h = S.thoSan[0], c = T.chiSo(h);
  h.sat = c.sat * .3; h.hp = c.hp * .3; T.quyetDinh(S, h, R); assert.equal(h.r.dich, 'temple');
  h.hp = c.hp; T.quyetDinh(S, h, R); assert.equal(h.r.dich, 'food');
  let vao = 0; chay(S, 60, R, () => { if (h.r.st === 'trong') vao += .1; }); assert.ok(Math.abs(vao - 10) < .5, 'trong quán ' + vao); assert.ok(h.sat > c.sat * .6);
  h.hp = T.chiSo(h).hp; assert.match(T.goi(S, h, 'hp', R), /đang khỏe mạnh rồi/); h.mood -= 20; assert.match(T.goi(S, h, 'mood', R), /Quán rượu/); assert.equal(h.r.dich, 'tavern');
});

test('bản lưu: từ phiên bản 1, bỏ trạng thái chạy, bỏ dữ liệu hỏng', () => {
  const cu = docLuu('{"v":1,"vang":700,"da":250,"ct":{"hall":2},"caiDat":{}}'); assert.deepEqual([cu.v, cu.vang, cu.thoSan, cu.idMoi, cu.den], [29, 700, [], 1, 600]);
  const S = banMoi(); T.trieuHoi(S, 1, rnd()); assert.ok(S.thoSan[0].r); const L = docMa(taoMa(S)); assert.equal(L.thoSan[0].r, undefined); assert.equal(chuoiLuu(L), chuoiLuu(S));
  const x = JSON.parse(chuoiLuu(S)); x.thoSan[0].ten = '<img>'; x.thoSan[0].hp = -9; x.thoSan[0].khoa = true; x.thoSan.push({ id: 5 }, null, { ...x.thoSan[0] }); x.idMoi = 0;
  const y = docLuu(JSON.stringify(x)); assert.equal(y.thoSan.length, 1); assert.equal(y.thoSan[0].ten, 'An'); assert.equal(y.thoSan[0].hp, 1); assert.ok(y.idMoi > y.thoSan[0].id);
  assert.equal(y.thoSan[0].khoa, true); assert.equal(T.choDi(y, y.thoSan[0]), false); assert.equal(y.thoSan.length, 1); y.thoSan[0].khoa = false; T.choDi(y, y.thoSan[0]); assert.equal(y.thoSan.length, 0);
});

test('Tinh thể cộng điểm: nhận khi người từ 20 điểm rời đi, cộng tối đa 4, lên bậc Tối thượng, lưu được', () => {
  const S = banMoi(); S.da = 1e4; T.trieuHoi(S, 1); T.trieuHoi(S, 1); T.trieuHoi(S, 1); const [a, b, c] = S.thoSan;
  a.diem = [2, 2, 2, 2, 2, 2, 2, 2, 2, 1]; T.choDi(S, a); assert.equal(S.tinhThe, 0); assert.equal(T.congDiem(S, b, 0), false);
  b.diem = Array(10).fill(2); b.khoa = true; assert.equal(T.choDi(S, b), false); assert.equal(S.tinhThe, 0); b.khoa = false; T.choDi(S, b); assert.equal(S.tinhThe, 1);
  c.diem = [3, 3, 3, 3, 3, 3, 3, 3, 0, 0]; const hp = T.chiSo(c).hp; assert.ok(T.congDiem(S, c, 0)); assert.deepEqual([c.diem[0], S.tinhThe, T.bacCua(c)], [4, 0, 5]); assert.ok(T.chiSo(c).hp > hp);
  S.tinhThe = 2; assert.equal(T.congDiem(S, c, 0), false); assert.equal(T.congDiem(S, c, 10), false); const L = docLuu(chuoiLuu(S)); assert.deepEqual([L.tinhThe, L.thoSan[0].diem[0]], [2, 4]);
});
