// Test Học viện: số liệu, học và tự học, từng chiêu của 5 nghề, bản lưu.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SK, HOC, giaKN } from '../game/data/kynang.js';
import { KY_NANG, NC } from '../game/data/thosan.js';
import { kn, moTaKN } from '../game/logic/kynang.js';
import * as H from '../game/logic/hocvien.js';
import * as T from '../game/logic/thosan.js';
import { sinhQuai, danhMotCon, danhThuong, trungDon, satThuong, nhipDanh } from '../game/logic/san.js';
import { tungChieu } from '../game/logic/chieu.js';
import { banMoi, docLuu, chuoiLuu } from '../game/logic/luu.js';
const M = new Function(readFileSync(new URL('../solieu-moi.js', import.meta.url), 'utf8') + ';return {SK,HOC_VIEN}')();
const rnd = (s = 1) => () => (s = s * 16807 % 2147483647) / 2147483647, gan = (a, b, t) => assert.ok(Math.abs(a / b - 1) < 1e-6, `${t}: ${a} ${b}`);
const mot = (nghe = 'war') => { const S = banMoi(); T.trieuHoi(S, 1, rnd(5)); S.den = 1e9; const h = S.thoSan[0]; Object.assign(h, { nghe, tc: 0, diem: Array(10).fill(0), vang: 0, no: 0 }); const c = T.chiSo(h); for (const k of NC) h[k] = c[k]; return [S, h]; };
// một người đứng ở Đầm Lầy với các con quái máu rất nhiều ở cách nhau dx
const san = (nghe, cap, dx = [0], them = {}) => { const [S, h] = mot(nghe); S.gio = 100; h.kn = cap; h.r = { c: 'dam', st: 'san', x: 1000, y: 600, t: 99 }; h.hp = T.chiSo(h).hp; const ds = dx.map(x => Object.assign(sinhQuai(S, () => .5, { loai: 2, hang: 'tinhanh' }), { x: 1020 + x, y: 600, hp: 1e12, mhp: 1e12, ...them })); S.r.dam.quai = ds; return { S, h, ds, mat: i => 1e12 - ds[i].hp }; };
const khong = () => .999;

test('số kỹ năng, giá học, luật Học viện khớp solieu-moi.js; mô tả đúng số đang dùng', () => {
  for (const n in M.SK) assert.deepEqual(SK[n], M.SK[n].map(({ n: _, loai, ...x }) => x)); const V = M.HOC_VIEN;
  assert.deepEqual([giaKN(2), giaKN(10), HOC.tg, HOC.capGoc, HOC.moiCap, HOC.thu], [V.gia, V.gia * 81, V.tg, V.capGoc, V.moiCap, V.thu]); assert.equal(Array.from({ length: 10 }, (_, i) => giaKN(i + 1)).reduce((a, b) => a + b), 142500);
  assert.match(moTaKN(KY_NANG.mag[0], 4), /diện rộng 2 lần, mỗi lần 280% ATK/); assert.deepEqual([kn({ nghe: 'mag', kn: [4, 1, 1] }, 0).soLan, kn({ nghe: 'mag', kn: [4, 1, 1] }, 0).atkMoiLan], [2, 2.8]); assert.match(moTaKN(KY_NANG.war[0], 1), /Tốc đánh ×2,38 trong 10 giây/); assert.match(moTaKN(KY_NANG.war[2], 2), /2,4% sát thương/);
});

