// Test Học viện: số liệu, học và tự học, từng chiêu của 5 nghề, bản lưu.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SK, SK2, SK3, N2, N3, AN_KY, HOC, giaKN } from '../game/data/kynang.js';
import { KY_NANG, NGHE2, NGHE3, NC } from '../game/data/thosan.js';
import { kn, kn2, kn3, nhanhCua, moTaKN, tenNghe } from '../game/logic/kynang.js';
import * as H from '../game/logic/hocvien.js';
import * as T from '../game/logic/thosan.js';
import { sinhQuai, danhMotCon, danhThuong, trungDon, satThuong, nhipDanh, nhanEXP, roiDo, buocKhu } from '../game/logic/san.js';
import { giaNL, banHang } from '../game/logic/kinhte.js';
import { BI_PHAP, BP } from '../game/data/biphap.js';
import * as B from '../game/logic/biphap.js';
import { DS_NHANH3 } from '../game/data/nguc.js';
import { thangBoss } from '../game/logic/boss.js';
import * as TB from '../game/logic/trangbi.js';
import { tungChieu } from '../game/logic/chieu.js';
import { nhanVangMat } from '../game/logic/vangmat.js';
import { KHO_DONG } from '../game/data/trangbi.js';
import { banMoi, docLuu, chuoiLuu } from '../game/logic/luu.js';
const M = new Function(readFileSync(new URL('../solieu-moi.js', import.meta.url), 'utf8') + ';return {SK,SK2,SK3,HOC_VIEN,BI_PHAP,CO_THU}')();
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
  // dòng trang bị chờ Học viện: thêm lượt và sát thương Lôi tiễn, thêm đòn Ánh sáng thần
  for (const [n, dong, he] of [['kni', { anhSang: 1 }, 16 * 1.5], ['mag', { loiLuot: 2, loiST: .1 }, 7 * 2.4 * 1.1]]) {
    const { S, h, ds, mat } = san(n, [10, 1, 1]), c = T.chiSo(h); assert.ok(tungChieu(S, h, ds[0], { ...c, db: dong }, true, khong)); gan(mat(0), satThuong(c.atk * he, ds[0].def) * (1 + c.skd), 'dòng ' + n);
  }
});

test('DPS trên thẻ không tính chiêu đang bật và mức HP; bản lưu cũ có kỹ năng cấp 1, số hỏng thì sửa', () => {
  for (const n in SK) { const [, h] = mot(n); h.kn = [10, 5, 1]; const a = T.dpsThe(h); gan(a, T.dps(T.chiSo(h)), n); h.kn[0] = 1; h.kn[1] = 1; h.hp = 1; h.r = { hl: [9, 9], satY: { n: 3, t: 3 } }; gan(T.dpsThe(h), a, n + ' đang tung chiêu'); }
  const [S, h] = mot(), x = JSON.parse(chuoiLuu(S)); x.v = 14; delete x.tuHoc; delete x.thoSan[0].kn; const L = docLuu(JSON.stringify(x)); assert.deepEqual([L.tuHoc, L.thoSan[0].kn], [true, [1, 1, 1]]);
  h.kn = [99, 0, 2.5]; h.hoc = 1; S.tuHoc = false; const Y = docLuu(chuoiLuu(S)); assert.deepEqual([Y.tuHoc, Y.thoSan[0].kn, Y.thoSan[0].hoc], [false, [10, 1, 1], 1]);
});

