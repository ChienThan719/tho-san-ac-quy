// Hình quái tạm, tự vẽ bằng code: game/art/quai.png, 2 cột (đứng, đánh) × 2 hàng (Sói Nhân, Trư Nhân), ô 64 × 64, mặt quay phải.
// Có thietke/quai-rungsuong.png thì thay bằng hình Gemini, giữ nguyên cách xếp ô.
import { writeFileSync } from 'node:fs';
import { chromium } from '../playwright.mjs';
const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => { console.error(e); process.exit(1); }); await p.setContent('<canvas width=128 height=128></canvas>');
const url = await p.evaluate(() => {
  const N = 64, ra = document.querySelector('canvas'), G = ra.getContext('2d');
  // mỗi hình: ['e', x, y, rx, ry, màu, xoay] hoặc ['p', [x, y, …], màu]; màu là 3 sắc sáng → tối
  const M = { x: ['#9aa3ad', '#717b87', '#4c5561'], s: ['#d3d6d4', '#a9aeb0', '#7d848a'], v: ['#7a4a36', '#5b3527', '#3d2219'], n: ['#b27a52', '#8a5a3b', '#5f3c28'], h: ['#dba58a', '#b97f68', '#8d5b4b'], g: ['#9b7a4c', '#73582f', '#4c3a1f'], t: ['#fff4d8', '#e8d8b0', '#b8a57c'], d: ['#2a211d', '#1d1613', '#120d0b'], m: ['#ffd84a', '#ffd84a', '#e8a020'], r: ['#c2453a', '#9b322a', '#6d211d'] };
  const ve = (cot, hang, ds) => {
    const o = Array(N * N).fill(null);
    for (const f of ds) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const X = x + .5, Y = y + .5; let s = null;
      if (f[0] === 'e') { const [, cx, cy, rx, ry, , a = 0] = f, c = Math.cos(a), n = Math.sin(a), u = ((X - cx) * c + (Y - cy) * n) / rx, v = (-(X - cx) * n + (Y - cy) * c) / ry; if (u * u + v * v <= 1) s = (X - cx) / rx * .5 + (Y - cy) / ry * .8 + ((x * 7 + y * 13) % 5 - 2) * .05; if (s !== null) o[y * N + x] = M[f[5]][s < -.3 ? 0 : s < .38 ? 1 : 2]; }
      else { const P = f[1]; let trong = false; for (let i = 0, j = P.length - 2; i < P.length; j = i, i += 2) if ((P[i + 1] > Y) !== (P[j + 1] > Y) && X < (P[j] - P[i]) * (Y - P[i + 1]) / (P[j + 1] - P[i + 1]) + P[i]) trong = !trong; if (trong) { const ys = P.filter((_, i) => i % 2), a = Math.min(...ys), k = (Y - a) / (Math.max(...ys) - a || 1); o[y * N + x] = M[f[2]][k < .3 ? 0 : k < .7 ? 1 : 2]; } }
    }
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const c = o[y * N + x], ke = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => o[(y + b) * N + x + a] && x + a >= 0 && x + a < N); if (c || ke) { G.fillStyle = c || '#14100f'; G.fillRect(cot * N + x, hang * N + y, 1, 1); } }
  };
  const soi = tay => [
    ['p', [14, 38, 5, 30, 3, 40, 9, 46, 19, 45], 'x'],                                     // đuôi
    ['e', 23, 50, 5, 8, 'x', .25], ['p', [18, 54, 25, 54, 28, 61, 17, 61], 'x'],            // chân sau
    ['e', 25, 33, 11, 13, 'x', -.35], ['e', 29, 37, 6, 9, 's', -.3],                         // thân gù
    ['p', [15, 42, 35, 42, 33, 52, 28, 47, 25, 53, 20, 47, 16, 51], 'v'],                    // vải rách
    ['e', 33, 50, 4.5, 8, 'x', -.1], ['p', [30, 54, 36, 54, 40, 61, 30, 61], 'x'],
    ['e', 33, 24, 8, 8, 'x'], ['e', 39, 19, 8.5, 7.5, 'x'],                                   // cổ, đầu
    ['p', [32, 15, 31, 3, 38, 12], 'x'], ['p', [38, 13, 40, 3, 45, 14], 'x'],                 // tai
    ['p', [42, 16, 55, 20, 55, 24, 42, 26], 's'], ['e', 54.5, 20.5, 2, 1.6, 'd'], ['e', 43, 17.5, 1.7, 1.2, 'm'],
    ...(tay ? [['p', [44, 25, 54, 25, 52, 29, 43, 29], 'r'], ['p', [47, 25, 49, 25, 48, 28], 't'], ['p', [51, 25, 53, 25, 52, 28], 't'],
      ['e', 40, 30, 9, 4, 'x', -.35], ['e', 49, 26.5, 4.5, 3.5, 'x'], ['p', [51, 22, 61, 21, 52, 26], 't'], ['p', [52, 25, 62, 27, 52, 29], 't'], ['p', [50, 28, 59, 33, 48, 31], 't'], ['e', 21, 39, 3.5, 8, 'x', .3]]
      : [['p', [47, 24, 49, 24, 48, 28], 't'], ['p', [51, 24, 53, 24, 52, 27], 't'], ['e', 33, 37, 4, 9, 'x', -.35], ['e', 37, 45, 3.6, 3.6, 'x'], ['p', [38, 45, 44, 50, 37, 48], 't'], ['p', [36, 46, 40, 53, 34, 48], 't']]),
  ];
  const tru = tay => [
    ['e', 22, 54, 6, 6, 'n'], ['e', 37, 54, 6, 6, 'n'], ['p', [16, 57, 28, 57, 28, 62, 15, 62], 'd'], ['p', [32, 57, 44, 57, 45, 62, 32, 62], 'd'],
    ...(tay ? [] : [['p', [43, 60, 47, 60, 53, 22, 47, 21], 'g'], ['e', 51, 18, 6.5, 8, 'g', .15]]),
    ['e', 29, 39, 16, 16, 'n'], ['e', 33, 42, 10, 11, 'h'], ['p', [13, 46, 45, 46, 42, 56, 16, 56], 'v'], ['p', [13, 45, 45, 45, 45, 48, 13, 48], 'g'],
    ['p', [10, 25, 24, 21, 28, 30, 14, 36], 'g'], ['e', 13, 38, 5, 9, 'n', .2], ['e', 12, 47, 4, 4, 'n'],
    ['e', 35, 20, 12, 10.5, 'n'], ['p', [24, 14, 21, 4, 32, 10], 'n'], ['p', [36, 10, 42, 2, 44, 13], 'n'], ['p', [27, 9, 31, 5, 34, 9, 37, 5, 39, 11], 'v'],
    ['e', 45, 23, 6, 5, 'h'], ['e', 48.5, 22, 1.2, 1.8, 'd'], ['e', 45.5, 22, 1, 1.6, 'd'], ['e', 39.5, 16.5, 1.7, 1.3, 'm'],
    ['p', [40, 30, 38, 20, 43, 28], 't'], ['p', [47, 30, 52, 18, 50, 29], 't'],
    ...(tay ? [['p', [38, 34, 42, 30, 58, 42, 55, 46], 'g'], ['e', 57, 47, 6.5, 8.5, 'g', -.9], ['e', 39, 34, 7, 4.5, 'n', .4], ['e', 44, 37, 4, 4, 'n']] : [['e', 43, 37, 4.8, 7, 'n', -.4], ['e', 47, 42, 4, 4, 'n']]),
  ];
  ve(0, 0, soi(0)); ve(1, 0, soi(1)); ve(0, 1, tru(0)); ve(1, 1, tru(1)); return ra.toDataURL();
});
writeFileSync(new URL('../../game/art/quai.png', import.meta.url), Buffer.from(url.split(',')[1], 'base64')); await b.close(); console.log('quai.png');
