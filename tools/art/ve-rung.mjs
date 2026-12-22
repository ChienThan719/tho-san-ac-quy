// Vẽ nền Rừng Sương ra game/art/nen-rung.webp. Chạy: node tools/art/ve-rung.mjs (cần Playwright)
import { readFileSync, writeFileSync } from 'node:fs';
import { RUNG } from '../../game/data/quai.js';
import { chromium } from '../playwright.mjs';
const goc = new URL('./goc/', import.meta.url), ma = readFileSync(new URL('./nen-thitran.js', import.meta.url), 'utf8');
const meta = JSON.parse(readFileSync(new URL('atlas.json', goc))); meta.src = 'data:image/png;base64,' + readFileSync(new URL('atlas.png', goc)).toString('base64');
const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => { console.error(e); process.exit(1); });
await p.setContent('<canvas></canvas>'); await p.addScriptTag({ content: `const BGA=${JSON.stringify(meta)},CAVE={x:-9999,y:-9999};\n` + ma });
const url = await p.evaluate(([w, h]) => new Promise((ok, loi) => bgaReady(() => { try {
  const k = 1 / ES, c = document.querySelector('canvas'); c.width = Math.round((w + 2 * DMX) * k); c.height = Math.round((h + DMT + DMB) * k);
  const g = c.getContext('2d'); g.scale(k, k); g.translate(DMX, DMT); buildPix(g, 1, w, h, rnd(4177), {});
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'destination-over'; g.fillStyle = '#0d100d'; g.fillRect(0, 0, c.width, c.height); ok(c.toDataURL('image/webp', .86));
} catch (e) { loi(e); } })), [RUNG.w, RUNG.h]);
const d = Buffer.from(url.split(',')[1], 'base64'); writeFileSync(new URL('../../game/art/nen-rung.webp', import.meta.url), d); console.log('nen-rung.webp', d.length >> 10, 'KB'); await b.close();
