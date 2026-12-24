// Dáng của quái và boss lúc vẽ. Mỗi con chỉ có hai hình (đứng, đánh): bước đi là uốn chân trên hình đứng, giơ vũ khí là tách lớp tay ra rồi xoay quanh vai.
// Chỉ là phần nhìn: đọc m.buoc, m.danh, m.t, không ghi gì vào con quái. Mọi độ dài trong DANG tính theo phần của chiều cao (cao, điểm ảnh), x từ giữa hai chân sang phía mặt nhìn, y từ chân lên đầu.
// chan: chỗ chân đứng trong hai ô. hong: hông cao bao nhiêu; sai: bước xa; nang: nhấc chân; nhip: đi nhanh hay chậm. lay: giây giơ tay trước khi đánh; giu: giây giữ hình đánh.
// tay: { da: đường bao tay và vũ khí, vai: điểm xoay, gio: giơ lên bao nhiêu độ, truoc: vẽ trước thân, va: lấp chỗ tay che trên thân, qua: quả chùy xoay quanh đầu cán }. gio2: hình đánh chính là lúc giơ vũ khí. nga: lúc ngã tay xoay thêm bao nhiêu độ (âm là buông xuôi về phía chân). nam: ngã nghiêng bao nhiêu (radian).
const o = (w, h, hang, cao, a, b = a) => ({ w, h, hang, cao, chan: [a, b] });
const NGUOI = { kieu: 'nguoi', hong: .44, sai: .095, nang: .076, nhip: 1.17, lay: .35, giu: .34, nam: 1.72 }, NANG = { hong: .38, sai: .068, nang: .062, nhip: 1.33 }, TRUM = { ...NGUOI, sai: .075, nang: .06, lay: .5, giu: .5, to: true };
export const DANG = {
  0: { ...NGUOI, ...o(192, 192, 0, 156, [90, 182], [84, 182]), duoi: 1, tay: { da: [[.2, .72], [.26, .7], [.35, .57], [.44, .45], [.44, .32], [.29, .34], [.28, .47], [.2, .56]], vai: [.21, .66], gio: 100, nga: -35 } },
  1: { ...NGUOI, ...NANG, ...o(192, 192, 1, 155, [88, 184], [84, 184]), nam: 1.5, gio2: true },
  2: { ...NGUOI, ...o(192, 192, 2, 167, [80, 182], [76, 181]), sai: .075, nang: .032, tay: { da: [[.2, .71], [.26, .7], [.34, .58], [.43, .46], [.44, .33], [.31, .38], [.26, .42], [.23, .5], [.2, .56]], vai: [.225, .66], gio: 95, nga: -35 } },
  3: { ...NGUOI, ...o(192, 192, 3, 173, [88, 184], [86, 184]), kieu: 'bay', nhip: .62, tay: { da: [[.13, .66], [.2, .64], [.25, .56], [.31, .42], [.29, .33], [.235, .34], [.225, .22], [.175, .22], [.165, .5], [.13, .55]], vai: [.15, .62], gio: 100 } },
  4: { ...NGUOI, ...o(192, 192, 4, 167, [90, 184], [82, 184]), duoi: 1, tay: { da: [[.19, .67], [.27, .68], [.33, .58], [.38, .42], [.43, .36], [.43, .25], [.28, .26], [.265, .39], [.2, .5]], vai: [.2, .61], gio: 105, nga: -30 } },
  5: { ...NGUOI, ...NANG, ...o(192, 192, 5, 162, [89, 185], [80, 185]), tay: { da: [[.29, .84], [.37, .8], [.38, .66], [.44, .6], [.52, .35], [.52, .16], [.31, .16], [.3, .36], [.24, .5], [.22, .6], [.24, .72]], vai: [.29, .72], gio: 120, nga: -12 } },
  6: { ...NGUOI, ...o(312, 192, 0, 164, [130, 186]), sai: .082, duoi: 1, tay: { da: [[.17, .7], [.27, .72], [.34, .65], [.34, .76], [.46, .85], [.59, .73], [.51, .57], [.44, .48], [.3, .46], [.2, .54], [.165, .6]], vai: [.2, .66], gio: 45, nga: -80 } },
  7: { ...NGUOI, ...o(312, 192, 1, 179, [130, 186]), nam: 1.55, sai: .075, duoi: 1, tay: { da: [[.1, .63], [.14, .68], [.21, .62], [.62, 1.03], [.75, 1.01], [.34, .52], [.33, .47], [.28, .42], [.17, .53]], vai: [.18, .52], gio: 48, nga: 40, truoc: true } },
  8: { ...NGUOI, ...o(312, 192, 2, 176, [130, 186]), nam: 1.55, sai: .07, canh: 1, tay: { da: [[.17, .62], [.24, .6], [.27, .57], [.39, .57], [.4, .36], [.24, .34], [.22, .42], [.165, .52]], vai: [.19, .59], gio: 70, nga: -35, truoc: true } },
  // boss: Quỷ Vương bổ búa qua đầu; Kẻ Canh Cổng vung búa ra sau; Cai Ngục quay chùy; Chúa Ngục nâng rìu; Cự Thú chồm lên hai chân sau; Cổ Thụ co rễ rồi bung. tia: màu mảnh văng ra khi đánh trúng
  nui: { ...TRUM, ...o(400, 400, 0, 358, [160, 378]), duoi: .6, tia: '#ff9a3c', tay: { da: [[.2, .67], [.3, .64], [.4, .64], [.4, .75], [.5, .75], [.5, .55], [.48, .25], [.65, .23], [.65, -.01], [.42, -.02], [.3, .02], [.3, .047], [.257, .05], [.257, .24], [.39, .26], [.4, .46], [.28, .44], [.2, .54]], vai: [.22, .62], gio: 130, nga: -45 } },
  hu: { ...TRUM, ...o(400, 400, 0, 362, [170, 386], [138, 386]), nam: 1.52, tia: '#b07cff', tay: { da: [[.14, .62], [.22, .61], [.3, .57], [.33, .7], [.25, .7], [.23, .8], [.27, .93], [.4, .93], [.61, .87], [.59, .62], [.45, .5], [.39, .42], [.34, .42], [.32, .04], [.268, .045], [.215, .075], [.195, .1], [.2, .16], [.236, .2], [.285, .43], [.2, .47], [.14, .52]], vai: [.18, .58], gio: 55, nga: 22 } },
  cai: { ...TRUM, ...o(512, 512, 0, 454, [227, 494], [200, 486]), nam: 1.52, tia: '#d8c8a8', tay: { da: [[.17, .8], [.24, .73], [.28, .6], [.34, .5], [.39, .51], [.43, .51], [.43, .465], [.36, .4], [.28, .38], [.23, .43], [.2, .5], [.15, .6], [.14, .72]], vai: [.18, .7], gio: 110, nga: -22, qua: { da: [[.375, .48], [.435, .48], [.445, .29], [.59, .17], [.42, -.01], [.25, .16], [.37, .29]], tam: [.405, .48] } } },
  chua: { ...TRUM, ...o(512, 512, 1, 474, [226, 492], [204, 486]), nam: 1.52, duoi: .6, tia: '#b07cff', tay: { da: [[-.27, .37], [-.25, .32], [-.14, .36], [-.09, .42], [.2, .52], [.25, .43], [.42, .43], [.59, .6], [.5, .75], [.27, .77], [.25, .64], [.14, .66], [.13, .56], [-.1, .47], [-.17, .43]], vai: [-.13, .42], gio: 32, nga: 62, truoc: true, va: true } },
  bc: { ...TRUM, ...o(600, 600, 0, 451, [310, 528], [298, 528]), kieu: 'bon', tia: '#cfe6ff' }, dt: { ...TRUM, ...o(600, 600, 0, 516, [300, 545], [288, 545]), kieu: 'cay', tia: '#ff7a3a' },
};
const N = 12, PI2 = Math.PI * 2, DO = Math.PI / 180, mem = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); }, ra = x => 1 - (1 - Math.max(0, Math.min(1, x))) ** 3;