test('nghề 2: số liệu, Ấn Ký, nhận hướng, lên cấp, Lệnh Hoàn Nghề, bản lưu', () => {
  const V = M.HOC_VIEN; for (const n in M.SK2) { assert.deepEqual(SK2[n], M.SK2[n].map(({ n: _, huong, loai, ...x }) => x)); assert.deepEqual(NGHE2[n].map(k => [k[4], k[0], k[1], k[2]]), M.SK2[n].map(x => [x.huong, x.n, x.loai, V.capNghe2])); }
  assert.deepEqual([AN_KY, N2.cap, N2.doi, N2.thu], [V.anKy, V.capNghe2, V.hoanNghe, V.thuThanhAn]); assert.match(moTaKN(NGHE2.arc[1], 30), /Hồi 10,9 giây. Gây 2\.650% DPS/); assert.match(moTaKN(NGHE2.kni[0], 1), /3,1 giây, mỗi giây hồi 6,2% HP/); assert.equal(kn2({ nghe: 'arc', n2: { i: 0, cap: 30 } }).dot, 5);
  const R = rnd(3), [S, h] = mot('arc'); S.tuHoc = false; S.tg = 5; Object.assign(h, { cap: 100, sao: 4 }); nhanEXP(S, h, 1e6); assert.equal(h.ak, undefined); assert.match(H.chanN2(h, 5), /cấp 100 và thức tỉnh 5 lần/);
  h.sao = 5; nhanEXP(S, h, 9999900); assert.equal(h.ak, 99999); assert.equal(H.datHoc(S, h, 5), false); S.tg = 4; nhanEXP(S, h, 10000); assert.equal(h.ak, 100000, 'vượt thế giới chỉ nhận 1%'); S.tg = 5; assert.equal(H.datHoc(S, h, 3), false); assert.equal(H.datHoc(S, h, 7), false);
  assert.ok(H.datHoc(S, h, 5)); assert.deepEqual([h.ak, h.hoc, H.datHoc(S, h, 4), docLuu(chuoiLuu(S)).thoSan[0].hoc], [0, 5, false, 5]); let i = 0; const di = () => { i = 0; while (h.hoc != null && i++ < 4000) { h.cap = 100; T.buocTran(S, .1, R); if (h.r.dich === 'aca' && h.r.st === 'trong' && !h.n2) assert.equal(T.trangThai(h), 'Đang nhận nghề Thần Xạ'); } };
  di(); assert.deepEqual([h.n2, tenNghe(h), H.chanN2(h, 4)], [{ i: 1, cap: 1 }, 'Thần Xạ', 'Đã có nghề 2']); assert.ok(S.r.tin.some(t => /đã trở thành Thần Xạ/.test(t)));
  h.ak = 7000; assert.ok(H.datHoc(S, h, 3)); assert.match(H.chanHoan(S, h), /đi học/); di(); assert.equal(h.n2.cap, 2); let tong = 0; for (h.n2.cap = 1; h.n2.cap < 30; h.n2.cap++) tong += H.giaN2(h, 3); assert.equal(tong, 1015000); assert.equal(H.akDaDung(h), 1115000); assert.match(H.chanN2(h, 3), /tối đa/);
  // tự học nâng nghề 2 sau khi kỹ năng thường không học được nữa; không tự chọn hướng
  h.n2.cap = 3; h.vang = 0; h.ak = 11000; S.tuHoc = true; assert.equal(H.nenHoc(S, h), 3); h.ak = 10999; assert.equal(H.nenHoc(S, h), -1);
  const L = docLuu(chuoiLuu(S)).thoSan[0]; assert.deepEqual([L.n2, Math.floor(L.ak)], [{ i: 1, cap: 3 }, 10999]); const hong = JSON.parse(chuoiLuu(S)); Object.assign(hong.thoSan[0], { n2: { i: 7, cap: 3 }, ak: 'x', hoc: 3 }); const Y = docLuu(JSON.stringify(hong)).thoSan[0]; assert.deepEqual([Y.n2, Y.ak, Y.hoc], [undefined, undefined, undefined]);
  h.ak = 5; S.da = 299; assert.equal(H.hoanNghe(S, h), false); S.da = 300; assert.ok(H.hoanNghe(S, h)); assert.deepEqual([S.da, h.n2, h.ak, tenNghe(h)], [0, undefined, 5 + 100000 + 7000 + 9000, 'Cung thủ']); h.ak = 1e6; assert.equal(H.nenHoc(S, h), -1);
  // vắng mặt vẫn có Ấn Ký
  h.ak = 0; Object.assign(S.nhip, { t: 600, vang: 0, xp: { [h.id]: 60000 } }); const k = nhanVangMat(S, 3600); assert.ok(h.ak > 0 && Math.abs(k.ak - h.ak) < 1e-9);
  // món đã rèn có dòng sát thương kỹ năng: đổi tại chỗ sang dòng khác, các dòng còn lại giữ nguyên
  assert.ok(!KHO_DONG.skd); const x = JSON.parse(chuoiLuu(banMoi())); x.v = 15; x.tb = [{ id: 1, k: 'thu', o: 'arm', l: 'tuy', b: 6, q: 2, en: 0, d: ['def', 'skd', 'hp', 'crit', 'eva'], p: [20, 35, 25, 12, 11] }]; const it = docLuu(JSON.stringify(x)).tb[0]; assert.deepEqual([it.d, it.p], [['def', 'atk', 'hp', 'crit', 'eva'], [20, 30, 25, 12, 11]]);
});

