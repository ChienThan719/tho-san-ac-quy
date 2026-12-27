// Hình của sự kiện theo mùa (hàng hoặc cột theo thứ tự MUA trong game/data/mua.js: Giáng sinh, Tết, Trung thu). Chạy: node tools/art/cat-mua.mjs
// thietke/quai-mua.jpeg (2 × 3, nền xanh lá: đứng, chạy trốn) → game/art/quai-mua.webp, ô 192 × 192, chân ở (96, 186)
// thietke/icon-mua.jpeg (3 × 3, nền xanh dương: vật phẩm, hộp quà, mũ) → game/art/icon-mua.webp, ô 96 × 96
// thietke/thu-cung.jpeg (3 × 5, nền hồng) + thietke/thu-mua.jpeg (3 × 3, nền xanh lá) + thietke/thu-ruong.jpeg (3 × 3, nền xanh lá) → game/art/thucung.webp, 3 × 11 ô 96 × 96, hàng theo DS_THU
// thietke/trangtri-mua.jpeg (3 × 3, nền xanh dương: cây lớn, đồ nhỏ, cột đèn) → game/art/trangtri-mua.webp, ô 324 × 324, chân ở giữa đáy ô. Chưa có ảnh này thì tự vẽ hàng Giáng sinh bằng hàm veTam.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { chromium } from '../playwright.mjs';
const goc = new URL('../../', import.meta.url), tim = t => ['png', 'jpeg', 'jpg'].map(d => new URL(`thietke/${t}.${d}`, goc)).find(u => existsSync(u)), doc = t => { const u = tim(t); return u ? `data:image/${u.pathname.endsWith('png') ? 'png' : 'jpeg'};base64,` + readFileSync(u).toString('base64') : null; };
// dùng chung hàm tách nền và thu nhỏ với cat-hinh.mjs
const ma = readFileSync(new URL('./cat-hinh.mjs', import.meta.url), 'utf8').replaceAll('\r\n', '\n'), i = ma.indexOf('  const K = .85'), j = ma.indexOf('  // Tìm đèn lồng');
const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => { console.error(e); process.exit(1); });