// Lúc đang đi ở pha p, chỗ (x, y) dời bao nhiêu: hai chân ngược pha, người nhún, tay sau, đuôi, cánh đưa theo. Trả [sang phải, xuống dưới]
export function doi(D, x, y, p) {
  const s = Math.sin(p), c = Math.cos(p), v = 1 - mem(0, D.hong, y); if (D.kieu === 'bay') { const m = 1 - mem(0, .75, y); return [m * .044 * Math.sin(p + y * 8.8) + y * .02, -.019 * s * (1 - .2 * m)]; }
  const e = Math.max(.063, D.sai * 1.03), t = Math.max(0, Math.min(1, .5 + x / e / 2)), tay = mem(.1, .29, -x) * mem(.3, .42, y) * (1 - mem(.78, .92, y));
  let a = v * D.sai * (2 * t - 1) * s + y * .015 * Math.abs(s) + tay * .031 * s, b = -v * D.nang * (t * Math.max(0, c) + (1 - t) * Math.max(0, -c)) - (1 - v) * .021 * c * c - tay * .025 * s;
  if (D.duoi) b += D.duoi * mem(.15, .45, -x) * (1 - mem(.72, .85, y)) * .044 * Math.sin(p - x * 8); if (D.canh) b += mem(.21, .6, Math.abs(x)) * mem(.3, .5, y) * .063 * s; return [a, b];
}

