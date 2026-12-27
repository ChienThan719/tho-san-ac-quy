// Chơi không mạng: npm run test:offline (khoảng 20 giây). Gói như lúc đăng, mở như từ icon Màn hình chính, tắt máy chủ rồi mở lại, đổi một file rồi cập nhật.
import { mkdtempSync, readFileSync, rmSync, appendFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { dongGoi, ghiTep } from '../tools/dong-goi.mjs';
import { moMayChu } from '../tools/may-chu.mjs';
import { chromium } from '../tools/playwright.mjs';
const tam = mkdtempSync(join(tmpdir(), 'tsaq-')), ra = join(tam, 'game'), anh = fileURLToPath(new URL('./anh/', import.meta.url)); mkdirSync(anh, { recursive: true });
const { tep } = dongGoi(ra); assert.ok(!tep['giftcode.html'] && tep['index.html'] && tep['ui/chinh.js']);
let m = await moMayChu(0, tam + sep), xin = []; const cong = m.address().port, url = `http://127.0.0.1:${cong}/game/`, dem = () => m.on('request', q => xin.push(q.url)), tat = () => new Promise(ok => { m.close(ok); m.closeAllConnections(); });
dem(); const b = await chromium.launch();
const mo = async (icon, viewport) => { const c = await b.newContext({ viewport, hasTouch: true }); if (icon) await c.addInitScript(() => Object.defineProperty(navigator, 'standalone', { value: true })); const p = await c.newPage(); p.loi = []; p.on('pageerror', e => p.loi.push(String(e))); await p.goto(url); await p.waitForSelector('body.xong'); return p; };
const chu = p => p.textContent('#offline p'), caiDat = async p => { await p.click('[data-act="tab:caidat"]'); await p.waitForSelector('#offline'); };
try {
  // trong trình duyệt: không tự tải, có hướng dẫn và nút
  const w = await mo(false, { width: 390, height: 844 }); await caiDat(w); await w.waitForSelector('[data-act="offline"]'); assert.match(await chu(w), /Tải về máy/); assert.match(await w.textContent('#offline'), /Thêm vào Màn hình chính/);
  await w.locator('#offline').scrollIntoViewIfNeeded(); await w.waitForTimeout(400); await w.screenshot({ path: anh + 'offline-trinh-duyet.png' }); await w.context().close();
  // từ icon: tự tải hết rồi chạy được khi máy chủ đã tắt
  const p = await mo(true, { width: 1180, height: 820 }); await p.waitForSelector('#banmoi:not([hidden])'); await p.screenshot({ path: anh + 'offline-dang-tai.png' });
  await p.waitForFunction(() => /Đã tải xong/.test(document.getElementById('bao').textContent), null, { timeout: 60000 });
  await p.evaluate(() => { TSAQ.S.vang = 123456; }); await tat();
  await p.reload(); await p.waitForSelector('body.xong'); assert.ok(await p.evaluate(() => TSAQ.S.vang) >= 123456, 'còn tiến trình');
  const thieu = await p.evaluate(async ds => { const x = []; for (const t of ds) { try { if (!(await fetch(t)).ok) x.push(t); } catch { x.push(t); } } return x; }, Object.keys(tep)); assert.deepEqual(thieu, [], 'file nào cũng có trên máy');
  await caiDat(p); await p.waitForSelector('[data-act="offline"]'); assert.match(await chu(p), /Đã tải xong/); await p.locator('#offline').scrollIntoViewIfNeeded(); await p.screenshot({ path: anh + 'offline-da-tai.png' });
  await p.click('[data-act="offline"]'); await p.waitForFunction(() => /Không có mạng|mới nhất/.test(document.getElementById('bao').textContent));
  // có bản mới: chỉ tải file đã đổi, bấm mới đổi bản; máy chủ còn trả file cũ thì không nhận
  appendFileSync(join(ra, 'ui/kieu.css'), '\n:root { --thu: 7 }\n'); ghiTep(ra); const dung = readFileSync(join(ra, 'ui/kieu.css')); writeFileSync(join(ra, 'ui/kieu.css'), 'cu');
  m = await moMayChu(cong, tam + sep); xin = []; dem(); await p.reload(); await p.waitForSelector('body.xong'); await p.waitForTimeout(4500); assert.equal(await p.locator('#banmoi.chinh').count(), 0, 'file chưa đúng bản'); assert.equal(xin.filter(x => /\?v=/.test(x)).length, 1);
  writeFileSync(join(ra, 'ui/kieu.css'), dung); await p.reload(); await p.waitForSelector('#banmoi.chinh:not([hidden])', { timeout: 15000 }); await p.waitForSelector('body.xong'); const thu = () => p.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--thu').trim());
  assert.equal(await thu(), '', 'chưa bấm thì chưa đổi'); await p.waitForTimeout(500); await p.screenshot({ path: anh + 'offline-ban-moi.png' });
  await Promise.all([p.waitForNavigation(), p.click('#banmoi')]); await p.waitForSelector('body.xong'); assert.equal(await thu(), '7'); assert.ok(await p.evaluate(() => TSAQ.S.vang) >= 123456); await p.waitForTimeout(4000);
  assert.equal(await p.evaluate(async () => (await (await caches.open('tsaq-tep')).keys()).filter(q => /kieu\.css/.test(q.url)).length), 1, 'đã bỏ file cũ'); assert.equal(await p.locator('#banmoi:not([hidden])').count(), 0); assert.deepEqual(p.loi, []);
  console.log('chơi không mạng ok');
} finally { await b.close(); await tat(); rmSync(tam, { recursive: true, force: true }); }