// --- hình tạm tự vẽ --- lưới 108 × 108, mỗi điểm phóng 3 lần
function veTam() {
  const N = 108, c = document.createElement('canvas'); c.width = c.height = N; let g; const ra = document.createElement('canvas'); ra.width = ra.height = N * 9; const rg = ra.getContext('2d'); rg.imageSmoothingEnabled = false;
  const bam = (x, y) => { const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return v - Math.floor(v); }, px = (x, y, m, w = 1, h = 1) => { g.fillStyle = m; g.fillRect(Math.round(x), Math.round(y), w, h); };
  const bat = () => { g = c.getContext('2d', { willReadFrequently: true }); g.clearRect(0, 0, N, N); }, xong = cot => {   // viền tối quanh hình rồi chép vào ô
    const d = g.getImageData(0, 0, N, N).data, co = (x, y) => x >= 0 && y >= 0 && x < N && y < N && d[(y * N + x) * 4 + 3] > 0; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!co(x, y) && (co(x - 1, y) || co(x + 1, y) || co(x, y - 1) || co(x, y + 1))) px(x, y, '#141a16'); rg.drawImage(c, cot * N * 3, 0, N * 3, N * 3);
  };
  const hop = (x, y, w, h, mau, no) => { px(x, y, mau[0], w, h); px(x, y, mau[1], w, 3); px(x + w - 2, y + 3, mau[2], 2, h - 3); px(x + Math.floor(w / 2) - 1, y, no, 2, h); px(x + Math.floor(w / 2) - 3, y - 2, no, 2, 2); px(x + Math.floor(w / 2) + 1, y - 2, no, 2, 2); px(x - 1, y + h, '#141a16', w + 2, 1); px(x - 1, y - 1, '#141a16', 1, h + 1); px(x + w, y - 1, '#141a16', 1, h + 1); };
  const tron = (cx, cy, r, mau) => { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + r * .6) { const s = (x + y * 1.2) / r; px(cx + x, cy + y, mau[s < -.7 ? 0 : s < .35 ? 1 : s < 1.05 ? 2 : 3]); } };
  // cây thông
  bat(); const LA = ['#0f2a1e', '#16402b', '#1f5a37', '#2d7544', '#469257'], TANG = [[15, 33, 11], [25, 47, 18], [37, 61, 25], [50, 76, 32], [64, 92, 39]];
  px(50, 90, '#4a2f1c', 9, 14); px(50, 90, '#6b4527', 3, 14); px(57, 90, '#2f1d12', 2, 14);
  for (const [n, [a, z, w]] of [...TANG.entries()].reverse()) for (let y = a; y <= z; y++) {
    const u = (y - a) / (z - a), rong = w * (.12 + .88 * u ** .9); for (let x = -Math.ceil(rong); x <= rong; x++) {
      const rang = Math.abs(((x + n * 3 + 60) % 8) - 4), day = z - (4 - rang) * 1.1 + Math.abs(x) / w * 2.4 - 3; if (y > day) continue; const s = x / w, r = bam(x + n * 50, y), k = 2.2 - s * 1.5 - (y > day - 3 ? 1.3 : 0) + (r - .5) * 1.5 + (u < .25 ? -.9 : 0); px(54 + x, y, LA[Math.max(0, Math.min(4, Math.round(k)))]);
      if (n && y <= day && y > day - 3 && s < .72 && bam(Math.floor((x + 60) / 3) + n * 9, 5) > .42) px(54 + x, y, y > day - 1 ? '#a9c3d2' : s < .1 ? '#ffffff' : '#dbe9f2');   // tuyết đọng trên đầu cành
    }
  }
  for (const [n, [, z, w]] of TANG.entries()) if (n) for (let x = -w * .74; x <= w * .74; x += 1) { const y = z - 9 - 3.2 * Math.cos(x / w * 2) + 5 * (1 - (x / w) ** 2); if (Math.round(x) % 3 === 0) px(54 + x, y, '#ffe08a', 2, 1); else px(54 + x, y, '#b8862f'); }   // dây kim tuyến
  for (const [x, y, m] of [[49, 38, 0], [58, 43, 1], [43, 55, 2], [54, 57, 0], [64, 58, 1], [38, 70, 1], [50, 72, 2], [61, 71, 0], [71, 73, 2], [31, 85, 0], [44, 86, 1], [56, 87, 2], [67, 86, 1], [78, 85, 0]]) { const M = [['#c62f2c', '#ff8d7a', '#7c1719'], ['#2f7fc4', '#a6e0ff', '#1a4a80'], ['#e0a02f', '#fff0a8', '#94601a']][m]; px(x, y - 1, M[0], 3, 5); px(x - 1, y, M[0], 5, 3); px(x + 2, y + 2, M[2], 2, 1); px(x + 1, y + 3, M[2], 2, 1); px(x, y, M[1], 2, 2); }
  for (const [y, w] of [[4, 0], [5, 0], [6, 1], [7, 1], [8, 6], [9, 5], [10, 4], [11, 3], [12, 3], [13, 4], [14, 4]]) for (let x = -w; x <= w; x++) if (y < 13 || Math.abs(x) > 1) px(54 + x, y, x < 0 ? '#fff3a8' : x < 2 ? '#ffd24a' : '#d8952a');
  hop(24, 91, 15, 12, ['#a3282a', '#d1493f', '#74181c'], '#f0c65a'); hop(66, 93, 13, 10, ['#2c6e8e', '#4c9cbb', '#1c4a63'], '#f6ead3'); hop(39, 96, 10, 8, ['#d9a03c', '#f5cd6b', '#a06f22'], '#a3282a'); xong(0);
  // người tuyết đội mũ
  bat(); const TUYET = ['#ffffff', '#e8f1f7', '#c3d6e4', '#94aec4']; tron(54, 95, 10, TUYET); tron(54, 80, 7, TUYET); px(47, 85, '#b3292b', 15, 3); px(47, 85, '#d8493f', 15, 1); px(58, 88, '#b3292b', 3, 7); px(58, 94, '#7c1719', 3, 1);
  px(51, 78, '#1d1a1a', 2, 2); px(57, 78, '#1d1a1a', 2, 2); px(54, 80, '#e8812f', 5, 2); px(58, 80, '#b85c1c', 2, 1); for (const y of [91, 95, 99]) px(55, y, '#2a2626', 2, 2);
  px(47, 73, '#26222b', 15, 2); px(50, 65, '#38323f', 9, 8); px(50, 65, '#544c5e', 2, 8); px(50, 71, '#b3292b', 9, 2); for (let k = 0; k < 8; k++) { px(44 - k, 90 - k * .8, '#5a3b22'); px(64 + k, 90 - k * .8, '#5a3b22'); } px(38, 83, '#5a3b22', 1, 3); px(69, 83, '#5a3b22', 1, 3); xong(1);
  // cột đèn quấn dây thông, thắt nơ
  bat(); px(52, 58, '#5b3b23', 4, 47); px(52, 58, '#7d5432', 1, 47); px(55, 58, '#38230f', 1, 47); px(49, 102, '#55504d', 10, 3); px(49, 102, '#77706b', 10, 1); for (let y = 66; y < 102; y++) { const s = Math.sin(y * .55); px(53.5 + s * 3 - 1, y, y % 2 ? '#2d7544' : '#1f5a37', 3, 1); if (y % 6 === 0) px(53.5 + s * 3, y, '#ffe08a', 2, 1); }
  px(48, 44, '#2a2420', 12, 2); px(50, 42, '#3b332c', 8, 2); px(52, 40, '#2a2420', 4, 2); px(49, 46, '#ffd06a', 10, 10); px(51, 48, '#fff3bd', 6, 6); for (const x of [48, 53, 59]) px(x, 46, '#2a2420', 1, 10); px(48, 56, '#2a2420', 12, 2); px(47, 43, '#eef5fa', 14, 1); px(50, 41, '#ffffff', 8, 1);
  px(47, 61, '#c62f2c', 5, 5); px(56, 61, '#c62f2c', 5, 5); px(47, 61, '#e8574a', 5, 1); px(56, 61, '#e8574a', 5, 1); px(52, 61, '#8f1d1f', 4, 4); px(50, 66, '#a3282a', 2, 6); px(56, 66, '#a3282a', 2, 6); xong(2); return ra;
}