// --- tách lớp và dựng khung đi --- mỗi khung vài phần nghìn giây, rải ra nhiều lần vẽ (viec); chưa xong thì tạm dùng hình đứng
const LOP = new Map(), viec = [], khung = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
function lopCua(khoa, D, anh) {
  let L = LOP.get(khoa); if (L) return L; LOP.set(khoa, L = { di: [] }); const { w, h, cao } = D, [cx, F] = D.chan[0], T = D.tay;
  const cat = (da, giu, vai) => { const c = khung(w, h), q = c.getContext('2d', { willReadFrequently: true }); q.drawImage(anh, 0, D.hang * h, w, h, 0, 0, w, h); if (!da) return c; q.globalCompositeOperation = giu ? 'destination-in' : 'destination-out'; q.beginPath(); da.forEach(([x, y]) => q.lineTo(cx + x * cao, F - y * cao)); q.closePath(); if (giu) { const m = khung(w, h), k = m.getContext('2d'); k.beginPath(); da.forEach(([x, y]) => k.lineTo(cx + x * cao, F - y * cao)); k.closePath(); k.fill(); k.lineWidth = 6; k.stroke(); if (vai) { k.beginPath(); k.arc(cx + vai[0] * cao, F - vai[1] * cao, cao * .05, 0, 7); k.fill(); } q.drawImage(m, 0, 0); } else { q.fill(); q.lineWidth = 4; q.stroke(); } return c; };
  L.than = cat(T?.da, false); if (T) { L.tay = cat(T.da, true, !T.truoc && T.vai); if (T.qua) for (const c of [L.than, L.tay]) { L.qua ||= cat(T.qua.da, true); const q = c.getContext('2d'); q.globalCompositeOperation = 'destination-out'; q.beginPath(); T.qua.da.forEach(([x, y]) => q.lineTo(cx + x * cao, F - y * cao)); q.closePath(); q.fill(); q.lineWidth = 4; q.stroke(); } }
  if (D.kieu !== 'nguoi' && D.kieu !== 'bay') return L;
  try {
    const q = L.than.getContext('2d'), im = q.getImageData(0, 0, w, h), P = im.data;
    if (T?.va) { const G = khung(w, h).getContext('2d'); G.drawImage(anh, 0, D.hang * h, w, h, 0, 0, w, h); const A = G.getImageData(0, 0, w, h).data; for (let x = 0; x < w; x++) for (let y = 1, d = 0; y < h; y++) { const i = (y * w + x) * 4; if (P[i + 3] < 250 && A[i + 3] > 200) { d ||= y; continue; } if (d && P[i + 3] > 250 && P[((d - 1) * w + x) * 4 + 3] > 250) for (let j = d, i0 = ((d - 1) * w + x) * 4; j < y; j++) { const u = (j - d + 1) / (y - d + 1), k = (j * w + x) * 4; for (let n = 0; n < 3; n++) P[k + n] = P[i0 + n] * (1 - u) + P[i + n] * u; P[k + 3] = 255; } d = 0; } q.globalCompositeOperation = 'source-over'; q.putImageData(im, 0, 0); }   // chỗ cán rìu che trên thân: nối màu trên với màu dưới
    for (let n = 0; n < N; n++) viec.push(() => L.di.push(uon(P, w, h, (x, y) => { const [a, b] = doi(D, (x - cx) / cao, Math.max(0, Math.min(1, (F - y) / cao)), n / N * PI2); return [a * cao, b * cao]; })));
  } catch { /* trình duyệt không cho đọc điểm ảnh: đi bằng hình đứng */ } return L;
}
function uon(P, w, h, f) {
  const B = 6, cw = Math.ceil(w / B) + 2, X = new Float32Array(cw * (Math.ceil(h / B) + 2)), Y = new Float32Array(X.length); for (let i = 0; i < X.length; i++) [X[i], Y[i]] = f(i % cw * B, Math.floor(i / cw) * B);   // độ dời tính trên lưới thưa rồi nội suy
  const c = khung(w, h), q = c.getContext('2d'), im = q.createImageData(w, h), d = im.data, W4 = w * 4;
  for (let y = 0, o = 0; y < h; y++) {
    const j = Math.floor(y / B) * cw, v = y % B / B;
    for (let x = 0; x < w; x++, o += 4) {
      const i = j + Math.floor(x / B), u = x % B / B, k0 = (1 - u) * (1 - v), k1 = u * (1 - v), k2 = (1 - u) * v, k3 = u * v, sx = x - (X[i] * k0 + X[i + 1] * k1 + X[i + cw] * k2 + X[i + cw + 1] * k3), sy = y - (Y[i] * k0 + Y[i + 1] * k1 + Y[i + cw] * k2 + Y[i + cw + 1] * k3), a = Math.floor(sx), b = Math.floor(sy);
      if (a < 0 || b < 0 || a >= w - 1 || b >= h - 1) continue; const p = b * W4 + a * 4, r = p + W4, e = sx - a, g = sy - b, a0 = P[p + 3] * (1 - e) * (1 - g), a1 = P[p + 7] * e * (1 - g), a2 = P[r + 3] * (1 - e) * g, a3 = P[r + 7] * e * g, A = a0 + a1 + a2 + a3; if (A < 1) continue;
      d[o] = (P[p] * a0 + P[p + 4] * a1 + P[r] * a2 + P[r + 4] * a3) / A; d[o + 1] = (P[p + 1] * a0 + P[p + 5] * a1 + P[r + 1] * a2 + P[r + 5] * a3) / A; d[o + 2] = (P[p + 2] * a0 + P[p + 6] * a1 + P[r + 2] * a2 + P[r + 6] * a3) / A; d[o + 3] = A;
    }
  }
  q.putImageData(im, 0, 0); return c;
}

