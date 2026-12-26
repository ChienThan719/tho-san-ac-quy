// Phần nhìn của sự kiện theo mùa trên bản đồ: đồ trang trí trong thị trấn, quái mùa, tuyết của cách vẽ cũ, mũ trên đầu thợ săn. Không ghi gì vào bản lưu.
import { DS_MUA } from '../data/mua.js';

const anh = {}, hinh = ten => { let i = anh[ten]; if (!i) { i = anh[ten] = new Image(); i.src = `art/${ten}.webp`; } return i.complete && i.naturalWidth ? i : null; };   // chỉ tải khi vào mùa

// --- đồ trang trí --- art/trangtri-mua.webp 3 × 3 ô N, chân ở giữa đáy ô; hàng theo mùa. [cột, x, y, cỡ]: cột 0 là cây lớn ở quảng trường (bấm được), 1 đồ nhỏ, 2 cột đèn
const N = 324, CO = .56;
export const TRANG = { xmas: [[0, 1290, 985, 1], [1, 1512, 985, .75], [2, 1188, 868, .62], [2, 1612, 868, .62], [2, 1352, 1100, .62], [2, 1452, 1100, .62], [1, 640, 1010, .7], [1, 2140, 1060, .7], [1, 1240, 330, .7], [2, 1010, 690, .62], [2, 1790, 690, .62]] };
export const dsTrang = k => (TRANG[k] || []).map(([o, x, y, c]) => ({ o, x, y, c, k }));
export function veTrang(g, t, T, tinh) {
  const a = hinh('trangtri-mua'); if (!a) return; const s = CO * t.c, w = N * s; g.fillStyle = '#0005'; g.beginPath(); g.ellipse(t.x, t.y - 1, w * (t.o ? .14 : .27), w * (t.o ? .05 : .07), 0, 0, 7); g.fill();
  g.imageSmoothingEnabled = true; g.drawImage(a, t.o * N, DS_MUA.indexOf(t.k) * N, N, N, t.x - w / 2, t.y - w + 5 * s, w, w); if (t.o || t.k !== 'xmas') return;
  // đèn nhấp nháy trên tán cây
  for (let i = 0; i < 22; i++) { const u = (i * .618) % 1, v = .16 + .62 * ((i * 7 % 22) / 22), x = t.x + (u - .5) * w * .62 * v, y = t.y - w * (.93 - v * .84), q = tinh ? .8 : .5 + .5 * Math.sin(T * (2 + i % 3 * .7) + i * 2.1); g.globalAlpha = .25 + .75 * q; g.fillStyle = ['#ffe27a', '#ff6a5a', '#8fe0ff', '#a6f08a'][i % 4]; g.fillRect(x - 1.6, y - 1.6, 3.2, 3.2); } g.globalAlpha = 1;
}
// Đèn ban đêm: [x, y, bán kính, màu 0–1]
export const denTrang = k => dsTrang(k).flatMap(t => t.o === 0 ? [[t.x, t.y - 70, 190, [1, .72, .36]], [t.x - 26, t.y - 34, 80, [1, .3, .25]], [t.x + 26, t.y - 52, 80, [.4, .85, 1]]] : t.o === 2 ? [[t.x, t.y - 59, 105, [1, .66, .32]]] : []);
export const trungCay = (k, x, y) => { const t = dsTrang(k)[0]; return !!t && Math.abs(x - t.x) < 62 && y > t.y - 170 && y < t.y + 12; };

// --- quái mùa --- art/quai-mua.webp 2 × 3 ô 192 (đứng, chạy trốn), chân ở (96, 186); hàng theo mùa
export const KQ = .36, dangLac = m => ({ w: 192, h: 192, hang: DS_MUA.indexOf(m.mua), chan: [[96, 186], [96, 186]] }), hinhLac = () => hinh('quai-mua');
export function veLac(g, m, T, { tinh, xac }) {
  const a = hinhLac(); if (!a) return; const chay = !xac && m.chay > 0, D = dangLac(m), q = xac ? Math.min(1, xac.t / 1.1) : 0, nhun = tinh || xac ? 0 : chay ? Math.abs(Math.sin(m.buoc * 1.4)) * 13 : 0, tho = tinh || chay || xac ? 1 : 1 + .02 * Math.sin(T * 3 + m.id);
  g.save(); g.globalAlpha = 1 - Math.max(0, (q - .45) / .55); g.translate(m.x, m.y - nhun); g.scale(m.mat * KQ, KQ); if (chay && !tinh) g.rotate(Math.sin(m.buoc * 1.4) * .09); if (xac) g.rotate(-1.5 * Math.min(1, (q / .4) ** 2)); g.scale(1, tho);
  g.imageSmoothingEnabled = true; g.drawImage(a, (chay ? 1 : 0) * D.w, D.hang * D.h, D.w, D.h, -96, -186, D.w, D.h); g.restore();
}

// --- tuyết của cách vẽ cũ ---
export function veTuyet(g, W, H, T) { g.fillStyle = '#ffffffcc'; for (let i = 0; i < 60; i++) { const r = 1 + i % 3 * .7, y = ((i * 97 % 100) / 100 + T * (.05 + i % 5 * .012)) % 1 * (H + 20) - 10, x = (i * 61 % 101) / 101 * W + Math.sin(T * .8 + i) * 14; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } }

// --- mũ --- vẽ thẳng vào ô 64 × 64 của ảnh đã ghép, đặt theo hộp bao của đầu. Mỗi ký tự một điểm ảnh; chan: hàng vành mũ nằm ở trán, x: lệch so với mép trái của đầu
const MAU_MU = { o: '#2a0f0d', r: '#8f1d1f', R: '#c62f2c', d: '#e8574a', w: '#fbf6ea', W: '#cfc6bb', s: '#a79c94' };
const MU = {
  xmas: { x: -3, len: 8, ve: [
    '......ooooo.........',
    '....oorRddRoo.......',
    '...orRRddRRRRoo.....',
    '..orRRRdRRRRRRRo....',
    '.oworRRRRRRRRRRRo...',
    'owwwoRRRRRRRRRRRRo..',
    'owwWoRRRRRRRRRRRRo..',
    'oWWsorRRRRRRRRRRRRo.',
    '.ooo.owwwwwwwwwwwwwo',
    '....owwwwwwwwwwwwwWo',
    '....oWwWwwWwwWwwWWso',
    '.....osssssssssssso.'] },
};
export const coMu = k => !!MU[k];
// g: canvas đang ghép, (x, y): góc ô 64 × 64, dau: [trái, trên] hộp bao của đầu trong ô
export function veMu(g, k, x, y, [dx, dy]) { const M = MU[k]; M.ve.forEach((h, j) => { for (let i = 0; i < h.length; i++) if (h[i] !== '.') { g.fillStyle = MAU_MU[h[i]]; g.fillRect(x + dx + M.x + i, y + dy + 7 - M.len + j, 1, 1); } }); }
