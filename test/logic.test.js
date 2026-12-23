// Test logic, chạy dưới 1 giây: npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
import * as D from '../game/data/congtrinh.js';
import { HINH } from '../game/art/hinh.js';
import { banMoi, docLuu, taoMa, docMa, nangPhienBan } from '../game/logic/luu.js';
import * as T from '../game/logic/thitran.js';
import { laDem, dongHo, doToi } from '../game/logic/thoigian.js';
import { so, soGon, phanTram, phutGiay } from '../game/logic/dinhdang.js';

const M = JSON.parse(vm.runInNewContext(readFileSync(new URL('../solieu-moi.js', import.meta.url), 'utf8') + ';JSON.stringify({DV,DVGIA,TTC,TTC4,D3})'));

test('số liệu trong game khớp solieu-moi.js', () => {
  assert.deepEqual(D.GIA_DICH_VU, M.DVGIA);
  for (const k in D.DICH_VU) { assert.deepEqual(D.DICH_VU[k].luong, M.DV[k].luong); assert.equal(M.DV[k].tg, D.DICH_VU_TG); }
  assert.deepEqual(D.THANH_DAN, { hp: M.DV.altar.hoiSinhHP, tg: M.DV.altar.tgHoiSinh });
  assert.deepEqual(D.GIA_CT, { vang: M.D3.nangCT.vang, nguyenLieu: M.D3.nangCT.nguyenLieu.bac.map(bac => ({ loai: 'thường', bac, sl: 50 })) });
  assert.deepEqual(D.GIA_TTC, M.TTC.giaNang);
  assert.equal(D.CONG_TRINH.hall.capMax, M.TTC.maxCap);
  for (const cap in M.TTC.moCongTrinh) assert.equal(D.CONG_TRINH[M.TTC.moCongTrinh[cap]].moO, +cap);
  assert.deepEqual(D.MO_CHI_SO.slice(1), [M.TTC.moChiSo.c2, M.TTC.moChiSo.c3]);
  for (const k in M.TTC4) assert.deepEqual(D.CHI_SO_4CT[k], M.TTC4[k].c.map(c => ({ ten: c.n, lv1: c.lv1, moiLv: c.moiLv, maxLv: c.maxLv })));
});

test('mỗi công trình có hình và nằm trong tường thành', () => {
  for (const [k, c] of Object.entries(D.CONG_TRINH)) {
    assert.ok(HINH[k], k); if (c.moO) assert.ok(HINH[k + '_khoa'], k);
    assert.ok(Math.abs(c.x - 1400) / 1204 + Math.abs(c.y - 840) / 722 < .92, k + ' sát tường');
  }
});

test('Tòa thị chính giới hạn cấp và mở công trình', () => {
  const S = banMoi();
  assert.equal(T.gioiHanCap(S, 'food'), 0); assert.equal(T.gioiHanCap(S, 'hall'), 7); assert.equal(T.daMo(S, 'bank'), false);
  S.ct.hall = 3; assert.equal(T.gioiHanCap(S, 'food'), 3); assert.ok(T.daMo(S, 'spring')); assert.ok(!T.daMo(S, 'stele'));
  S.ct.hall = 7; assert.equal(T.gioiHanCap(S, 'food'), 5); assert.equal(T.giaNangTTC(S), null);
  S.ct.hall = 6; S.vang = 4e7; S.kho = { 'tinh.0': 9, 'mat.5': 99 }; assert.equal(T.nang(S, 'hall'), false); S.kho['tinh.0'] = 12; assert.ok(T.nang(S, 'hall')); assert.deepEqual([S.ct.hall, S.kho], [7, { 'tinh.0': 2, 'mat.5': 99 }]);
  S.ct.hall = 6; assert.deepEqual(T.chiSo4CT(S, 'bank').map(c => c.mo), [true, true, false]);
  assert.equal(phanTram(T.giaTriChiSo(D.CHI_SO_4CT.library[0], 200)), '109,5%');
  S.ct.food = 2; assert.deepEqual(T.hangDangBan(S, 'food'), { bac: 2, gia: 810, hoi: 'No đủ', luong: 1433 });
});

test('bản lưu: sao lưu, khôi phục, bản hỏng, nâng phiên bản', () => {
  const S = banMoi(); S.vang = 12345; S.ct.hall = 2;
  assert.deepEqual(docMa(' ' + taoMa(S).replace(/(.{40})/g, '$1\n')), S);
  for (const x of ['', 'abc', 'TSAQ1.@@@', taoMa(S).slice(0, 60)]) assert.throws(() => docMa(x), /[Mm]ã sao lưu/);
  assert.throws(() => docLuu('{"v":999}'), /mới hơn/); assert.throws(() => docLuu('null'), /không phải/);
  const L = docLuu('{"v":1,"vang":-5,"ct":{"hall":99,"la":3},"caiDat":{"chu":"<b>"}}');
  assert.equal(L.vang, 500); assert.equal(L.ct.hall, 7); assert.equal(L.ct.la, undefined); assert.equal(L.caiDat.chu, 1);
  assert.deepEqual(nangPhienBan({ v: 1, a: 1 }, { 1: s => ({ ...s, b: 2 }), 2: s => ({ ...s, c: 3 }) }, 3), { v: 3, a: 1, b: 2, c: 3 });
});

test('ngày đêm và cách viết số', () => {
  assert.deepEqual([0, 839, 840, 1199].map(laDem), [false, false, true, true]);
  assert.deepEqual([0, 420, 839.9, 840, 1020, 1199.9, 1200].map(dongHo), ['06:00', '12:00', '17:59', '18:00', '00:00', '05:59', '06:00']);
  assert.equal(doToi(400), 0); assert.equal(doToi(1000), 1); assert.equal(doToi(840), .5); assert.ok(Math.abs(doToi(1199.99) - doToi(0)) < .01);
  assert.equal(so(1234567), '1.234.567'); assert.equal(soGon(6250000), '6,25 Tr'); assert.equal(soGon(381500.99e9), '381.500 Tỷ'); assert.equal(soGon(500), '500');
  assert.equal(phanTram(.0515), '5,15%'); assert.equal(phutGiay(61), '1:01');
});
