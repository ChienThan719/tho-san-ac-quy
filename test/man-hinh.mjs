// Kiểm tra bố cục trên điện thoại 390px và iPad: npm run test:man-hinh. Ảnh chụp ở test/anh/ (không commit).
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import { moMayChu } from '../tools/may-chu.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const anh = new URL('./anh/', import.meta.url).pathname; mkdirSync(anh, { recursive: true });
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
  await bam('tab:xaydung'); assert.equal(await p.locator('[data-act^="ct:"]').count(), 18); await chup('3-xay-dung'); await tran('Xây dựng');
  await bam('ct:bank'); await chup('4-ngan-hang'); await tran('Ngân hàng');
  await bam('ve'); await bam('ct:food'); await tran('Quán ăn');
  await bam('tab:thosan'); await chup('5-sap-co');
  // cài đặt, sao lưu rồi khôi phục
  await bam('tab:caidat'); await bam('chu:2'); await chup('6-cai-dat'); await tran('Cài đặt chữ lớn');
  await bam('saoluu'); const ma = await p.inputValue('#ma');
  await p.evaluate(() => { TSAQ.S.vang = 1; TSAQ.S.gio = 1000; });
  await p.fill('#nhapma', 'sai'); await bam('khoiphuc'); assert.match(await p.textContent('.loi'), /không phải/);
  await p.fill('#nhapma', ma); await bam('khoiphuc'); assert.equal(await p.evaluate(() => TSAQ.S.vang), 500);
  // tải lại vẫn còn cài đặt
  await p.reload(); await p.waitForSelector('body.xong'); assert.equal(await p.evaluate(() => TSAQ.S.caiDat.chu), 2);
  await bam('tab:caidat'); await bam('xoa'); await bam('xoa:co'); assert.equal(await p.evaluate(() => TSAQ.S.caiDat.chu), 1);
  await p.evaluate(() => { TSAQ.S.gio = 1000; TSAQ.S.ct.hall = 4; }); await chup('7-dem');
  assert.deepEqual(loi, [], ten); await c.close(); console.log(ten, 'ok');
}
const hen = setTimeout(() => { console.error('Quá 60 giây'); process.exit(1); }, 60000);
try { await Promise.all([may('dien-thoai', { width: 390, height: 844 }), may('ipad', { width: 1180, height: 820 }), may('ipad-doc', { width: 820, height: 1180 })]); }
catch (e) { console.error(e); process.exitCode = 1; }
clearTimeout(hen); await b.close(); m.close();
