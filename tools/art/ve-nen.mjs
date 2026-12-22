// Vẽ nền thị trấn ra game/art/nen-thitran.webp, và chỗ đứng của đồ trang trí Gemini ra nen-vat.js (game tự vẽ, có trước sau).
// Chạy: node tools/art/ve-nen.mjs (cần Playwright)
import { readFileSync, writeFileSync } from 'node:fs';
import { BAN_DO, GIENG, CONG_TRINH } from '../../game/data/congtrinh.js';
import { HINH } from '../../game/art/hinh.js';
import { chromium } from '../playwright.mjs';
const goc = new URL('./goc/', import.meta.url), ma = readFileSync(new URL('./nen-thitran.js', import.meta.url), 'utf8');
const meta = JSON.parse(readFileSync(new URL('atlas.json', goc)));
// để phần rải đồ trang trí biết chỗ công trình chiếm
for (const k in CONG_TRINH) meta.r['b_' + k] = [0, 0, HINH[k][2] * HINH[k][4] / .85, HINH[k][3]];
meta.src = 'data:image/png;base64,' + readFileSync(new URL('atlas.png', goc)).toString('base64');
const b = await chromium.launch(), p = await b.newPage();
p.on('pageerror', e => { console.error(e); process.exit(1); });
await p.setContent('<canvas></canvas>');
await p.addScriptTag({ content: `const BGA=${JSON.stringify(meta)};\n` + ma });
// hình cũ trong atlas → hình mới [tên, lệch x, lật]; null = bỏ
const THAY = { well: ['gieng'], tent: ['leu1'], tent2: ['leu2'], k_mill: ['coixay'], k_silo: ['kholua'], k_tw: ['thapcanh'], k_twb: ['thapcanh', 0, 1], k_crane: ['gianmo', 30], k_mine: null, wagon: ['xekeo'], cart: ['xekeo', 0, 1], banner: null };
const { url, vat } = await p.evaluate(([w, h, F, BLD, THAY]) => new Promise((ok, loi) => bgaReady(() => { try {
  const veCu = spr, vat = []; spr = (g, n, x, y, ...c) => { if (!(n in THAY)) return veCu(g, n, x, y, ...c); const t = THAY[n]; if (t) vat.push([t[0], Math.round(x + (t[1] || 0)), Math.round(y - 12), t[2] || (c[3] ? 1 : 0)]); };
  const k = 1 / ES, c = document.querySelector('canvas'); c.width = Math.round((w + 2 * DMX) * k); c.height = Math.round((h + DMT + DMB) * k);
  const g = c.getContext('2d'); g.scale(k, k); g.translate(DMX, DMT);
  buildPix(g, 0, w, h, rnd(20261), { FOUNT: F, BLD });
  spr(g, 'well', F.x, F.y + 22, ES * 1.05);
  // nền ngoài bản đồ trùng màu nền trang, để không cần kênh trong suốt
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'destination-over'; g.fillStyle = '#14100d'; g.fillRect(0, 0, c.width, c.height);
  ok({ url: c.toDataURL("image/webp", .86), vat }); } catch (e) { loi(e); }
})), [BAN_DO.w, BAN_DO.h, GIENG, CONG_TRINH, THAY]);
writeFileSync(new URL('../../game/art/nen-vat.js', import.meta.url), `// Tạo tự động bởi tools/art/ve-nen.mjs, đừng sửa tay. [tên hình, x, y, lật]\nexport const VAT = [\n${vat.map(v => '  ' + JSON.stringify(v)).join(',\n')}\n];\n`);
const d = Buffer.from(url.split(',')[1], 'base64');
writeFileSync(new URL('../../game/art/nen-thitran.webp', import.meta.url), d);
console.log('nen-thitran.webp', d.length >> 10, 'KB'); await b.close();