test('15 hướng nghề 2 khi đánh', () => {
  const the = (nghe, i, dx, them) => { const o = san(nghe, [1, 1, 1], dx, them); o.h.n2 = { i, cap: 30 }; Object.assign(o.h.r, { cd: [99, 99, 0], hl: [0, 0] }); o.c = T.chiSo(o.h); o.dps = T.dpsThuong(o.c); o.st = he => satThuong(o.dps * he, o.ds[0].def); return o; };
  const danh = (o, R = khong) => danhThuong(o.S, o.h, o.ds[0], o.c, R), tung = o => { o.h.r.nghiC = 0; danhMotCon(o.S, o.h, o.ds[0], .1, khong); }, troi = (o, giay) => { o.h.r.st = 'ranh'; o.h.r.t = 99; for (let t = 0; t < giay; t += .1) T.buocThoSan(o.S, .1, khong); };
  { const o = the('war', 0); danh(o); gan(o.mat(0), satThuong(o.c.atk, o.ds[0].def) * 1.8, 'Song Thủ Kiếm'); }
  { const o = the('war', 1, [0, 60]); const hp = o.h.hp = o.c.hp * .6; tung(o); gan(o.mat(0), o.st(24), 'Vòng Tử Khí'); assert.equal(o.mat(1), 0); gan(o.h.hp, Math.min(o.c.hp, hp + o.st(24) * 1.2), 'hồi HP'); gan(o.h.r.cd[2], 11.7, 'hồi chiêu'); const x = o.mat(0); o.h.r.hl = [9, 0]; o.h.r.cd[2] = 0; tung(o); gan(o.mat(0) - x, o.st(24), '% DPS không ăn theo Cuồng nộ'); }
  { const o = the('war', 2, [0, 60]); danh(o, (i => () => i++ === 1 ? 0 : .999)(0)); gan(o.mat(1), o.dps, 'Búa Nghiền Đất bỏ qua DEF'); }
  { const o = the('arc', 0, [0, 100, 200]); tung(o); assert.equal(o.mat(0), 0); troi(o, 2.2); gan(o.mat(1), 5 * o.st(3.5), 'Vạn Tiễn'); assert.equal(o.mat(2), 0); assert.equal(o.h.r.keo, null); }
  for (const [n, i, he, tg] of [['arc', 1, 26.5, 2.5], ['mag', 1, 24, 4.4], ['ass', 1, 25, 2.5]]) { const o = the(n, i); tung(o); gan(o.mat(0), o.st(he) * (1 + o.c.skd), n); assert.deepEqual([o.ds[0].choang, o.ds[0].hoaDa > 0], [tg, n === 'mag']); const b = the(n, i, [0], { boss: true }); tung(b); assert.ok(b.mat(0) > 0 && !b.ds[0].choang, 'boss không bị choáng'); }
  { const o = the('arc', 2), R = (i => () => i++ === 2 ? 0 : .999)(0); danh(o, R); gan(o.mat(0), satThuong(o.c.atk, o.ds[0].def) + o.st(5), 'Gọi Chu Tước'); assert.deepEqual(o.ds[0].them, { t: 3, he: .15 }); const x = o.mat(0); danh(o, () => .5); gan(o.mat(0) - x, satThuong(o.c.atk, o.ds[0].def) * 1.15, 'nhận thêm, đang chờ 2 giây'); nhipDanh(o.ds[0], 3); assert.equal(o.ds[0].them, null); }
  { const o = the('mag', 0, [0, 100]); tung(o); troi(o, 1.4); assert.deepEqual([o.ds[1].cham.he, o.h.r.keo], [.5, null]); const s = o.st(4.5) * (1 + o.c.skd); gan(o.mat(1), s * (1 + 2 * 1.1), 'Băng Phong Bão, hai đợt sau thêm 10% vì đang bị giảm tốc'); }
  { const o = the('mag', 2, [0, 100, 200]); tung(o); gan(o.mat(1), o.st(18) * (1 + o.c.skd), 'Hỏa Vũ Thiên Thạch'); assert.equal(o.mat(2), 0); }
  { const o = the('kni', 0); o.h.hp = o.c.hp * .6; tung(o); assert.ok(!(o.h.r.mien > 0)); o.h.hp = o.c.hp * .3; tung(o); trungDon(o.S, o.ds[0], o.h, khong); gan(o.h.hp, o.c.hp * .3, 'miễn nhiễm'); gan(o.h.r.cd[2], 21, 'hồi tính từ lúc hết'); troi(o, .95); gan(o.h.hp, o.c.hp * .42, 'hồi 12% mỗi giây'); }
  { const o = the('kni', 1); gan(o.c.atk, T.chiSo({ ...o.h, n2: undefined }).atk * 1.3, 'Ngân Nhận'); o.h.r.cd[0] = 0; tung(o); gan(o.mat(0), satThuong(o.c.atk * 4.3, o.ds[0].def) * 1.6, 'Ánh sáng thần 2 đòn'); }
  { const o = the('kni', 2, [0, 60, 200]); danh(o); gan(o.mat(1), satThuong(o.c.atk * .3, o.ds[1].def), 'Hắc Nhận lan'); assert.equal(o.mat(2), 0); assert.deepEqual([o.ds[0].them.he, o.ds[1].them.he, o.ds[2].them], [.12, .12, undefined]); }
  { const o = the('ass', 0), d = satThuong(o.ds[0].atk, o.c.def), hp = o.h.hp; trungDon(o.S, o.ds[0], o.h, khong); gan(hp - o.h.hp, d * .8, 'Chiến Mã'); o.h.r.cd[0] = 0; tung(o); gan(o.mat(0), o.st(3) * 1.6, 'Chém vòng cung 2 đòn'); }
  { const o = the('ass', 2, [0, 60]); danh(o, (i => () => i++ === 1 ? 0 : .999)(0)); assert.ok(o.h.r.keo); troi(o, 2.2); gan(o.mat(1), 5 * .8 * o.dps, 'Toàn Phong Thương'); assert.equal(o.h.r.keo, null); assert.ok(o.h.r.choN2 > 1.5); }
  // chiêu nhiều đợt hạ quái vẫn tính thưởng đúng một lần; gục thì thôi
  { const o = the('arc', 0, [0, 60]); for (const m of o.ds) m.hp = 1; const ha = o.S.haQuai; tung(o); troi(o, 2); assert.equal(o.S.haQuai - ha, 2); }
});

