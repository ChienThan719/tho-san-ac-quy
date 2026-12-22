// Nền bí cảnh: nền Núi Lửa nhuộm xanh tím ánh trăng → game/art/nen-bi.webp. Chạy: node tools/art/ve-bicanh.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { chromium } from '../playwright.mjs';
const goc = new URL('../../game/art/', import.meta.url), b = await chromium.launch(), p = await b.newPage();
const kq = await p.evaluate(async src => {
  const i = new Image(); i.src = src; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d'); g.drawImage(i, 0, 0);
  g.globalCompositeOperation = 'color'; g.globalAlpha = .85; g.fillStyle = '#3f4f9a'; g.fillRect(0, 0, c.width, c.height); g.globalCompositeOperation = 'multiply'; g.globalAlpha = .5; g.fillStyle = '#7a78c8'; g.fillRect(0, 0, c.width, c.height);
  g.globalAlpha = 1; g.globalCompositeOperation = 'destination-in'; g.drawImage(i, 0, 0); return c.toDataURL('image/webp', .85);
}, 'data:image/webp;base64,' + readFileSync(new URL('nen-nui.webp', goc)).toString('base64'));
const d = Buffer.from(kq.split(',')[1], 'base64'); writeFileSync(new URL('nen-bi.webp', goc), d); console.log('nen-bi.webp', d.length >> 10, 'KB'); await b.close();
