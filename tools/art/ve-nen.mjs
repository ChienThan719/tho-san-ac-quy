// Vẽ nền thị trấn ra game/art/nen-thitran.webp. Chạy: node tools/art/ve-nen.mjs (cần Playwright)
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import { BAN_DO, GIENG, CONG_TRINH } from '../../game/data/congtrinh.js';
import { HINH } from '../../game/art/hinh.js';
const { chromium } = createRequire(import.meta.url)('playwright');
const goc = new URL('./goc/', import.meta.url), ma = readFileSync(new URL('./nen-thitran.js', import.meta.url), 'utf8');
const meta = JSON.parse(readFileSync(new URL('atlas.json', goc)));
// để phần rải đồ trang trí biết chỗ công trình chiếm
for (const k in CONG_TRINH) meta.r['b_' + k] = [0, 0, HINH[k][2] * HINH[k][4] / .85, HINH[k][3]];
meta.src = 'data:image/png;base64,' + readFileSync(new URL('atlas.png', goc)).toString('base64');
const b = await chromium.launch(), p = await b.newPage();
p.on('pageerror', e => { console.error(e); process.exit(1); });
await p.setContent('<canvas></canvas>');
await p.addScriptTag({ content: `const BGA=${JSON.stringify(meta)};\n` + ma });
const url = await p.evaluate(([w, h, F, BLD]) => new Promise((ok, loi) => bgaReady(() => { try {
  const k = 1 / ES, c = document.querySelector('canvas'); c.width = Math.round((w + 2 * DMX) * k); c.height = Math.round((h + DMT + DMB) * k);
  const g = c.getContext('2d'); g.scale(k, k); g.translate(DMX, DMT);
  buildPix(g, 0, w, h, rnd(20261), { FOUNT: F, BLD });
  spr(g, 'well', F.x, F.y + 22, ES * 1.05);
  // nền ngoài bản đồ trùng màu nền trang, để không cần kênh trong suốt
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'destination-over'; g.fillStyle = '#14100d'; g.fillRect(0, 0, c.width, c.height);
  ok(c.toDataURL("image/webp", .86)); } catch (e) { loi(e); }
})), [BAN_DO.w, BAN_DO.h, GIENG, CONG_TRINH]);
const d = Buffer.from(url.split(',')[1], 'base64');
writeFileSync(new URL('../../game/art/nen-thitran.webp', import.meta.url), d);
console.log('nen-thitran.webp', d.length >> 10, 'KB'); await b.close();
