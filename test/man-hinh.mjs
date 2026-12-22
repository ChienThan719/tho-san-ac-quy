// Kiểm tra bố cục trên điện thoại 390px và iPad: npm run test:man-hinh. Ảnh chụp ở test/anh/ (không commit).
import { fileURLToPath } from 'node:url';
import { mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import { moMayChu } from '../tools/may-chu.mjs';
import { chromium } from '../tools/playwright.mjs';
const anh = fileURLToPath(new URL('./anh/', import.meta.url)); mkdirSync(anh, { recursive: true });
const m = await moMayChu(0), url = `http://127.0.0.1:${m.address().port}/`, b = await chromium.launch();

async function may(ten, viewport) {
  const c = await b.newContext({ viewport, hasTouch: true }), p = await c.newPage(), loi = [];
  p.setDefaultTimeout(8000);
  p.on('pageerror', e => loi.push(String(e))); p.on('console', e => e.type() === 'error' && loi.push(e.text()));
  await p.goto(url); await p.waitForSelector('body.xong');
  const bam = a => p.click(`[data-act="${a}"]`), chup = async n => { await p.waitForTimeout(650); await p.screenshot({ path: `${anh}${ten}-${n}.png` }); };
  const tran = async n => assert.deepEqual(await p.evaluate(() => {
    const n = document.getElementById('noidung'), x = [...n.querySelectorAll('*')].filter(e => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline' && e.tagName !== 'TEXTAREA' && e.tagName !== 'CANVAS');
    const nho = [...document.querySelectorAll('button')].filter(e => e.offsetParent && e.offsetHeight < 34);
    return { ngang: document.documentElement.scrollWidth > innerWidth || n.scrollWidth > n.clientWidth, tran: x.map(e => e.outerHTML.slice(0, 80)), nho: nho.map(e => e.dataset.act) };
  }), { ngang: false, tran: [], nho: [] }, ten + ' ' + n);

  await chup('1-ban-do');
  // bấm thẳng vào Tòa thị chính trên bản đồ
  const [x, y] = await p.evaluate(() => TSAQ.raMan(1400, 635)); await p.mouse.click(x, y);
  assert.equal(await p.textContent('#tenbang'), 'Tòa thị chính'); await chup('2-toa-thi-chinh'); await tran('Tòa thị chính');
  await bam('dong');
  // kéo bản đồ không được mở bảng
  const t0 = await p.evaluate(() => TSAQ.raMan(1400, 840)); await p.mouse.move(200, 400); await p.mouse.down(); await p.mouse.move(120, 330, { steps: 6 }); await p.waitForTimeout(120); await p.mouse.up();
  const t1 = await p.evaluate(() => TSAQ.raMan(1400, 840)); assert.ok(Math.abs(t1[0] - t0[0] + 80) < 25, `kéo lệch: ${t0} → ${t1}`); assert.equal(await p.evaluate(() => document.body.classList.contains('cobang')), false);
  await bam('tab:xaydung'); assert.equal(await p.locator('[data-act^="ct:"]').count(), 18); await chup('3-xay-dung');
  // bảng trượt lên từ dưới, rộng hết màn, nằm ngay trên thanh tab
  assert.ok(await p.evaluate(() => { const r = document.getElementById('bang').getBoundingClientRect(), d = document.getElementById('duoi').getBoundingClientRect(); return r.left === 0 && Math.round(r.right) === innerWidth && Math.abs(r.bottom - d.top) < 2 && r.top > innerHeight * .3; }));
  await tran('Xây dựng');
  await bam('ct:bank'); await chup('4-ngan-hang'); await tran('Ngân hàng');
  await bam('ve'); await bam('ct:food'); await tran('Quán ăn');
  // thợ săn: chưa có ai, triệu hồi 10 người, 4 người vào thị trấn
  await bam('tab:thosan'); assert.match(await p.textContent('#noidung'), /Chưa có thợ săn/); await bam('ct:hall');
  await bam('trieuhoi:10'); assert.equal(await p.textContent('#da'), '160'); assert.equal(await p.locator('.tsthe').count(), 10); await tran('Triệu hồi');
  await p.evaluate(() => TSAQ.tua(8)); await bam('tab:thosan'); assert.equal(await p.locator('.tsthe').count(), 4); await chup('5-tho-san'); await tran('Thợ săn');
  await bam('muc:cho'); assert.equal(await p.locator('.tsthe').count(), 6); await p.locator('.tsthe').first().click(); await bam('thets:quanly'); assert.ok(await p.locator('[data-act^="vaotran:"]').isDisabled());
  await bam('ve'); assert.ok(await p.locator('.haio [data-act^="xem:"]').first().isDisabled()); await bam('muc:tran');
  // hai ô dưới thẻ: i mở thông tin, định vị đưa tới thợ săn trên bản đồ, kể cả người ở cảnh khác
  await p.locator('.haio [data-act^="ts:"]').nth(1).click(); assert.match(await p.textContent('#noidung'), /DPS/); await bam('ve'); await bam('muc:tran');
  const dv = p.locator('.haio [data-act^="xem:"]').first(), did = +(await dv.getAttribute('data-act')).split(':')[1]; await dv.click(); await chup('5k-dinh-vi');
  await p.waitForFunction(id => { const r = TSAQ.S.thoSan.find(h => h.id === id).r, [x, y] = TSAQ.raMan(r.x, r.y, r.c); return !document.body.classList.contains('cobang') && TSAQ.canh === r.c && x > 0 && x < innerWidth && y > 0 && y < innerHeight; }, did); await bam('lenhdong'); await bam('tab:thosan');
  await p.locator('.tsthe').first().click(); await p.waitForFunction(() => { const c = document.querySelector('.dai canvas'); return c.getContext('2d').getImageData(0, 0, c.width, c.height).data.some(v => v); }); await chup('5b-mot-nguoi'); await tran('Một thợ săn');
  await p.evaluate(() => { document.documentElement.dataset.chu = 2; }); await tran('Một thợ săn, chữ lớn'); await p.evaluate(() => { document.documentElement.dataset.chu = 1; });
  await bam('odo:helm'); assert.match(await p.textContent('#bao'), /Mũ/); await bam('odo:pet1'); assert.match(await p.textContent('#bao'), /Thú cưng/); assert.equal(await p.locator('.odo').count(), 14); await bam('thets:tinhcach'); await tran('Tính cách'); await bam('thets:kynang'); assert.equal(await p.locator('.kn').count(), 3); await chup('5f-ky-nang'); await tran('Kỹ năng'); await bam('thets:quanly'); await bam('khoa'); assert.equal(await p.locator('[data-act^="chodi:"]').count(), 0); await chup('5g-khoa'); await tran('Đã khóa'); await bam('khoa'); await p.locator('[data-act^="chodi:"]').click(); assert.equal(await p.locator('[data-act^="chodi:"]').count(), 2); await tran('Quản lý'); await p.locator('[data-act$="/khong"]').click(); await bam('thets:chiso');
  // điểm chỉ số: chưa có tinh thể thì không có nút; có 1 viên thì cộng được 1 điểm
  assert.equal(await p.locator('[data-act^="diem:"]').count(), 0); await p.evaluate(() => { TSAQ.S.tinhThe = 1; }); await bam('thets:chiso'); assert.equal(await p.locator('[data-act^="diem:"]').count(), await p.evaluate(() => TSAQ.S.thoSan.find(h => h.id === +document.querySelector('.tsk').dataset.h).diem.filter(d => d < 4).length)); await p.evaluate(() => document.querySelector('.haicot').scrollIntoView({ block: 'center' })); await chup('5h-diem'); await p.evaluate(() => { document.documentElement.dataset.chu = 2; }); await tran('Điểm, chữ lớn'); await p.evaluate(() => { document.documentElement.dataset.chu = 1; }); await tran('Điểm');
  await p.locator('[data-act^="diem:"]').first().click(); assert.match(await p.textContent('#bao'), /\+1 điểm/); assert.equal(await p.evaluate(() => TSAQ.S.tinhThe), 0); assert.equal(await p.locator('[data-act^="diem:"]').count(), 0);
  // gọi đi ăn rồi xem trên bản đồ; bấm vào người trên bản đồ thì mở lại trang người đó
  const id = await p.evaluate(() => { const h = TSAQ.S.thoSan.find(h => h.id === +document.querySelector('.tsk').dataset.h); h.sat = 20; return h.id; });
  await bam(`goi:${id}/sat`); assert.match(await p.textContent('#bao'), /sẽ tới Quán ăn/); await bam('thets:quanly'); await bam('xem:' + id); await chup('5c-xem');
  const [hx, hy] = await p.evaluate(id => { const r = TSAQ.S.thoSan.find(h => h.id === id).r; return TSAQ.raMan(r.x, r.y - 16); }, id); await p.touchscreen.tap(hx, hy); await p.waitForSelector('#lenh:not([hidden])');
  // chạm vào thợ săn: mở thanh lệnh của Linh, nằm trên thanh tab, không tràn
  const thanh = async n => { assert.ok(await p.evaluate(() => { const r = document.getElementById('lenh').getBoundingClientRect(), d = document.getElementById('duoi').getBoundingClientRect(); return !document.getElementById('lenh').hidden && r.bottom <= d.top && r.left >= 0 && r.right <= innerWidth && r.top > 60; }), ten + ' thanh lệnh ' + n); await tran('Thanh lệnh ' + n); };
  await thanh('5 nhóm'); assert.equal(await p.locator('#lenh [data-act^="lenh:nhom/"]').count(), 5); await chup('5i-thanh-lenh');
  await bam('lenh:nhom/do'); assert.ok(await p.locator('#lenh .cheo').count() >= 1); await bam('lenh:mua'); assert.match(await p.textContent('#lenh'), /Kho chưa có/); await thanh('Đồ đạc');
  await bam('lenh:nhom/'); await bam('lenh:nhom/quan'); await thanh('Quản lý'); await chup('5j-quan-ly'); await p.evaluate(() => { document.documentElement.dataset.chu = 2; }); await thanh('Quản lý, chữ lớn'); await p.evaluate(() => { document.documentElement.dataset.chu = 1; });
  await bam('lenh:nhom/'); await bam('lenh:nhom/hoc'); await bam('lenh:tc'); assert.equal(await p.getAttribute('[data-act="thets:tinhcach"]', 'aria-pressed'), 'true'); await bam('dong:the');
  await bam('lenh:nhom/'); await bam('lenh:nhom/song'); await thanh('Sinh hoạt'); await bam('lenhthe');
  assert.ok(await p.evaluate(() => document.body.classList.contains('thets')), 'nút Thẻ phải mở thẻ'); assert.match(await p.textContent('#noidung'), /DPS/);
  await p.evaluate(id => { for (let i = 0; i < 400 && TSAQ.S.thoSan.find(h => h.id === id).r.st !== 'trong'; i++) TSAQ.tua(.2); }, id); await bam('dong:the'); await bam('tab:xaydung'); await bam('ct:food');
  assert.notEqual(await p.textContent('[data-song="trong:food"]'), 'Chưa có ai'); await chup('5d-quan-an'); await tran('Quán ăn có khách');
  await bam('ve'); await bam('tab:thosan'); await bam('tab:thosan'); await p.evaluate(() => TSAQ.tua(60)); await p.evaluate(() => { const c = TSAQ.S.thoSan.length; if (c !== 10) throw Error('mất người'); }); 
  // Rừng Sương: chuyển cảnh, thợ săn đang đánh, chạm vào người trong rừng thì mở thẻ
  await bam('canh:rung'); await p.evaluate(() => { for (let i = 0; i < 600 && !(TSAQ.S.thoSan.filter(h => h.r?.st === 'san').length >= 2 && TSAQ.S.haQuai >= 4); i++) TSAQ.tua(.5); }); await chup('8-rung'); assert.equal(await p.evaluate(() => TSAQ.canh), 'rung');
  const [rx, ry, rid] = await p.evaluate(() => { const v = TSAQ.S.thoSan.filter(h => h.r?.st === 'san').map(h => [...TSAQ.raMan(h.r.x, h.r.y - 16, h.r.c), h.id]); return v.find(([x, y]) => x > 10 && x < innerWidth - 10 && y > 110 && y < innerHeight - 90) || []; });
  if (rid) { await p.touchscreen.tap(rx, ry); await p.waitForTimeout(400); await bam('lenh:nhom/di'); await chup('8d-lenh-rung'); await bam('lenhthe'); assert.ok(await p.evaluate(() => document.body.classList.contains('thets')), 'chạm người trong rừng'); assert.match(await p.textContent('.exp'), /EXP/); await chup('8b-the'); await tran('Thẻ khi đi săn'); await bam('dong:the'); await bam('lenhdong'); }
  await p.evaluate(() => { TSAQ.S.gio = 1000; }); await chup('8c-rung-dem');
  // hai khu mới: thợ săn đủ cấp tự sang, có Thủ lĩnh; nút chuyển cảnh không tràn màn
  for (const [k, loai, cap] of [['dam', 3, 40], ['nui', 5, 80]]) {
    await p.evaluate(([k, loai, cap]) => { const S = TSAQ.S; S.gio = 300; for (const h of S.thoSan) { h.cap = cap; h.hp = h.sat = h.mood = h.sta = 1e6; } for (let i = 0; i < 900 && S.thoSan.filter(h => h.r?.st === 'san' && h.r.c === k).length < 2; i++) TSAQ.tua(.5); for (const h of S.thoSan) h.hp = 1e6; TSAQ.sinh(loai, 'thulinh'); TSAQ.tua(3); }, [k, loai, cap]);
    await bam('canh:' + k); await chup('8e-' + k); assert.equal(await p.evaluate(() => TSAQ.canh), k); await tran('Khu ' + k); assert.ok(await p.evaluate(() => { const r = document.getElementById('canh').getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; }), ten + ' nút cảnh');
  }
  // boss: nút gọi, chờ, đánh, rồi thắng
  assert.match(await p.textContent('#boss'), /thợ săn đủ sức/); await bam('goiboss:nui'); await chup('8f-goi-boss'); assert.match(await p.textContent('#boss'), /Ra sau/); await tran('Gọi boss');
  await p.evaluate(() => { TSAQ.tua(61); for (let i = 0; i < 80; i++) { for (const h of TSAQ.S.thoSan) h.hp = h.sat = h.mood = h.sta = 1e6; TSAQ.tua(.5); } const m = TSAQ.S.r.boss.m; m.hp = m.mhp * .28; }); await chup('8g-danh-boss'); assert.match(await p.textContent('#boss'), /máu · còn/); assert.ok(await p.evaluate(() => { const r = document.querySelector('#boss > div').getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; }));
  await p.evaluate(() => { const b = TSAQ.S.r.boss; b.giam = 0; b.m.t = 9; }); await p.waitForTimeout(700); await p.screenshot({ path: `${anh}${ten}-8h-giam.png` });
  await p.evaluate(() => { TSAQ.S.gio = 1000; TSAQ.S.r.boss.m.hp = 1; TSAQ.tua(8); }); await chup('8i-thang'); assert.equal(await p.evaluate(() => TSAQ.S.kho['tinh.0']), 1); assert.match(await p.textContent('#boss'), /Quay lại sau/); await p.evaluate(() => { TSAQ.S.gio = 300; });
  // thu nhỏ hết cỡ thấy cả bản đồ hình thoi
  await p.mouse.move(150, 420); for (let i = 0; i < 12; i++) await p.mouse.wheel(0, 400); await chup('8k-ca-ban-do'); const goc = await p.evaluate(() => [TSAQ.raMan(1400, 0), TSAQ.raMan(1400, 1680, 'dam'), TSAQ.raMan(0, 840, 'rung'), TSAQ.raMan(2800, 840, 'nui')].every(([x, y]) => x >= 0 && x <= innerWidth && y >= 0 && y <= innerHeight)); assert.ok(goc, ten + ' cả bản đồ'); await p.evaluate(() => { TSAQ.S.gio = 1000; }); await chup('8l-ca-ban-do-dem'); await p.evaluate(() => { TSAQ.S.gio = 300; });
  await p.evaluate(() => { for (const h of TSAQ.S.thoSan) { h.cap = 1; h.xp = 0; h.hp = h.sat = h.mood = h.sta = 100; } }); await bam('canh:tran'); assert.equal(await p.evaluate(() => TSAQ.canh), 'tran');

  await p.evaluate(() => { TSAQ.S.kho = { 'long.0': 1234, 'nanh.0': 8, 'mat.0': 2, 'da.0': 5 }; }); await bam('tab:kho'); await bam('kho:nl'); assert.equal(await p.locator('[data-act^="nl:"]').count(), 18); await bam('nl:mat.0'); assert.match(await p.textContent('#noidung'), /Sói Nhân/); await p.evaluate(() => { Object.assign(TSAQ.S.nhip, { t: 600, vang: 1500 }); }); await p.waitForFunction(() => /^\+1\d\d\/phút$/.test(document.getElementById('moiphut').textContent)); await chup('9-kho'); await tran('Kho');
  await bam('dong'); await bam('tab:xaydung'); await bam('ct:market'); await chup('9b-cho'); await tran('Chợ'); await bam('ve'); await bam('ct:food'); assert.ok(await p.locator('[data-act="nang:food"]').isDisabled()); await p.locator('[data-act="nang:food"]').scrollIntoViewIfNeeded(); await chup('9c-nang'); await tran('Nâng cấp');
  // nấu món: quán cấp 2, đủ nguyên liệu
  const cu = await p.evaluate(() => { const S = TSAQ.S, cu = JSON.stringify({ ct: S.ct, kho: S.kho }); S.ct.hall = S.ct.food = S.ct.temple = 5; S.kho['long.1'] = 60; S.kho['da.2'] = 45; S.bep.food.co = [0, 35, 4, 0, 0, 0]; S.bep.food.tu = false; return cu; });
  await bam('ve'); await bam('ct:food'); assert.equal(await p.locator('.monan').count(), 6); await bam('nau:food/2/1'); assert.equal(await p.evaluate(() => TSAQ.S.bep.food.co[2]), 14); assert.ok(await p.locator('[data-act="nau:food/2/10"]').isDisabled()); await p.locator('.monan').first().scrollIntoViewIfNeeded(); await chup('9d-nau-mon'); await tran('Nấu món');
  await bam('tunau:food'); assert.equal(await p.getAttribute('[data-act="tunau:food"]', 'aria-checked'), 'true'); await bam('ve'); await bam('ct:temple'); await p.locator('.monan').last().scrollIntoViewIfNeeded(); await chup('9e-dien-tho'); await tran('Điện thờ');
  await p.evaluate(cu => { const S = TSAQ.S, c = JSON.parse(cu); S.ct = c.ct; S.kho = c.kho; }, cu); await bam('dong');
  // trang bị: rèn 2 món bằng thanh kéo, góp cho người đang nợ mua, mặc vào, cường hóa, phân rã
  const hid = await p.evaluate(() => { const S = TSAQ.S, h = S.thoSan.find(h => h.o === 'tran' && !h.chet), w = [['long.0', 60], ['nanh.0', 60], ['mat.0', 20], ['da.0', 60], ['nga.0', 60], ['khuyen.0', 20], ['cuong.0', 40], ['sang.0', 3]]; S.kho = Object.fromEntries(w); S.vang = 9000; h.vang = 50; h.no = 400; h.hp = 1e9; TSAQ.nghe = h.nghe; return h.id; }), nghe = await p.evaluate(() => TSAQ.nghe);
  await bam('tab:xaydung'); await bam('ct:smith'); assert.equal(await p.locator('[data-act^="che:"]').count(), 10); await chup('10-lo-ren'); await tran('Lò rèn');
  await bam('khutb:nui'); assert.match(await p.textContent('#noidung'), /Tinh chất boss/); await bam(`che:nui/wpn/cong/${nghe}`); assert.match(await p.textContent('#noidung'), /Tinh chất boss/); await tran('Chế tạo Núi Lửa'); await chup('10j-che-nui'); await bam('ve');
  await p.evaluate(() => { Object.assign(TSAQ.S.kho, { 'vai.0': 50, 'xuong.0': 50, 'tim.0': 9 }); }); await bam('khutb:dam'); await bam('nhomtb:giap'); await chup('10k-lo-ren-dam'); await bam('che:dam/arm/cong/'); await bam('ren:dam/arm/cong/'); await p.locator('#noidung .mon').last().click(); await tran('Món Đầm Lầy'); await chup('10l-mon-dam'); await bam('hoira'); await p.locator('[data-act^="ra:"]').click(); await bam('ve'); await bam('khutb:rung'); await bam('nhomtb:wpn');
  await bam(`che:rung/wpn/nhanh/${nghe}`); await chup('10b-che-tao'); await tran('Chế tạo'); assert.match(await p.textContent('.dongphu'), /\+1–5% tốc đánh/); await p.locator('#soluong').fill('2'); assert.match(await p.textContent('[data-nlr="long.0/12"]'), /24 \/ 6\d/);
  await bam(`ren:rung/wpn/nhanh/${nghe}`); assert.match(await p.textContent('#bao'), /Rèn xong 2 món/); assert.equal(await p.locator('#noidung .mon').count(), 2); await p.locator('#noidung .mon').last().scrollIntoViewIfNeeded(); await chup('10b2-ren-xong'); await tran('Rèn xong'); await bam('ve'); await bam('nhomtb:giap'); assert.equal(await p.locator('[data-act^="che:"]').count(), 6); await bam('che:rung/arm/thu/'); await bam('ren:rung/arm/thu/'); await bam('ve');
  await bam('dong'); await bam('tab:xaydung'); await bam('ct:eq'); assert.equal(await p.locator('[data-act^="mon:"]').count(), 3); await chup('10c-shop'); await tran('Shop trang bị'); await p.locator('[data-act^="mon:"]').first().click(); await chup('10d-mot-mon'); await tran('Một món'); await bam('khoa'); assert.equal(await p.locator('[data-act="hoira"]').count(), 0); await bam('khoa'); await bam('ve'); await bam('dong');
  await bam('tab:thosan'); await bam('ts:' + hid); await bam(`sam:${hid}/wpn`); await chup('10e-chon-do'); await tran('Chọn đồ'); await p.locator('[data-act^="gopmua:"]').first().click(); assert.match(await p.textContent('#bao'), /đã mua/); assert.equal(await p.evaluate(id => TSAQ.S.thoSan.find(h => h.id === id).no, hid), 0);
  await p.evaluate(id => { const h = TSAQ.S.thoSan.find(h => h.id === id); for (let i = 0; h.mua != null && i < 2000; i++) { h.hp = 1e5; TSAQ.tua(.2); } h.no = 0; }, hid); assert.ok(await p.evaluate(id => !!TSAQ.S.thoSan.find(h => h.id === id).tb.wpn, hid), 'phải mặc vũ khí');
  await bam('ve'); await p.waitForSelector('.odo.coco'); await p.waitForTimeout(200); await chup('10f-the-co-do'); await tran('Thẻ có đồ'); await p.locator('.odo.coco').click(); await p.locator('[data-act^="toicuong:"]').click(); await p.locator('#noidung [data-act*="cuong:"]').last().scrollIntoViewIfNeeded(); await chup('10g-cuong-hoa'); await tran('Cường hóa');
  await p.locator('[data-act^="gopcuong:"], [data-act^="cuong:"]').click(); assert.match(await p.textContent('#bao'), /Thành công/); assert.equal(await p.evaluate(id => TSAQ.S.thoSan.find(h => h.id === id).tb.wpn.en, hid), 1);
  // nâng đồ bậc 5: Thần, phát triển, tiềm ẩn; rồi tăng bậc
  await p.evaluate(id => { const S = TSAQ.S, w = S.thoSan.find(h => h.id === id).tb.wpn; S.cu = { b: w.b, en: w.en, tg: S.tg, vang: S.vang, kho: { ...S.kho } }; S.tg = 6; S.vang += 1e9; Object.assign(w, { b: 5, en: 20 }); Object.assign(S.kho, { 'tthe.0': 50, 'dathan.0': 9, 'cuongthu.0': 900, 'huyettinh.0': 20, 'hyvong.0': 40, 'hukhong.0': 5, 'nangcap.0': 19, 'bong.0': 3 }); }, hid);
  await bam('ve'); await bam('ct:smith'); await bam('viecnang:than'); await p.locator('[data-act*="nangdo:"]').scrollIntoViewIfNeeded(); await chup('10h-than'); await tran('Cường hóa Thần'); await bam('viecnang:pt'); await p.locator('[data-act*="nangdo:"]').click(); assert.match(await p.textContent('#bao'), /phát triển 1 lần/); await tran('Phát triển');
  await bam('viecnang:ta'); await bam('themnang'); await p.locator('[data-act*="nangdo:"]').click(); assert.match(await p.textContent('#bao'), /Tẩy ra dòng/); await p.locator('[data-act*="nangdo:"]').click(); await p.locator('[data-act^="chonta:"]').last().scrollIntoViewIfNeeded(); await chup('10i-tiem-an'); await tran('Tiềm ẩn'); await p.locator('[data-act^="chonta:"]').last().click();
  await p.evaluate(id => { const S = TSAQ.S, w = S.thoSan.find(h => h.id === id).tb.wpn; for (const k of ['th', 'pt', 'ta', 'tm']) delete w[k]; w.b = 4; }, hid); await p.waitForTimeout(500); await bam('viecnang:bac'); await p.locator('[data-act*="nangdo:"]').scrollIntoViewIfNeeded(); await chup('10j-tang-bac'); await tran('Tăng bậc');
  await p.evaluate(id => { const S = TSAQ.S, w = S.thoSan.find(h => h.id === id).tb.wpn; Object.assign(w, { b: S.cu.b, en: S.cu.en }); S.tg = S.cu.tg; S.kho = S.cu.kho; S.vang = S.cu.vang; delete S.cu; }, hid);
  await bam('dong'); await bam('tab:kho'); await bam('kho:vp'); await tran('Vật phẩm'); await chup('10h-vat-pham'); await bam('kho:tb'); await bam('chonnhieu'); await p.locator('[data-act^="tich:"]').first().click(); await chup('10i-kho-chon'); await tran('Kho trang bị'); const truoc = await p.evaluate(() => TSAQ.S.tb.length); await bam('rach'); await bam('rach'); assert.equal(await p.evaluate(() => TSAQ.S.tb.length), truoc - 1);
  await p.evaluate(() => { document.documentElement.dataset.chu = 2; }); await tran('Kho, chữ lớn'); await bam('dong'); await bam('tab:xaydung'); await bam('ct:smith'); await bam('lr:che'); await tran('Lò rèn, chữ lớn'); await bam('lr:cuong'); await tran('Cường hóa, chữ lớn'); await p.evaluate(() => { document.documentElement.dataset.chu = 1; }); await bam('dong');
  await p.evaluate(() => { TSAQ.S.lucLuu = Date.now() - 3 * 3600e3; TSAQ.xetVangMat(); }); assert.equal(await p.textContent('#tenbang'), 'Chào mừng trở lại'); await chup('9d-vang-mat'); await tran('Vắng mặt'); await bam('dong');
  const vang0 = await p.evaluate(() => TSAQ.S.vang); assert.ok(vang0 > 500, 'thị trấn có thu ' + vang0);
  // thức tỉnh và thế giới: góp vàng ở Cây Thế Giới, mở thế giới 1, bậc ở Lò rèn và Kho
  const [ta, tb] = await p.evaluate(() => { const S = TSAQ.S, ds = S.thoSan.filter(h => h.o === 'tran'); S.vang = 90000; for (const h of ds) { h.chet = false; h.hp = h.sat = h.mood = h.sta = 1e6; delete h.goi; } ds[0].cap = 100; ds[0].vang = 10; ds[0].no = 0; ds[1].sao = 1; return [ds[0].id, ds[1].id]; });
  await bam('tab:xaydung'); await bam('ct:tree'); assert.match(await p.textContent('#noidung'), /thức tỉnh lần 1/); await chup('11-cay-the-gioi'); await tran('Cây Thế Giới'); await bam('gopviec:' + ta); assert.match(await p.textContent('#bao'), /sẽ tới Cây Thế Giới/);
  await p.evaluate(id => { const h = TSAQ.S.thoSan.find(h => h.id === id); for (let i = 0; !h.viec && i < 3000; i++) { h.hp = h.sat = h.mood = h.sta = 1e6; TSAQ.tua(.2); } }, ta); await p.waitForFunction(() => document.querySelector('[data-song="trong:tree"]').textContent !== 'Chưa có ai');
  await bam('ve'); await bam('ct:hall'); await bam('hoitg:co'); await p.locator('[data-act="motg"]').scrollIntoViewIfNeeded(); await chup('11b-mo-the-gioi'); await tran('Mở thế giới'); await bam('motg'); assert.equal(await p.evaluate(() => TSAQ.S.tg), 1); assert.match(await p.textContent('#noidung'), /Thế giới 1/); await tran('Thế giới 1');
  await p.evaluate(() => { TSAQ.S.tg = 12; }); await bam('ve'); await bam('ct:hall'); assert.match(await p.textContent('#noidung'), /Máu quái×305,2.*Tỉ lệ rơi đồ98%/s); await p.getByText('Tỉ lệ rơi đồ').scrollIntoViewIfNeeded(); await chup('11b2-the-gioi-12'); await tran('Thế giới 12'); await p.evaluate(() => { TSAQ.S.tg = 1; });
  await bam('ve'); await bam('ct:train'); assert.match(await p.textContent('#noidung'), /luyện lên cấp 100/); await chup('11c-tap-luyen'); await tran('Khu tập luyện');
  await p.evaluate(() => { TSAQ.S.tg = 5; Object.assign(TSAQ.S.kho, { 'long.1': 50, 'nanh.1': 50, 'mat.1': 20 }); }); await bam('ve'); await bam('ct:smith'); await bam('lr:che'); await bam('khutb:rung'); await bam('nhomtb:wpn'); await bam('bac:1'); await chup('11d-lo-ren-bac'); await tran('Lò rèn có bậc'); await bam(`che:rung/wpn/nhanh/${nghe}`); assert.match(await p.textContent('[data-nlr="long.1/18"]'), /18 \/ 50/); await bam(`ren:rung/wpn/nhanh/${nghe}`); await chup('11e-ren-bac-1'); await tran('Rèn bậc 1');
  await bam('ve'); await bam('dong'); await bam('tab:kho'); await bam('kho:nl'); assert.equal(await p.locator('[data-act^="nl:"][data-act$=".1"]').count(), 18); await tran('Kho có bậc'); await p.evaluate(() => { document.documentElement.dataset.chu = 2; }); await tran('Kho có bậc, chữ lớn'); await p.evaluate(() => { document.documentElement.dataset.chu = 1; }); await bam('dong');
  await p.evaluate(id => { TSAQ.S.tg = 1; Object.assign(TSAQ.S.thoSan.find(h => h.id === id), { sao: 5, cap: 20 }); }, tb); await bam('tab:thosan'); await chup('11f-danh-sach-sao'); await tran('Danh sách có sao'); await bam('ts:' + tb); assert.match(await p.textContent('#noidung'), /1% EXP/); await chup('11g-the-sao'); await tran('Thẻ có sao'); await bam('dong:the'); await p.evaluate(() => { TSAQ.S.tg = 0; });
  // vũ khí bậc 6: khu Cự Thú hiện từ thế giới 6, rèn, xem món, đánh lan và Aura độc trên bản đồ
  const luu6 = await p.evaluate(() => { const S = TSAQ.S, cu = JSON.stringify({ kho: S.kho, tg: S.tg }); S.tg = 6; S.kho = { 'huyettinh.0': 12, 'cuongthu.0': 700, 'oanhon.0': 700, 'mahoa.0': 700 }; return cu; });
  await bam('tab:xaydung'); await bam('ct:smith'); await bam('lr:che'); await bam('khutb:thu'); assert.equal(await p.locator('[data-act^="che:"]').count(), 5); await chup('11h-lo-ren-bac-6'); await tran('Lò rèn bậc 6'); await bam('che:thu/wpn/cong/kni'); assert.match(await p.textContent('.dongphu'), /Aura độc/); await tran('Chế tạo bậc 6'); await bam('ren:thu/wpn/cong/kni'); await p.locator('#noidung .mon').last().scrollIntoViewIfNeeded(); await chup('11i-ren-bac-6'); await tran('Rèn bậc 6');
  await p.locator('#noidung .mon').last().click(); await tran('Món bậc 6'); await bam('ve'); await bam('ve'); await bam('dong'); await bam('tab:kho'); await bam('kho:tb'); assert.equal(await p.locator('[data-act="lockhu:thu"]').count(), 1); await chup('11k-kho-bac-6'); await tran('Kho có đồ bậc 6'); await bam('dong');
  await p.evaluate(cu => { const S = TSAQ.S, c = JSON.parse(cu); S.kho = c.kho; S.tg = c.tg; S.tb = S.tb.filter(it => it.k !== 'thu'); }, luu6);
  // boss Hư Không: hai ô gọi ở thế giới 5, đệ, thắng, Lõi mở thế giới 6
  await p.evaluate(() => { const S = TSAQ.S; Object.assign(S, { tg: 5, huHa: 0, huCho: 0, bossCho: 0, vang: 1e7 }); S.kho = { 'tinh.0': 1 }; for (const h of S.thoSan) { Object.assign(h, { sao: 5, cap: 90, chet: false, veCho: undefined }); delete h.viec; delete h.goi; if (h.r) Object.assign(h.r, { st: 'ranh', t: .1, d: [] }); h.hp = h.sat = h.mood = h.sta = 1e9; } });
  await bam('canh:nui'); await p.waitForTimeout(300); assert.equal(await p.locator('#boss > div').count(), 2); await chup('12-hai-boss'); await tran('Hai ô boss'); await bam('goiboss:hu'); assert.equal(await p.locator('#boss > div').count(), 1);
  await p.evaluate(() => { const S = TSAQ.S; for (let i = 0; i < 180; i++) { for (const h of S.thoSan) h.hp = h.sat = h.mood = h.sta = 1e9; TSAQ.tua(.5); } const m = S.r.boss.m; m.hp = m.mhp * .35; TSAQ.tua(2); }); await p.waitForTimeout(400); await chup('12b-boss-hu-khong'); await tran('Boss Hư Không'); assert.match(await p.textContent('#boss'), /đệ/);
  await p.evaluate(() => { const b = TSAQ.S.r.boss; b.giam = 0; b.m.t = 9; b.de = []; }); await p.waitForTimeout(700); await p.screenshot({ path: `${anh}${ten}-12c-song.png` });
  await p.evaluate(() => { const S = TSAQ.S; S.r.boss.t = .1; TSAQ.tua(1); S.loi = 5; S.huHa = 1; }); await p.waitForTimeout(300); assert.equal(await p.locator('#boss > div').count(), 1);
  await bam('tab:xaydung'); await bam('ct:hall'); assert.match(await p.textContent('#noidung'), /Lõi thế giới 5/); await bam('ve'); await bam('dong'); await bam('tab:kho'); await bam('kho:vp'); assert.match(await p.textContent('#noidung'), /mở thế giới 6/); await chup('12e-kho-loi'); await tran('Kho có Lõi'); await bam('dong'); await bam('tab:xaydung'); await bam('ct:hall'); await bam('hoitg:co'); await chup('12d-lo-loi'); await tran('Dùng Lõi'); await bam('motg'); assert.equal(await p.evaluate(() => TSAQ.S.tg), 6); assert.match(await p.textContent('#noidung'), /cơ hội rơi khi hạ/); await tran('Thế giới 6');
  await bam('ve'); await bam('dong'); await p.evaluate(() => { TSAQ.S.tg = 0; });
  // cài đặt, sao lưu rồi khôi phục
  await bam('tab:caidat'); await bam('chu:2'); await chup('6-cai-dat'); await tran('Cài đặt chữ lớn');
  await p.evaluate(() => { TSAQ.S.vang = 777; }); await bam('saoluu'); const ma = await p.inputValue('#ma');
  await p.evaluate(() => { TSAQ.S.vang = 1; TSAQ.S.gio = 1000; });
  await p.fill('#nhapma', 'sai'); await bam('khoiphuc'); assert.match(await p.textContent('.loi'), /không phải/);
  await p.fill('#nhapma', ma); await bam('khoiphuc'); assert.ok(await p.evaluate(() => TSAQ.S.vang >= 777 && TSAQ.S.thoSan.length === 10));
  // tải lại vẫn còn cài đặt
  await p.reload(); await p.waitForSelector('body.xong'); assert.equal(await p.evaluate(() => TSAQ.S.caiDat.chu), 2); assert.equal(await p.evaluate(() => TSAQ.S.thoSan.length), 10);
  await bam('tab:caidat'); await bam('xoa'); await bam('xoa:co'); assert.equal(await p.evaluate(() => TSAQ.S.caiDat.chu), 1);
  await p.evaluate(() => { TSAQ.S.gio = 1000; TSAQ.S.ct.hall = 4; }); await chup('7-dem');
  assert.deepEqual(loi, [], ten); await c.close(); console.log(ten, 'ok');
}
const hen = setTimeout(() => { console.error('Quá 5 phút'); process.exit(1); }, 300000);
try { await Promise.all([may('dien-thoai', { width: 390, height: 844 }), may('ipad', { width: 1180, height: 820 }), may('ipad-doc', { width: 820, height: 1180 })]); }
catch (e) { console.error(e); process.exitCode = 1; }
clearTimeout(hen); await b.close(); m.close();