// --- trạng thái nhìn của từng con --- không nằm trong con quái
const TT = new WeakMap(), CU = new Map(), tgXac = D => D.to ? 2 : 1.1; let XAC = [], luot = 0;
export const dangCua = m => DANG[m.boss ? m.ng ? m.hang : m.k : m.loai];
// Gọi một lần mỗi khung hình, trước khi vẽ
export function buocVe(dt) { luot++; for (const x of XAC) x.t += dt; if (XAC.length) XAC = XAC.filter(x => x.t < tgXac(dangCua(x.xac))); const t0 = performance.now(); while (viec.length && performance.now() - t0 < 5) viec.shift()(); }
// Quái của một cảnh đang vẽ → những con còn sống, thêm các con vừa hết máu từ khung trước, đang ngã
export function songVaXac(khu, ds, tinh) {
  const cu = CU.get(khu), song = ds.filter(m => m.hp > 0); if (cu?.luot === luot - 1 && !tinh) for (const m of cu.ds) if (m.hp <= 0) XAC.push({ xac: m, khu, y: m.y, k: m.k, t: 0 }); CU.set(khu, { luot, ds: song }); return tinh ? song : [...song, ...XAC.filter(x => x.khu === khu)];
}
// Dáng ở khung này: ch 0 đứng, 1 đánh; di: phần của vòng bước (null là đứng); gio: tay giơ bao nhiêu phần (0–1); dx theo chiều cao; ng: ngả tới; sy: co giãn; e: giây từ lúc đánh. bao: { con, tong } giây báo trước của đòn lớn
export function dang(m, D, dt, bao) {
  let s = TT.get(m); if (!s) TT.set(m, s = { buoc: m.buoc, pha: 0, dang: false, di: 0, tho: m.id * .37 % 1 * 6, danh: 0, e: 9 }); const b = m.buoc - s.buoc, dung = m.choang > 0; s.buoc = m.buoc; if (!dung) s.tho += dt * (D.to ? 1.8 : 3); s.e += dt;
  if (b > 0) { s.pha += Math.min(b, .8) * D.nhip; s.dang = true; s.di = .1; } else if (s.dang && (s.di -= dt) <= 0) { const n = Math.floor(s.pha / Math.PI); s.pha += dt * 8 * D.nhip; if (Math.floor(s.pha / Math.PI) > n) { s.pha = (n + 1) * Math.PI; s.dang = false; } }   // dừng lại thì bước nốt cho chân chạm đất
  if (m.danh > s.danh + .01) { s.e = 0; s.dang = false; } s.danh = m.danh; const p = { ch: 0, di: s.dang ? s.pha / PI2 : null, gio: 0, dx: 0, ng: 0, sy: s.dang ? 1 : 1 + .008 * Math.sin(s.tho), tho: s.tho, e: s.e, run: 0 }, sap = !s.dang && !dung && (m.bam ?? m.nham) != null && m.t > 0 ? m.t : 9;
  if (s.e < D.giu) { const q = 1 - ra(s.e / D.giu); p.ch = D.gio2 ? 0 : 1; p.ng = .1 * q * (D.gio2 ? 1.8 : 1); p.dx = .09 * q; p.sy = 1; }
  else if (bao || sap < D.lay) { p.gio = ra(bao ? (bao.tong - bao.con) / .7 : 1.15 * (1 - sap / D.lay)); p.ng = -.06 * p.gio; if (bao) p.run = Math.sin(bao.con * 60) * (1 - bao.con / bao.tong); if (D.gio2 && p.gio > .4) p.ch = 1; }
  return p;
}
// Vẽ con m với hình anh (hai ô đứng, đánh nằm ngang ở hàng D.hang), K: đơn vị bản đồ cho mỗi điểm ảnh. khoa: tên bộ hình. xac: { t } khi đang ngã
// Chết: hai chân khuỵu rồi ngã ngửa, nằm một lúc mới mờ đi; Bóng Ma tan lên trên; Cự Thú khuỵu bốn chân; Cổ Thụ gãy ngang thân, để lại gốc. Không ép dẹt hình (người dùng chốt 24/12/2026)
function veXac(g, D, anh, L, t) {
  const cao = D.cao, q = Math.min(1, t / tgXac(D)), mo = 1 - mem(.72, 1, q), roi = Math.min(1, Math.max(0, (q - .12) / .33)) ** 2, nay = q > .45 && q < .62 ? Math.sin((q - .45) / .17 * Math.PI) * .07 : 0, T = D.tay, bong = (x, r) => { g.globalAlpha = .38 * mo; g.fillStyle = '#000'; g.beginPath(); g.ellipse(x * cao, 0, r * cao, .09 * cao, 0, 0, 7); g.fill(); g.globalAlpha = mo; };
  // vẽ một hình, phần dưới hông (cao y0) co còn k; phần trên giữ nguyên, chỉ hạ xuống
  const khuyu = (c, sx, sy, [cx, F], y0, k) => { const h = Math.round(y0 * cao), y = F - h, ha = h * (1 - k); g.drawImage(c, sx, sy + y, D.w, D.h - y, -cx, -h * k, D.w, (D.h - y) * k); g.drawImage(c, sx, sy, D.w, y + 1, -cx, -F + ha, D.w, y + 1); return ha; };
  if (D.kieu === 'bay') { g.globalAlpha = 1 - mem(.1, .85, q); g.transform(1 - .25 * q, 0, .1 * Math.sin(q * 9), 1 + .2 * q, 0, -.35 * cao * q * q); g.drawImage(anh, 0, D.hang * D.h, D.w, D.h, -D.chan[0][0], -D.chan[0][1], D.w, D.h); return; }
  if (D.kieu === 'bon') { const k = 1 - .72 * mem(0, .3, q); bong(0, .45); g.rotate(.05 * mem(.1, .4, q)); khuyu(anh, 0, D.hang * D.h, D.chan[0], .3, k); return; }
  if (D.kieu === 'cay') { const [cx, F] = D.chan[0], y = F - Math.round(.2 * cao); bong(0, .4); g.drawImage(anh, 0, y, D.w, D.h - y, -cx, y - F, D.w, D.h - y); g.translate(0, y - F); g.rotate(-1.35 * roi + nay); g.drawImage(anh, 0, 0, D.w, y + 2, -cx, -y, D.w, y + 2); return; }
  const k = 1 - .3 * mem(0, .25, q); bong(-.48 * roi, .24 + .28 * roi); g.translate(0, -.2 * cao * roi); g.rotate(-D.nam * roi + nay);
  if (!T) { khuyu(anh, D.w, D.hang * D.h, D.chan[1], D.hong, k); return; } const than = () => khuyu(L.than, 0, 0, D.chan[0], D.hong, k), [vx, vy] = T.vai, ha = D.hong * cao * (1 - k), xoay = (x, y, a) => { g.translate(x * cao, -y * cao); g.rotate(-a); g.translate(-x * cao, y * cao); };
  const tay = () => { g.save(); g.translate(0, ha); xoay(vx, vy, T.nga * DO * roi); g.drawImage(L.tay, -D.chan[0][0], -D.chan[0][1]); if (L.qua) { xoay(...T.qua.tam, -(D.nam + T.nga * DO) * roi); g.drawImage(L.qua, -D.chan[0][0], -D.chan[0][1]); } g.restore(); };
  if (T.truoc) { than(); tay(); } else { tay(); than(); }
}
export function veDang(g, m, D, anh, khoa, K, { dt, tinh, bao, xac }) {
  const cao = D.cao, hinh = (c, [cx, cy]) => g.drawImage(c, -cx, -cy), o = ch => g.drawImage(anh, ch * D.w, D.hang * D.h, D.w, D.h, -D.chan[ch][0], -D.chan[ch][1], D.w, D.h);
  g.save(); g.imageSmoothingEnabled = true; g.translate(m.x, m.y); g.scale(m.mat * K, K); if (tinh) { o(m.danh > 0 ? 1 : 0); g.restore(); return; }
  if (xac) { veXac(g, D, anh, lopCua(khoa, D, anh), xac.t); g.restore(); return; }
  const p = dang(m, D, dt, bao), L = lopCua(khoa, D, anh), T = D.tay; g.transform(1, 0, -p.ng, p.sy, (p.dx + p.run * .006) * cao, 0);
  if (p.ch) o(1); else if (D.kieu === 'cay') { g.transform(1 + .05 * p.gio, 0, .006 * Math.sin(p.tho), 1 - .09 * p.gio, 0, 0); o(0); }
  else if (D.kieu === 'bon') { const x = -.4 * cao, y = -.03 * cao; g.translate(x, y); g.rotate(-.34 * p.gio); g.translate(-x, -y); o(0); }
  else {
    const di = p.di !== null && L.di.length === N ? p.di % 1 : null, s = di === null ? 0 : Math.sin(di * PI2), c = di === null ? 0 : Math.cos(di * PI2), than = () => hinh(di === null ? L.than : L.di[Math.floor(di * N) % N], D.chan[0]);
    const xoay = ([x, y], a) => { g.translate(x * cao, -y * cao); g.rotate(-a); g.translate(-x * cao, y * cao); }, tay = () => { if (!T) return; g.save(); g.translate(.007 * Math.abs(s) * cao, -.021 * c * c * cao); xoay(T.vai, (T.gio * p.gio - (D.to ? 1.5 : 5) * s + .8 * Math.sin(p.tho)) * DO); hinh(L.tay, D.chan[0]); if (L.qua) { xoay(T.qua.tam, p.gio ? -T.gio * DO * p.gio + 14 * p.gio * (bao ? bao.tong - bao.con : .5 - m.t) : .06 * Math.sin(p.tho * 1.3) + .12 * s); hinh(L.qua, D.chan[0]); } g.restore(); };
    if (T?.truoc) { than(); tay(); } else { tay(); than(); }
  }
  g.restore();
  if (D.tia && p.e < .55) { const q = p.e / .55, R = cao * K; g.save(); g.fillStyle = D.tia; g.globalAlpha = 1 - q * q; for (let i = 0; i < 14; i++) { const v = .35 + (i * 7 % 5) * .11, x = m.x + m.mat * R * .42 + Math.cos(i * 2.4) * v * R * q, y = m.y - R * (.03 + (.3 + (i * 3 % 7) * .07) * Math.sin(q * 3)), k = (3 + i % 3 * 2) * (1 - q * .6); g.fillRect(x - k / 2, y - k / 2, k, k); } g.restore(); }
}