test('nghề 3: số liệu, nhận nhánh bằng Đá Thức Tỉnh, nâng bằng Cổ Thư, Lệnh Hoàn Nghề 3, tự học, bản lưu, đồ rơi', () => {
  for (const n in M.SK3) { assert.deepEqual(SK3[n], M.SK3[n].map(({ n: _, nhanh, loai, lapLai, ...x }) => x)); assert.deepEqual(NGHE3[n].map(k => [k[4], k[0], k[1], k[2]]), M.SK3[n].map(x => [x.nhanh, x.n, x.loai, M.HOC_VIEN.capNghe3])); NGHE3[n].forEach((k, i) => assert.equal(DS_NHANH3[nhanhCua(n, i)], k[4])); }
  assert.match(moTaKN(NGHE3.ass[1], 30), /Hồi 10,9 giây. Gây 3\.000% DPS.*4 giây/); assert.equal(kn3({ nghe: 'ass', n3: { i: 2, cap: 30 } }).dpsMoiNhip, 7);
  const R = rnd(3), [S, h] = mot('mag'), di = () => { let i = 0; while (h.hoc != null && i++ < 4000) { T.buocTran(S, .1, R); } }; S.tuHoc = false; S.tg = 5; Object.assign(h, { cap: 100, sao: 4 }); S.kho = { 'thuctinh.7': 6, 'thuctinh.0': 9 };
  assert.match(H.chanN3(S, h, 9), /thức tỉnh 5 lần/); h.sao = 5; assert.match(H.chanN3(S, h, 9), /nghề 2/); h.n2 = { i: 0, cap: 1 }; assert.match(H.chanN3(S, h, 8), /Đá Thức Tỉnh/, 'đá của nhánh khác không dùng được'); assert.equal(H.datHoc(S, h, 11), false); assert.equal(H.datHoc(S, h, 7), false);
  assert.ok(H.datHoc(S, h, 9)); assert.deepEqual([S.kho['thuctinh.7'], h.hoc, docLuu(chuoiLuu(S)).thoSan[0].hoc], [1, 9, 9]); assert.match(H.chanHoan(S, h), /đi học/); di(); assert.deepEqual([h.n3, tenNghe(h), H.chanN3(S, h, 8)], [{ i: 1, cap: 1 }, 'Ma Hóa Sư', 'Đã có nghề 3']); assert.ok(S.r.tin.some(t => /đã trở thành Ma Hóa Sư/.test(t)));
  // Cổ Thư đúng nhánh trước, thiếu thì bù Toàn Năng; tự học không đụng Toàn Năng
  S.kho = { 'cothu.7': 100, 'cothu.0': 1e6, 'toanthu.0': 74 }; assert.match(H.chanN3(S, h, 7), /Cổ Thư/); S.kho['toanthu.0'] = 80; S.tuHoc = true; assert.equal(H.nenHoc(S, h), -1); assert.ok(H.datHoc(S, h, 7)); assert.deepEqual([S.kho['cothu.7'], S.kho['toanthu.0']], [undefined, 5]); di(); assert.equal(h.n3.cap, 2); assert.ok(S.r.tin.some(t => /đã học Hóa Thân Dạ Quỷ cấp 2/.test(t))); S.kho['cothu.7'] = 700; assert.equal(H.nenHoc(S, h), 7);
  let tong = 0; for (h.n3.cap = 1; h.n3.cap < 30; h.n3.cap++) tong += H.giaN3(h); assert.deepEqual([tong, H.sachDaDung(h)], [1497125, 1497125]); assert.match(H.chanN3(S, h, 7), /tối đa/);
  assert.deepEqual(docLuu(chuoiLuu(S)).thoSan[0].n3, { i: 1, cap: 30 }); const hong = JSON.parse(chuoiLuu(S)); Object.assign(hong.thoSan[0], { n3: { i: 5 }, hoc: 7 }); const Y = docLuu(JSON.stringify(hong)).thoSan[0]; assert.deepEqual([Y.n3, Y.hoc], [undefined, undefined]);
  S.da = 299; assert.equal(H.hoanNghe3(S, h), false); S.da = 300; assert.ok(H.hoanNghe3(S, h)); assert.deepEqual([S.da, h.n3, S.kho['toanthu.0'], S.kho['thuctinh.7'], tenNghe(h)], [0, undefined, 1497130, undefined, 'Đạo Trưởng']);
  // quái loài mới (từ thế giới 6) rơi Cổ Thư ngẫu nhiên 15 nhánh dù người hạ đã có nghề 3, boss Hư Không rơi Đá Thức Tỉnh
  S.tg = 6; S.kho = {}; h.tui = {}; S.vang = 1e6; h.n3 = { i: 2, cap: 1 }; const m = { loai: 7, hang: 'thulinh', khu: 'dam', x: 0, y: 0 }; roiDo(S, m, h, khong); const so = h.tui['cothu.14']; assert.ok(so >= 240 && so <= 300, so); assert.equal(S.kho['cothu.14'], undefined, 'vào túi, chưa vào Kho'); assert.deepEqual([docLuu(chuoiLuu(S)).thoSan[0].tui['cothu.14'], giaNL('cothu.14')], [so, 100]); h.tui = { 'cothu.14': so }; h.vang = h.no = 0; assert.equal(banHang(S, h), so * 100); assert.deepEqual([S.kho['cothu.14'], S.vang, S.nhip.nl['cothu.14']], [so, 1e6 - so * 100, so]);
  const sach = () => Object.keys(h.tui).filter(k => k.startsWith('cothu')); h.tui = {}; roiDo(S, { ...m, loai: 2 }, h, khong); assert.deepEqual(sach(), [], 'loài cũ không rơi'); h.tui = {}; for (let i = 0; i < 400; i++) roiDo(S, m, h, R); assert.equal(sach().length, 15, 'đủ 15 nhánh');
  for (const [tg, n] of [[5, 0], [6, 1]]) { S.tg = tg; S.kho = {}; S.huCho = 0; S.r.boss = { k: 'hu', st: 'danh', t: 9, de: [], m: { st: { [h.id]: 1 } } }; thangBoss(S, S.r.boss.m, h, () => .5); assert.equal(Object.entries(S.kho).filter(([k]) => k.startsWith('thuctinh')).reduce((a, x) => a + x[1], 0), n); }
});

