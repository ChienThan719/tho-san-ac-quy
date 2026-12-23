// Nền Ngục Sâu: nền Núi Lửa khử màu, giữa trải sàn đá lát hình thoi → game/art/nen-ng.webp. Màu của năm cảnh phủ lúc vẽ (CANH_NG trong data/nguc.js). Chạy: node tools/art/ve-nguc.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { chromium } from '../playwright.mjs';
const goc = new URL('../../game/art/', import.meta.url), b = await chromium.launch(), p = await b.newPage();
const kq = await p.evaluate(async src => {
  const i = new Image(); i.src = src; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d'); g.drawImage(i, 0, 0);
  g.globalCompositeOperation = 'color'; g.fillStyle = '#808080'; g.fillRect(0, 0, c.width, c.height); g.globalCompositeOperation = 'source-over';
  // đổi sang tọa độ bản đồ 2800 × 1680 (lề như LE trong ui/bando.js), tâm sàn ở (1400, 840)
  const k = i.width / 2960; g.scale(k, k); g.translate(80, 130); let s = 7; const R = () => (s = s * 16807 % 2147483647) / 2147483647, W = 64, H = 38;
  const trong = (x, y) => Math.abs(x - 1400) / 860 + Math.abs(y - 840) / 516;
  for (let a = -20; a <= 20; a++) for (let q = -20; q <= 20; q++) {   // từng viên đá lát, viền sàn sứt mẻ
    const x = 1400 + (a - q) * W / 2 * 1.25, y = 840 + (a + q) * H / 2 * 1.25, d = trong(x, y); if (d > .93 + R() * .1) { continue; }
    const w = W * .6, h = H * .6, m = Math.round(70 + R() * 26 - (R() < .12 ? 22 : 0) - d * 10), thoi = (dy, r) => { g.beginPath(); g.moveTo(x, y - h * r + dy); g.lineTo(x + w * r, y + dy); g.lineTo(x, y + h * r + dy); g.lineTo(x - w * r, y + dy); g.closePath(); };
    g.fillStyle = '#141312'; thoi(3, 1.04); g.fill(); g.fillStyle = `rgb(${m + 4},${m + 1},${m - 4})`; thoi(0, .97); g.fill(); g.strokeStyle = `rgba(255,250,235,.13)`; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x - w * .9, y); g.lineTo(x, y - h * .9); g.lineTo(x + w * .9, y); g.stroke();
    if (R() < .14) { g.strokeStyle = '#1b1917'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x - 14 + R() * 8, y - 6 + R() * 6); g.lineTo(x + R() * 8 - 4, y + R() * 4); g.lineTo(x + 8 + R() * 8, y + 5 - R() * 8); g.stroke(); }
  }
  const sang = g.createRadialGradient(1400, 840, 120, 1400, 840, 900); sang.addColorStop(0, 'rgba(255,240,215,.12)'); sang.addColorStop(.5, 'rgba(0,0,0,0)'); sang.addColorStop(1, 'rgba(0,0,0,.45)'); g.fillStyle = sang; g.fillRect(-80, -130, 2960, 1890);
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'destination-in'; g.drawImage(i, 0, 0); return c.toDataURL('image/webp', .85);
}, 'data:image/webp;base64,' + readFileSync(new URL('nen-nui.webp', goc)).toString('base64'));
const d = Buffer.from(kq.split(',')[1], 'base64'); writeFileSync(new URL('nen-ng.webp', goc), d); console.log('nen-ng.webp', d.length >> 10, 'KB'); await b.close();
