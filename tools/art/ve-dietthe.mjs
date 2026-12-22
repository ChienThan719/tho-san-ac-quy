// Hình bí cảnh Diệt Thế. Chạy: node tools/art/ve-dietthe.mjs
// nen-dt.webp: nền Đầm Lầy nhuộm tro đỏ, thêm khoảng đất cháy và rễ đỏ rực tỏa ra từ chỗ boss đứng.
// HÌNH TẠM, chờ ảnh Gemini: boss-dt.webp (2 ô 600 × 600: đứng, quật rễ; gốc ở giữa đáy ô, y = 560) dựng từ thietke/caythegioi, icon-nhua.webp (96 × 96) vẽ bằng máy.
import { readFileSync, writeFileSync } from 'node:fs';
import { chromium } from '../playwright.mjs';
const goc = new URL('../../', import.meta.url), url = (t, loai) => `data:image/${loai};base64,` + readFileSync(new URL(t, goc)).toString('base64');
const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => { console.error(e); process.exit(1); });
const kq = await p.evaluate(async ([nen, cay]) => {
  let s = 7; const R = () => (s = s * 16807 % 2147483647) / 2147483647, nap = async u => { const i = new Image(); i.src = u; await i.decode(); return i; }, vai = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  // --- nền --- ảnh bắt đầu ở (-80, -130) của mảnh; boss đứng ở (1400, 800)
  const i = await nap(nen), [c, g] = vai(i.width, i.height), k = i.width / 2960, X = (1400 + 80) * k, Y = (800 + 130) * k; g.drawImage(i, 0, 0);
  g.globalCompositeOperation = 'color'; g.globalAlpha = .8; g.fillStyle = '#5a2a24'; g.fillRect(0, 0, c.width, c.height); g.globalCompositeOperation = 'multiply'; g.globalAlpha = .72; g.fillStyle = '#8a6a68'; g.fillRect(0, 0, c.width, c.height);
  g.globalAlpha = 1; g.save(); g.translate(X, Y); g.scale(1, .55); const q = g.createRadialGradient(0, 0, 40 * k, 0, 0, 620 * k); q.addColorStop(0, '#5a4644'); q.addColorStop(.55, '#8a7472'); q.addColorStop(1, '#ffffff'); g.fillStyle = q; g.fillRect(-640 * k, -640 * k, 1280 * k, 1280 * k); g.restore();
  // rễ: vệt đen gấp khúc, giữa có than đỏ
  const re = (x, y, a, dai, to) => { const P = [[x, y]]; for (let n = 0; n < dai; n++) { a += (R() - .5) * .7; x += Math.cos(a) * 34 * k; y += Math.sin(a) * 19 * k; P.push([x, y]); if (to > 7 && R() < .16) re(x, y, a + (R() < .5 ? -.8 : .8), dai * .45 | 0, to * .55); }
    for (const [mau, w, mo] of [['#120a09', 1, .95], ['#3a2320', .55, .9], ['#ff5a2a', .16, .85]]) for (let n = 1; n < P.length; n++) { g.globalAlpha = mo * (mau === '#ff5a2a' ? 1 - n / P.length : 1); g.strokeStyle = mau; g.lineCap = 'round'; g.lineWidth = Math.max(1.5, to * k * w * 2 * (1 - n / P.length * .8)); g.beginPath(); g.moveTo(...P[n - 1]); g.lineTo(...P[n]); g.stroke(); } };
  g.globalCompositeOperation = 'source-over'; for (let n = 0; n < 13; n++) re(X, Y, n / 13 * 6.283 + R() * .3, 12 + R() * 12 | 0, 9 + R() * 7);
  g.globalAlpha = 1; g.globalCompositeOperation = 'destination-in'; g.drawImage(i, 0, 0);
  // --- boss tạm --- cây cắt khỏi bệ đá, nhuộm than, có mắt và miệng cháy
  const t = await nap(cay), [ca, ga] = vai(1024, 1024); ga.drawImage(t, 0, 0, 1024, 1024); const o = ga.getImageData(0, 0, 1024, 1024), d = o.data;
  for (let n = 0; n < d.length; n += 4) { const x = n / 4 % 1024, y = n / 4 / 1024 | 0, hong = Math.min(d[n], d[n + 2]) - d[n + 1]; const xanh = d[n + 1] > d[n] * 1.02;
    // giữ tán lá và thân; dưới 455 chỉ giữ phần quanh thân, thắt lại rồi xòe thành gốc
    const day = y < 455 ? 1 : y < 660 ? +(Math.abs(x - 505 - (y - 455) * .06) < 78 + Math.max(0, y - 540) * .75 && y < 590 + 70 * Math.sqrt(Math.max(0, 1 - ((x - 512) / 172) ** 2))) : 0, den = (d[n] > 190 && d[n + 1] > 120 && d[n + 2] < 120) || (y > 418 && y < 495 && (Math.abs(x - 284) < 42 || Math.abs(x - 746) < 42));
    if (hong > 60 || !day || den) { d[n + 3] = 0; continue; } const L = (d[n] * .4 + d[n + 1] * .45 + d[n + 2] * .15) / 255;
    if (xanh) { const chay = Math.max(0, Math.sin(x * .05 + Math.sin(y * .043) * 2) * Math.sin(y * .061) - .45); d[n] = 40 + L * 150 + chay * 330 * L * 2; d[n + 1] = 22 + L * 62 + chay * 110 * L * 2; d[n + 2] = 26 + L * 58; } else { d[n] = 14 + L * 175; d[n + 1] = 10 + L * 112; d[n + 2] = 12 + L * 100; } }
  ga.putImageData(o, 0, 0);
  const mat = (g, sang) => { g.save(); g.lineJoin = 'round'; g.shadowColor = '#ff5a1e'; g.shadowBlur = 18 * sang; const hinh = (P, mau) => { g.fillStyle = mau; g.beginPath(); P.forEach(([x, y], n) => n ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); };
    for (const [to, mau] of [[1, '#160806'], [.72, '#ff6a22'], [.38, '#ffe08a']]) { const q = (cx, cy, P) => hinh(P.map(([x, y]) => [cx + x * to, cy + y * to]), mau); q(476, 408, [[-26, -14], [22, 6], [14, 15], [-14, 10]]); q(544, 408, [[26, -14], [-22, 6], [-14, 15], [14, 10]]); q(510, 470, [[-44, -12], [-26, -2], [-14, -12], [0, 0], [14, -12], [26, -2], [44, -12], [32, 18 * sang], [16, 10], [2, 26 * sang], [-14, 10], [-32, 18 * sang]]); } g.restore(); };
  const [cb, gb] = vai(1200, 600); gb.imageSmoothingQuality = 'high';
  for (const n of [0, 1]) { const [cc, gc] = vai(1024, 1024); gc.drawImage(ca, 0, 0); mat(gc, n ? 1.6 : 1); gb.save(); gb.beginPath(); gb.rect(n * 600, 0, 600, 600); gb.clip(); gb.translate(n * 600 + 300, 560); if (n) gb.transform(1.03, 0, -.07, .97, 0, 0); gb.drawImage(cc, -505 * .66, -660 * .8, 1024 * .66, 1024 * .8); gb.restore(); }
  // --- icon tạm: giọt nhựa đỏ sẫm có lõi than ---
  const [ci, gi] = vai(96, 96), giot = (r, dy) => { gi.beginPath(); gi.moveTo(48, 8 + dy); gi.bezierCurveTo(56, 30, 48 + r, 40, 48 + r, 60); gi.arc(48, 60, r, 0, Math.PI); gi.bezierCurveTo(48 - r, 40, 40, 30, 48, 8 + dy); gi.closePath(); };
  gi.fillStyle = '#1c0a08'; giot(32, -4); gi.fill(); const v = gi.createRadialGradient(42, 54, 3, 48, 60, 32); v.addColorStop(0, '#ffd27a'); v.addColorStop(.3, '#ff6a2a'); v.addColorStop(.75, '#8e1f16'); v.addColorStop(1, '#4a0f0c'); gi.fillStyle = v; giot(27, 3); gi.fill(); gi.fillStyle = '#fff3'; gi.beginPath(); gi.ellipse(38, 48, 5, 11, .5, 0, 7); gi.fill();
  return { 'nen-dt.webp': c.toDataURL('image/webp', .85), 'boss-dt.webp': cb.toDataURL('image/webp', .92), 'icon-nhua.webp': ci.toDataURL('image/webp', .95) };
}, [url('game/art/nen-dam.webp', 'webp'), url('thietke/caythegioi.png', 'png')]);
for (const t in kq) { const d = Buffer.from(kq[t].split(',')[1], 'base64'); writeFileSync(new URL('game/art/' + t, goc), d); console.log(t, d.length >> 10, 'KB'); } await b.close();