test('15 nhánh nghề 3 khi đánh', () => {
  const the = (nghe, i, dx, them, n2) => { const o = san(nghe, [1, 1, 1], dx, them); o.h.n3 = { i, cap: 30 }; if (n2 != null) o.h.n2 = { i: n2, cap: 30 }; Object.assign(o.h.r, { cd: [99, 99, 99, 0], hl: [0, 0] }); o.h.hp = 1e18; o.c = T.chiSo(o.h); o.h.hp = o.c.hp; o.dps = T.dpsThuong(o.c); o.st = he => satThuong(o.dps * he, o.ds[0].def) * (1 + o.c.skd); return o; };
  const danh = (o, R = khong) => danhThuong(o.S, o.h, o.ds[0], T.chiSo(o.h), R), tung = o => { o.h.r.nghiC = 0; danhMotCon(o.S, o.h, o.ds[0], .1, khong); }, troi = (o, giay, st = 'ranh') => { o.h.r.st = st; o.h.r.t = 99; for (let t = 0; t < giay - 1e-9; t += .1) T.buocThoSan(o.S, .1, khong); };
  const ban = (o, x) => { const q = { ...structuredClone({ ...o.h, r: null }), id: 99, n3: undefined, r: { c: 'dam', st: 'ranh', x, y: 600, t: 99, d: [], danh: 0 } }; o.S.thoSan.push(q); return q; };
  { const o = the('war', 0), a = ban(o, 1200), b = ban(o, 1300); tung(o); gan(T.chiSo(o.h).atk, o.c.atk * 1.25, 'Hiệu Lệnh, bản thân'); gan(T.chiSo(a).atk, o.c.atk * 1.25, 'đồng đội'); gan(T.chiSo(b).atk, o.c.atk, 'ở xa'); assert.equal(o.h.r.cd[3], 25); o.h.r.cd[3] = 0; o.h.r.lenh.t = 3; tung(o); assert.deepEqual(o.h.r.lenh, { t: 10, he: .25 }, 'không cộng dồn'); troi(o, 10.2); assert.equal(o.h.r.lenh, null); }
  { const o = the('war', 1, [70], { ne: 1 }); danh(o); assert.equal(o.mat(0), 0); danh(o, (i => () => i++ ? .999 : 0)(0)); gan(o.mat(0), o.c.atk, 'Kiếm Khí bỏ qua DEF, né'); o.h.r.t = 0; o.ds[0].x = 1090; const x = o.h.r.x; danhMotCon(o.S, o.h, o.ds[0], .1, khong); assert.deepEqual([o.h.r.x, o.h.r.ban?.kiem], [x, true], 'đánh từ xa'); }
  { const o = the('war', 2, [0, 60]); tung(o); assert.equal(o.h.r.cd[3], 18); const hp = o.h.hp; trungDon(o.S, o.ds[0], o.h, khong); gan(hp - o.h.hp, satThuong(o.ds[0].atk, o.c.def) * .6, 'nhận ít hơn 40%'); troi(o, 3.5); gan(o.mat(1), 12 * 2.5 * o.dps, 'Lốc Xoáy Thép'); assert.equal(o.h.r.keo3, null); }
  { const o = the('arc', 0), a = ban(o, 1200), b = ban(o, 1600); for (const q of [o.h, a, b]) { q.hp = o.c.hp / 2; q.sat = o.c.sat / 2; } a.n3 = { i: 0, cap: 30 }; a.r.st = o.h.r.st = 'boss'; o.S.r.boss = { k: 'nui', st: 'cho', t: 99, m: null, de: [] }; Object.assign(o.h, { cap: 100 }); const c = T.chiSo(o.h); o.h.hp = c.hp / 2; o.h.r.n3t = a.r.n3t = .1; T.buocThoSan(o.S, .1, khong); gan(a.hp, o.c.hp * .56, 'Khúc Ca, hai Du Ca không cộng dồn'); gan(b.hp, o.c.hp / 2, 'ở xa'); }
  { const o = the('arc', 1, [0, 100], { ne: 1 }); tung(o); assert.equal(o.h.r.cd[3], 22); troi(o, 6.9); gan(o.mat(1), 14 * 2 * o.dps, 'Bình Độc bỏ qua DEF, né'); assert.equal(o.ds[1].yeu.he, .25); const hp = o.h.hp; trungDon(o.S, o.ds[0], o.h, khong); gan(hp - o.h.hp, satThuong(o.ds[0].atk * .75, o.c.def), 'quái yếu đi'); nhipDanh(o.ds[0], 2); assert.equal(o.ds[0].yeu, null); }
  { const o = the('arc', 2); gan(o.c.atk, T.chiSo({ ...o.h, n3: undefined }).atk * 1.5, 'Huyền Tiễn'); o.h.r.cd[0] = 0; o.h.r.nghiC = 0; tungChieu(o.S, o.h, o.ds[0], o.c, true, (() => { let i = 0; return () => i++ % 2 ? .999 : 0; })()); gan(o.mat(0), 4 * o.c.atk * 1.43, 'Bắn liên thanh bỏ qua DEF'); }
  { const o = the('mag', 0, [0, 60], {}, 2); o.h.r.cd = [0, 99, 99, 0]; tung(o); gan(o.mat(1), satThuong(o.c.atk * 3, o.ds[0].def) * (1 + o.c.skd) * 1.8, 'linh thú lặp lại Lôi tiễn'); const x = o.mat(1); o.h.r.cd = [99, 99, 0, 0]; tung(o); gan(o.mat(1) - x, o.st(18) * 1.8, 'và Thiên Thạch'); }
  { const o = the('mag', 0, [0, 60], {}, 0); o.h.r.cd = [99, 99, 0, 0]; tung(o); assert.ok(o.h.r.keo && o.h.r.keo3); troi(o, 1.4); assert.ok(o.mat(1) > o.st(4.5) * 3 * 1.8); assert.deepEqual([o.h.r.keo, o.h.r.keo3], [null, null]); }
  { const o = the('mag', 1, [0, 60]); o.h.r.cd = [99, 0, 99, 0]; o.h.hp = o.c.hp * .5; tung(o); assert.deepEqual([o.h.r.hl[1], o.h.r.cd[1]], [14, 30]); o.ds[0].x = 1080; const x = o.h.r.x; danhMotCon(o.S, o.h, o.ds[0], .1, khong); assert.ok(o.h.r.x > x, 'phải lại gần'); o.h.goi = null; o.S.r.dam.sinh = 99; o.h.khu = 'dam'; o.h.hp = o.c.hp; troi(o, .1, 'san'); assert.equal(o.ds[1].yeu?.he, .25); }
  { const o = the('mag', 2, [0, 60]); tung(o); gan(o.mat(1), satThuong(o.c.atk * 7.5, o.ds[0].def) * (1 + o.c.skd), 'Mộng Yểm'); assert.deepEqual([o.ds[1].hoang, nhipDanh(o.ds[1], 1), o.ds[1].hoang], [4, 0, 3]); const b = the('mag', 2, [0], { boss: true }); tung(b); assert.ok(b.mat(0) > 0 && !b.ds[0].hoang, 'boss không hoảng loạn'); }
  { const o = the('kni', 0), a = ban(o, 1200); tung(o); assert.equal(o.h.r.kg, undefined, 'chưa ai bị thương'); a.hp = o.c.hp * .7; tung(o); for (const h of [o.h, a]) { const hp = h.hp; trungDon(o.S, o.ds[0], h, khong); gan(hp - h.hp, satThuong(o.ds[0].atk, o.c.def) * .75, 'Kết Giới'); } }
  { const o = the('kni', 1, [0, 60]); o.S.r.dam.sinh = 99; o.h.khu = 'dam'; o.h.r.n3t = .1; o.h.r.d = []; troi(o, .1, 'san'); gan(o.mat(1), o.st(2.5), 'Thiên Thủ'); assert.ok(Math.abs(o.h.r.n3t - 2) < 1e-9); }
  { const o = the('kni', 2, [0]); tung(o); const c = T.chiSo(o.h); gan(c.atk, o.c.atk * 2, 'Phán Quyết ATK'); assert.equal(o.h.r.cd[3], 32.5); const hp = o.h.hp; trungDon(o.S, o.ds[0], o.h, khong); gan(hp - o.h.hp, satThuong(o.ds[0].atk, o.c.def) * .75, 'nhận ít hơn 25%'); o.h.r.nghiC = 99; o.h.r.t = 99; danhMotCon(o.S, o.h, o.ds[0], 1, (i => () => i++ ? .999 : 0)(0)); gan(o.mat(0), c.atk * 4, 'đòn thêm bỏ qua DEF'); }
  { const o = the('ass', 0, [0, 40, 80, 100]); tung(o); gan(o.mat(3), o.st(21), 'Xuyên Tâm'); assert.equal(o.h.r.cd[3], 10.9); gan(o.h.r.xt.he, .3, 'tính tối đa 3 con'); const hp = o.h.hp; trungDon(o.S, o.ds[0], o.h, khong); gan(hp - o.h.hp, satThuong(o.ds[0].atk, o.c.def) * .7, 'nhận ít hơn 30%'); }
  { const o = the('ass', 1, [0, 60], { ne: 1 }); tung(o); gan(o.mat(0), o.st(30), 'Ám Hồn'); assert.deepEqual([o.mat(1), o.ds[0].hoang], [0, 4]); const x = o.ds[0].x; o.ds[0].bam = o.h.id; Object.assign(o.h.r, { st: 'san', nghiC: 99 }); o.h.khu = 'dam'; o.S.r.dam.sinh = 99; const y = o.h.hp; for (let i = 0; i < 10; i++) buocKhu(o.S, .1, khong); assert.ok(o.ds[0].x > x + 20 && o.h.hp === y, 'bỏ chạy, không đánh'); }
  { const o = the('ass', 2, [0, 60]); tung(o); assert.equal(o.h.r.cd[3], 17); troi(o, 2); gan(o.mat(1), 5 * o.st(7), 'Long Viêm'); }
});