test('học: cấp tối đa theo Học viện, trả tiền trước, tới nơi học 2 giây; tự học đúng thứ tự', () => {
  const R = rnd(3), [S, h] = mot(); S.tuHoc = false; assert.deepEqual(h.kn, [1, 1, 1]); assert.equal(H.datHoc(S, h, 0), false); h.vang = 1000; const v = S.vang;
  assert.ok(H.datHoc(S, h, 0)); assert.deepEqual([h.vang, S.vang - v, h.hoc, H.datHoc(S, h, 1)], [500, 500, 0, false]); assert.equal(docLuu(chuoiLuu(S)).thoSan[0].hoc, 0);
  let trong = 0, i = 0; while (h.hoc != null && i++ < 3000) { T.buocTran(S, .1, R); if (h.r.st === 'trong' && h.r.dich === 'aca') { trong += .1; assert.equal(T.trangThai(h), 'Đang học Cuồng nộ'); } } assert.ok(Math.abs(trong - 2) < .25, trong); assert.deepEqual(h.kn, [2, 1, 1]);
  h.vang = 1e6; assert.match(H.chanHoc(S, h, 0), /Học viện cấp 1/); S.ct.aca = 1; assert.equal(H.chanHoc(S, h, 0), ''); S.ct.aca = 4; assert.deepEqual([0, 1, 2].map(i => H.capToiDa(S, h, i)), [10, 5, 10]); h.kn = [10, 5, 9]; assert.match(H.chanHoc(S, h, 0), /tối đa/);
  // tự học: thấp cấp nhất trước, ngang nhau thì kỹ năng 2, 1, 3; đang nợ, tắt công tắc, chờ thức tỉnh thì thôi
  h.kn = [1, 1, 1]; assert.equal(H.nenHoc(S, h), -1); S.tuHoc = true; assert.equal(H.nenHoc(S, h), 1); h.kn = [2, 3, 2]; assert.equal(H.nenHoc(S, h), 0); h.no = 5; assert.equal(H.nenHoc(S, h), -1); h.no = 0; h.cap = 100; assert.equal(H.nenHoc(S, h), -1); h.cap = 1;
  h.vang = 1000; h.kn = [1, 1, 1]; Object.assign(h.r, { st: 'ranh', t: 0 }); i = 0; while (h.kn[0] + h.kn[1] < 4 && i++ < 5000) T.buocTran(S, .1, R); assert.deepEqual(h.kn, [2, 2, 1]);
});

test('Chiến binh: Cuồng nộ tăng tốc và sát thương, hồi tính từ lúc hết hiệu ứng; Thét xông trận choáng quái, không choáng boss; Khát Máu', () => {
  const { S, h, ds } = san('war', [10, 5, 10]), c0 = T.chiSo(h); danhMotCon(S, h, ds[0], .1, khong); assert.ok(h.r.hl[1] === 7 && h.r.hl[0] === 0, 'mỗi lần một chiêu'); h.r.nghiC = 0; danhMotCon(S, h, ds[0], .1, khong);
  const c = T.chiSo(h); gan(c0.aspd / c.aspd, 4, 'tốc đánh'); assert.deepEqual([h.r.hl[0], h.r.cd[0], c.stThuong], [15, 25.9, 1]); let x = ds[0].hp; danhThuong(S, h, ds[0], c, khong); gan(x - ds[0].hp, 2 * satThuong(c.atk, ds[0].def), 'đòn thường');
  danhThuong(S, h, ds[0], { ...c, choang: 1 }, khong); assert.equal(ds[0].choang, 3); assert.equal(nhipDanh(ds[0], 1), 0); assert.equal(ds[0].choang, 2); const b = { ...ds[0], boss: true, choang: 0 }; danhThuong(S, h, b, { ...c, choang: 1 }, khong); assert.equal(b.choang, 0);
  h.hp = c.hp * .4; gan(T.chiSo(h).atk, c.atk * 1.3, 'ATK khi HP thấp'); const hp = h.hp; danhThuong(S, h, ds[0], c, khong); gan(h.hp - hp, 2 * satThuong(c.atk, ds[0].def) * .06, 'hút máu');
});