const kq = await p.evaluate(`(async () => {${ma.slice(i, j)}
  // nền xanh lá, xanh dương: chỉ tách ở sát nền, bên trong giữ nguyên màu (người tuyết quàng khăn xanh lá, bông tuyết xanh nhạt). kn: kênh màu của nền
  // quang: quầng sáng của đèn vẽ trên nền xanh dương thì đổi thành quầng vàng cam trong suốt
  const tachMau = (a, kn, quang) => {
    const { w, h, d } = a, k1 = kn === 1 ? 0 : 1, k2 = kn === 1 ? 2 : 0, gan = new Uint8Array(w * h), R = 5, cu = Uint8ClampedArray.from(d); for (let i = 0; i < w * h; i++) if (cu[i * 4 + kn] > 150 && cu[i * 4 + kn] - Math.max(cu[i * 4 + k1], cu[i * 4 + k2]) > 95) { const x = i % w, y = i / w | 0; for (let v = Math.max(0, y - R); v <= Math.min(h - 1, y + R); v++) for (let u = Math.max(0, x - R); u <= Math.min(w - 1, x + R); u++) gan[v * w + u] = 1; }
    for (let i = 0; i < w * h; i++) if (gan[i]) { const o = i * 4, m = Math.max(d[o + k1], d[o + k2]); if (quang && d[o + kn] > m + 16 && d[o] > 26 && d[o + 1] < d[o] * .92) { const r = d[o], t = d[o + 1] / r; d[o] = 255; d[o + 1] = 255 * t; d[o + 2] = 120 * t; d[o + 3] = r * .75; continue; } let al = 1 - kep((d[o + kn] - m - 24) / 200, 0, 1); if (al < .1) al = 0; const q = Math.max(al, .1); d[o + kn] = Math.min(m, kep((d[o + kn] - (1 - al) * 250) / q, 0, 255)); d[o + 3] = al * 255; } return a;
  };
  // quầng đèn vàng vẽ trên nền xanh lá thì ám xanh: kéo về vàng, mờ bớt
  const boXanh = a => { const d = a.d; for (let i = 0; i < d.length; i += 4) if (d[i + 3] && d[i + 3] < 252 && d[i + 1] > d[i] * .8 && d[i + 1] > d[i + 2] + 18) { d[i] = 255; d[i + 1] = 200; d[i + 2] = 100; d[i + 3] *= .4; } return a; };
  const ve = (cot, hang, W, H) => { const c = vai(cot * W, hang * H); return { c, g: c.getContext('2d'), dat(o, i, j, x, y) { this.g.putImageData(new ImageData(o.d, o.w, o.h), Math.round(i * W + x), Math.round(j * H + y)); } }; }, url = v => v.c.toDataURL('image/webp', .95);
  // lưới hình đứng trên đất: cùng hàng cùng tỉ lệ, chân cùng một đường. rong, cao: cỡ tối đa; F: đường chân; nang: ô được nhấc khỏi đường chân như trong ảnh gốc
  const dung = (V, a, cot, hang, tu, W, rong, cao, F, sua = x => x) => { const w = Math.floor(a.w / cot), h = Math.floor(a.h / hang); for (let j = 0; j < hang; j++) { const ds = Array.from({ length: cot }, (_, i) => { const o = cat(a, i * w, j * h, w, h), v = vien(o, 60); return { o: sua(cat(o, ...v), j), day: v[1] + v[3] }; }), t = Math.min(...ds.map(({ o }) => Math.min(rong / o.w, cao / o.h))), day = Math.max(...ds.map(d => d.day)); ds.forEach((d, i) => { const o = thuNho(d.o, Math.round(d.o.w * t), Math.round(d.o.h * t)); V.dat(o, i, j + tu, (W - o.w) / 2, F - o.h - (day - d.day) * t); }); } };
  const Q = ve(2, 3, 192, 192); dung(Q, tachMau(await nap(${JSON.stringify(doc('quai-mua'))}), 1), 2, 3, 0, 192, 184, 160, 186, (o, j) => j === 2 ? boXanh(o) : o);
  const T = ve(3, 11, 96, 96); dung(T, tachNen(await nap(${JSON.stringify(doc('thu-cung'))})), 3, 5, 0, 96, 90, 90, 93); dung(T, tachMau(await nap(${JSON.stringify(doc('thu-mua'))}), 1), 3, 3, 5, 96, 90, 90, 93, (o, j) => j === 2 ? boXanh(o) : o); dung(T, tachMau(await nap(${JSON.stringify(doc('thu-ruong'))}), 1), 3, 3, 8, 96, 90, 90, 93, (o, j) => j === 1 ? boXanh(o) : o);
  const I = ve(3, 3, 96, 96), ai = tachMau(await nap(${JSON.stringify(doc('icon-mua'))}), 2), iw = Math.floor(ai.w / 3), ih = Math.floor(ai.h / 3); for (let n = 0; n < 9; n++) { let o = cat(ai, n % 3 * iw, Math.floor(n / 3) * ih, iw, ih); o = cat(o, ...vien(o, 60)); const t = 88 / Math.max(o.w, o.h); o = thuNho(o, Math.round(o.w * t), Math.round(o.h * t)); I.dat(o, n % 3, Math.floor(n / 3), (96 - o.w) / 2, (96 - o.h) / 2); }
  let D; const trang = ${JSON.stringify(doc('trangtri-mua'))};
  if (trang) { const N = 324, CAO = [288, 108, 200], a = tachMau(await nap(trang), 2, true), w = Math.floor(a.w / 3), h = Math.floor(a.h / 3); D = ve(3, 3, N, N); for (let n = 0; n < 9; n++) { let o = cat(a, n % 3 * w, Math.floor(n / 3) * h, w, h); o = cat(o, ...vien(o, 60)); const t = Math.min(CAO[n % 3] / o.h, 312 / o.w); o = thuNho(o, Math.round(o.w * t), Math.round(o.h * t)); D.dat(o, n % 3, Math.floor(n / 3), (N - o.w) / 2, 316 - o.h); } } else D = { c: (${veTam})() };
  return { 'quai-mua.webp': url(Q), 'thucung.webp': url(T), 'icon-mua.webp': url(I), 'trangtri-mua.webp': url(D) };
})()`);
for (const t in kq) if (!process.argv[2] || t === process.argv[2] + '.webp') { const d = Buffer.from(kq[t].split(',')[1], 'base64'); writeFileSync(new URL('game/art/' + t, goc), d); console.log(t, d.length >> 10, 'KB'); } await b.close();