test('Bí Pháp: số liệu, giá, học, tác dụng, đặt lại, triệu hồi, bản lưu', () => {
  const { moi, ...bp } = M.BI_PHAP, { mua, ...co } = BP; assert.deepEqual(co, bp); assert.deepEqual(Object.fromEntries(Object.entries(BI_PHAP).map(([k, v]) => [k, v[2]])), moi); assert.equal(giaNL('cothu.0'), M.CO_THU.gia);
  assert.deepEqual([B.giaTu(0, 25), B.giaTu(0, 100), B.giaTu(25, 1), B.giaTu(75, 25)], [25, 375, 2, 200]);
  const R = rnd(3), [S, h] = mot('mag'), di = () => { let i = 0; while (h.bpCho && i++ < 4000) T.buocTran(S, .1, R); }; S.tuHoc = false;
  // triệu hồi và người tự đến đều cho điểm theo bậc; bản lưu cũ được tính bù
  S.da = 1e4; S.kho = {}; const k = T.trieuHoi(S, 10, R), n = k.moi.reduce((a, x) => a + [2, 4, 8, 16, 36, 80][T.bacCua(x)], 0); assert.deepEqual([k.bp, B.diemBP(S)], [n, n]); S.den = .05; const den = T.buocTran(S, .1, R); assert.equal(B.diemBP(S), n + BP.trieuHoi[T.bacCua(den)]); S.den = 1e9; const cu = { ...JSON.parse(chuoiLuu(S)), v: 18, kho: { 'biphap.0': 5 } }; assert.equal(docLuu(JSON.stringify(cu)).kho['biphap.0'], 5 + S.thoSan.reduce((a, x) => a + BP.trieuHoi[T.bacCua(x)], 0));
  // thiếu điểm thì mua được bao nhiêu mua bấy nhiêu; trả ngay, tới Học viện mới có tác dụng
  S.kho = { 'biphap.0': 30 }; const c = T.chiSo(h); h.hp = c.hp / 2; h.sat = c.sat; assert.equal(B.datBP(S, h, 'atk', 7), 0); assert.equal(B.datBP(S, h, 'atk', 100), 27); assert.deepEqual([B.diemBP(S), T.chiSo(h).atk, T.coDat(h)], [1, c.atk, true]); assert.equal(B.datBP(S, h, 'hp', 1), 1); assert.equal(B.datBP(S, h, 'hp', 1), 0); assert.deepEqual(docLuu(chuoiLuu(S)).thoSan[0].bpCho, { atk: 27, hp: 1 });
  di(); assert.deepEqual([h.bp, h.bpCho], [{ atk: 27, hp: 1 }, undefined]); assert.ok(S.r.tin.some(t => /học thêm 28 cấp Bí Pháp/.test(t))); assert.equal(T.chiSo(h).atk, Math.round(c.atk * 1.0405), 'ATK'); assert.deepEqual(docLuu(chuoiLuu(S)).thoSan[0].bp, { hp: 1, atk: 27 });
  // đủ 100 cấp mọi dòng
  S.kho = { 'biphap.0': 1e4 }; h.bp = {}; for (const d in BI_PHAP) assert.equal(B.datBP(S, h, d, 100), 100); assert.equal(B.diemBP(S), 1e4 - 5625); assert.equal(B.muaDuoc(S, h, 'hp', 1).n, 0); di(); const d = T.chiSo(h); for (const [s, v] of [['hp', 1.15], ['atk', 1.15], ['def', 1.15], ['sat', 1.3], ['mood', 1.3], ['sta', 1.3], ['spd', 1.25]]) assert.ok(Math.abs(d[s] / c[s] - v) < .01, s + ' ' + d[s] / c[s]);
  gan(d.crit, c.crit + 10, 'CRIT'); gan(d.eva, c.eva + 10, 'né'); assert.ok(d.aspd < c.aspd); gan(T.hao(h, d, 'satD'), T.hao({ ...h, bp: null }, c, 'satD') - .3, 'hao'); assert.ok(T.dpsThe(h) > T.dpsThe({ ...h, bp: null }) * 1.25);
  { const o = san('war', [1, 1, 1]); o.h.tb = { wpn: { id: 1, k: 'nui', o: 'wpn', l: 'cong', n: 'war', b: 5, q: 2, en: 0, p: [] } }; const it = o.h.tb.wpn; it.p = TB.dongCua(it).map(d => d[2]); const a = T.chiSo(o.h), v = a.db.atk || 0; o.h.bp = { atk: 100 }; gan(Math.round(T.chiSo(o.h).atk / a.atk * 1e4), Math.round((1 + v + .15) / (1 + v) * 1e4), 'cộng chung với dòng phụ'); T.CONG_TRAN.v = .5; const n = T.chiSo(o.h); T.CONG_TRAN.v = 0; gan(Math.round(n.atk / a.atk * 1e4), Math.round((1 + v + .15 + .5) / (1 + v) * 1e4), 'cộng chung với thưởng Ngục'); }
  { const o = san('mag', [1, 1, 1]); o.h.bp = { cd1: 100 }; const x = T.chiSo(o.h); Object.assign(o.h.r, { cd: [0, 99, 99, 0], hl: [0, 0] }); tungChieu(o.S, o.h, o.ds[0], x, true, khong); gan(o.h.r.cd[0], x.kn[0].cd * .9, 'hồi chiêu −10%'); }
  // đặt lại đủ 100%, kể cả phần đang chờ học; cho rời đi cũng trả điểm; dữ liệu hỏng thì bỏ
  h.hp = d.hp; assert.equal(B.datLaiBP(S, h), 5625); assert.deepEqual([B.diemBP(S), h.bp, Math.round(h.hp)], [1e4, undefined, c.hp]); B.datBP(S, h, 'def', 10); assert.ok(T.choDi(S, h)); assert.equal(B.diemBP(S), 1e4);
  const x = S.thoSan.find(h => h.o === 'cho'); assert.equal(B.datBP(S, x, 'hp', 1), 0, 'đang ở Phòng chờ'); const hong = JSON.parse(chuoiLuu(S)); Object.assign(hong.thoSan[0], { o: 'tran', bp: { hp: 900, la: 3, atk: 'x', def: 95 }, bpCho: { def: 50, sat: -2 } }); const y = docLuu(JSON.stringify(hong)).thoSan[0]; assert.deepEqual([y.bp, y.bpCho], [{ hp: 100, def: 95 }, { def: 5 }]);
});