test('Cung thủ, Pháp sư, Hiệp sĩ, Sát thủ: sát thương chiêu, tầm đánh lan, chiêu phòng thủ dưới 80% HP', () => {
  { const { S, h, ds, mat } = san('arc', [10, 5, 10], [0, 60]), c = T.chiSo(h); danhMotCon(S, h, ds[0], .1, khong); gan(mat(0), 13 * satThuong(c.atk * 1.34, ds[0].def), 'Bắn liên thanh'); assert.equal(mat(1), 0); assert.equal(h.r.hl[1], 0);
    h.hp = c.hp * .7; h.r.nghiC = 0; danhMotCon(S, h, ds[0], .1, khong); gan(T.chiSo(h).eva, c.eva + 32, 'né'); const t = mat(0); danhThuong(S, h, ds[0], c, (i => () => i++ === 1 ? 0 : .999)(0)); gan(mat(0) - t, 2 * satThuong(c.atk, ds[0].def), 'mũi tên thêm'); }
  { const { S, h, ds, mat } = san('arc', [10, 1, 1], [0, 60]); ds[0].hp = 1; danhMotCon(S, h, ds[0], .1, khong); assert.ok(mat(1) > 0, 'phát thừa bắn con gần đó'); assert.equal(S.haQuai, 1); }
  { const { S, h, ds, mat } = san('mag', [10, 5, 10], [0, 100, 200]), c = T.chiSo(h); danhMotCon(S, h, ds[0], .1, khong); const d = 5 * satThuong(c.atk * 2.4, ds[0].def) * 1.4; gan(mat(0), d, 'Lôi tiễn'); gan(mat(1), d, 'lan'); assert.equal(mat(2), 0);
    h.hp = c.hp * .7; h.r.nghiC = 0; danhMotCon(S, h, ds[0], .1, khong); trungDon(S, { ...ds[0], ai: ds[0] }, h, khong); assert.deepEqual(ds[0].cham, { t: 5, he: .5 }); assert.equal(nhipDanh(ds[0], 1), .5); const x = ds[0].hp; danhThuong(S, h, ds[0], c, khong); gan(x - ds[0].hp, satThuong(c.atk, ds[0].def) * 1.2, 'quái bị giảm tốc đánh'); }
  { const { S, h, ds, mat } = san('kni', [10, 5, 10]), c = T.chiSo(h); gan(c.hp, T.chiSo({ ...h, nghe: 'kni', kn: [1, 1, 1] }).hp * 1.3 / 1.1, 'HP'); danhMotCon(S, h, ds[0], .1, khong); gan(mat(0), satThuong(c.atk * 16, ds[0].def), 'Ánh sáng thần');
    h.hp = c.hp * .7; h.r.nghiC = 0; danhMotCon(S, h, ds[0], .1, khong); gan(T.chiSo(h).def, c.def * 1.6, 'Lá chắn'); const hp = h.hp, d = satThuong(ds[0].atk, T.chiSo(h).def); trungDon(S, ds[0], h, (i => () => i++ ? 0 : .999)(0)); gan(hp - h.hp, d / 2, 'Kiên Thủ'); }
  { const { S, h, ds, mat } = san('ass', [10, 5, 10], [0, 100]), c = T.chiSo(h); h.r.cd = [0, 99]; h.r.hl = [0, 0]; danhMotCon(S, h, ds[0], .1, khong); gan(mat(1), satThuong(T.dpsThuong(c) * 12, ds[1].def), 'Chém vòng cung'); h.r.hl[1] = 5; gan(T.chiSo(h).crit, c.crit + 20, 'Tập trung');
    for (let i = 0; i < 5; i++) danhThuong(S, h, ds[0], c, () => 0); assert.deepEqual(h.r.satY, { n: 3, t: 3 }); assert.ok(T.chiSo(h).aspd < c.aspd); }
  // dòng trang bị chờ Học viện: thêm lượt và sát thương Lôi tiễn, thêm đòn Ánh sáng thần, sát thương kỹ năng
  for (const [n, dong, he] of [['kni', { anhSang: 1, skd: .3 }, 16 * 1.5], ['mag', { loiLuot: 2, loiST: .1, skd: .3 }, 7 * 2.4 * 1.1]]) {
    const { S, h, ds, mat } = san(n, [10, 1, 1]), c = T.chiSo(h); assert.ok(tungChieu(S, h, ds[0], { ...c, db: dong, skd: c.skd + dong.skd }, true, khong)); gan(mat(0), satThuong(c.atk * he, ds[0].def) * (1 + c.skd + .3), 'dòng ' + n);
  }
});

test('DPS trên thẻ cao hơn đánh thường ở mọi nghề và tăng theo cấp; bản lưu cũ có kỹ năng cấp 1, số hỏng thì sửa', () => {
  for (const n in SK) { const [, h] = mot(n), a = T.dpsKN(h), goc = T.dps(T.chiSo(h)); h.kn = SK[n].map(x => x.lv); assert.ok(a > goc && T.dpsKN(h) > a * 1.5, `${n} ${goc} ${a} ${T.dpsKN(h)}`); }
  const [S, h] = mot(), x = JSON.parse(chuoiLuu(S)); x.v = 14; delete x.tuHoc; delete x.thoSan[0].kn; const L = docLuu(JSON.stringify(x)); assert.deepEqual([L.tuHoc, L.thoSan[0].kn], [true, [1, 1, 1]]);
  h.kn = [99, 0, 2.5]; h.hoc = 1; S.tuHoc = false; const Y = docLuu(chuoiLuu(S)); assert.deepEqual([Y.tuHoc, Y.thoSan[0].kn, Y.thoSan[0].hoc], [false, [10, 1, 1], 1]);
});
